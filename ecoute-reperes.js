// Le Cartographe · Je t'écoute : contenus des repères et des mails (v3 : centré sur le projet, stade, temps disponible, piège de la semaine).
// Source unique, lue par la page /ecoute et par la fonction netlify/functions/ecoute.mjs.
/* ---------- Contenus ---------- */
var REP={
 brouillard:{nom:"Le Brouillard",
  passe:"Si on te demandait ce que tu veux en une phrase, tu en dirais trois, et aucune ne te satisferait.",
  cause:"Tu cherches la solution avant d'avoir nommé le problème. Tant qu'il n'est pas nommé, aucune action ne paraît la bonne. Alors tu n'en fais aucune.",
  dis:"Le flou t'arrange un peu. Tant que rien n'est précis, rien ne peut échouer.",
  action:"Cette semaine, écris ton projet en une seule phrase : ce que tu proposes, à qui, et ce qu'une autre personne pourra constater quand ce sera lancé. Pas « lancer un truc à moi » : « vendre mes gâteaux sur commande à dix personnes de mon quartier ».",
  rappel:"écrire ton projet en une seule phrase : ce que tu proposes, à qui, et ce qu'on pourra constater",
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
  passe:"Tu démarres fort, avec de l'envie et des idées. Puis, à mi-chemin, ça s'essouffle sans que tu saches dire quand.",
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
  cause:"Pas de priorité unique. Chaque front prend un peu de ton temps, aucun n'en reçoit assez pour aboutir.",
  dis:"Dire oui à tout te donne l'impression d'avancer, et t'évite de renoncer à quelque chose.",
  action:"Choisis le front qui, une fois réglé, rendrait les autres plus simples. Mets les autres en pause, par écrit, pendant trente jours.",
  rappel:"choisir le front qui rendrait les autres plus simples, et mettre les autres en pause par écrit pendant trente jours",
  ensuite:"Tenir la pause quand un des autres fronts te rappellera.",
  relance:"Si tes autres fronts sont en pause, ne les rouvre pas. Le premier qui te rappelle est un test, rarement une urgence."}
};
var PLUS={
 brouillard:{piege:"Chercher la phrase parfaite. Une phrase vraie et imparfaite vaut mieux qu'une belle phrase vague : arrête-toi à la troisième version.",q:"Qu'est-ce qui reste le plus flou : ce que tu proposes, à qui, ou comment ?",ph:"Je ne sais pas à qui ça s'adresse…",
  act:function(x){return (x?"Tu as écrit que le flou porte sur « "+x+" ». ":"")+"Prends dix minutes pour écrire ton projet en une seule phrase : ce que tu proposes, à qui, et ce qu'une autre personne pourra constater quand ce sera lancé. Pas « lancer un truc à moi » : « vendre mes gâteaux sur commande à dix personnes de mon quartier ».";},
  geste:function(x){return "écrire mon projet en une phrase qu'on peut constater";},
  signe:"C'est réussi si ta phrase tient en une respiration et qu'un proche, en la lisant, saurait dire ce que tu proposes et à qui.",
  dis:"Peut-être que le flou t'arrange un peu : tant que rien n'est précis, rien ne peut échouer."},
 report:{piege:"Remplacer les dix minutes par de la préparation : « je vais d'abord me renseigner ». Se renseigner n'est pas commencer.",q:"Quel est le geste précis que tu repousses ?",ph:"Appeler la banque, écrire ma page de présentation…",
  act:function(x){return "Découpe "+(x?"« "+x+" »":"ce que tu repousses")+" jusqu'à ce que la première étape tienne en dix minutes. Pas « m'y mettre » : « ouvrir le document et écrire le titre ».";},
  geste:function(x){return "dix premières minutes sur "+(x?x:"ma première étape");},
  signe:"C'est réussi si, à l'heure prévue, les dix minutes sont faites, même mal faites.",
  dis:"Peut-être que tu es souvent occupé à autre chose d'utile, et que c'est ce qui t'évite de te sentir en faute."},
 carrefour:{piege:"Ajouter une option ou demander un avis de plus pendant la semaine. Jusqu'à ta date de décision, la liste est fermée.",q:"Entre quelles options hésites-tu ?",ph:"Rester salarié ou me lancer, ce local ou celui-là…",
  act:function(x){return (x?"Entre « "+x+" », c":"C")+"hoisis le seul critère qui compte le plus pour toi aujourd'hui. Classe tes options avec ce critère, et lui seul. Puis fixe la date de ta décision, dans les quatorze jours.";},
  geste:function(x){return "choisir mon critère et classer mes options";},
  signe:"C'est réussi si, à la date fixée, tu as annoncé ton choix à quelqu'un.",
  dis:"Peut-être que demander l'avis des autres te sert parfois à retarder la décision plus qu'à l'éclairer."},
 elan:{piege:"Relancer tout de suite avec l'élan du début. Sans ligne d'arrivée écrite, tu t'arrêteras au même endroit que la dernière fois.",q:"Qu'est-ce que tu as commencé, puis lâché en route ?",ph:"Ma chaîne vidéo, ma formation, mon site…",
  act:function(x){return "Avant de relancer "+(x?"« "+x+" »":"quoi que ce soit")+", écris ce qui voudra dire « c'est fini » : un résultat visible et une date. Puis dis-le à une personne qui te le redemandera.";},
  geste:function(x){return "écrire ma ligne d'arrivée et la dire à quelqu'un";},
  signe:"C'est réussi si quelqu'un d'autre que toi connaît ta ligne d'arrivée et sa date.",
  dis:"Peut-être que tu as plusieurs débuts derrière toi, et que tu en parles moins volontiers que de leur lancement."},
 feuvert:{piege:"Ranger une condition de confort dans la colonne « vraiment ». Pour chaque ligne, demande-toi si quelqu'un a déjà commencé sans ça.",q:"Qu'est-ce qui te manque, selon toi, pour commencer ?",ph:"De l'argent, du temps, une compétence…",
  act:function(x){return (x?"Tu as écrit qu'il te manque « "+x+" ». ":"")+"Fais deux colonnes : ce qui manque vraiment pour commencer, ce qui manque pour que ce soit parfait. Puis choisis un geste de trente minutes faisable avec ce que tu as déjà : un appel, une recherche, un brouillon.";},
  geste:function(x){return "faire mes deux colonnes et un premier geste de trente minutes";},
  signe:"C'est réussi si tu as fait un geste concret sans attendre ce qui te manque.",
  dis:"Peut-être que le « pas encore » te protège d'être jugé sur un début imparfait."},
 dispersion:{piege:"Mettre les autres fronts en pause dans ta tête seulement. Une pause qui n'est pas écrite n'est pas une pause.",q:"Sur quels fronts avances-tu en ce moment ?",ph:"Mon travail, un projet, une formation…",
  act:function(x){return "Parmi "+(x?"« "+x+" »":"tes fronts")+", choisis celui qui, une fois réglé, rendrait les autres plus simples. Écris les autres sur une feuille avec leur date de reprise, dans trente jours.";},
  geste:function(x){return "choisir mon front prioritaire et mettre les autres en pause";},
  signe:"C'est réussi si, pendant trente jours, tu n'as avancé que sur ce front.",
  dis:"Peut-être que dire oui à tout te donne l'impression d'avancer, et t'évite de renoncer à quelque chose."}
};
var STADE={
 idee:"Ton projet n'existe encore que dans ta tête. Tant qu'aucune autre personne ne l'a vu, tu ne sais pas s'il intéresse quelqu'un : ton premier pas sert à le faire sortir.",
 commence:"Tu as déjà travaillé dessus, mais rien ne se voit encore de l'extérieur. Le risque à ce stade : peaufiner longtemps ce que personne n'a encore vu.",
 lance:"Ton projet existe, mais il ne décolle pas. Souvent, il lui manque une proposition claire, montrée à assez de personnes.",
 plusieurs:"Tu as plusieurs idées et tu n'as pas encore choisi. Tant que le choix n'est pas fait, chacune avance un peu et aucune n'arrive au bout."};
var TEMPS={
 m3:"Moins de 3 heures par semaine : c'est peu pour lancer un projet, mais assez pour un premier pas. Garde ton repère petit, et protège ton créneau comme un rendez-vous.",
 h35:"De 3 à 5 heures par semaine : de quoi faire avancer un projet pour de bon, à condition de les mettre sur une seule priorité.",
 h10:"De 5 à 10 heures par semaine : c'est un vrai rythme. Le risque, c'est de le remplir d'actions que personne ne voit.",
 p10:"Plus de 10 heures par semaine : tu as le temps. Ce qui manque le plus souvent, c'est l'ordre des actions."};
var JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
function deux(n){return (n<10?"0":"")+n;}
function optionsJours(){var o="",d=new Date();for(var i=0;i<8;i++){var t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);var val=JOURS[t.getDay()]+" "+t.getDate()+" "+MOIS[t.getMonth()];var iso=t.getFullYear()+"-"+deux(t.getMonth()+1)+"-"+deux(t.getDate());var lib=i<2?(i?"Demain, ":"Aujourd'hui, ")+t.getDate()+" "+MOIS[t.getMonth()]:val;o+='<option value="'+val+'" data-iso="'+iso+'">'+lib+'</option>';}return o;}
/* ---------- Agenda : l'engagement devient un vrai rendez-vous, à l'heure locale de la personne ---------- */
// d.eng_date "AAAA-MM-JJ", d.eng_heure "HH:MM", d.eng_lieu, d.eng_geste. Durée : 30 minutes. Rappel : 15 minutes avant.
function bornesAgenda(d){
  var j=String(d.eng_date||"").replace(/-/g,""), h=String(d.eng_heure||"19:00").split(":"), hh=parseInt(h[0],10)||19, mm=parseInt(h[1],10)||0;
  var t=new Date(2000,0,1,hh,mm+30), fin=t.getDate()>1;
  var jf=j; if(fin){var x=new Date(parseInt(j.slice(0,4),10),parseInt(j.slice(4,6),10)-1,parseInt(j.slice(6,8),10)+1);jf=x.getFullYear()+deux(x.getMonth()+1)+deux(x.getDate());}
  return {debut:j+"T"+deux(hh)+deux(mm)+"00", fin:jf+"T"+deux(t.getHours())+deux(t.getMinutes())+"00"};
}
function texteAgenda(d){return "Mon premier pas : "+(d.eng_geste||"")+".\n\n"+PLUS[d.blocage].signe+"\n\nLe Cartographe · lecartographe.netlify.app";}
function lienAgenda(d){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(d.eng_date||"")))return "";
  var b=bornesAgenda(d);
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Mon premier pas · Le Cartographe")+"&dates="+b.debut+"/"+b.fin+"&details="+encodeURIComponent(texteAgenda(d))+(d.eng_lieu?"&location="+encodeURIComponent(d.eng_lieu):"");
}
var ANC={
 m6:"Ton idée est récente. C'est le meilleur moment pour agir, avant qu'elle devienne un « un jour ».",
 a1:"Tu y penses depuis plusieurs mois. Chaque mois qui passe rend ton projet un peu plus facile à repousser.",
 a3:"Plus d'un an. À ce stade, ce qui te coûte le plus, c'est le temps qui passe sans que ton projet existe.",
 p3:"Plus de trois ans. Ton projet fait partie du décor. La volonté seule ne suffira pas, sinon il serait déjà lancé."};
var TENTE={
 payant:"Tu as déjà investi pour avancer. Ce n'est ni la volonté ni l'information qui manque : c'est l'application à ton cas.",
 gratuit:"Tu as lu, regardé, écouté. Ce n'est pas l'information qui te manque.",
 entourage:"Tu en as parlé autour de toi. Tes proches te veulent du bien, mais ils te connaissent trop pour te bousculer.",
 temps:"Tu as attendu le bon moment. Il n'est pas venu tout seul, et c'est déjà une information.",
 rien:"Tu n'as encore rien tenté : ton pas de cette semaine sera donc le premier."};
// Projet déjà lancé : l'ancienneté se dit autrement, sinon elle contredit « Ton projet existe ».
var ANC_LANCE={
 m6:"Tu y penses depuis peu, et il est déjà lancé. C'est le bon moment pour ajuster, pendant que tout est encore facile à changer.",
 a1:"Tu y penses depuis plusieurs mois. C'est assez pour repérer ce qui a marché, même un peu, et repartir de là.",
 a3:"Plus d'un an que tu y penses. Ce qui te coûterait le plus maintenant, c'est de continuer pareil en espérant un autre résultat.",
 p3:"Plus de trois ans que tu y penses, et il existe : tu es allé plus loin qu'une idée. C'est sans doute la façon de faire qui est à changer, plus que l'effort."};
// « Rien pour l'instant » alors que le projet est commencé ou lancé : rien tenté pour débloquer la suite, pas « rien fait ».
var RIEN_AVANCE="Tu as déjà fait une partie du chemin, mais tu n'as encore rien essayé pour débloquer la suite. Ton premier pas sert à ça.";
// Phrases de « Là où tu en es », accordées entre elles. Lues par la page et par le mail.
function situation(d){
  var t=tente(d.essais||[]), avance=d.stade==="commence"||d.stade==="lance";
  return [d.stade&&STADE[d.stade], d.duree&&(d.stade==="lance"?ANC_LANCE:ANC)[d.duree],
    t&&(t==="rien"&&avance?RIEN_AVANCE:TENTE[t]), d.temps&&TEMPS[d.temps]].filter(Boolean);
}
// Un projet déjà lancé n'a plus à « commencer ».
function accorde(s,d){
  if(d.stade!=="lance")return s;
  return s.replace("ce qui manque vraiment pour commencer","ce qui manque vraiment pour avancer").replace("quand ce sera lancé","quand ça marchera")
    .replace("Commencer petit sans trouver ça ridicule","Avancer par petites étapes sans trouver ça ridicule").replace("si quelqu'un a déjà commencé sans ça","si quelqu'un a déjà avancé sans ça");
}
var ORDRE=["payant","gratuit","entourage","temps","rien"];

// Apostrophes typographiques dans tout texte affiché (entre deux lettres seulement, le code n'est pas touché).
function typo(s){return String(s).replace(/([A-Za-zÀ-ÿ])'(?=[A-Za-zÀ-ÿ])/g,"$1\u2019");}
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function nettoie(s){s=String(s||"").trim().replace(/\s+/g," ");return s.replace(/[.!…\s]+$/,"");}
function tente(e){for(var i=0;i<ORDRE.length;i++){if(e.indexOf(ORDRE[i])>-1)return ORDRE[i];}return null;}
function porteChaude(d){return d.poids>=7 && d.temps!=="m3" && (d.duree==="a3"||d.duree==="p3"||d.essais.indexOf("payant")>-1||d.stade==="commence"||d.stade==="lance");}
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
  var r=REP[d.blocage], c="";
  c+=etoile();
  c+='<div style="text-align:center">'+sur('Ton premier repère')+'<div style="'+F_SERIF+'font-weight:500;font-size:27px;line-height:1.2;color:#F2E6CE;padding-bottom:14px;">'+(d.prenom?esc(d.prenom)+',':'Bonjour,')+'</div></div>';
  c+=para("Tu as pris deux minutes pour me parler de ton projet. Voici ton repère. Garde ce mail, tu en auras besoin dans quelques jours.");
  c+='<div style="'+F_SANS+'font-size:15px;color:#A9B8CA;padding:22px 0 4px;">Ton projet :</div>';
  c+='<div style="'+F_SERIF+'font-style:italic;font-size:20px;line-height:1.5;color:#F2E6CE;">« '+esc(nettoie(d.probleme))+' »</div>';
  c+='<div style="border-top:1px solid rgba(201,162,39,.4);margin:26px 0 20px;font-size:0;line-height:0;">&nbsp;</div>';
  c+=sur('Ce qui bloque')+'<div style="'+F_SERIF+'font-weight:500;font-size:26px;color:#F2E6CE;padding-bottom:4px;">'+r.nom+'</div>';
  c+=titreBleu('Ce qui se passe')+para(r.passe);
  c+=titreBleu('La cause')+para(r.cause);
  var P=PLUS[d.blocage], x=esc(nettoie(d.precis));
  c+=titreBleu('Une hypothèse, à toi de voir')+para(P.dis+" Si ce n'est pas ton cas, ignore cette ligne.");
  var lignes=situation(d);
  if(lignes.length){c+='<div style="border-left:2px solid #4EC3E8;padding:2px 0 2px 16px;margin:22px 0 0;">'+lignes.map(function(l,i){return paraSerif(l,i?'padding-top:10px;':'');}).join('')+'</div>';}
  c+='<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 6px;"><tr><td style="border:1px solid #C9A227;border-radius:6px;padding:22px 18px;background:#182B45;">'+sur('Ton premier repère, cette semaine')+paraSerif(accorde(P.act(x),d),'font-size:19px;')+(d.eng?para('Ton engagement : <span style="color:#C9A227;">« '+esc(d.eng)+' »</span>.','padding-top:14px;'):'')+'</td></tr></table>';
  c+=titreBleu('Le piège de cette semaine')+para(accorde(P.piege,d));
  c+=titreBleu('Comment tu sauras que c\'est fait')+para(P.signe);
  var lien=d.eng?lienAgenda(d):"";
  if(lien)c+=para("Si ce n'est pas déjà fait, mets-le dans ton agenda maintenant, avec une alarme.","padding-top:14px;")+'<div style="padding-top:12px;"><a href="'+esc(lien)+'" style="display:inline-block;border:1px solid #C9A227;color:#F2E6CE;'+F_SANS+'font-size:15px;font-weight:500;text-decoration:none;padding:12px 18px;border-radius:4px;">Ajouter à mon agenda</a></div>';
  else c+=para(d.eng?"Mets-le dans ton agenda maintenant, avec une alarme.":"Avant de fermer ce mail, ouvre ton agenda et note le moment où tu vas le faire. Un repère sans date reste une bonne intention.","padding-top:14px;");
  c+=titreBleu('Ce qui viendra ensuite')+para(accorde(r.ensuite,d));
  if(nettoie(d.changement))c+=paraSerif("Dans 30 jours, tu aimerais : <span style=\"color:#C9A227;font-style:italic;\">"+esc(nettoie(d.changement))+"</span>. C'est ta ligne d'arrivée. Ton premier pas en est le début.","padding-top:22px;");
  if(d.accord)c+=para("Dans sept jours, je t'écris pour savoir où tu en es.","padding-top:20px;color:#A9B8CA;font-size:16px;");
  c+='<div style="border-top:1px solid rgba(201,162,39,.4);margin:28px 0 20px;font-size:0;line-height:0;">&nbsp;</div>';
  if(d.temps!=='m3'){
  c+='<div style="text-align:center">'+sur('Si tu veux aller plus loin')+para("Si tu veux être accompagné pour lancer ton projet, on peut en parler lors d'un appel de 30 minutes, offert et sans engagement.","text-align:center;")+
     '<a href="https://lecartographe.netlify.app/" style="display:inline-block;margin-top:14px;background:#C9A227;color:#0E1B2E;'+F_SANS+'font-weight:600;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;padding:15px 22px;border-radius:4px;">Découvrir l\'accompagnement</a></div>';
  }
  return typo(cadre(c,"Tu reçois ce mail parce que tu as demandé ton repère sur lecartographe.netlify.app/ecoute."+(d.accord?"":"<br>Tu ne recevras rien d'autre de ma part, sauf ton rendez-vous si tu choisis un jour et une heure sur la page.")));
}
// Mail du rendez-vous : envoyé seulement si la personne s'engage sur un jour et une heure.
function mailEngagement(d){
  var lien=lienAgenda(d), c=etoile();
  c+='<div style="text-align:center">'+sur('Ton rendez-vous')+'<div style="'+F_SERIF+'font-weight:500;font-size:27px;line-height:1.2;color:#F2E6CE;padding-bottom:16px;">'+(d.prenom?esc(d.prenom)+', c\'est noté.':'C\'est noté.')+'</div></div>';
  c+=paraSerif('<span style="color:#C9A227;">« '+esc(d.eng)+' »</span>.','font-size:19px;text-align:center;');
  if(lien)c+='<div style="text-align:center;padding-top:20px;"><a href="'+esc(lien)+'" style="display:inline-block;background:#C9A227;color:#0E1B2E;'+F_SANS+'font-size:15px;font-weight:600;text-decoration:none;padding:15px 22px;border-radius:4px;">Ajouter à mon agenda</a></div>';
  c+=para("Mets-le dans ton agenda maintenant, avec une alarme.","padding-top:20px;text-align:center;");
  c+=titreBleu('Comment tu sauras que c\'est fait')+para(PLUS[d.blocage].signe);
  return typo(cadre(c,"Tu reçois ce mail parce que tu as choisi un jour et une heure sur lecartographe.netlify.app/ecoute."));
}
// Mail interne pour Xavier : une trace de chaque réponse, indépendante du tri des indésirables de Netlify.
var DIT={stade:{idee:"Une idée",commence:"Commencé, rien de lancé",lance:"Lancé, ne décolle pas",plusieurs:"Plusieurs idées"},
 duree:{m6:"Moins de 6 mois",a1:"6 mois à 1 an",a3:"1 à 3 ans",p3:"Plus de 3 ans"},
 temps:{m3:"Moins de 3 h",h35:"3 à 5 h",h10:"5 à 10 h",p10:"Plus de 10 h"},
 essais:{rien:"rien",entourage:"en parler autour",temps:"attendre",gratuit:"contenus gratuits",payant:"formation ou accompagnement payant",autre:"autre"}};
function mailAvis(d){
  var L=[["Participe au tirage",d.tirage?"OUI":"non"],["Prénom",d.prenom],["Mail",d.email],["Projet",nettoie(d.probleme)],["Repère",REP[d.blocage].nom],["Précision",nettoie(d.precis)],
    ["Dans 30 jours",nettoie(d.changement)],["Où il en est",DIT.stade[d.stade]],["Depuis",DIT.duree[d.duree]],["Temps par semaine",DIT.temps[d.temps]],
    ["Importance",d.poids?d.poids+" sur 10":""],["Déjà essayé",(d.essais||[]).map(function(e){return DIT.essais[e];}).join(", ")],["Accepte d'autres messages",d.accord?"oui":"non"],["Provenance",d.source]];
  return '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#0E1B2E">'+L.map(function(l){return '<p style="margin:0 0 10px"><b>'+l[0]+' :</b> '+(esc(l[1])||'non précisé')+'</p>';}).join('')+
    '<p style="margin:18px 0 0;font-size:14px;color:#55606e">Répondre à ce mail écrit directement à la personne. À supprimer au bout de six mois.</p></div>';
}
function mail2(d){
  var r=REP[d.blocage], c="";
  c+=etoile();
  c+='<div style="text-align:center">'+sur('Une semaine plus tard')+'<div style="'+F_SERIF+'font-weight:500;font-size:27px;line-height:1.2;color:#F2E6CE;padding-bottom:16px;">'+(d.prenom?esc(d.prenom)+',':'Bonjour,')+'</div></div>';
  c+=para(d.eng?"Il y a une semaine, tu avais prévu : <span style=\"color:#C9A227;\">« "+esc(d.eng)+" »</span>.":"Il y a une semaine, ton premier repère était de "+r.rappel+".");
  c+='<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 6px;"><tr><td style="border:1px solid #C9A227;border-radius:6px;padding:20px 18px;background:#182B45;text-align:center;">'+
     paraSerif("Réponds à ce mail par un seul mot :","padding-bottom:12px;")+
     '<div style="'+F_SANS+'font-size:17px;font-weight:600;letter-spacing:.08em;color:#C9A227;"><span style="white-space:nowrap">FAIT</span> &nbsp;·&nbsp; <span style="white-space:nowrap">COMMENCÉ</span> &nbsp;·&nbsp; <span style="white-space:nowrap">PAS ENCORE</span></div>'+
     para("Je lis chaque réponse.","padding-top:12px;font-size:15px;color:#A9B8CA;")+'</td></tr></table>';
  c+=para("Si c'est « pas encore », pas de jugement. Dis-moi en une phrase ce qui a coincé.","padding-top:16px;");
  c+=titreBleu('Pour la suite')+para(r.relance);
  return typo(cadre(c,"Tu reçois ce mail parce que tu as accepté de recevoir les messages du Cartographe."));
}


// Phrase de rappel pour le mail 2 (attribut Brevo ECOUTE_RAPPEL, insérée après « Il y a une semaine, »).
function phraseRappel(d){
  return typo(d.eng ? "tu avais prévu : « "+nettoie(d.eng)+" »." : "ton premier repère était de "+REP[d.blocage].rappel+".");
}
export { situation, accorde, mailEngagement, mailAvis, typo, REP, PLUS, ANC, TENTE, STADE, TEMPS, ORDRE, esc, nettoie, tente, porteChaude, optionsJours, lienAgenda, mail1, mail2, phraseRappel };
