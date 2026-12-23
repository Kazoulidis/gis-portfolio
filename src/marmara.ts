/**
 * What the fields of the Marmara village dataset mean, in plain words. Used twice: by the explorer's script in the browser and by the
 * field guide under it, which is written into the page at build time. Turkish terms and codes are from the dataset's CODEBOOK.md
 * (Altinkaya Genel 2026, CC BY 4.0).
 */
export type Row = [id: number, name: string, lon: number, lat: number, il: number, ilce: number, bck: number, ha: number,
  pop: number | null, households: number | null, dist: number | null, distReported: 0 | 1, services: string, cats: string,
  elevation: number | null, flags: number];
export type Data = { services: string[]; cats: string[]; provinces: Record<string, string>; districts: Record<string, string>;
  subs: Record<string, string>; rows: Row[] };

/** Row flags. */
export const FLAG = { position: 1, household: 2, sub: 4 };

type Field = { key: string; label: string; about: string; note?: string };
export type Service = Field & { yes: string; /** The question as each province's survey put it. */ asked: Record<number, [tr: string, en?: string]> };
export type Category = Field & { source: string; classes: [code: string, label: string][] };

const all = (tr: string, en?: string, but: Record<number, [string, string?]> = {}) =>
  Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => [p, but[p] ?? ([tr, en] as [string, string?])])) as Service['asked'];

export const SERVICES: Service[] = [
  { key: 'okul', label: 'School', yes: 'had a school', about: 'Whether the village had a school.', asked: all('okul', 'school', { 6: ['ilkokul', 'primary school'] }) },
  { key: 'okuma_od', label: 'Reading room', yes: 'had a reading room', about: 'A room for reading or adult education.',
    note: 'Some provinces asked about an education room and some about a reading room.',
    asked: all('okuma odası', 'reading room', { 1: ['eğitim (okuma) odası', 'education (reading) room'], 7: ['eğitim (okuma) odası', 'education (reading) room'],
      3: ['eğitim odası', 'education room'], 5: ['eğitim odası', 'education room'], 6: ['eğitim odası', 'education room'] }) },
  { key: 'cami', label: 'Mosque', yes: 'had a mosque', about: 'Whether the village had a mosque.', asked: all('cami', 'mosque') },
  { key: 'koy_od', label: 'Village room', yes: 'had a village room', about: 'The köy odası: a shared room for meetings and guests.', asked: all('köy odası', 'village room') },
  { key: 'yol', label: 'Road', yes: 'had a road', about: 'Whether a road reached the village.',
    note: 'Bursa, Edirne and Kırklareli counted only roads up to the village standard, a stricter question than in the other provinces. In Çanakkale an “x” of unknown meaning is kept as “unclear”.',
    asked: all('yol', 'road', { 1: ['köy standartlarına uygun yol', 'road up to village standards'], 5: ['köy standartlarına uygun yol', 'road up to village standards'], 7: ['köy standartlarına uygun yol', 'road up to village standards'] }) },
  { key: 'i_suyu', label: 'Drinking water', yes: 'had a drinking-water supply', about: 'Whether the village had a drinking-water supply.',
    note: 'Bursa, Edirne and Kırklareli counted only water supplies built by the state, and Bilecik recorded a “new installation”, so a “no” there does not mean a village without water. In Çanakkale an “x” of unknown meaning is kept as “unclear”.',
    asked: all('içme suyu', 'drinking water', { 1: ['devletçe yapılan içme suyu', 'state-built drinking water'], 5: ['devletçe yapılan içme suyu', 'state-built drinking water'],
      7: ['devletçe yapılan içme suyu', 'state-built drinking water'], 6: ['su', 'water'], 8: ['yeni tesis', 'new installation'] }) },
  { key: 'elktrk', label: 'Electricity', yes: 'had electricity', about: 'Whether the village had electricity.', asked: all('elektrik', 'electricity') },
  { key: 'tlfn', label: 'Telephone', yes: 'had a telephone', about: 'Whether the village had a telephone.',
    note: 'In Sakarya two abbreviations in the telephone column (“O” and “J.P.”) were left out because their meaning is unknown.', asked: all('telefon', 'telephone') },
  { key: 'saglik_m', label: 'Health center', yes: 'had a health center', about: 'A sağlık ocağı, the local public health center.',
    note: 'Health services were recorded in very different ways, and four provinces have no answers here.', asked: all('sağlık ocağı', 'health center') },
  { key: 'ebe', label: 'Midwife', yes: 'had a midwife', about: 'Whether a midwife served the village.',
    note: 'Bursa and Kırklareli recorded group centers with a midwife and a health officer, not a midwife in the village.',
    asked: all('ebe', 'midwife', { 1: ['köy ebesi ve sağlık memuru bulunan grup merkezleri', 'group centers with a midwife and health officer'],
      7: ['köy ebesi ve sağlık memuru bulunan grup merkezleri', 'group centers with a midwife and health officer'], 6: ['memur (ebe)', 'officer (midwife)'] }) },
  { key: 'selek', label: 'Seed-cleaning building', yes: 'had a seed-cleaning building', about: 'A selektör: a machine that cleans and sorts seed grain, and the building for it.', asked: all('selektör', 'seed cleaner') },
];

const REGION = 'Marmara Bölgesi Gelişme Şehirleşme ve Yerleşme Düzeni, 1970';
export const CATEGORIES: Category[] = [
  { key: 'tur_catego', label: 'Land use', source: REGION, about: 'The land use around the village on a printed map of 1970.',
    classes: [['1', 'Forest'], ['2', 'Degraded forest'], ['3', 'Olives, vineyards and orchards'], ['4', 'Farmland'], ['5', 'Pasture']] },
  { key: 'bo_categor', label: 'Natural vegetation', source: REGION, about: 'The natural vegetation zone on a printed map of 1970.',
    classes: [['1', 'Mediterranean'], ['2', 'Alpine'], ['3', 'Forest'], ['4', 'Steppe'], ['5', 'Forest, scrub and steppe']] },
  { key: 'fzk_katego', label: 'Landform', source: 'Marmara Bölgesi Coğrafyası, 1981', about: 'The type of terrain on a printed map of 1981.',
    classes: [['1', 'Mountains'], ['2', 'High mountains'], ['3', 'Plateaus and hills'], ['4', 'Plains']] },
  { key: 'iklm_kateg', label: 'Climate', source: REGION, about: 'The climate zone on a printed map of 1970.',
    classes: [['1', 'Black Sea'], ['2', 'Continental'], ['3', 'Semi-continental'], ['4', 'Mediterranean']] },
  { key: 'soil_ca', label: 'Soil', source: 'Marmara Bölgesi Bitki Coğrafyası, 1999', about: 'The soil type on a printed map of 1999.',
    note: 'About one village in six has no soil type.',
    classes: [['1', 'Forest soil without lime'], ['2', 'Brown forest soil'], ['3', 'Brown soil without lime'], ['4', 'Heavy clay (vertisol)'], ['5', 'Rendzina, on limestone'], ['6', 'Red-brown Mediterranean soil'], ['7', 'River deposits (alluvial)'], ['8', 'Slope deposits (colluvial)']] },
  { key: 'hvz_katego', label: 'Drains to', source: REGION, about: 'The sea that the village’s streams flow to.',
    classes: [['1', 'The Black Sea'], ['2', 'The Aegean'], ['3', 'The Sea of Marmara']] },
];

/** The dataset's elevation steps, in meters. */
export const ELEVATION = [1, 95, 202, 309, 430, 551, 672, 806, 926, 1020, 1114, 1208, 1315, 1423, 1530, 1637];

/** Below this share of answers a province's "yes" share says little, and it is left out of the overall figure. */
export const PATCHY = 0.5;
/** What the codebook (section 8) says about the blanks of the provinces that fall below it. */
export const BLANKS: Record<string, string> = {
  4: 'In Çanakkale most villages have no answer, and most of those that do say “yes”: an empty cell there was read as unknown, not as “no”.',
  9: 'In Balıkesir most villages have no answer. The codebook hints that an empty cell there may have meant “no”, but the dataset leaves them unrecorded.',
};
export const YEARS = '1967 or 1973';
export const CITE = 'Altınkaya Genel, Ö. (2026). Village Survey and Boundary Dataset for the Marmara Region, Türkiye (1967–1973 Provincial Annuals; 1980 Soviet Military Maps), v1.0. Zenodo. https://doi.org/10.5281/zenodo.18416346. CC BY 4.0.';
export const titled = (s: string) => s.charAt(0).toLocaleUpperCase('en') + s.slice(1);
