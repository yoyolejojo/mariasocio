import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Champs remplis dans Pages CMS : voir .pages.yml (les deux fichiers doivent rester d'accord).
const articles = defineCollection({
	loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		type: z.enum(['Vulgarisation', "Sujet d'actualité", 'Analyse']),
		themes: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
		figures: z
			.array(
				z.object({
					image: z.string(),
					alt: z.string().min(1),
					legende: z.string().optional(),
					source: z.string().optional(),
				}),
			)
			.default([]),
	}),
});

export const collections = { articles };
