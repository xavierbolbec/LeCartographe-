// Je t'écoute : envoie le mail 1 (le repère) et, si la case d'accord est cochée,
// range la personne dans la liste Brevo « Je t'écoute » pour la relance à sept jours.
import { REP, nettoie, mail1, mailEngagement, mailAvis, phraseRappel } from '../../ecoute-reperes.js';

const XAVIER = 'xavier.bolbec@gmail.com';
// Tirage au sort 2027 : du 21 décembre 2026 au 5 janvier 2027 inclus, heure de Guadeloupe.
const tirageOuvert = (t = Date.now()) => t >= Date.UTC(2026, 11, 21, 4) && t < Date.UTC(2027, 0, 6, 4);
const NOM_LISTE = "Je t'écoute";
const ATTRIBUTS = ['ECOUTE_REPERE', 'ECOUTE_RAPPEL', 'ECOUTE_RELANCE', 'ECOUTE_DATE'];
const DUREES = ['m6', 'a1', 'a3', 'p3'];
const STADES = ['idee', 'commence', 'lance', 'plusieurs'];
const TEMPSL = ['m3', 'h35', 'h10', 'p10'];
// Anciennes valeurs (seuil de 2 h), encore possibles depuis une page gardée en cache.
const TEMPS_ANCIEN = { m2: 'm3', h5: 'h35' };
const ESSAIS = ['rien', 'entourage', 'temps', 'gratuit', 'payant', 'autre'];

let listeId = null;

async function api(cle, chemin, methode = 'GET', corps) {
  const r = await fetch('https://api.brevo.com/v3' + chemin, {
    method: methode,
    headers: { 'content-type': 'application/json', accept: 'application/json', 'api-key': cle },
    ...(corps ? { body: JSON.stringify(corps) } : {})
  });
  const texte = await r.text();
  let json = null; try { json = texte ? JSON.parse(texte) : null; } catch {}
  return { ok: r.ok, status: r.status, json, texte };
}

// Crée la liste et les attributs au premier passage, sans rien toucher s'ils existent déjà.
async function preparer(cle) {
  if (listeId) return listeId;
  for (const nom of ATTRIBUTS) await api(cle, '/contacts/attributes/normal/' + nom, 'POST', { type: 'text' });
  const listes = await api(cle, '/contacts/lists?limit=50&offset=0');
  const trouvee = (listes.json?.lists || []).find((l) => l.name === NOM_LISTE);
  if (trouvee) return (listeId = trouvee.id);
  const dossiers = await api(cle, '/contacts/folders?limit=10&offset=0');
  const dossier = dossiers.json?.folders?.[0]?.id;
  if (!dossier) throw new Error('Aucun dossier Brevo pour créer la liste');
  const creee = await api(cle, '/contacts/lists', 'POST', { name: NOM_LISTE, folderId: dossier });
  if (!creee.ok) throw new Error('Liste Brevo ' + creee.status + ' : ' + creee.texte);
  return (listeId = creee.json.id);
}

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
  const cle = process.env.BREVO_API_KEY;
  if (!cle) { console.error('BREVO_API_KEY absente'); return new Response('{}', { status: 500 }); }

  const b = await req.json().catch(() => null);
  if (!b) return new Response('{}', { status: 400 });
  if (b.site) return new Response('{}', { status: 200 }); // pot de miel : robot

  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !REP[b.blocage] || nettoie(b.probleme).length < 2) {
    return new Response('{}', { status: 400 });
  }

  const d = {
    prenom: String(b.prenom || '').trim().slice(0, 60),
    email,
    accord: b.accord === true,
    probleme: String(b.probleme).slice(0, 600),
    changement: String(b.changement || '').slice(0, 600),
    precis: String(b.precis || '').slice(0, 300),
    eng: String(b.eng || '').slice(0, 400),
    blocage: b.blocage,
    duree: DUREES.includes(b.duree) ? b.duree : '',
    essais: Array.isArray(b.essais) ? b.essais.filter((e) => ESSAIS.includes(e)) : [],
    poids: parseInt(b.poids, 10) || 0,
    stade: STADES.includes(b.stade) ? b.stade : '',
    temps: TEMPSL.includes(TEMPS_ANCIEN[b.temps] || b.temps) ? (TEMPS_ANCIEN[b.temps] || b.temps) : '',
    eng_date: /^\d{4}-\d{2}-\d{2}$/.test(String(b.eng_date || '')) ? b.eng_date : '',
    eng_heure: /^\d{2}:\d{2}$/.test(String(b.eng_heure || '')) ? b.eng_heure : '',
    eng_lieu: String(b.eng_lieu || '').slice(0, 120),
    eng_geste: String(b.eng_geste || '').slice(0, 300),
    tirage: b.tirage === true && tirageOuvert(),
    source: String(b.source || '').replace(/[^a-z0-9-]/g, '').slice(0, 20)
  };

  // Mail 1 : le repère, envoyé dès que la personne valide. Second appel, facultatif : le mail du rendez-vous.
  const rdv = b.type === 'engagement';
  if (rdv && (!d.eng || !d.eng_date)) return new Response('{}', { status: 400 });
  const envoi = await api(cle, '/smtp/email', 'POST', {
    sender: { name: 'Xavier · Le Cartographe', email: XAVIER },
    to: [{ email, ...(d.prenom ? { name: d.prenom } : {}) }],
    replyTo: { email: XAVIER, name: 'Xavier Bolbec' },
    subject: rdv ? 'Ton rendez-vous avec ton projet' : d.prenom ? `Ton premier repère, ${d.prenom}` : 'Ton premier repère',
    htmlContent: rdv ? mailEngagement(d) : mail1(d),
    tags: [rdv ? 'ecoute-rendez-vous' : 'ecoute-repere']
  });
  if (!envoi.ok) console.error((rdv ? 'Mail rendez-vous ' : 'Mail 1 ') + envoi.status + ' : ' + envoi.texte);

  // Avis à Xavier : un par réponse, après l'envoi réussi du repère (sinon la page réessaie et l'avis partirait en double).
  if (envoi.ok && !rdv) {
    for (let k = 0; k < 2; k++) {
      const avis = await api(cle, '/smtp/email', 'POST', {
        sender: { name: 'Je t’écoute · Le Cartographe', email: XAVIER },
        to: [{ email: XAVIER }],
        replyTo: { email, ...(d.prenom ? { name: d.prenom } : {}) },
        subject: `${d.tirage ? 'Tirage 2027' : 'Je t’écoute'} : ${d.prenom || email}`.replace(/[\r\n]+/g, ' '),
        htmlContent: mailAvis(d),
        tags: ['ecoute-avis']
      }).catch((e) => ({ ok: false, status: 0, texte: String(e) }));
      if (avis.ok) break;
      console.error('Avis ' + avis.status + ' : ' + avis.texte);
    }
  }

  // Liste « Je t'écoute » : seulement avec la case d'accord.
  if (d.accord) {
    try {
      const id = await preparer(cle);
      const r = REP[d.blocage];
      const contact = await api(cle, '/contacts', 'POST', {
        email,
        updateEnabled: true,
        listIds: [id],
        attributes: {
          ...(d.prenom ? { PRENOM: d.prenom } : {}),
          ECOUTE_REPERE: r.nom,
          ECOUTE_RAPPEL: phraseRappel(d),
          ECOUTE_RELANCE: r.relance,
          ECOUTE_DATE: new Date().toISOString().slice(0, 10)
        }
      });
      if (!contact.ok) console.error('Contact ' + contact.status + ' : ' + contact.texte);
    } catch (e) { console.error(String(e)); }
  }

  return new Response(JSON.stringify({ ok: envoi.ok }), { status: envoi.ok ? 200 : 502 });
};
