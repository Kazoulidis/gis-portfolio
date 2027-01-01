/**
 * Everything about you that appears in more than one place.
 * Edit this file first - the header, footer, contact page and metadata all
 * read from it.
 */
export const site = {
  name: 'Antonis Kazoulidis',
  role: 'GIS | Spatial Planning and Development Engineer',
  // The profession alone, where the line above would not read as a sentence.
  jobTitle: 'Spatial Planning and Development Engineer',
  // One or two sentences. This is the meta description and the line under your
  // name on the About page. Recruiters read this and nothing else, sometimes.
  tagline:
    'GIS and cartographic work backed by Python and containerized Linux environments, applied to emissions modeling, remote sensing and EU regional-policy research.',
  email: 'antonis@kazoulidis.com',
  // Shown on the Contact page only. `null` hides it.
  phone: '+30 697 385 7887',
  location: 'Thessaloniki, Greece',
  locationMap: 'https://www.openstreetmap.org/#map=11/40.6403/22.9343',
  linkedin: 'https://www.linkedin.com/in/kazoulidis',
  github: 'https://github.com/Kazoulidis',
  // Drop the file at public/cv.pdf, or set to null to hide the CV links.
  cv: '/cv.pdf',
  // Self-hosted Umami (in the portfolio stack on the VPS). The tracker is only
  // added once `websiteId` is filled in - copy it from Umami after adding the
  // site there. `script` must match TRACKER_SCRIPT_NAME in that compose file,
  // and `endpoint` its COLLECT_API_ENDPOINT.
  analytics: {
    script: 'https://analytics.kazoulidis.com/site.js',
    endpoint: 'https://analytics.kazoulidis.com/api/k',
    websiteId: '655cd38d-46c9-45e9-bd8a-d262295655a5',
    // Only count visits on the live site, never local previews.
    domains: 'portfolio.kazoulidis.com',
  },
};

/**
 * The tabs on the Projects page. Each becomes /projects/<slug>, listing the
 * projects whose `category` frontmatter matches.
 *
 * This is the single source of truth: the tabs, the routes, the allowed values
 * of `category` in a project's frontmatter, where the Projects nav item points,
 * and what the About page highlights all derive from it. Adding a category here
 * is the whole job.
 *
 *   blurb     the line under the heading on that category's page
 *   link      optional, renders beside the blurb; null for none
 *   order     'desc' newest first - the right default for a portfolio
 *             'asc'  oldest first - right for a sequence, where Day 1 leads
 *   byYear    split the category into one sub-tab per year (a yearly challenge)
 *   homepage  whether these projects can appear in "Selected projects" on the
 *             About page, which lists the newest few across every category with
 *             this flag set. Turn a category off once it has more entries than
 *             it deserves on the one page a recruiter is guaranteed to see.
 *
 * The first category is where the Projects nav item lands, so put the work you
 * most want seen at the top.
 *
 * Changing a `slug` changes that category's URL - fine now, worth avoiding once
 * the site is public and links to it exist.
 */
export const projectCategories = [
  {
    slug: 'other',
    label: 'Other',
    blurb: 'My larger research and personal projects.',
    link: null,
    order: 'desc',
    homepage: true,
    byYear: false,
  },
  {
    slug: 'competitions',
    label: 'Competitions',
    blurb: 'Maps entered for the CaGIS Map Design Competition and the Atlas of Design, as printed sheets and interactive pages.',
    link: null,
    order: 'desc',
    homepage: true,
    byYear: false,
  },
  {
    slug: '30-day-map-challenge',
    label: '30 Day Map Challenge',
    blurb:
      'Maps made for the #30DayMapChallenge - a daily mapping prompt running through November each year.',
    link: { href: 'https://30daymapchallenge.com', label: '30daymapchallenge.com' },
    // A challenge reads as a sequence: Day 1 first, not Day 30.
    order: 'asc',
    homepage: true,
    // One edition per year: the category page opens on the newest year, with
    // sub-tabs for the others (only once there are two or more).
    byYear: true,
  },
  {
    slug: 'school',
    label: 'School',
    blurb: 'Coursework, thesis work, and projects from my studies.',
    link: null,
    order: 'desc',
    homepage: true,
    byYear: false,
  },
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

/**
 * Areas of study: a second row of tabs on the Projects page, across the
 * categories. A project lists any number of them in its `fields` frontmatter,
 * so it can appear under several. Pages live at /projects/field/<slug>.
 */
export const projectFields = [
  { slug: 'geodesy', label: 'Geodesy & GNSS', blurb: 'Positions, coordinate systems and the shape and motion of the ground.' },
  { slug: 'bathymetry', label: 'Bathymetry & Hydrography', blurb: 'The sea floor, the sea and what moves on it.' },
  { slug: 'remote-sensing', label: 'Remote Sensing', blurb: 'Satellite images and what they show over time.' },
  { slug: 'photogrammetry', label: 'Photogrammetry', blurb: 'Measurements from photographs, from the air and from the ground.' },
  { slug: 'terrain', label: 'Terrain & Relief', blurb: 'Elevation, landforms and what the land lets you see.' },
  { slug: 'hazards', label: 'Natural Hazards', blurb: 'Earthquakes, floods and wildfires.' },
  { slug: 'transport', label: 'Transport & Networks', blurb: 'Roads, railways, shipping and the networks between places.' },
  { slug: 'energy-environment', label: 'Energy & Environment', blurb: 'Renewable energy, emissions and protected nature.' },
  { slug: 'society', label: 'Population & Society', blurb: 'People, settlements and the services they reach.' },
  { slug: 'culture', label: 'History & Culture', blurb: 'Heritage, history, wine and the saints.' },
  { slug: 'cartography', label: 'Cartographic Experiments', blurb: 'Maps that play with scale, form, sound and time.' },
] as const;

export type ProjectField = (typeof projectFields)[number];

/** The `fields` values a project may declare. Used by the content schema. */
export const projectFieldSlugs = projectFields.map((f) => f.slug) as unknown as [string, ...string[]];

/** The `category` values a project may declare. Used by the content schema. */
export const projectCategorySlugs = projectCategories.map((c) => c.slug) as unknown as [
  string,
  ...string[],
];

/** Where "Projects" goes. There is no combined index - the first tab is home. */
export const projectsHref = `/projects/${projectCategories[0].slug}`;

export const nav = [
  { href: '/', label: 'About' },
  // `match` rather than `href` decides whether the tab is highlighted, so
  // Projects stays lit on every /projects/* page, not just the one it links to.
  { href: projectsHref, label: 'Projects', match: '/projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/education', label: 'Education' },
  { href: '/contact', label: 'Contact' },
];
