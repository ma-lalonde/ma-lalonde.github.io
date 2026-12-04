// The project pages in the order of the project navigation and of the cards on the projects page. `slug` is the
// French file name in src/content/projects/fr/; the English slug comes from src/i18n/locale-map.ts. A card shows
// `image` (a picture from the page, under public/) or, without one, `icon`.

export type ProjectCard = { slug: string } & ({ image: string; icon?: never } | { icon: string; image?: never });

export const projects: Array<ProjectCard> = [
  { slug: 'mandats', icon: 'tabler:briefcase' },
  { slug: 'catena', icon: 'tabler:server-2' },
  { slug: 'chocolate', image: '/images/chocolat_infini_home.jpg' },
  { slug: 'connaxio', image: '/images/boards_overview.jpg' },
  { slug: 'sbquantum-qmsat', image: '/images/qmsat_magneto.jpg' },
  { slug: 'drones', image: '/images/vamudes_artemis.jpg' },
];
