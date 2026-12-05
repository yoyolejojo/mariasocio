// Remplace un paragraphe qui contient seulement « [Figure N] » par la N-ième figure
// du champ « figures » de l'article (image + texte alternatif + légende + source saisis dans Pages CMS).
// Plugin pour Sätteri, le moteur Markdown par défaut d'Astro 7.
const esc = (s = '') =>
	String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const figures = ({ fileURL }) => ({
	name: 'figures',
	paragraph(node, ctx) {
		const m = ctx.textContent(node).trim().match(/^\[figure\s+(\d+)\]$/i);
		if (!m) return;
		const list = ctx.data.astro?.frontmatter?.figures ?? [];
		const n = Number(m[1]);
		const f = list[n - 1];
		// Échec du build plutôt qu'une page publiée avec un trou : Netlify garde alors la version précédente.
		if (!f) throw new Error(`${fileURL?.pathname ?? 'article'} : « [Figure ${n}] » mais il n'y a que ${list.length} figure(s).`);
		const source = f.source ? `<span class="source">Source : ${esc(f.source)}</span>` : '';
		// shortcut: images servies telles quelles depuis public/uploads, sans redimensionnement ; passer par astro:assets si les pages pèsent trop sur mobile.
		ctx.replaceNode(node, {
			type: 'html',
			value: `<figure><img src="${esc(f.image)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"><figcaption><b>Figure ${n}.</b> ${esc(f.legende)}${source}</figcaption></figure>`,
		});
	},
});
