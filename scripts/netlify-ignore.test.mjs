import assert from 'node:assert';
import { faut_il_construire as build } from './netlify-ignore.mjs';

const art = (draft) => `---\ntitle: "x"\ndescription: y\ntype: Analyse\npubDate: 2026-12-05\n${draft === undefined ? '' : `draft: ${draft}\n`}---\n\nTexte\n`;
const A = 'src/content/articles/2026-12-05-x.md';
const cas = [
	['nouveau brouillon', [{ chemin: A, avant: null, apres: art(true) }], false],
	['brouillon modifié', [{ chemin: A, avant: art(true), apres: art(true) }], false],
	['brouillon supprimé', [{ chemin: A, avant: art(true), apres: null }], false],
	['image envoyée seule', [{ chemin: 'public/uploads/x.png', avant: null, apres: 'png' }], false],
	['brouillon + image', [{ chemin: A, avant: null, apres: art(true) }, { chemin: 'public/uploads/x.png', avant: null, apres: 'png' }], false],
	['brouillon publié', [{ chemin: A, avant: art(true), apres: art(false) }], true],
	['article publié modifié', [{ chemin: A, avant: art(false), apres: art(false) }], true],
	['article publié repassé en brouillon', [{ chemin: A, avant: art(false), apres: art(true) }], true],
	['article publié supprimé', [{ chemin: A, avant: art(false), apres: null }], true],
	['article sans case brouillon = publié', [{ chemin: A, avant: null, apres: art() }], true],
	['code modifié', [{ chemin: 'src/pages/index.astro', avant: 'a', apres: 'b' }], true],
	['config CMS modifiée', [{ chemin: '.pages.yml', avant: 'a', apres: 'b' }], true],
	['« draft: true » dans le texte, pas l\'en-tête', [{ chemin: A, avant: null, apres: art(false) + '\ndraft: true\n' }], true],
	['aucun changement', [], true],
	['nouveau projet en brouillon', [{ chemin: 'src/content/projets/x.md', avant: null, apres: art(true) }], false],
	['projet publié', [{ chemin: 'src/content/projets/x.md', avant: art(true), apres: art(false) }], true],
];
for (const [nom, changements, attendu] of cas) {
	assert.strictEqual(build(changements), attendu, nom);
	console.log('ok -', nom, '→', attendu ? 'build' : 'sauté');
}
