// Netlify lance ce script avant chaque build (voir netlify.toml, « ignore »).
// Code de sortie 0 = build annulé (pas de crédit consommé) ; 1 = build lancé.
// But : ne pas reconstruire le site quand Maria enregistre seulement des brouillons ou envoie des images.
// Au moindre doute ou erreur, on construit : mieux vaut un build de trop qu'un article publié qui n'apparaît pas.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ARTICLES = /^src\/content\/(articles|projets)\/[^/]+\.mdx?$/; // articles et projets : même case « Brouillon »
const IMAGES = /^public\/uploads\//;

// Brouillon = « draft: true » dans l'en-tête de l'article. Fichier absent (null) = pas un article publié.
export const estBrouillon = (contenu) => {
	if (contenu === null) return true;
	const entete = contenu.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	return !!entete && /^draft:\s*true\s*$/m.test(entete[1]);
};

// changements : [{ chemin, avant, apres }] avec le contenu du fichier avant/après (null s'il n'existait pas).
export const faut_il_construire = (changements) =>
	changements.length === 0 ||
	changements.some(({ chemin, avant, apres }) => {
		if (IMAGES.test(chemin)) return false;
		if (ARTICLES.test(chemin)) return !(estBrouillon(avant) && estBrouillon(apres));
		return true;
	});

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const lire = (ref, chemin) => {
	try {
		return git('show', `${ref}:${chemin}`);
	} catch {
		return null;
	}
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	const { CACHED_COMMIT_REF: avant, COMMIT_REF: apres } = process.env;
	let construire = true;
	try {
		// Premier build, ou rien à comparer : on construit.
		if (avant && apres && avant !== apres) {
			const chemins = git('diff', '--no-renames', '--name-only', avant, apres).split('\n').filter(Boolean);
			construire = faut_il_construire(chemins.map((chemin) => ({ chemin, avant: lire(avant, chemin), apres: lire(apres, chemin) })));
		}
	} catch (e) {
		console.log('Vérification impossible, on construit par sécurité :', e.message);
	}
	console.log(construire ? 'Build lancé : du contenu publié a changé.' : 'Build sauté : seulement des brouillons ou des images.');
	process.exit(construire ? 1 : 0);
}
