"""Step 6, release gate: `pytest prep/test_release.py` must pass before results/ is published.

Two kinds of test:
  * our outputs must be right (COGs valid, checksums match, grids aligned, values in range, lineage clean);
  * every upstream finding from QA and the format check must be either passing or listed in
    known_issues.csv with a description, so nothing new slips through unreviewed.
"""
import hashlib
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import numpy as np
import pandas as pd
import pytest
import rasterio
from rio_cogeo.cogeo import cog_validate

from common import AOI_BOUNDS, RESULTS

ROOT = RESULTS.parent
QA = pd.read_csv(RESULTS / 'qa_products.csv')
PAIRS = pd.read_csv(RESULTS / 'format_pairs.csv')
COMP = pd.read_csv(RESULTS / 'composites.csv')
KNOWN = pd.read_csv(ROOT / 'known_issues.csv')
COGS = sorted((RESULTS / 'cog').glob('*.tif'))
ITEMS = [p for p in (RESULTS / 'stac').rglob('*.json') if json.loads(p.read_text())['type'] == 'Feature']


def known(check, pid, collection):
    k = KNOWN[(KNOWN.check == check) & (KNOWN.collection == collection)]
    return ((k.id == pid) | (k.id == '*')).any()


# ---- our outputs -------------------------------------------------------------------------------------------
def test_one_item_per_month():
    assert len(ITEMS) == len(COMP) == 4


@pytest.mark.parametrize('p', COGS, ids=lambda p: p.name)
def test_cog_valid(p):
    ok, errors, _ = cog_validate(str(p), quiet=True)
    assert ok, errors


@pytest.mark.parametrize('p', COGS, ids=lambda p: p.name)
def test_cog_grid(p):
    with rasterio.open(p) as r:
        assert r.crs.to_epsg() == 32634
        assert tuple(round(v) for v in r.bounds) == AOI_BOUNDS
        assert r.res == (10.0, 10.0)


@pytest.mark.parametrize('item', ITEMS, ids=lambda p: p.stem)
def test_checksums(item):
    d = json.loads(item.read_text())
    for a in d['assets'].values():
        f = (item.parent / a['href']).resolve()
        assert f.stat().st_size == a['file:size']
        assert '1220' + hashlib.sha256(f.read_bytes()).hexdigest() == a['file:checksum']


@pytest.mark.parametrize('item', ITEMS, ids=lambda p: p.stem)
def test_lineage_clean(item):
    d = json.loads(item.read_text())
    used = [l['title'] for l in d['links'] if l['rel'] == 'derived_from']
    assert used and len(used) == d['properties']['composite:products_used']
    good = set(QA[QA.q3_pass & QA.q8_pass].id)
    assert set(used) <= good, 'a composite used a deprecated or replaced product'
    assert len(set(u[:26] for u in used)) == len(used), 'two processings of the same pass in one composite'


@pytest.mark.parametrize('month', list(COMP.month))
def test_values_in_range(month):
    with rasterio.open(RESULTS / 'cog' / f's2l2a_{month}_ndvi.tif') as r:
        v = r.read(1)
    v = v[~np.isnan(v)]
    assert v.size > 0.9 * 4096 ** 2
    assert v.min() >= -1 and v.max() <= 1
    with rasterio.open(RESULTS / 'cog' / f's2l2a_{month}_clear-count.tif') as r:
        c = r.read(1)
    assert (c == 0).mean() < 0.05, 'more than 5% of the AOI without a clear observation'


# ---- upstream findings must be passing or reviewed ---------------------------------------------------------
@pytest.mark.parametrize('check', ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'])
def test_qa_reviewed(check):
    bad = QA[~QA[f'{check}_pass']]
    new = [i for i, c in zip(bad.id, bad.collection) if not known(check.upper(), i, c)]
    assert not new, f'{check.upper()} failures not in known_issues.csv: {new}'


def test_format_pixels_identical():
    cols = [c for c in PAIRS.columns if c.startswith('diff_') or c == 'full_diff_b04_r10m']
    bad = PAIRS[(PAIRS[cols].fillna(0) != 0).any(axis=1)].id
    new = [i for i in bad if not known('F1', i, 'sentinel-2-l2a-zarr3')]
    assert not new, f'Zarr v2 and Zarr3 pixels differ: {new}'


def test_missing_products_reviewed():
    miss = pd.read_csv(RESULTS / 'missing_from_eopf.csv')
    new = [i for i, c in zip(miss.id, miss.collection) if not known('MISSING', i, c)]
    assert not new, f'products missing from EOPF not in known_issues.csv: {new}'
