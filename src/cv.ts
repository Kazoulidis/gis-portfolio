/**
 * The CV, as data.
 *
 * The About page renders this as a one-page summary, and the Experience and
 * Education pages render the same entries in full. Keeping it here means the
 * two cannot drift apart - edit once, both update.
 *
 * Mirrors public/cv.pdf. When you revise the PDF, revise this.
 */

/** The summary paragraph at the top of the CV. */
export const summary =
  "Spatial Planning and Development Engineer (5-year integrated master's, MSc equivalent, Aristotle University of Thessaloniki) who processes, checks and maps geospatial data in Python, QGIS and ArcGIS Pro. Projects cover satellite imagery, radar ground movement (InSAR), GNSS, multibeam bathymetry and interactive web maps, checked against independent sources where possible. Author of GRAVEL, a method that places road emissions on individual road segments, presented at a scientific conference. Experience in EU research projects and census fieldwork. EU citizen, category B driver's license. Greek (native), English (C2, ECPE), German (A2).";

/** The shorter paragraph at the top of the About page. The full summary is in the PDF. */
export const intro =
  "I process, check and map geospatial data in Python, QGIS and ArcGIS Pro, from satellite imagery and radar to GNSS, bathymetry and interactive web maps. I developed GRAVEL, a method that places road emissions on individual road segments, and presented it at a scientific conference. EU citizen with a five-year integrated master's (MSc equivalent) from the Aristotle University of Thessaloniki.";

/** Newest first. */
export const roles = [
  {
    date: 'Jul 2025 - Jul 2026',
    title: 'Research Associate',
    org: 'Urban and Regional Innovation Research Unit (URENIO)',
    points: [
      'Collected and documented European policies regarding the green transition, digital transformation, and regional innovation for EU research project deliverables.',
      'Developed thematic maps and geospatial datasets, performing quality and consistency checks prior to final submission.',
    ],
  },
  {
    date: 'Sep 2021 - Feb 2022',
    title: 'Sector Manager',
    org: 'Hellenic Statistical Authority (ELSTAT)',
    points: [
      'Directed a team of four enumerators during the Greek Population and Housing Census of 2021.',
      'Collected demographic and structural data from 600+ households under strict quality-control protocols.',
      'Recorded the positions of apartment building entrances with a handheld GPS device across the sector.',
    ],
  },
];

export const degrees = [
  {
    date: 'Sep 2020 - Jul 2026',
    title: 'School of Spatial Planning and Development Engineering (Integrated Master, MSc equivalent)',
    org: 'Aristotle University of Thessaloniki (AUTH)',
    body: '',
    points: [
      'Diploma Thesis: Achieved a 10/10 grade on the research of spatial downscaling of road transport emission grid data to road network level using GPS Floating Car Data (FCD) and Python.',
      'Related Coursework: Achieved 10/10 grades in main GIS and spatial analysis modules, such as Geoinformatics Applications, Photogrammetry, Databases, Digital Design, and Urban Planning.',
    ],
  },
];

/** Talks and presentations, newest first. Rendered on About and Experience. */
export const conferences: { date: string; title: string; org: string; body: string; links?: { label: string; href: string }[] }[] = [
  {
    date: 'Oct 2026',
    title: 'Presenter',
    org: '2nd Scientific Conference on Spatial Planning and Development (ESXSA2026)',
    body: 'Presented the "GRAVEL" road emissions estimation methodology. A Python pipeline that places road emissions on every road segment, run for 39 cities on five continents and all of Greece, with traffic counts from 49 countries.',
    links: [
      { label: 'About GRAVEL', href: '/projects/gravel-road-emissions' },
      { label: 'Live demo', href: 'https://gravel.kazoulidis.com' },
    ],
  },
];

/**
 * Newest first. The date column is dropped when a date is empty. The English
 * proficiency certificate lives under Languages, where a reader looking for it
 * will actually be. Both pages hide the heading while this is empty.
 */
export const certifications: { date: string; title: string; org: string }[] = [
  {
    date: 'Dec 2026',
    title: 'Fundamentals of Remote Sensing',
    org: 'NASA Applied Remote Sensing Training (ARSET) Program, certificate of completion',
  },
];

export const languages = [
  { name: 'Greek', level: 'Native speaker' },
  { name: 'English', level: 'C2 (ECPE)' },
  { name: 'German', level: 'A2 (Basic)' },
];

export const interests = [
  {
    title: 'Genealogy Research',
    body: 'Built and maintain a relational family tree of 350+ individuals, resolving identity conflicts through the cross-referencing of civil, military, and refugee records.',
  },
  {
    title: 'Self-Hosted Applications',
    body: 'Maintaining a personal homelab environment of containerized applications, such as automated photograph sync across devices with automated backups. Docker, reverse proxying, Linux administration.',
  },
];

/** The sidebar groups, in the CV's order. */
export const skills = [
  {
    heading: 'Surveying, Geodesy & Hydrography',
    items: [
      'Total station and traversing',
      'Leveling and trigonometric heighting',
      'GNSS processing (RTKLIB)',
      'GNSS PPP and station velocities',
      'Handheld GPS field data collection',
      'Multibeam bathymetry processing and IHO S-44 QC',
      'Coordinate systems and transformations',
      'Cadastral and land readjustment calculations (EGSA87)',
      'AutoCAD',
    ],
  },
  {
    heading: 'GIS & Cartography',
    items: [
      'ArcGIS Pro',
      'QGIS',
      'GDAL/OGR',
      'Raster and vector processing',
      'Viewshed and terrain analysis',
      'Network analysis',
      'SWAN wave modeling',
      'Map layout and symbology',
      'Urban and regional planning, land-use surveys',
    ],
  },
  {
    heading: 'Photogrammetry & Remote Sensing',
    items: [
      'Agisoft Metashape',
      'ERDAS Imagine',
      'Aerial triangulation and orthophotos',
      'Satellite image orthorectification and pan-sharpening',
      'Supervised classification and NDVI',
      'Point clouds',
      'Digital Terrain Models (DTM)',
      '3D modeling',
      'ESA SNAP',
      'Sentinel-1 InSAR time series',
      'Sentinel-2, Sentinel-3 and MODIS',
      'Copernicus satellite data',
    ],
  },
  {
    heading: 'Programming & Data',
    items: [
      'Python (NumPy, SciPy, geopandas, shapely, rasterio, pyproj, GDAL, arcpy, scikit-learn, osmnx)',
      'SQL and PostGIS',
      'Data quality control',
    ],
  },
  {
    heading: 'Web & Tools',
    items: ['Leaflet', 'MapLibre GL', 'three.js', 'WMS/WFS', 'Git', 'Docker', 'Linux', 'Nginx', 'Microsoft Office'],
  },
  // Languages are their own section on the About page rather than a skills
  // group, so they are deliberately absent here.
];

/**
 * Project titles here carry a "Day 5 - Earth: " prefix that means something on
 * the challenge pages and nothing on a CV. Strip it for the summary listings.
 */
export const plainTitle = (title: string) => title.replace(/^Day \d+ - (?:Senses: )?[^:]+:\s*/, '');

/**
 * The challenge day and prompt from the same lead, for a label beside the title:
 * "Day 5 - Senses: Sight: Seeing Olympus" gives { day: 5, prompt: 'Senses: Sight' }.
 * Undefined for a title without the lead.
 */
export const challengePrompt = (title: string) => {
  const m = title.match(/^Day (\d+) - ((?:Senses: )?[^:]+):\s*/);
  return m ? { day: Number(m[1]), prompt: m[2] } : undefined;
};
