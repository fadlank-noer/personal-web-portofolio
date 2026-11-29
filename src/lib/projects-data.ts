/**
 * Loader for src/data/projects/<id>.json — the per-project detail pages
 * (src/pages/projects/[id].astro).
 *
 * Lives in a module so `getStaticPaths` (hoisted to module scope by Astro)
 * and the page render scope share one implementation — frontmatter consts
 * are NOT visible inside getStaticPaths.
 */
import type { ProjectDetail } from './types/projects';

const files = import.meta.glob<{ default: ProjectDetail }>(
  '../data/projects/*.json',
  { eager: true },
);

export function getProjectDetails(): Map<string, ProjectDetail> {
  return new Map(
    Object.entries(files).map(([path, mod]) => [
      path.split('/').pop()!.replace('.json', ''),
      mod.default,
    ]),
  );
}
