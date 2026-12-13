/**
 * Schemas for the Projects pages.
 * - src/data/projects.json      → ProjectListItem[] (list page, src/pages/projects.astro)
 * - src/data/projects/<id>.json → ProjectDetail      (desc page, src/pages/projects/[id].astro)
 * Asset constraints: .brain-node/rules/data-constraints.md
 */
export interface ProjectListItem {
  id: string;
  title: string;
  oneLineDesc: string;
  /** 1:1 app icon path (constraints: .brain-node/rules/data-constraints.md). */
  appIcon: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectDetail {
  name: string;
  oneLineDesc: string;
  /** Dynamic buttons — grow sideways as links are added. */
  links: ProjectLink[];
  /** Desc carousel media — images or videos, multiple allowed
   *  (constraints: .brain-node/rules/data-constraints.md). */
  screenshots: string[];
  /** Markdown string rendered with `marked` at build time. */
  descriptionMarkdown: string;
  tags: string[];
}
