// Notes de bas de page écrites dans l'éditeur visuel de Pages CMS.
// L'éditeur enregistre « \[^1\] » au lieu de « [^1] » ; le moteur Markdown ne les reconnaît alors plus.
// Ici : « [^1] » dans le texte devient un appel de note, et un paragraphe qui commence par « [^1] »
// (avec ou sans deux-points) devient la note elle-même.
const REF = /\[\^([\w-]+)\]/g;
const DEF = /^\s*\[\^([\w-]+)\]\s*:?\s*/;
const sansPosition = ({ position, ...n }) => (n.children ? { ...n, children: n.children.map(sansPosition) } : n);
const estDefinition = (p, ctx) => p?.type === 'paragraph' && ctx.parent(p)?.type === 'root' && p.children[0]?.type === 'text' && DEF.test(p.children[0].value);

export const notes = {
	name: 'notes',
	paragraph(node, ctx) {
		if (!estDefinition(node, ctx)) return;
		const [premier, ...suite] = node.children;
		const m = premier.value.match(DEF);
		ctx.replaceNode(node, {
			type: 'footnoteDefinition',
			identifier: m[1].toLowerCase(),
			label: m[1],
			children: [{ type: 'paragraph', children: [{ type: 'text', value: premier.value.slice(m[0].length) }, ...suite.map(sansPosition)] }],
		});
	},
	text(node, ctx) {
		const parent = ctx.parent(node);
		// Le début d'une note est déjà pris en charge par « paragraph » : y toucher ferait perdre le paragraphe.
		if (ctx.indexOf(node) === 0 && estDefinition(parent, ctx)) return;
		if (!node.value.match(REF)) return;
		const morceaux = [];
		let fin = 0;
		for (const m of node.value.matchAll(REF)) {
			if (m.index > fin) morceaux.push({ type: 'text', value: node.value.slice(fin, m.index) });
			morceaux.push({ type: 'footnoteReference', identifier: m[1].toLowerCase(), label: m[1] });
			fin = m.index + m[0].length;
		}
		if (fin < node.value.length) morceaux.push({ type: 'text', value: node.value.slice(fin) });
		ctx.replaceNode(node, morceaux);
	},
};
