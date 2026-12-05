import { getCollection } from 'astro:content';

// Brouillons visibles seulement en local (astro dev).
const visibles = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

// Articles du plus récent au plus ancien.
export const getArticles = async () =>
	(await getCollection('articles', visibles)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

// shortcut: projets triés par le texte de « Année ou période » (2025 avant 2023–2024) ; ajouter un champ d'ordre si elle veut choisir l'ordre à la main.
export const getProjets = async () =>
	(await getCollection('projets', visibles)).sort((a, b) => (b.data.annee ?? '').localeCompare(a.data.annee ?? ''));

// ~230 mots par minute pour un texte argumenté
export const minutesDeLecture = (texte = '') => Math.max(1, Math.round(texte.split(/\s+/).length / 230));
