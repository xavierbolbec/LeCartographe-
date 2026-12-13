// Le Cartographe · Je t'écoute : contenus des repères et des mails.
// Source unique, lue par la page /ecoute et par la fonction netlify/functions/ecoute.mjs.
/* ---------- Contenus ---------- */
var REP={
 brouillard:{nom:"Le Brouillard",
  passe:"Si on te demandait ce que tu veux en une phrase, tu en dirais trois, et aucune ne te satisferait.",
  cause:"Tu cherches la solution avant d'avoir nommé le problème. Tant qu'il n'est pas nommé, aucune action ne paraît la bonne. Alors tu n'en fais aucune.",
  dis:"Le flou t'arrange un peu. Tant que rien n'est précis, rien ne peut échouer.",
  action:"Cette semaine, écris une seule phrase qui commence par « Ce que je veux régler, c'est » et qui finit par quelque chose qu'une autre personne pourrait constater. Pas « être plus libre » : « ne plus dépendre d'un seul revenu ».",
  rappel:"écrire une seule phrase qui commence par « Ce que je veux régler, c'est », et qui finit par quelque chose qu'on peut constater",
  ensuite:"Une phrase claire ne dit pas encore par où commencer ni dans quel ordre.",
  relance:"Si ta phrase est écrite, relis-la à voix haute. Si elle tient en une respiration, elle est claire. Sinon, coupe tout ce qui vient après la première virgule."},
 report:{nom:"Le Report",
  passe:"Tu sais ce qu'il faut faire. Tu l'as peut-être déjà dit à quelqu'un. Et tu repousses à lundi, au mois prochain, à « quand ça ira mieux ».",
  cause:"Tu ne repousses pas le projet, tu repousses le premier geste. Il est trop gros, ou il t'expose trop.",
  dis:"Tu es souvent très occupé à autre chose d'utile. C'est ce qui te permet de ne pas te sentir en faute.",
  action:"Découpe la première étape jusqu'à ce qu'elle tienne en dix minutes. Écris le jour et l'heure. Pas « cette semaine » : « mardi, 19 h ».",
  rappel:"découper la première étape jusqu'à ce qu'elle tienne en dix minutes, et l'inscrire à un jour et une heure précis",
  ensuite:"Tenir le deuxième et le troisième pas, quand l'élan du premier retombe.",
  relance:"Si tes dix minutes sont faites, cale tout de suite les dix suivantes, même jour, même heure. C'est la répétition qui fait avancer un projet, l'élan s'use."},
 carrefour:{nom:"Le Carrefour",
  passe:"Plusieurs options, toutes défendables. Tu les retournes, tu en parles, et chaque nouvel avis relance la comparaison.",
  cause:"Tu cherches l'option sans risque. Elle n'existe pas, donc la comparaison ne finit jamais.",
  dis:"Demander l'avis des autres te sert parfois à retarder la décision plus qu'à l'éclairer.",
  action:"Choisis le seul critère qui compte le plus pour toi aujourd'hui. Classe tes options avec ce critère, et lui seul. Puis fixe la date de ta décision, dans les quatorze jours.",
  rappel:"choisir un seul critère, classer tes options avec lui, et fixer la date de ta décision",
  ensuite:"Tenir ta décision quand le doute reviendra, et il reviendra.",
  relance:"Si ta date de décision approche, regarde ton critère et laisse les avis de côté. Une décision prise à la date fixée vaut mieux qu'une meilleure prise trop tard."},
 elan:{nom:"L'Élan coupé",
  passe:"Tu démarres fort, avec de l'énergie et des idées. Puis, à mi-chemin, ça s'essouffle sans que tu saches dire quand.",
  cause:"Ton projet n'a pas de fin définie. Sans ligne d'arrivée visible, l'effort perd son sens dès que la nouveauté disparaît.",
  dis:"Tu as sans doute plusieurs débuts derrière toi. Tu en parles moins volontiers que de leur lancement.",
  action:"Avant de relancer quoi que ce soit, écris ce qui voudra dire « c'est fini » : un résultat visible et une date. Puis dis-le à une personne qui te le redemandera.",
  rappel:"écrire ce qui voudra dire « c'est fini », avec un résultat visible et une date, et le dire à quelqu'un",
  ensuite:"Traverser le milieu, la partie sans nouveauté, celle où tu lâches d'habitude.",
  relance:"Si ta ligne d'arrivée est écrite, découpe le chemin en trois étapes et donne un nom à celle du milieu. On lâche moins facilement une étape qui a un nom."},
 feuvert:{nom:"Le Feu vert",
  passe:"Tu attends d'avoir assez d'argent, de temps, de compétences, ou le bon moment. Le moment recule à mesure que tu avances.",
  cause:"Une condition réelle s'est mélangée à des conditions de confort. Tu ne sais plus laquelle bloque vraiment.",
  dis:"Le « pas encore » te protège d'être jugé sur un début imparfait.",
  action:"Fais deux colonnes : ce qui manque vraiment pour commencer, ce qui manque pour que ce soit parfait. Puis choisis une action faisable avec ce que tu as déjà.",
  rappel:"faire tes deux colonnes, ce qui manque vraiment et ce qui manque pour que ce soit parfait, puis agir avec ce que tu as déjà",
  ensuite:"Commencer petit sans trouver ça ridicule, puis faire grandir.",
  relance:"Si ton action est faite avec ce que tu avais, note ce qu'elle t'a appris. Tu verras souvent que la colonne « ce qui manque vraiment » était plus courte que prévu."},
 dispersion:{nom:"La Dispersion",
  passe:"Tu avances sur plusieurs fronts à la fois. Tes journées sont pleines, et pourtant rien n'arrive au bout.",
  cause:"Pas de priorité unique. Chaque front prend un peu d'énergie, aucun n'en reçoit assez pour aboutir.",
  dis:"Dire oui à tout te donne l'impression d'avancer, et t'évite de renoncer à quelque chose.",
  action:"Choisis le front qui, une fois réglé, rendrait les autres plus simples. Mets les autres en pause, par écrit, pendant trente jours.",
  rappel:"choisir le front qui rendrait les autres plus simples, et mettre les autres en pause par écrit pendant trente jours",
  ensuite:"Tenir la pause quand un des autres fronts te rappellera.",
  relance:"Si tes autres fronts sont en pause, ne les rouvre pas. Le premier qui te rappelle est un test, rarement une urgence."}
};
var ANC={
 m6:"C'est récent. Ce n'est pas encore une habitude, et c'est le meilleur moment pour que ça n'en devienne pas une.",
 a1:"Ça dure depuis plusieurs mois. Ce n'est plus un passage, c'est en train de devenir ta façon de faire.",
 a3:"Plus d'un an. À ce stade, ce qui coûte le plus n'est plus le problème : c'est le temps qu'il te prend.",
 p3:"Plus de trois ans. Ce problème fait partie du décor. Il ne se réglera pas par la seule volonté, sinon ce serait déjà fait."};
var TENTE={
 payant:"Tu as déjà investi pour le régler. Ce n'est ni la volonté ni l'information qui manque : c'est l'application à ton cas.",
 gratuit:"Tu as lu, regardé, écouté. Ce n'est pas l'information qui te manque.",
 entourage:"Tu en as parlé autour de toi. Tes proches te veulent du bien, mais ils te connaissent trop pour te bousculer.",
 temps:"Tu as laissé le temps faire. Il n'a rien réglé, et c'est déjà une information.",
 rien:"Tu n'as encore rien tenté. Le repère ci-dessous est peut-être ton premier geste."};
var ORDRE=["payant","gratuit","entourage","temps","rien"];

function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function nettoie(s){s=String(s||"").trim().replace(/\s+/g," ");return s.replace(/[.!…\s]+$/,"");}
function tente(e){for(var i=0;i<ORDRE.length;i++){if(e.indexOf(ORDRE[i])>-1)return ORDRE[i];}return null;}
function porteChaude(d){return d.poids>=7 && (d.duree==="a3"||d.duree==="p3"||d.essais.indexOf("payant")>-1);}
/* ---------- Mails (mêmes styles en ligne que les mails déjà envoyés) ---------- */
var F_SERIF="font-family:Lora,Georgia,serif;", F_SANS="font-family:Poppins,Arial,sans-serif;";
function cadre(contenu,pied){
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0E1B2E" style="background:#0E1B2E"><tr><td align="center" style="padding:20px 8px 34px;">'+
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">'+
  '<tr><td align="center" style="padding:4px 4px 26px;text-align:center;"><div style="'+F_SERIF+'font-size:17px;font-weight:600;letter-spacing:.22em;color:#F2E6CE;">LE CARTOGRAPHE</div><div style="'+F_SANS+'font-size:12px;letter-spacing:.12em;color:#A9B8CA;padding-top:6px;">16°15′N · 61°35′W</div></td></tr>'+
  '<tr><td style="border:1px solid #C9A227;border-radius:8px;padding:4px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#13233A" style="background:#13233A;border:1px solid #4EC3E8;border-radius:5px;"><tr><td style="padding:32px 20px 30px;">'+contenu+'</td></tr></table></td></tr>'+
  '<tr><td style="padding:24px 4px 0;'+F_SERIF+'font-size:21px;line-height:1.5;color:#F2E6CE;text-align:center;">Xavier<br><span style="'+F_SANS+'font-size:14px;color:#A9B8CA;">Le Cartographe, Sainte-Anne, Guadeloupe</span></td></tr>'+
  '<tr><td align="center" style="padding:26px 0 0;'+F_SANS+'font-size:14px;letter-spacing:.15em;color:#A9B8CA;">Respire · Écoute · Agis</td></tr>'+
  '<tr><td align="center" style="padding:22px 10px 0;'+F_SANS+'font-size:12px;line-height:1.6;color:#7D8DA3;">'+pied+'</td></tr>'+
  '</table></td></tr></table>';
}
function etoile(){return '<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 18px;"><tr><td width="54" style="border-top:1px solid #C9A227;font-size:0;line-height:0;">&nbsp;</td><td style="padding:0 10px;font-family:Georgia,serif;font-size:12px;line-height:12px;color:#C9A227;">&#10022;</td><td width="54" style="border-top:1px solid #C9A227;font-size:0;line-height:0;">&nbsp;</td></tr></table>';}
function sur(t){return '<div style="'+F_SANS+'font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C9A227;padding:0 0 8px;">'+t+'</div>';}
function titreBleu(t){return '<div style="'+F_SANS+'font-size:12.5px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#4EC3E8;padding:20px 0 4px;">'+t+'</div>';}
function para(t,extra){return '<div style="'+F_SANS+'font-size:17px;line-height:1.65;color:#E8E2D4;'+(extra||'')+'">'+t+'</div>';}
function paraSerif(t,extra){return '<div style="'+F_SERIF+'font-size:18px;line-height:1.6;color:#F2E6CE;'+(extra||'')+'">'+t+'</div>';}

function mail1(d){
  var r=REP[d.blocage], t=tente(d.essais), c="";
  c+=etoile();
  c+='<div style="text-align:center">'+sur('Ton premier repère')+'<div style="'+F_SERIF+'font-weight:500;font-size:27px;line-height:1.2;color:#F2E6CE;padding-bottom:14px;">'+(d.prenom?esc(d.prenom)+',':'Bonjour,')+'</div></div>';
  c+=para("Tu as pris quatre minutes pour me dire ce qui te pèse. Voici ton repère. Garde ce mail, tu en auras besoin dans quelques jours.");
  c+='<div style="'+F_SANS+'font-size:15px;color:#A9B8CA;padding:22px 0 4px;">Tu as écrit :</div>';
  c+='<div style="'+F_SERIF+'font-style:italic;font-size:20px;line-height:1.5;color:#F2E6CE;">« '+esc(nettoie(d.probleme))+' »</div>';
  c+='<div style="border-top:1px solid rgba(201,162,39,.4);margin:26px 0 20px;font-size:0;line-height:0;">&nbsp;</div>';
  c+=sur('Ce qui bloque')+'<div style="'+F_SERIF+'font-weight:500;font-size:26px;color:#F2E6CE;padding-bottom:4px;">'+r.nom+'</div>';
  c+=titreBleu('Ce qui se passe')+para(r.passe);
  c+=titreBleu('La cause')+para(r.cause);
  c+=titreBleu('Ce que tu ne te dis pas')+para(r.dis);
  if(d.duree||t){c+='<div style="border-left:2px solid #4EC3E8;padding:2px 0 2px 16px;margin:22px 0 0;">'+(d.duree?paraSerif(ANC[d.duree]):'')+(t?paraSerif(TENTE[t],d.duree?'padding-top:10px;':''):'')+'</div>';}
  c+='<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 6px;"><tr><td style="border:1px solid #C9A227;border-radius:6px;padding:22px 18px;background:#182B45;">'+sur('Ton premier repère, cette semaine')+paraSerif(r.action,'font-size:19px;')+'</td></tr></table>';
  c+=para("Avant de fermer ce mail, ouvre ton agenda et note le moment où tu vas le faire. Un repère sans date reste une bonne intention.","padding-top:14px;");
  c+=titreBleu('Ce qui viendra ensuite')+para(r.ensuite);
  if(nettoie(d.changement))c+=paraSerif("Tu as écrit que si c'était réglé, <span style=\"color:#C9A227;font-style:italic;\">"+esc(nettoie(d.changement))+"</span>. C'est ça, ta ligne d'arrivée.","padding-top:22px;");
  if(d.accord)c+=para("Dans sept jours, je t'écris pour savoir où tu en es.","padding-top:20px;color:#A9B8CA;font-size:16px;");
  return cadre(c,"Tu reçois ce mail parce que tu as demandé ton repère sur lecartographe.netlify.app/ecoute."+(d.accord?"":"<br>Tu ne recevras rien d'autre de ma part."));
}
function mail2(d){
  var r=REP[d.blocage], c="";
  c+=etoile();
  c+='<div style="text-align:center">'+sur('Une semaine plus tard')+'<div style="'+F_SERIF+'font-weight:500;font-size:27px;line-height:1.2;color:#F2E6CE;padding-bottom:16px;">'+(d.prenom?esc(d.prenom)+',':'Bonjour,')+'</div></div>';
  c+=para("Il y a une semaine, ton premier repère était de "+r.rappel+".");
  c+='<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 6px;"><tr><td style="border:1px solid #C9A227;border-radius:6px;padding:20px 18px;background:#182B45;text-align:center;">'+
     paraSerif("Réponds à ce mail par un seul mot :","padding-bottom:12px;")+
     '<div style="'+F_SANS+'font-size:17px;font-weight:600;letter-spacing:.08em;color:#C9A227;"><span style="white-space:nowrap">FAIT</span> &nbsp;·&nbsp; <span style="white-space:nowrap">COMMENCÉ</span> &nbsp;·&nbsp; <span style="white-space:nowrap">PAS ENCORE</span></div>'+
     para("Je lis chaque réponse.","padding-top:12px;font-size:15px;color:#A9B8CA;")+'</td></tr></table>';
  c+=para("Si c'est « pas encore », pas de jugement. Dis-moi en une phrase ce qui a coincé.","padding-top:16px;");
  c+=titreBleu('Pour la suite')+para(r.relance);
  return cadre(c,"Tu reçois ce mail parce que tu as accepté de recevoir les messages du Cartographe.");
}


export { REP, ANC, TENTE, ORDRE, esc, nettoie, tente, porteChaude, mail1, mail2 };
