/**
 * PORTFOLIO
 * To add a project, add an object to this list and put its image in
 * /public/images. The Work page, filters, homepage and case-study page are
 * generated from it. `outcomes` stays empty until you have real, approved
 * figures: the site then says so instead of inventing results.
 */
export const projectCategories = ["Branding", "Web & Technology", "Digital Marketing"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string; client: string; sector: string; title: string; summary: string;
  categories: ProjectCategory[]; services: string[];
  image: string; imageAlt: string;
  /** Marks invented demonstration work. Remove on real projects. */
  sample: boolean; featured?: boolean;
  challenge: string; strategy: string; solution: string; execution: string[];
  outcomes: { value: string; label: string }[];
  /** What success would be measured by. Shown while there are no outcomes. */
  measures: string[];
};

/** Empty until there is approved client work. While it is empty the Work page and its menu links stay hidden. */
export const projects: Project[] = [];
export const hasWork = projects.length > 0;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
