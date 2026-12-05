// @ts-check

import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { figures } from './src/lib/figures.mjs';
import { notes } from './src/lib/notes.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://mariamolnar.netlify.app', // à changer si elle prend un nom de domaine
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: satteri({
			mdastPlugins: [notes, figures],
			features: {
				gfm: {
					footnotes: {
						label: 'Notes et références',
						backLabel: "Retour à l'appel de note {reference}",
					},
				},
			},
		}),
	},
	// Polices téléchargées au build et servies par le site lui-même (pas d'appel à Google chez le lecteur).
	fonts: [
		{ provider: fontProviders.google(), name: 'Gloock', cssVariable: '--font-titre', weights: [400], fallbacks: ['serif'] },
		{ provider: fontProviders.google(), name: 'Source Serif 4', cssVariable: '--font-texte', weights: [400, 600], styles: ['normal', 'italic'], fallbacks: ['serif'] },
		{ provider: fontProviders.google(), name: 'Hanken Grotesk', cssVariable: '--font-ui', weights: [400, 500, 700], fallbacks: ['sans-serif'] },
	],
});
