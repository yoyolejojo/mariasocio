import { getCollection } from 'astro:content';

// Articles visibles, du plus récent au plus ancien. Les brouillons ne sont visibles qu'en local (astro dev).
export const getArticles = async () =>
	(await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
