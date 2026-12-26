// Suivi anonyme de « Je t'écoute » : jusqu'à quelle question les gens vont.
// Une ligne vide par étape atteinte (jour / étape / numéro au hasard). Ni réponse, ni mail, ni adresse IP, ni cookie, ni identifiant de visiteur.
// POST { etape } : enregistre. GET ?cle=... : affiche le tableau (seule l'empreinte de la clé est ici, le dépôt est public).
import { getStore } from '@netlify/blobs';
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

const EMPREINTE = '24680a1af5b59ab5d3241766ed3ac3693c61789db1656a31a0d23cef4b1ca748';
export const ETAPES = [
  ['e0', 'Page ouverte (où en est ton projet)'], ['e1', 'Ce qui se passe le plus souvent'], ['e2', 'Depuis combien de temps'],
  ['e3', 'Temps par semaine'], ['e4', 'Importance de 1 à 10'], ['e5', 'Déjà essayé'], ['e6', 'Le projet, avec tes mots'],
  ['e7', 'Précise en quelques mots'], ['e8', 'Dans 30 jours'], ['e9', 'Mail et 18 ans'], ['repere', 'Repère affiché']
];
const EN_PLUS = [['refus', 'Bouton touché sans mail valide ou sans la case 18 ans'], ['engage', 'A touché « Je m’engage »'], ['appel', 'A touché « Je réserve mon appel offert »']];
const CONNUES = new Set([...ETAPES, ...EN_PLUS].map((e) => e[0]));
const jourGuadeloupe = (t) => new Date(t - 4 * 3600e3).toISOString().slice(0, 10);
const bonneCle = (c) => timingSafeEqual(createHash('sha256').update(String(c || '')).digest(), Buffer.from(EMPREINTE, 'hex'));

export function page(comptes, depuis, periode) {
  const n = (e) => comptes[e] || 0, max = Math.max(1, ...ETAPES.map(([e]) => n(e)));
  let perte = null;
  ETAPES.forEach(([e, nom], k) => { if (k < ETAPES.length - 1) { const p = n(e) - n(ETAPES[k + 1][0]); if (p > 0 && (!perte || p > perte.p)) perte = { p, nom }; } });
  const lien = (q, t) => `<a href="${q}"${periode === t[0] ? ' class="ici"' : ''}>${t[1]}</a>`;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><title>Suivi Je t’écoute</title><style>
body{margin:0;background:#0E1B2E;color:#E8E2D4;font:17px/1.5 Poppins,system-ui,sans-serif}main{max-width:620px;margin:auto;padding:24px 18px 60px}h1{font:600 28px/1.2 Lora,Georgia,serif;color:#F2E6CE;margin:0 0 6px}
p{margin:0 0 16px;color:#A9B8CA}nav{display:flex;gap:10px;margin:0 0 22px}nav a{color:#F2E6CE;border:1px solid #8496AC;border-radius:10px;padding:10px 14px;text-decoration:none}nav .ici{background:#C9A227;color:#0E1B2E;border-color:#C9A227}
.l{margin:0 0 14px}.t{display:flex;justify-content:space-between;gap:12px}.t b{color:#F2E6CE}.b{height:8px;border-radius:8px;background:rgba(242,230,206,.12);margin-top:5px;overflow:hidden}.b i{display:block;height:100%;background:#C9A227}
.cle{border:1px solid #C9A227;border-radius:10px;padding:16px;color:#F2E6CE;margin:0 0 24px}h2{font:600 21px Lora,Georgia,serif;color:#F2E6CE;margin:30px 0 14px}</style></head><body><main>
<h1>Où les gens s’arrêtent</h1><p>« Je t’écoute », nombre de visites arrivées à chaque écran${depuis ? ', depuis le ' + depuis.split('-').reverse().join('/') : ''}.</p>
<nav>${lien('?cle=@&jours=1', ['1', 'Aujourd’hui'])}${lien('?cle=@&jours=7', ['7', '7 jours'])}${lien('?cle=@', ['0', 'Tout'])}</nav>
${n('e0') === 0 ? '<div class="cle">Aucune visite enregistrée sur cette période.</div>' : perte ? `<div class="cle">Plus grosse perte : ${perte.p} sur l’écran « ${perte.nom} ».</div>` : ''}
${ETAPES.map(([e, nom]) => `<div class="l"><div class="t"><span>${nom}</span><b>${n(e)}</b></div><div class="b"><i style="width:${Math.round(n(e) / max * 100)}%"></i></div></div>`).join('')}
<h2>En plus</h2>${EN_PLUS.map(([e, nom]) => `<div class="l t"><span>${nom}</span><b>${n(e)}</b></div>`).join('')}
</main></body></html>`;
}

export default async (req) => {
  if (req.method === 'POST') {
    const b = await req.json().catch(() => null);
    if (!b || !CONNUES.has(b.etape)) return new Response(null, { status: 400 });
    try { await getStore('suivi-ecoute').set(`${jourGuadeloupe(Date.now())}/${b.etape}/${randomUUID()}`, '1'); }
    catch (e) { console.error('Suivi : ' + e); return new Response(null, { status: 500 }); }
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'GET') return new Response(null, { status: 405 });
  const u = new URL(req.url), cle = u.searchParams.get('cle');
  if (!bonneCle(cle)) return new Response('Page privée', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const jours = { 1: 1, 7: 7 }[u.searchParams.get('jours')] || 0;
  const debut = jours ? jourGuadeloupe(Date.now() - (jours - 1) * 864e5) : '';
  const comptes = {}; let premier = '';
  const { blobs } = await getStore('suivi-ecoute').list();
  for (const { key } of blobs) {
    const [jour, etape] = key.split('/');
    if (jour < debut) continue;
    comptes[etape] = (comptes[etape] || 0) + 1;
    if (!premier || jour < premier) premier = jour;
  }
  return new Response(page(comptes, premier, String(jours)).replaceAll('cle=@', 'cle=' + encodeURIComponent(cle)), {
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' }
  });
};
