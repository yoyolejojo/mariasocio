// Lancer avec : npm test
import assert from 'node:assert';
import { markdownToHtml } from 'satteri';
import { notes } from './notes.mjs';

const html = (s) => markdownToHtml(s, { mdastPlugins: [notes], features: { gfm: { footnotes: {} } } }).html;
const cas = {
	'crochets protégés par Pages CMS, sans deux-points': 'Texte\\[^1\\] suite.\n\n\\[^1\\] juste une *note*\n',
	'crochets protégés, avec deux-points': 'Texte\\[^1\\].\n\n\\[^1\\]: une note\n',
	'syntaxe Markdown normale': 'Texte[^1].\n\n[^1]: une note\n',
	'deux notes': 'Un\\[^1\\] deux\\[^2\\].\n\n\\[^1\\] premier\n\n\\[^2\\] second\n',
};
for (const [nom, src] of Object.entries(cas)) {
	const h = html(src);
	assert.ok(h.includes('data-footnote-ref') && !h.includes('[^'), `${nom}\n${h}`);
	console.log('ok -', nom);
}
const h = html(cas['crochets protégés par Pages CMS, sans deux-points']);
assert.ok(h.includes('<em>note</em>') && h.includes('juste une'), 'texte ou mise en forme de la note perdus');
console.log('ok - texte et mise en forme de la note gardés');
