/**
 * /og/<project>.jpg - each project's link-preview image, cut from its finished
 * map (the wide print image, else the square thumbnail).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { cardSource, projectCard } from '../../og';
import { hasPage } from '../../projects';

// Challenge drafts included: a draft shared by link should still preview with its map,
// once the map is there (see cardSource).
export async function getStaticPaths() {
  const projects = await getCollection('projects', (project) => hasPage(project) && Boolean(cardSource(project.data)));
  return projects.map((project) => ({
    params: { slug: project.id },
    props: { source: cardSource(project.data)! },
  }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await projectCard(props.source as string)), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
