import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const insights = await getCollection('insights', ({ data }) => data.lang === 'es');
  return rss({
    title: 'Hector Luciano — Perspectivas de IA y Arquitectura (ES)',
    description:
      'Artículos y guías prácticas sobre agentes de IA, OpenAI, arquitectura en la nube y automatización de flujos para empresas.',
    site: context.site ?? 'https://hlucianojr.github.io',
    items: insights
      .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.excerpt,
        link: `/es/insights/${post.slug.replace(/^es\//, '')}/`,
      })),
  });
}
