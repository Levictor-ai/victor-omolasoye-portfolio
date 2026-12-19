import type { ProjectData } from '@/types/project';

export const brandDisciplines = [
  'Brand Identity',
  'Logo Design',
  'Packaging',
  'Campaign Design',
  'Visual Identity',
  'Illustration',
] as const;

export type BrandDiscipline = (typeof brandDisciplines)[number];

interface BrandProjectMeta {
  disciplines: BrandDiscipline[];
  /** Tailwind aspect-ratio class used for the gallery thumbnail. */
  aspect: string;
  /** Attribute shown on the year line in the hover caption. */
  yearLabel: string;
}

/**
 * Curatorial metadata for the Brand Design gallery. Kept in code so the
 * project JSON files stay untouched; every entry maps to an existing project.
 */
export const brandProjectMeta: Record<string, BrandProjectMeta> = {
  gabstick: {
    disciplines: ['Brand Identity', 'Logo Design', 'Visual Identity'],
    aspect: 'aspect-[4/3]',
    yearLabel: '2026',
  },
  hevaura: {
    disciplines: ['Brand Identity', 'Packaging', 'Visual Identity'],
    aspect: 'aspect-[4/5]',
    yearLabel: '2025',
  },
  bunkie: {
    disciplines: ['Brand Identity', 'Visual Identity'],
    aspect: 'aspect-[5/4]',
    yearLabel: '2024',
  },
  semafad: {
    disciplines: ['Brand Identity', 'Visual Identity'],
    aspect: 'aspect-[3/4]',
    yearLabel: '2026',
  },
  fluxo: {
    disciplines: ['Brand Identity', 'Logo Design', 'Visual Identity'],
    aspect: 'aspect-[16/11]',
    yearLabel: '2025',
  },
  'smartvendor-store': {
    disciplines: ['Campaign Design', 'Visual Identity'],
    aspect: 'aspect-square',
    yearLabel: '2026',
  },
  'frentoken-social': {
    disciplines: ['Campaign Design'],
    aspect: 'aspect-[4/5]',
    yearLabel: '2026',
  },
  illustration: {
    disciplines: ['Illustration'],
    aspect: 'aspect-[7/5]',
    yearLabel: '2026',
  },
  florryss: {
    disciplines: ['Brand Identity'],
    aspect: 'aspect-[4/3]',
    yearLabel: 'Coming soon',
  },
};

const defaultBrandMeta: BrandProjectMeta = {
  disciplines: ['Brand Identity'],
  aspect: 'aspect-[4/3]',
  yearLabel: '',
};

export function getBrandProjectMeta(slug: string): BrandProjectMeta {
  return brandProjectMeta[slug] ?? defaultBrandMeta;
}

/** Curated order so the gallery reads as a composed page, not a date list. */
export const brandGalleryOrder = [
  'gabstick',
  'hevaura',
  'bunkie',
  'semafad',
  'fluxo',
  'smartvendor-store',
  'frentoken-social',
  'illustration',
  'florryss',
];

export function sortBrandGallery(projects: ProjectData[]): ProjectData[] {
  const order = new Map(brandGalleryOrder.map((slug, index) => [slug, index]));
  return [...projects].sort((a, b) => {
    const ai = order.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const bi = order.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return ai - bi;
  });
}

/** Narrative order for Product Design case studies. */
export const productOrder = [
  'moovabletech',
  'zanga',
  'stride',
  'hapnin',
  'payvo',
  'veyra',
  'illustration',
];

export function sortProductCases(projects: ProjectData[]): ProjectData[] {
  const order = new Map(productOrder.map((slug, index) => [slug, index]));
  return [...projects].sort((a, b) => {
    const ai = order.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const bi = order.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return ai - bi;
  });
}

export function isUpcomingProject(project: ProjectData): boolean {
  return !project.period || project.subtitle === 'Project Coming Soon';
}

/** Extra project imagery used beside the Brand Design cover in case rows. */
export function getSupportingImages(project: ProjectData, limit = 3) {
  return project.images
    .filter((image) => image.src && image.src !== project.coverImage)
    .slice(0, limit);
}

export function categoryLabel(category: ProjectData['category']): string {
  switch (category) {
    case 'brand':
      return 'Brand Design';
    case 'product':
      return 'Product Design';
    case 'engineering':
      return 'Engineering';
  }
}

/** Landing route for a project based on its primary category. */
export function sectionHrefForProject(project: ProjectData): string {
  if (project.category === 'brand') return '/brand';
  if (project.category === 'product') return '/product';
  return '/projects';
}

export function sectionLabelForProject(project: ProjectData): string {
  if (project.category === 'brand') return 'Brand Design';
  if (project.category === 'product') return 'Product Design';
  return 'All Work';
}
