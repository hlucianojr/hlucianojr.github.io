import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const insights = await getCollection('insights', ({ data }) => data.lang === 'en');
  return rss({
    title: 'Hector Luciano — Tampa Bay Small Business AI Insights',
    description:
      'Practical playbooks on OpenAI, ChatGPT Business training, system integration architecture, and AI workflow automation for small businesses.',
    site: context.site ?? 'https://hlucianojr.github.io',
    items: insights
      .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.excerpt,
        link: `/insights/${post.slug.replace(/^en\//, '')}/`,
      })),
  });
}
