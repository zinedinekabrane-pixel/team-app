window.TeamApp=(()=>{
const CFG=window.TEAM_CONFIG||{};
/* ---------- Helfer ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date());
const pday=s=>{const p=String(s||'').split('-').map(Number);return new Date(p[0]||2000,(p[1]||1)-1,p[2]||1)};
const addDays=(s,n)=>{const d=pday(s);d.setDate(d.getDate()+n);return dstr(d)};
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'],WDL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const MONL=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const MONS=['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sept.','Okt.','Nov.','Dez.'];
const fdate=s=>{const d=pday(s);return WD[d.getDay()]+', '+d.getDate()+'. '+MONS[d.getMonth()]};
const relDay=s=>{const t=today();return s===t?'Heute':s===addDays(t,1)?'Morgen':s===addDays(t,-1)?'Gestern':fdate(s)};
const ago=iso=>{if(!iso)return'';const d=new Date(iso),m=(Date.now()-d.getTime())/6e4;if(isNaN(m))return'';if(m<1)return'gerade eben';if(m<60)return'vor '+Math.round(m)+' Min.';if(m<720)return'vor '+Math.round(m/60)+' Std.';return relDay(dstr(d))+', '+pad(d.getHours())+':'+pad(d.getMinutes())};
const chf=n=>{n=Math.round((+n||0)*100)/100;const whole=n%1===0;const s=n.toLocaleString('de-CH',{minimumFractionDigits:whole?0:2,maximumFractionDigits:2});return whole?s+'.–':s};
const now=()=>new Date().toISOString();
const initials=n=>{const p=String(n||'').trim().split(/\s+/).filter(Boolean);return p.length?(p[0][0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase():''};
const telHref=t=>String(t||'').replace(/[^\d+]/g,'');
const P={camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',piggy:'<path d="M5 10.5C5 7.5 8 5.5 12 5.5s7 2 7 5V16a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M9 5.5V3.5h6v2M12 10v5.5M9.5 12.7h5"/>',office:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
home:'<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4.5V15h-5v5.5H5A1.5 1.5 0 0 1 3.5 19z"/>',
list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
news:'<path d="M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M8 9h4M8 13h4"/>',
pulse:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
bolt:'<path d="M13.5 2.5 5 13.5h6l-1.5 8 8.5-11h-6z"/>',mehr1:'<path d="M12 5v14M5 12h14"/>',weniger1:'<path d="M5 12h14"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.1 0-2.1-.5-2.6-1.4M12 6.5V8M12 16v1.5"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.6 12.2l2.4 2.4 4.4-4.8"/>',
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
team:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.2 14.2c2.7.4 4.8 2.7 4.8 5.8"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>',
chev:'<path d="M9 6l6 6-6 6"/>',left:'<path d="M15 6l-6 6 6 6"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
const LS={get(k,d){try{const v=localStorage.getItem('kteam.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('kteam.'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- Zustand ---------- */
const S={jopen:new Set(),js:LS.get('jsort','nr'),jfTouched:false,ready:false,err:'',me:null,admin:false,myName:'',names:{},members:[],email:'',jobs:[],leads:[],bew:{},news:[],events:[],priv:[],act:[],rules:null,firma:{},consent:{},view:'heute',jf:'mine',q:'',more:30,calY:0,calM:0,calSel:today(),lf:'aktiv',sperre:{},intern:{},pay:{},ziele:{},zieleAll:{},meinZiel:null,stats:[],leitfaden:null,abrM:'',pushState:'',pushPrefs:{},sq:'',seenBefore:''};
{const d=new Date();S.calY=d.getFullYear();S.calM=d.getMonth()}
let db=null,user=null,B=null;
const LIMIT=10;
const PAKET={'Start':490,'Business':890,'Business Plus':1390};
const ABO={'Basis':39,'Plus':79,'Premium':149};
const STL={'neu':'Neu','kontakt':'Kontaktiert','in Arbeit':'Kontaktiert','entwurf':'Entwurf geschickt','offerte':'Offerte geschickt','gewonnen':'Gewonnen','verloren':'Verloren'};
const RES=[['interesse','Interesse – Rückruf gewünscht','Kunde möchte mehr wissen'],['infos','Infos per Mail gewünscht','Unterlagen schicken lassen'],['rueckruf','Rückruf vereinbart','Datum und Zeit festlegen'],['spaeter','Später nochmals anrufen','z. B. Chefin erst am Nachmittag da'],['nicht','Nicht erreicht','nach 3 Versuchen abgeschlossen'],['kein','Kein Interesse','wird nicht mehr angerufen'],['werbung','Keine Werbung gewünscht','Betrieb wird gesperrt'],['falsch','Nummer falsch / Betrieb gibt es nicht','']];
const firm=()=>({name:(S.firma&&S.firma.name)||CFG.firma||'Team',tel:(S.firma&&S.firma.telefon)||CFG.telefon||'',chef:(S.firma&&S.firma.inhaber)||CFG.chef||'die Teamleitung'});
const who=id=>!id?'–':id===S.me?'Du':(S.names[id]||'Teammitglied');
const bewOf=l=>S.bew[l.id]||{status:'neu'};
const prov=l=>{const b=bewOf(l);if(b.status!=='gewonnen')return{o:0,m:0};const c=pv();return{o:rechne(b.betrag,b.kosten,satzInfo(l).satz).du,m:(+b.aboBetrag||0)>0?rechne(b.aboBetrag,b.aboKosten,c.aboAnteil).du:0}};
const sumProv=ls=>ls.reduce((a,l)=>{const p=prov(l);a.o+=p.o;a.m+=p.m;return a},{o:0,m:0});
const rulesV=()=>(S.rules&&+S.rules.version)||0;
const consented=()=>{if(!S.rules||!S.me||S.admin)return true;const c=S.consent[S.me]||{};return (c.version||0)>=rulesV()&&(!!(c.quiz&&c.quiz.ok)||startFrei(S.me))};
const wvKey=j=>j.wiedervorlage&&j.wiedervorlage.date?j.wiedervorlage.date+' '+(j.wiedervorlage.time||'00:00'):'9999';
const myJobs=()=>S.jobs.filter(j=>j.status==='angenommen'&&S.me&&j.assignee===S.me).sort((a,b)=>wvKey(a).localeCompare(wvKey(b))||(a.prio||9)-(b.prio||9)||(a.nr||0)-(b.nr||0));
const openJobs=()=>S.jobs.filter(j=>j.status==='offen').sort((a,b)=>(a.prio||9)-(b.prio||9)||(a.nr||0)-(b.nr||0));
const doneJobs=()=>S.jobs.filter(j=>j.status==='erledigt'||j.status==='gesperrt').sort((a,b)=>String(b.doneAt||'').localeCompare(String(a.doneAt||'')));
const myLeads=()=>S.leads.filter(l=>l.by===S.me).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
const privPath=()=>'data/users/'+S.me+'/privat/events';
const allEvents=()=>[...S.events.map(e=>({...e,privat:false})),...S.priv.map(e=>({...e,privat:true}))];
const evSort=(a,b)=>(a.date+' '+(a.time||'00:00')).localeCompare(b.date+' '+(b.time||'00:00'));
const dayEvents=d=>allEvents().filter(e=>e.date===d).sort(evSort);
const newsUnread=()=>{const s=LS.get('seenNews','');return S.news.filter(n=>String(n.createdAt||'')>s).length};
const errMsg=e=>{const c=e&&e.code;return c==='not_granted'?'Dafür fehlt dir die Berechtigung. Frag '+firm().chef+'.':c==='unavailable'||c==='resource_exhausted'?'Gerade keine Verbindung. Bitte gleich nochmals versuchen.':'Das hat nicht geklappt. Bitte nochmals versuchen.'};
const pill=(t,c='')=>`<span class="pill ${c}">${esc(t)}</span>`;
const empty=(t,btn='')=>`<div class="empty"><p>${esc(t)}</p>${btn}</div>`;
const banner=(t,label,x,kind='')=>`<div class="banner ${kind}"><p>${esc(t)}</p>${label?`<button class="btn sm" data-x="${esc(x)}">${esc(label)}</button>`:''}</div>`;
const backTo=()=>`<button class="back" data-go="mehr">${ic('left')}Mehr</button>`;
const endTime=e=>{if(!e.time)return'';const [h,m]=e.time.split(':').map(Number);const t=h*60+m+(+e.dauer||30);return pad(Math.floor(t/60)%24)+':'+pad(t%60)};

/* ---------- Toast & Sheets ---------- */
let tt=0;
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{el.hidden=true},3200)}
let sheet=null;
function openSheet({title,body,submit,onSubmit,onOpen}){closeSheet();const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="shh"><h3>${esc(title)}</h3><button type="button" class="x" data-close aria-label="Schliessen">×</button></div><form id="shf">${body}${submit?`<div class="shb"><button class="btn block" type="submit">${esc(submit)}</button></div>`:''}</form></div>`;
 document.body.appendChild(ov);document.body.classList.add('lock');
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-close]'))closeSheet()});
 const f=ov.querySelector('#shf');
 f.addEventListener('submit',async e=>{e.preventDefault();if(!onSubmit)return;const b=f.querySelector('[type=submit]');if(b)b.disabled=true;let ok=true;try{ok=await onSubmit(f)}catch(err){console.error(err);toast(errMsg(err));ok=false}finally{if(b)b.disabled=false}if(ok!==false&&sheet&&sheet.ov===ov)closeSheet()});
 sheet={ov};if(onOpen)onOpen(f)}
/* Nach dem Anruf: Zurück in der App öffnet sich «Ergebnis eintragen» von selbst */
let anruf=null;
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-call]');if(a)anruf={id:a.dataset.call,t:Date.now(),weg:false}},true);
document.addEventListener('visibilitychange',()=>{if(!anruf)return;if(document.hidden){if(Date.now()-anruf.t<6e4)anruf.weg=true;else anruf=null;return}
 const x=anruf;if(!x.weg)return;anruf=null;if(Date.now()-x.t>3*36e5)return;const j=S.jobs.find(y=>y.id===x.id);if(j&&j.status==='angenommen'&&j.assignee===S.me)setTimeout(()=>openResult(j),250)});
function closeSheet(){if(sheet){sheet.ov.remove();sheet=null;document.body.classList.remove('lock')}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
async function log(typ,text){try{await db.collection('activity').add({typ,text,by:S.me,createdAt:now()})}catch(e){}}
/* Nur für Admins sichtbar: Auszahlungen, Pipeline, Sperren und Rollen */
async function logA(typ,text){try{await db.collection('adminlog').add({typ,text,by:S.me,createdAt:now()})}catch(e){}}
function copy(v){try{navigator.clipboard.writeText(v).then(()=>toast('Kopiert: '+v),()=>toast('Nummer: '+v))}catch(e){toast('Nummer: '+v)}}

/* ---------- Kalender-Links ---------- */
const ERINNERN=[[-1,'Keine Erinnerung'],[0,'Zur Startzeit'],[5,'5 Min. vorher'],[15,'15 Min. vorher'],[30,'30 Min. vorher'],[60,'1 Std. vorher'],[120,'2 Std. vorher']];
const erMin=e=>e.erinnern==null||e.erinnern===''?15:+e.erinnern;
const erinnernSel=(id,v=15)=>`<label class="f"><span>Erinnerung</span><select name="er" id="${id}">${ERINNERN.map(([m,t])=>`<option value="${m}"${m===v?' selected':''}>${t}</option>`).join('')}</select></label>`;
const erinnernText=e=>{const m=erMin(e);if(m<0)return'Keine';if(!e.time)return'Am Morgen um 7.30 Uhr';return m===0?'Zur Startzeit':(m>=60?(m/60)+' Std.':m+' Min.')+' vorher'};

/* ---------- Bausteine ---------- */
function evRow(e){const tag=e.privat?'p':e.fuer==='admin'?'a':'';const sub=e.privat?'Nur für dich':e.fuer==='admin'?'Rückruf durch '+firm().chef:'Team'+(e.by?' · '+who(e.by):'');
 return `<button type="button" class="ev" data-act="ev" data-id="${esc(e.id)}" data-p="${e.privat?1:0}"><span class="evt">${e.time?esc(e.time):'Ganzer'}${e.time?'':'<small>Tag</small>'}</span><span class="evb"><b><i class="tagp ${tag}"></i>${esc(e.title)}</b><small>${esc(sub)}</small></span></button>`}
function phoneRow(t,jid){return `<div class="phone"><a class="num" href="tel:${esc(telHref(t))}"${jid?` data-call="${esc(jid)}"`:''}>${esc(t)}</a><button type="button" class="btn sec sm" data-act="copy" data-v="${esc(t)}">${ic('copy')}Kopieren</button></div>`}
function newsItem(n,showNew){const isNew=showNew&&String(n.createdAt||'')>showNew;return `<article class="newsc"><h3>${esc(n.title)}${n.wichtig?pill('Wichtig','imp'):''}${isNew?pill('Neu','new'):''}</h3><div class="when">${esc(who(n.by))} · ${esc(ago(n.createdAt))}</div><p>${esc(n.text)}</p>${S.admin?`<div class="row-btns"><a class="btn sec sm" href="https://wa.me/?text=${esc(encodeURIComponent('*'+(n.title||'')+'*\n\n'+(n.text||'')+'\n\n– '+firm().name))}" target="_blank" rel="noopener noreferrer">${ic('send')}In WhatsApp teilen</a><button type="button" class="btn ghost sm danger" data-act="newsdel" data-id="${esc(n.id)}">Löschen</button></div>`:''}</article>`}
function jobCard(j){
 const mine=j.status==='angenommen'&&S.me&&j.assignee===S.me,st=j.status,closed=st==='erledigt'||st==='gesperrt',auf=S.jopen.has(j.id);
 const days=j.claimedAt?Math.floor((Date.now()-new Date(j.claimedAt).getTime())/864e5):0;
 const p=st==='offen'?pill('Offen','open'):st==='angenommen'?(mine?pill('Bei dir','mine'):pill('Bei '+who(j.assignee))):st==='gesperrt'?pill('Gesperrt','lost'):pill('Erledigt');
 /* Vorne nur Nr., Name, Schwierigkeit und Payout. Alles andere unter «Info». */
 let h=`<article class="card job${mine?' is-mine':''}"><div class="jh"><h3>${j.nr?`<span class="jnr">Nr. ${esc(j.nr)}</span>`:''}${esc(j.betrieb)}</h3>${p}</div>`;
 if(!closed&&(st==='offen'||mine||S.admin))h+=rateZeile(j);
 if(mine&&j.wiedervorlage&&j.wiedervorlage.date){const late=j.wiedervorlage.date<=today();h+=`<p class="due${late?' now':''}">${ic('bell')}Nächster Anruf: ${esc(relDay(j.wiedervorlage.date))}${j.wiedervorlage.time?' · '+esc(j.wiedervorlage.time):''}</p>`}
 let x='';const ob=[j.branche,j.ort].filter(Boolean).join(' · ');if(ob)x+=`<p class="sub">${esc(ob)}</p>`;
 if(!closed&&j.telefon&&(st==='offen'||mine||S.admin))x+=phoneRow(j.telefon,mine?j.id:'');
 if(!closed&&j.spick&&(st==='offen'||mine||S.admin))x+=spickZeile(j);
 if(S.admin&&!closed&&S.sperre[telNorm(j.telefon)])x+=`<p class="meta warn">Nummer steht auf der Sperrliste – nicht anrufen.</p>`;
 if(st==='offen'||mine){if(j.angebot)x+=`<div class="offer"><span>Anbieten</span><p>${esc(j.angebot)}</p></div>`;if(j.argument)x+=`<p class="meta">Argument: ${esc(j.argument)}</p>`;const ad=[j.adresse,j.wann?'Beste Zeit: '+j.wann:''].filter(Boolean).join(' · ');if(ad)x+=`<p class="meta">${esc(ad)}</p>`}
 if(mine&&j.kontakt)x+=`<p class="meta">Ansprechperson: <b>${esc(j.kontakt)}</b></p>`;
 if(!closed&&j.versuche)x+=`<p class="meta">${esc(j.versuche)}× nicht erreicht</p>`;
 if(mine&&j.notiz)x+=`<p class="meta">Notiz: ${esc(j.notiz)}</p>`;
 if(closed&&j.ergebnis)x+=`<p class="meta">Ergebnis: <b>${esc(j.ergebnis)}</b>${j.doneBy?' · '+esc(who(j.doneBy)):''}${j.doneAt?' · '+esc(ago(j.doneAt)):''}${j.notiz?'<br>'+esc(j.notiz):''}</p>`;
 if(st==='angenommen'&&!mine&&days>=3)x+=`<p class="meta warn">Seit ${days} Tagen in Arbeit</p>`;
 let xb='',b='';const tk=`<button type="button" class="btn sec" data-act="talk" data-id="${esc(j.id)}">Gesprächshilfe</button>`;
 if(st==='offen'){xb=tk;b=!S.admin&&!teamOffen()?`<button type="button" class="btn amber" disabled title="Noch nicht freigeschaltet">Noch nicht frei</button>`:`<button type="button" class="btn amber" data-act="claim" data-id="${esc(j.id)}">Annehmen</button>`}
 else if(mine){xb=tk+`<button type="button" class="btn sec" data-act="release" data-id="${esc(j.id)}">Zurückgeben</button>`;b=(j.telefon?`<a class="iconbtn call" href="tel:${esc(telHref(j.telefon))}" data-call="${esc(j.id)}" aria-label="${esc(j.betrieb)} anrufen: ${esc(j.telefon)}">${ic('phone')}</a>`:'')+`<button type="button" class="btn" data-act="result" data-id="${esc(j.id)}">Ergebnis</button>`}
 else if(S.admin&&st==='angenommen')xb=`<button type="button" class="btn sec" data-act="release" data-id="${esc(j.id)}">Freigeben</button>`;
 else if(S.admin&&closed)xb=`<button type="button" class="btn ghost sm" data-act="reopen" data-id="${esc(j.id)}">Wieder öffnen</button>`;
 if(xb)x+=`<div class="row-btns">${xb}</div>`;
 const xid='jx_'+j.id;
 h+=`<div class="jbtns"><button type="button" class="btn sec jinfo" data-act="jinfo" data-id="${esc(j.id)}" aria-expanded="${auf}" aria-controls="${esc(xid)}">Info${ic('chev')}</button>${b}</div>`;
 return h+`<div class="jx" id="${esc(xid)}"${auf?'':' hidden'}>${x}</div></article>`}
function leadCard(l,admin){const b=bewOf(l),st=stOf(l),p=prov(l),it=admin?(S.intern[l.id]||{}):{};const pc=st==='gewonnen'?'won':st==='verloren'?'lost':st==='neu'?'open':'mine';
 const nx=it.naechster&&it.naechster.text?it.naechster:null,late=nx&&nx.date&&nx.date<=today(),i=STUFEN.indexOf(st),next=i>=0&&i<3?STUFEN[i+1]:null,of=(it.offerten||[]).slice(-1)[0];
 return `<article class="card job"><div class="jh"><div><h3>${esc(l.betrieb)}</h3><p class="sub">${esc([l.art,l.paket&&('Paket '+l.paket),l.abo&&('Abo '+l.abo)].filter(Boolean).join(' · '))}</p></div>${pill(STL[st]||'Neu',pc)}</div>${stepper(st)}
 <p class="meta">${esc(who(l.by))} · ${esc(ago(l.createdAt))}</p>${l.kontakt||l.kontaktinfo?`<p class="meta">Kontakt: <b>${esc([l.kontakt,l.kontaktinfo].filter(Boolean).join(' · '))}</b></p>`:''}${l.rueckruf&&l.rueckruf.date?`<p class="meta">Rückruf gewünscht: <b>${esc(relDay(l.rueckruf.date))}${l.rueckruf.time?' · '+esc(l.rueckruf.time):''}</b></p>`:''}${l.notiz?`<p class="meta">${esc(l.notiz)}</p>`:''}${nx?`<p class="due${late?' now':''}">${ic('bell')}${esc(nx.text)}${nx.date?' · '+esc(relDay(nx.date)):''}</p>`:''}${of?`<p class="meta">Offerte ${esc(of.nr)} vom ${esc(fdate(of.datum))}: <b>${chf(of.einmalig)}</b>${of.monatlich?' + '+chf(of.monatlich)+'/Mt.':''}</p>`:''}${st==='gewonnen'?`<p class="meta">Provision: <b>${chf(p.o)}</b>${p.m?` + <b>${chf(p.m)} pro Monat</b>`:''}</p>`:''}${admin&&st==='gewonnen'?umsLine(l):''}
 ${admin?`<div class="row-btns">${next?`<button type="button" class="btn sm" data-act="adv" data-id="${esc(l.id)}">→ ${esc(STL[next])}</button>`:''}<button type="button" class="btn sec sm" data-act="bew" data-id="${esc(l.id)}">Bearbeiten</button><button type="button" class="btn sec sm" data-act="offer" data-id="${esc(l.id)}">Offerte</button>${st==='gewonnen'?`<button type="button" class="btn sec sm" data-act="ums" data-id="${esc(l.id)}">Umsetzung</button><button type="button" class="btn sec sm" data-act="proj" data-id="${esc(l.id)}">Projekt</button>`:''}</div>`:''}</article>`}

/* ---------- Ansichten ---------- */
/* Cockpit: Neuigkeit zuoberst, dann Pflichten, Zahlen, angenommene Aufträge, neue Aufträge */
function newsTop(){const n=S.news[0];if(!n)return '';const seen=LS.get('seenNews','')||'0',un=newsUnread(),isNew=String(n.createdAt||'')>seen,tx=String(n.text||'').replace(/\s+/g,' ').trim(),kurz=tx.length>170?tx.slice(0,170).replace(/\s+\S*$/,'')+' …':tx;
 return `<button type="button" class="ntop${isNew?' neu':''}" data-go="news"><span class="ntk">${ic('news')}<em>Neuigkeiten</em>${isNew?pill('Neu','new'):''}${n.wichtig?pill('Wichtig','imp'):''}</span><b>${esc(n.title)}</b><span class="ntx">${esc(kurz)}</span><span class="ntf"><span>${esc(who(n.by))} · ${esc(ago(n.createdAt))}${un>1?' · '+(un-1)+(un>2?' weitere neue':' weitere neue'):''}</span><i>Lesen${ic('chev')}</i></span></button>`}
/* Eine Aufgabe: Titel, höchstens eine Zeile dazu, ein Knopf */
const todoItem=(kind,titel,detail,label,x)=>`<div class="banner td ${kind}"><div class="tdt"><b>${esc(titel)}</b>${detail?`<small>${esc(detail)}</small>`:''}</div>${label?`<button type="button" class="btn sm" data-x="${esc(x)}">${esc(label)}</button>`:''}</div>`;
function heuteTodos(){const t=today(),L=[],add=(p,html)=>{if(html)L.push({p,html})},K=['must','now','tip'],it=(p,...a)=>add(p,todoItem(K[p],...a)),start=startNoetig();
 add(0,startKarte());
 if(!start&&S.rules&&!consented())it(0,'Regeln bestätigen','Danach kannst du Aufträge annehmen.','Regeln lesen','go:regeln');
 if(!S.admin&&S.consentLoaded&&!start&&!rechtOk(S.me))it(0,'Verträge und AGB bestätigen','','Öffnen','go:recht');
 if(S.admin){const pn=S.members.filter(m=>m.status==='pending').length;if(pn)it(0,pn+(pn>1?' neue Anmeldungen warten':' neue Anmeldung wartet')+' auf deine Freigabe','','Ansehen','go:team');
  const ua=Object.values(S.ums||{}).filter(u=>u.status==='abgegeben').length;if(ua)it(1,ua+(ua>1?' Umsetzungen warten':' Umsetzung wartet')+' auf deine Abnahme','','Ansehen','go:melden');
  const nl=S.leads.filter(l=>bewOf(l).status==='neu').length,cb=S.events.filter(e=>e.fuer==='admin'&&e.date===t).length;if(nl||cb)it(1,[nl?nl+(nl>1?' neue Meldungen':' neue Meldung'):'',cb?cb+(cb>1?' Rückrufe':' Rückruf')+' für dich heute':''].filter(Boolean).join(' · '),'','Ansehen',nl?'go:melden':'go:kalender');
  const ds=S.leads.filter(l=>{const nx=(S.intern[l.id]||{}).naechster;return nx&&nx.text&&nx.date&&nx.date<=t&&!['gewonnen','verloren'].includes(stOf(l))}).length;if(ds)it(1,ds+(ds>1?' Schritte in der Pipeline fällig':' Schritt in der Pipeline fällig'),'','Ansehen','go:melden');
  const rn=rollenOffen().length;if(rn)it(1,rn+(rn>1?' Rollen-Anfragen warten':' Rollen-Anfrage wartet')+' auf deine Bestätigung','','Ansehen','go:rollen')}
 else if(S.rollenOk){const d=rolleDoc(S.me),ak=d.aktiv||[],w=(d.antrag||[]).filter(k=>!ak.includes(k));
  if(!ak.length&&!w.length)it(1,'Wähle deine Rolle','Akquise am Telefon, Webdesign oder beides.','Wählen','go:rollen');
  else if(w.length)it(2,'Rolle beantragt',w.map(rolleName).join(' und ')+' – '+firm().chef+' bestätigt sie.','','')}
 {const ou=S.umfragen.filter(u=>umfOffen(u)&&!u.ideen&&!meineWahl(u.id));if(ou.length)it(1,ou.length>1?ou.length+' Umfragen warten auf deine Stimme':'Neue Umfrage: «'+ou[0].frage+'»','','Abstimmen','go:umfragen')}
 {const oi=S.umfragen.filter(u=>umfOffen(u)&&u.ideen&&!meineIdeen(u.id).length);if(oi.length)it(1,'Ideen gesucht: «'+oi[0].frage+'»','','Idee einreichen','go:umfragen')}
 if(S.pushState==='off')it(2,'Schalte die Mitteilungen ein','Damit du keinen Rückruf verpasst.','Einrichten','go:push');else if(S.pushState==='install')it(2,'Leg die App auf den Home-Bildschirm','Dann kannst du Mitteilungen einschalten.','Anleitung','go:handy');
 return L.sort((a,b)=>a.p-b.p)}
function todoBlock(){const L=heuteTodos();if(!L.length)return `<p class="okline alldone">${ic('check')}Alles erledigt.</p>`;
 const top=L.slice(0,3),rest=L.slice(3);
 return `<section class="todo" aria-label="Das musst du jetzt tun"><h2>Das musst du jetzt tun</h2>${top.map(x=>x.html).join('')}${rest.length?`<details class="todomore"><summary>${rest.length} weitere${rest.length>1?'':'r'} Punkt${rest.length>1?'e':''}</summary><div class="todorest">${rest.map(x=>x.html).join('')}</div></details>`:''}</section>`}
function cockpitJob(j){const t=today(),wv=j.wiedervorlage&&j.wiedervorlage.date?j.wiedervorlage:null,late=wv&&wv.date<=t;
 return `<div class="cj"><div class="cjt"><b>${j.nr?`<span class="jnr">Nr. ${esc(j.nr)}</span>`:''}${esc(j.betrieb)}</b>${rateZeile(j)}${wv?`<span class="due${late?' now':''}">${ic('bell')}${esc(relDay(wv.date))}${wv.time?' · '+esc(wv.time):''}</span>`:''}</div>${j.telefon?`<a class="iconbtn call" href="tel:${esc(telHref(j.telefon))}" aria-label="${esc(j.betrieb)} anrufen: ${esc(j.telefon)}">${ic('phone')}</a>`:''}<button type="button" class="btn sm" data-act="result" data-id="${esc(j.id)}">Ergebnis</button></div>`}
function cockpitOffen(){const off=openJobs(),zu=!S.admin&&!teamOffen();if(!off.length&&!zu)return `<section class="card"><div class="ch"><h2>Neue Aufträge annehmen</h2></div>${empty('Gerade sind keine Aufträge offen.')}</section>`;
 const grund=zu?firm().chef+' schaltet die Aufträge frei, sobald alles bereit ist.':startNoetig()?'Zuerst das Start-Training, dann kannst du annehmen.':S.rules&&!consented()?'Zuerst die Regeln bestätigen, dann kannst du annehmen.':myJobs().length>=LIMIT?'Du hast schon '+LIMIT+' Aufträge. Trag zuerst ein Ergebnis ein.':'';
 return `<section class="card"><div class="ch"><h2>Neue Aufträge annehmen</h2><button type="button" class="lnk" data-go="auftraege" data-jf="offen">Alle ${off.length}</button></div>${grund?`<p class="meta warn" style="margin:0 0 6px">${esc(grund)}</p>`:''}${off.slice(0,3).map(j=>`<div class="cj"><div class="cjt"><b>${j.nr?`<span class="jnr">Nr. ${esc(j.nr)}</span>`:''}${esc(j.betrieb)}</b>${rateZeile(j)}</div><button type="button" class="btn sec sm" data-act="talk" data-id="${esc(j.id)}" aria-label="Gesprächshilfe für ${esc(j.betrieb)}">Infos</button>${zu?'':`<button type="button" class="btn amber sm" data-act="claim" data-id="${esc(j.id)}">Annehmen</button>`}</div>`).join('')}</section>`}
function fondsMini(){if(!S.topfLoaded&&!S.topf)return '';const d=topfDaten();return `<button type="button" class="fmini fwrap" data-go="topf">${fondsJar(d.stand,'small')}<span class="fmt"><small>Firmen-Fonds</small><b class="fnum">${chf(d.stand)}</b></span><span class="fml">Ansehen${ic('chev')}</span></button>`}
/* ---------- Geld-Zentrale (erste Seite): echtes Geld, nächster Schritt, Rang-Ladung ---------- */
/* Was ein Abschluss bringt: Beispiel mit dem Paket «Business», gerechnet mit dem Satz, der für die Person jetzt gilt (gleiche Rechnung wie in der Abrechnung) */
/* Beispiel für «was bringt ein Abschluss»: das mittlere Website-Paket aus der Preisliste */
const refPaket=()=>{const pk=Object.entries(PAKET);return pk.find(([k,p])=>p===890)||pk[0]};
function naechsterDeal(){const [name,preis]=refPaket();
 const si=satzInfo({id:'~beispiel',by:S.me,createdAt:new Date().toISOString()},{status:'gewonnen',betrag:preis,gewonnenAm:today()});
 return{name,preis,satz:si.satz,grund:si.grund,du:rechne(preis,0,si.satz).du}}
function monatVerkauf(M){let sum=0,n=0;S.leads.forEach(l=>{const b=bewOf(l);if(b.status==='gewonnen'&&String(b.gewonnenAm||b.updatedAt||'').slice(0,7)===M&&(+b.betrag||0)>0){sum+=+b.betrag;n++}});return{sum:rd(sum),n}}
/* Der eine nächste Schritt, der zum Geld führt (gleiche Reihenfolge wie die Sperren beim Annehmen) */
function geldZug(){const mine=myJobs(),off=openJobs(),t=today(),n=new Date(),hm=pad(n.getHours())+':'+pad(n.getMinutes()),Z=(label,attr,nr)=>({label,attr,nr:nr||0});
 if(S.admin){const pn=S.members.filter(m=>m.status==='pending').length;if(pn)return Z(pn>1?'Anmeldungen freigeben':'Anmeldung freigeben','data-go="team"',pn);
  const nl=S.leads.filter(l=>bewOf(l).status==='neu').length;if(nl)return Z(nl>1?'Neue Meldungen ansehen':'Neue Meldung ansehen','data-go="melden"',nl)}
 else{if(startNoetig())return Z('Start-Training machen','data-go="start"');
  if(S.rules&&!consented())return Z('Regeln bestätigen','data-go="regeln"');
  if(S.consentLoaded&&!rechtOk(S.me))return Z('Verträge bestätigen','data-go="recht"');
  if(S.rollenOk){const d=rolleDoc(S.me),ak=d.aktiv||[],an=d.antrag||[];if(!ak.length&&!an.length)return Z('Rolle wählen','data-go="rollen"');if(!ak.length)return Z('Übungsrunde starten','data-go="uebung"')}
  if(!teamOffen())return Z('Übungsrunde starten','data-go="uebung"')}
 if(hatRolle('akquise')){const due=mine.filter(j=>{const w=j.wiedervorlage;return w&&w.date&&(w.date<t||(w.date===t&&(w.time||'00:00')<=hm))});
  if(due.length)return Z('Rückruf: '+due[0].betrieb,'data-go="auftraege" data-jf="mine"',due.length>1?due.length:0);
  if(mine.length)return Z('Weiter telefonieren','data-go="auftraege" data-jf="mine"',mine.length);
  if(off.length)return Z('Auftrag holen','data-go="auftraege" data-jf="offen"',off.length)}
 return Z('Kunde melden','data-act="newlead"')}
/* Geld-Zahlen stimmen erst, wenn Meldungen, Bewertungen, Umsetzungen, Punkte, Sätze und Ränge geladen sind. Vorher keine Beträge zeigen. */
const geldBereit=()=>!!(S.ldOk&&S.bwOk&&S.umsOk&&S.statsLoaded&&S.provLoaded&&S.raengeLoaded);
function geldHero(){if(!S.viewT)S.viewT=Date.now();
 const d=new Date(),M=mkey(d),mon=MONL[d.getMonth()],SEG=12,el=Math.max(0,Date.now()-S.viewT),ph=((Date.now()/1000)%5).toFixed(2);
 const rahmen=`<svg class="gzb" aria-hidden="true" focusable="false"><rect class="gzr" width="100%" height="100%" rx="20" pathLength="100"/><rect class="gzr b" width="100%" height="100%" rx="20" pathLength="100"/></svg>`;
 if(!geldBereit())return `<section class="gz gzld" style="--ph:-${ph}s" aria-busy="true" aria-label="Zahlen werden geladen">${rahmen}
 <div class="gzh"><span class="gzl">${ic('bolt')}${S.admin?'Verkauft im '+mon:'Dein Geld'}</span></div>
 <div class="gzn"><small>CHF</small><b class="gzv" data-k="l" style="--n:3">…</b></div>
 <p class="gzs"><small>Zahlen werden geladen …</small></p>
 <div class="gzc" aria-hidden="true">${'<i></i>'.repeat(SEG)}</div><p class="gzx">&nbsp;</p>
 <button type="button" class="btn block gzgo" disabled><span>Einen Moment …</span></button></section>`;
 const gp=gesamtPunkte(S.me),{r,nx,i}=rangVon(gp),fr=nx?Math.max(0,Math.min(1,(gp-r.ab)/Math.max(1,nx.ab-r.ab))):1,on=Math.min(SEG,Math.floor(fr*SEG+1e-6)),z=S.consentLoaded&&S.rollenOk?geldZug():null;
 let lab,val,sub,nav='provision',plus=false,kind='c';
 if(S.admin){const v=monatVerkauf(M);nav='abrechnung';
  if(v.n){lab='Verkauft im '+mon;val=v.sum;kind='a';sub=v.n+(v.n>1?' Abschlüsse':' Abschluss')+' im Team'}
  else{const [name,preis]=refPaket();lab='Der nächste Abschluss bringt';val=preis;plus=true;kind='p';sub=`<small>Website «${esc(name)}». Im ${mon} noch kein Abschluss.</small>`}}
 else{const cash=((calcAbr(M)[S.me])||{}).total||0,nd=naechsterDeal(),was=`Website «${esc(nd.name)}» für ${chf(nd.preis)}, dein Satz ${nd.satz} %`;
  if(cash>0){lab='Verdient im '+mon;val=cash;sub=`Nächster Abschluss <b>+ ${chf(nd.du)}</b><small>${was}</small>`}
  else{lab=dealTitel(nd);val=nd.du;plus=true;kind='p';sub=`<small>${was}</small>`}}
 const txt=chf(val),segs=Array.from({length:SEG},(_,k)=>`<i style="--i:${k}"${k<on?' class="on"':''}></i>`).join(''),gz=geldZiel(),zz=gz?`<button type="button" class="gzz" data-go="provision">Monatsziel: <b>${monatDeals()} von ${gz.n}</b> ${gz.n===1?'Abschluss':'Abschlüssen'}</button>`:'';
 const stand=`${gp.toLocaleString('de-CH')} Punkte${nx?` · noch ${(nx.ab-gp).toLocaleString('de-CH')} bis ${esc(nx.name)}${!S.admin&&nx.satz>r.satz?` (${nx.satz} % Provision)`:''}`:' · höchster Rang'}`;
 return `<section class="gz${el<1600?' gzan':''}" style="--el:${el}ms;--ph:-${ph}s" aria-label="${esc(lab)}">${rahmen}
 <div class="gzh"><span class="gzl">${ic('bolt')}${esc(lab)}</span><button type="button" class="hud" data-go="rang" aria-label="Rang ${esc(r.name)} ansehen">${rangIcon(i,24)}<b>${esc(r.name)}</b></button></div>
 <button type="button" class="gzn" data-act="geldcalc" aria-label="${esc(lab)}: ${plus?'plus ':''}${esc(txt)} Franken. Tippen für die Rechnung"><small>${plus?'+ ':''}CHF</small><b class="gzv" data-v="${val}" data-k="${kind}" style="--n:${txt.length}">${esc(txt)}</b></button>
 <p class="gzs">${sub}</p>${zz}
 <div class="gzc" role="img" aria-label="Fortschritt zum nächsten Rang: ${Math.round(fr*100)} Prozent">${segs}</div><p class="gzx">${stand}</p>
 ${z?`<button type="button" class="btn block gzgo" ${z.attr}>${ic('bolt')}<span>${esc(z.label)}</span>${z.nr?`<i>${z.nr}</i>`:''}</button>`:`<button type="button" class="btn block gzgo" disabled><span>Einen Moment …</span></button>`}</section>`}
/* Tippen auf den Betrag oben: die Provisionsrechnung mit Firmen-Fonds, Satz und Anteil */
function rechZeilen(x,wer,satzTxt,abo){const c=pv();return `<div class="lohn rz">
 <div><span>${abo?'Abo pro Monat':'Verkaufspreis'}</span><b>${chf(x.preis)}</b></div>
 ${x.mwst>0?`<div><span>− MWST</span><span>− ${chf(x.mwst)}</span></div>`:''}${x.kosten>0?`<div><span>− direkte Kosten</span><span>− ${chf(x.kosten)}</span></div>`:''}
 <div><span>− ${c.topf} % in den Firmen-Fonds</span><span>− ${chf(x.topf)}</span></div>
 <div class="sub"><span>= Basis</span><span>${chf(x.basis)}</span></div>
 <div class="tot"><span>${esc(wer)} (${esc(satzTxt)})</span><b>${chf(x.du)}</b></div>
 <div class="sub"><span>Bleibt für Kabra</span><span>${chf(x.firma)}</span></div></div>`}
function openGeldRechnung(){const d=new Date(),M=mkey(d),mon=MONL[d.getMonth()],c=pv(),nav=S.admin?'abrechnung':'provision',A=calcAbr(M);
 const ids=S.admin?Object.keys(A):(A[S.me]?[S.me]:[]);let body='',vk=0,fo=0,pr=0;
 ids.forEach(uid=>A[uid].items.forEach(it=>{const wer=S.admin?'Provision '+nameOf(uid):'Deine Provision',kopf=esc(it.betrieb||it.art)+(it.art!=='Verkauf'?' · '+esc(it.art):'')+(S.admin?' · '+esc(nameOf(uid)):'');
  if(it.art==='Umsetzung'){pr+=it.v;body+=`<p class="lbl">${kopf}</p><div class="lohn rz"><div class="tot"><span>${esc(wer)} (fester Betrag)</span><b>${chf(it.v)}</b></div></div>`;return}
  if(it.art==='Verkauf')vk+=it.preis;fo+=it.topf;pr+=it.du;
  body+=`<p class="lbl">${kopf}</p>${rechZeilen(it,wer,it.art==='Abo'?c.aboAnteil+' % auf Abos':it.satz+' %'+(it.grund?', '+it.grund:''),it.art==='Abo')}`}));
 if(body)body=`<p class="shsub">${S.admin?'Alle Abschlüsse im Team':'Deine Abschlüsse'} im ${esc(mon)}. Zuerst gehen ${c.topf} % in den Firmen-Fonds, vom Rest gibt es den Satz.</p>${body}<div class="lohn rz">${vk?`<div><span>Verkauft im ${esc(mon)}</span><b>${chf(rd(vk))}</b></div>`:''}<div><span>Firmen-Fonds</span><span>${chf(rd(fo))}</span></div><div class="tot"><span>${S.admin?'Provisionen total':'Du bekommst total'}</span><b>${chf(rd(pr))}</b></div></div>`;
 else{const nd=naechsterDeal(),x=rechne(nd.preis,0,nd.satz);body=`<p class="shsub">Im ${esc(mon)} noch kein Abschluss. So wird ein Abschluss mit dem Paket «${esc(nd.name)}» gerechnet:</p>${rechZeilen(x,S.admin?'Provision':'Deine Provision',nd.satz+' %, '+nd.grund)}`}
 body+=`<p class="hint">Die Provision ist Bruttolohn: Sozialabzüge gehen noch ab, falls sie für dich gelten. Den Firmen-Fonds gibt das Team nur aus, wenn die Mehrheit Ja stimmt.</p><button type="button" class="btn sec block" data-act="geldnav" data-id="${nav}" style="margin-top:14px">${S.admin?'Zur ganzen Abrechnung':'Zu deiner Provision'}</button>`;
 openSheet({title:'So wird gerechnet',body})}
const dealTitel=nd=>nd.grund==='erster Abschluss'?'Dein erster Abschluss bringt dir':'Dein nächster Abschluss bringt dir';
/* Schmaler Geld-Streifen über der Auftragsliste: was ein Abschluss wert ist – nur für Leute, die schon anrufen dürfen */
function geldStreifen(){if(S.admin||!geldBereit()||!S.rollenOk||!hatRolle('akquise')||startNoetig()||!teamOffen())return '';const nd=naechsterDeal();
 return `<button type="button" class="gst" data-go="provision" aria-label="${esc(dealTitel(nd))}: plus ${esc(chf(nd.du))} Franken. Website ${esc(nd.name)} für ${esc(chf(nd.preis))}, dein Satz ${nd.satz} Prozent">${ic('bolt')}<span>${esc(dealTitel(nd))}</span><b>+ ${esc(chf(nd.du))}</b></button>`}
/* ---------- Geld-Rechner (Seite «Provision»): was x Abschlüsse im Monat bringen ----------
   Gleiche Rechnung wie die Abrechnung, bewusst vorsichtig: ohne direkte Kosten, ohne Rang-Bonus,
   pro Abschluss nur dessen eigene Punkte, und für den Satz zählt der Rang VOR dem Abschluss. */
const GRMAX=20,grS=()=>S.gr||(S.gr={n:4,pk:refPaket()[0]}),grPreis=g=>PAKET[g.pk]||refPaket()[1];
function geldPlan(n,preis){const c=pv();let pts=gesamtPunkte(S.me),hat=wonList(S.me).length>0,sum=0;const teile=[];
 for(let k=0;k<n;k++){const r=rangVon(pts).r;let satz=r.satz,grund=r.name;if(!hat&&c.erster>satz){satz=c.erster;grund='erster Abschluss'}
  const du=rechne(preis,0,satz).du,last=teile[teile.length-1];sum+=du;if(last&&last.satz===satz&&last.grund===grund)last.n++;else teile.push({n:1,satz,grund,du});hat=true;pts+=PUNKTE.gewonnen}
 return{sum:rd(sum),teile}}
/* Eigenes Monatsziel (Anzahl Abschlüsse): nur auf diesem Gerät gemerkt, gilt für den Monat, in dem es gesetzt wurde */
const geldZiel=()=>{const z=LS.get('geldZiel',null);return !S.admin&&z&&z.m===mkey(new Date())&&+z.n>0?z:null};
const monatDeals=()=>{const M=mkey(new Date());return wonList(S.me).filter(x=>String(x.d).slice(0,7)===M).length};
const abschl=n=>n===1?'Abschluss':'Abschlüsse';
function geldRechner(){if(!geldBereit())return '';const g=grS(),p=geldPlan(g.n,grPreis(g)),z=geldZiel(),done=z?monatDeals():0;
 return `<section class="card grc" aria-label="Geld-Rechner"><div class="ch"><h2>Geld-Rechner</h2></div>
 <p class="gro"><small>CHF</small><b class="grv" data-v="${p.sum}" style="--n:${chf(p.sum).length}">${esc(chf(p.sum))}</b></p>
 <div class="grs"><button type="button" class="btn sec" data-act="grn" data-id="-" aria-label="Ein Abschluss weniger"${g.n<=1?' disabled':''}>${ic('weniger1')}</button><p><b>${g.n}</b> ${abschl(g.n)} im Monat</p><button type="button" class="btn" data-act="grn" data-id="+" aria-label="Ein Abschluss mehr"${g.n>=GRMAX?' disabled':''}>${ic('mehr1')}</button></div>
 <div class="grp" role="group" aria-label="Website-Paket">${Object.entries(PAKET).map(([k,v])=>`<button type="button" class="chip" data-act="grp" data-id="${esc(k)}" aria-pressed="${g.pk===k}">${esc(k)}<i>${chf(v)}</i></button>`).join('')}</div>
 <ul class="grt">${p.teile.map(t=>`<li><b>${t.n} × ${chf(t.du)}</b><span>${t.satz} % · ${esc(t.grund)}</span></li>`).join('')}</ul>
 ${S.admin?'':z?`<div class="grz"><p>Dein Monatsziel: <b>${done} von ${z.n}</b> ${z.n===1?'Abschluss':'Abschlüssen'}</p>${z.n!==g.n?`<button type="button" class="btn sec sm" data-act="grziel">Auf ${g.n} ändern</button>`:''}<button type="button" class="btn ghost sm" data-act="grzielweg">Entfernen</button></div>`:`<button type="button" class="btn sec block" data-act="grziel">Als mein Monatsziel merken</button>`}
 <p class="hint">Beispiel für Websites, brutto und ohne direkte Kosten. Jeder Abschluss bringt ${PUNKTE.gewonnen} Punkte – steigt dein Rang, steigt dein Satz.${S.admin?'':' Das Monatsziel bleibt auf diesem Gerät.'}</p></section>`}
/* Zahl im Rechner: zählt vom alten zum neuen Betrag; steigt sie, fährt ein Lichtbogen hindurch */
function grFx(alt){const el=document.querySelector('.grv');if(!el)return;const to=+el.dataset.v||0;if(to===alt)return;if(!rmo())countTo(el,alt,to,performance.now(),420);if(to>alt)stromstoss(el)}
/* Monatsziel erreicht: einmal feiern – nach einer laufenden Einblendung, nicht mittendrin */
let gzT=0;
function geldZielCheck(){const z=geldZiel();if(!z||z.fest||!geldBereit()||monatDeals()<z.n)return;
 if(document.querySelector('.gfx,.cfx')){clearTimeout(gzT);gzT=setTimeout(geldZielCheck,1200);return}
 LS.set('geldZiel',{...z,fest:true});gameFx({kind:'rang',t:'Monatsziel erreicht!',s:z.n+' '+abschl(z.n)+' im '+MONL[new Date().getMonth()]+' – stark!',toast:'Monatsziel erreicht!',ms:3600})}
/* Zahl in der Geld-Zentrale: zählt beim Öffnen hoch und läuft nach einem Neuzeichnen weiter, statt neu zu starten */
let HA=null,heroView=null,heroZap=false;
function heroZahl(el,from,to,t0,ms){const k=String(++heroZahl.n);el.dataset.cu=k;const ganz=to%1===0,f=v=>chf(ganz?Math.round(v):Math.round(v*100)/100);
 (function step(now){if(el.dataset.cu!==k||!el.isConnected)return;const p=Math.min(1,Math.max(0,(now-t0)/ms));el.textContent=f(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now())}
heroZahl.n=0;
function heroHook(){const el=document.querySelector('.gzv'),neu=heroView!==S.view;heroView=S.view;if(!el)return;
 const to=+el.dataset.v||0,k=el.dataset.k||'',now=performance.now(),ms=1000;if(k==='l'||rmo()){HA=null;return}
 if(neu||!HA||HA.k!==k)HA={from:0,to,t0:now,k};
 else if(HA.to!==to){const p=Math.min(1,(now-HA.t0)/ms);HA={from:HA.from+(HA.to-HA.from)*(1-Math.pow(1-p,3)),to,t0:now,k}}
 const p=Math.min(1,(now-HA.t0)/ms);if(p<1)heroZahl(el,HA.from+(HA.to-HA.from)*(1-Math.pow(1-p,3)),to,now,ms-(now-HA.t0));
 /* Einschlag: einmal pro App-Start, sobald die Zahlen geladen sind */
 if(!heroZap&&blitzAn()&&geldBereit()){heroZap=true;setTimeout(()=>{const e=document.querySelector('.gzv');if(e&&S.view==='heute'&&!document.querySelector('.ov,.gfx'))einschlag(e,{licht:true})},320)}}

function vHeute(){
 const d=new Date(),t=today(),hr=d.getHours(),gr=hr<11?'Guten Morgen':hr<17?'Guten Tag':'Guten Abend',first=(S.myName||'').split(' ')[0];
 const mine=myJobs(),evs=dayEvents(t),lim=new Date(Date.now()-7*864e5).toISOString();
 const doneWk=S.jobs.filter(j=>S.me&&j.doneBy===S.me&&String(j.doneAt||'')>=lim).length;
 let h=`<section class="hello"><p class="kick">${WDL[d.getDay()]}, ${d.getDate()}. ${MONL[d.getMonth()]}</p><h1>${esc(gr)}${first?', '+esc(first):''}</h1></section>`;
 h+=newsTop();h+=hinweisBanner();h+=geldHero();h+=todoBlock();h+=teamZuBanner();h+=praesBanner();
 if(S.admin&&!binDrin())h+=`<div class="praes off sm"><span class="dot"></span><div class="pt"><b>Im Büro?</b><small>Zeig dem Team, dass du erreichbar bist.</small></div><button type="button" class="btn sm" data-act="praesan">${ic('office')}Ich bin im Büro</button></div>`;
 h+=`<div class="kpis"><button type="button" class="kpi" data-go="auftraege" data-jf="mine"><b>${mine.length}</b><span>Aufträge bei dir</span></button><div class="kpi"><b>${doneWk}</b><span>Erledigt in 7 Tagen</span></div><button type="button" class="kpi" data-go="provision"><b>${chf(sumProv(myLeads()).o)}</b><span>Deine Provision</span></button></div>`;
 const due=mine.filter(j=>j.wiedervorlage&&j.wiedervorlage.date&&j.wiedervorlage.date<=t&&!evs.some(e=>e.jobId===j.id));
 const todayList=evs.map(evRow).join('')+due.map(j=>`<button type="button" class="ev" data-go="auftraege" data-jf="mine"><span class="evt">${esc(j.wiedervorlage.time||'–')}</span><span class="evb"><b><i class="tagp p"></i>Anrufen: ${esc(j.betrieb)}</b><small>${esc(j.telefon||'')}${j.wiedervorlage.date<t?' · überfällig seit '+esc(fdate(j.wiedervorlage.date)):''}</small></span></button>`).join('');
 h+=`<div class="g2"><section class="card cockpit"><div class="ch"><h2>Deine Aufträge</h2><button type="button" class="lnk" data-go="auftraege" data-jf="mine">Alle</button></div>${mine.length?mine.slice(0,5).map(cockpitJob).join(''):empty('Du hast gerade keinen Auftrag.',`<button type="button" class="btn amber sm" data-go="auftraege" data-jf="offen">Auftrag annehmen</button>`)}</section>`;
 h+=`<section class="card"><div class="ch"><h2>Heute</h2><button type="button" class="lnk" data-go="kalender">Kalender</button></div>${todayList||empty('Heute stehen keine Termine an.',`<button type="button" class="btn sec sm" data-act="newevent">Termin eintragen</button>`)}</section></div>`;
 h+=`<div class="blk">${cockpitOffen()}</div>`;
 h+=fondsMini();
 h+=`<div class="qa"><button type="button" class="qbtn" data-act="newlead">${ic('plus')}<span>Kunde melden</span></button><button type="button" class="qbtn" data-act="newevent">${ic('cal')}<span>Termin eintragen</span></button><button type="button" class="qbtn" data-go="auftraege" data-jf="offen">${ic('list')}<span>Auftrag annehmen</span></button><button type="button" class="qbtn" data-go="regeln">${ic('shield')}<span>Regeln</span></button></div>`;
 h+=umsKarte();h+=zielKarte(true);h+=weekCard();h+=teamStartCard();h+=uebKarte();
 h+=heuteRangliste();
 return h}
/* Rangliste fix ganz unten auf «Heute»: Säulen mit Rängen und Liste dieser Woche */
function heuteRangliste(){const rows=lbDaten('woche'),i=rows.findIndex(r=>r.uid===S.me),ich=rows[i],vor=i>0?rows[i-1]:null;
 const fomo=!ich?'':i===0?(rows.length>1?`Du liegst vorne – ${ich.p-rows[1].p} Punkte vor ${esc(vorname(rows[1].uid))}.`:'Du liegst vorne.'):`Du bist auf Platz ${i+1}. Noch <b>${vor.p-ich.p+1} Punkte</b> bis Platz ${i} (${esc(vorname(vor.uid))}).`;
 return `<section class="card lbcard" style="margin-top:14px"><div class="ch"><h2>Rangliste diese Woche</h2><button type="button" class="lnk" data-go="rang">Live-Board</button></div>${fomo?`<p class="meta" style="margin:0 0 10px">${fomo}</p>`:''}${lbChart(rows)}<div style="margin-top:14px">${lbListe(rows,'woche')}</div></section>`}

function vJobs(){
 if(S.jf==='mine'&&!S.jfTouched&&!myJobs().length)S.jf='offen';
 const q=S.q.trim().toLowerCase();
 const cnt={mine:myJobs().length,offen:openJobs().length,erledigt:doneJobs().length,alle:S.jobs.length};
 let L=S.jf==='mine'?myJobs():S.jf==='offen'?openJobs():S.jf==='erledigt'?doneJobs():S.jobs.slice().sort((a,b)=>(a.nr||0)-(b.nr||0));
 if(q)L=L.filter(j=>[j.betrieb,j.ort,j.branche,j.adresse,j.telefon].join(' ').toLowerCase().includes(q));
 const srt=S.jf!=='erledigt'&&L.length>1;if(srt&&S.js&&S.js!=='nr'){const E=new Map(L.map(j=>[j.id,einsch(j)])),g=j=>E.get(j.id);L=L.slice().sort(S.js==='leicht'?(a,b)=>g(a).stufe-g(b).stufe||g(b).payout-g(a).payout||(a.nr||0)-(b.nr||0):(a,b)=>g(b).payout-g(a).payout||g(b).stufe-g(a).stufe||(a.nr||0)-(b.nr||0))}
 let h=`<div class="ph"><div><h1>Aufträge</h1><p>Annehmen, anrufen, Ergebnis eintragen. Höchstens ${LIMIT} gleichzeitig.</p></div>${S.admin?`<button type="button" class="btn sec" data-act="newjob">${ic('plus')}Auftrag erfassen</button>`:''}</div>`;
 h+=geldStreifen();
 if(startNoetig())h+=startKarte(true);
 if(!S.admin&&S.rollenOk&&!hatRolle('akquise'))h+=rolleHinweis('akquise');
 if(!S.admin&&(startNoetig()||!teamOffen()))h+=`<div class="row-btns" style="margin-bottom:12px"><button type="button" class="btn sec" data-go="uebung">${ic('list')}Übungsrunde starten</button></div>`;
 h+=`<div class="search">${ic('search')}<input type="search" id="jq" value="${esc(S.q)}" placeholder="Betrieb, Ort oder Branche suchen" autocomplete="off" enterkeyhint="search" aria-label="Aufträge durchsuchen"></div>`;
 h+=`<div class="chips" role="tablist">${[['mine','Bei mir'],['offen','Offen'],['erledigt','Erledigt'],['alle','Alle']].map(([k,t])=>`<button type="button" class="chip" data-jf="${k}" aria-pressed="${S.jf===k}">${t}<i>${cnt[k]}</i></button>`).join('')}</div>`;
 if(srt)h+=`<div class="srt" role="group" aria-label="Sortieren"><span>Sortieren</span>${[['nr','Reihenfolge'],['payout','Höchster Payout'],['leicht','Leichteste zuerst']].map(([k,t])=>`<button type="button" data-js="${k}" aria-pressed="${(S.js||'nr')===k}">${t}</button>`).join('')}</div>`;
 if(S.admin&&!S.jobs.length)h+=`<div class="banner warn"><p>Noch keine Aufträge drin. Importiere die Anrufliste mit der Importdatei.</p><button type="button" class="btn sm" data-act="import">Importieren</button></div>`;
 if(S.jf==='offen'&&S.rules&&!consented())h+=banner('Bevor du Aufträge annimmst: bitte die Regeln bestätigen.','Regeln lesen','go:regeln','warn');
 if(!L.length)h+=empty(q?'Nichts gefunden.':S.jf==='mine'?'Du hast gerade keinen Auftrag. Unter «Offen» findest du neue.':S.jf==='offen'?'Gerade sind keine Aufträge offen.':'Hier ist noch nichts.',S.jf==='mine'&&!q?`<button type="button" class="btn amber sm" data-jf="offen">Offene Aufträge ansehen</button>`:'');
 h+=L.slice(0,S.more).map(jobCard).join('');
 if(L.length>S.more)h+=`<button type="button" class="btn sec more" data-act="more">Weitere ${Math.min(30,L.length-S.more)} anzeigen</button>`;
 return h}

function vKal(){
 const y=S.calY,m=S.calM,t=today(),first=new Date(y,m,1),off=(first.getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),rows=Math.ceil((off+dim)/7);
 const by={};allEvents().forEach(e=>{(by[e.date]=by[e.date]||[]).push(e)});
 let g=['Mo','Di','Mi','Do','Fr','Sa','So'].map(w=>`<div class="wd">${w}</div>`).join('');
 for(let i=0;i<rows*7;i++){const d=new Date(y,m,1-off+i),ds=dstr(d),ev=by[ds]||[];const cls=['d',d.getMonth()!==m?'out':'',ds===t?'today':'',ds===S.calSel?'sel':''].join(' ');
  g+=`<button type="button" class="${cls}" data-day="${ds}" aria-label="${esc(fdate(ds))}${ev.length?', '+ev.length+' Termin'+(ev.length>1?'e':''):''}"><span>${d.getDate()}</span><span class="dots">${ev.slice(0,3).map(e=>`<i class="${e.privat?'p':e.fuer==='admin'?'a':''}"></i>`).join('')}</span></button>`}
 const sel=dayEvents(S.calSel);
 const up=allEvents().filter(e=>e.date>=t).sort(evSort).slice(0,8);
 let h=`<div class="ph"><div><h1>Kalender</h1><p>Rückrufe, Termine und Team-Daten. Erinnerungen kommen über den Kalender deines Handys.</p></div><button type="button" class="btn" data-act="newevent">${ic('plus')}Termin</button></div>`;
 h+=`<div class="g2 wide"><section class="card"><div class="calbar"><b>${MONL[m]} ${y}</b><div><button type="button" class="iconbtn" data-cal="-1" aria-label="Vorheriger Monat">${ic('left')}</button><button type="button" class="btn sec sm" data-cal="0">Heute</button><button type="button" class="iconbtn" data-cal="1" aria-label="Nächster Monat">${ic('chev')}</button></div></div><div class="cal">${g}</div>
 <div class="ch" style="margin-top:16px"><h2>${esc(relDay(S.calSel))}${relDay(S.calSel)!==fdate(S.calSel)?' · '+esc(fdate(S.calSel)):''}</h2><button type="button" class="lnk" data-act="newevent" data-d="${esc(S.calSel)}">+ Termin</button></div>${sel.length?sel.map(evRow).join(''):`<p class="meta">Keine Termine an diesem Tag.</p>`}</section>
 <section class="card"><div class="ch"><h2>Demnächst</h2></div>${up.length?up.map(e=>evRow({...e,title:e.title}).replace('<span class="evt">',`<span class="evt"><small>${esc(relDay(e.date))}</small>`)).join(''):empty('Keine kommenden Termine.')}<p class="hint lgd"><span><i></i>Team</span><span><i class="p"></i>Nur für dich</span><span><i class="a"></i>Rückruf durch ${esc(firm().chef)}</span></p></section></div>`;
 return h}

function vMelden(){
 const mine=myLeads();
 let h=`<div class="ph"><div><h1>Melden</h1><p>Interesse, Infos-Wunsch oder Abschluss? Hier meldest du den Kunden – ${esc(firm().chef)} übernimmt ab da.</p></div></div>`;
 h+=`<button type="button" class="btn block amber" data-act="newlead" style="margin-bottom:16px">${ic('plus')}Kunde melden</button>`;
 if(S.admin){const all=S.leads.slice().sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))),aktiv=l=>!['gewonnen','verloren'].includes(stOf(l));
  const cnt=k=>k==='aktiv'?all.filter(aktiv).length:k==='alle'?all.length:all.filter(l=>stOf(l)===k).length;
  const L=S.lf==='alle'?all:S.lf==='aktiv'?all.filter(aktiv):all.filter(l=>stOf(l)===S.lf);
  const t=today(),due=all.filter(aktiv).map(l=>({l,nx:(S.intern[l.id]||{}).naechster})).filter(x=>x.nx&&x.nx.text&&x.nx.date&&x.nx.date<=t);
  if(due.length)h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Fällige Schritte</h2>${pill(String(due.length),'new')}</div>${due.map(x=>`<div class="mini"><div><b>${esc(x.l.betrieb)}</b><small>${esc(x.nx.text)} · ${esc(relDay(x.nx.date))}</small></div><button type="button" class="btn sec sm" data-act="bew" data-id="${esc(x.l.id)}">Öffnen</button></div>`).join('')}</section>`;
  {const rk={abgegeben:0,angenommen:1,angeboten:2},um=Object.values(S.ums||{}).filter(u=>u.status in rk).sort((a,b)=>rk[a.status]-rk[b.status]||String(a.frist||'9').localeCompare(String(b.frist||'9')));
   if(um.length)h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Umsetzung</h2>${pill(String(um.length),um.some(u=>u.status==='abgegeben')?'new':'')}</div>${um.map(u=>`<div class="mini"><div><b>${esc(u.betrieb)}</b><small>${esc(who(u.uid))} · ${esc(UMS_ST[u.status])} · ${chf(u.betrag)}${u.frist&&u.status!=='abgegeben'?' · bis '+esc(fdate(u.frist)):''}</small></div><button type="button" class="btn ${u.status==='abgegeben'?'':'sec '}sm" data-act="ums" data-id="${esc(u.id)}">${u.status==='abgegeben'?'Prüfen':'Öffnen'}</button></div>`).join('')}</section>`}
  h+=`<h2 style="margin:6px 0 10px">Pipeline</h2><div class="chips">${['aktiv','neu','kontakt','entwurf','offerte','gewonnen','verloren','alle'].map(k=>`<button type="button" class="chip" data-lf="${k}" aria-pressed="${S.lf===k}">${k==='aktiv'?'Offen':k==='alle'?'Alle':STL[k]}<i>${cnt(k)}</i></button>`).join('')}</div>${L.length?L.map(l=>leadCard(l,true)).join(''):empty('Keine Meldungen in dieser Ansicht.')}`;
  h+=`<h2 style="margin:22px 0 10px">Deine eigenen Meldungen</h2>`}
 else h+=`<h2 style="margin:6px 0 10px">Deine Meldungen</h2>`;
 h+=mine.length?mine.map(l=>leadCard(l,false)).join(''):empty('Du hast noch nichts gemeldet.');
 return h}
function vMehr(){
 const nu=newsUnread(),needR=S.rules&&!consented(),pend=S.admin?S.members.filter(m=>m.status==='pending').length:0;
 const G=[['Team',[['news','news','Neuigkeiten','',nu],['umfragen','check','Umfragen','',offeneOhneStimme()],['rang','pulse','Live-Board & Rangliste','',0],['rollen','star','Rollen','',S.admin?rollenOffen().length:(S.rollenOk&&!(rolleDoc(S.me).antrag||[]).length?'!':0)],['aktivitaet','list','Aktivität','',0]]],
  ['Geld',[['provision','coin','Provision','',0],['topf','piggy','Firmen-Fonds','',S.admin?0:fondsAntraege().filter(u=>fondsStatus(u)==='offen'&&!meineWahl(u.id)).length],['recht','doc','Verträge & AGB','',S.admin||rechtOk(S.me)?0:'!']]],
  ['Lernen',[...(S.admin?[]:[['start','check','Start-Training',startNoetig()?'Noch offen':'Abgeschlossen',startNoetig()?'!':0]]),['uebung','list','Übungsrunde','Ohne echte Anrufe',0],['regeln','shield','Regeln & Kurzschulung','',needR?'!':0]]],
  ['Dein Handy',[['push','bell','Mitteilungen',S.pushState==='on'?'Eingeschaltet':'Ausgeschaltet',S.pushState==='off'?'!':0],['handy','phone','App aufs Handy','',0]]]];
 if(S.admin)G.push(['Verwaltung',[['team','team','Team & Zugänge','',pend],['abrechnung','coin','Abrechnung','',0],['sperre','x','Sperrliste','Nummern, die nie mehr angerufen werden',0],['kontrolle','shield','Anruf-Kontrolle','Auffälligkeiten und Stichproben',0]]]);
 const mi=([v,i,t,s,b])=>`<button type="button" class="mi" data-go="${v}"><span class="mic">${ic(i)}</span><span class="mt"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${b?`<span class="pill new">${esc(b)}</span>`:''}${ic('chev','chev')}</button>`;
 let h=`<div class="ph"><div><h1>Mehr</h1></div></div>`+G.map(([t,it])=>`<h2 class="mgh">${esc(t)}</h2><section class="card mgc"><div class="menu">${it.map(mi).join('')}${t==='Verwaltung'?`<button type="button" class="mi" data-act="settings"><span class="mic">${ic('gear')}</span><span class="mt"><b>Einstellungen</b></span>${ic('chev','chev')}</button>`:''}</div></section>`).join('');
 h+=`<section class="card"><div class="acct"><button type="button" class="avbtn" data-act="profil" aria-label="Profilbild ändern">${avatar(S.me,46)}<i>${ic('camera')}</i></button><div class="acctt"><b>${esc(S.myName||'Teammitglied')}</b><small>${esc(S.email||'')}${S.admin?' · Admin':''}</small></div><button type="button" class="btn sec sm" data-act="logout">Abmelden</button></div></section>`;
 h+=`<section class="card" style="margin-top:14px"><div class="ch"><h2>Look</h2><div class="seg2" role="group" aria-label="Look"><button type="button" class="${volt()?'on':''}" data-act="look" data-id="game">Volt</button><button type="button" class="${volt()?'':'on'}" data-act="look" data-id="klassisch">Ruhig</button></div></div><p class="hint" style="margin:4px 0 0">Volt: schwarz-gelb, mit Blitzen und Einblendungen. Ruhig: ohne Effekte, hell oder dunkel wie dein Handy. Gilt nur auf diesem Gerät.</p>${volt()?`<div class="ch" style="margin-top:10px"><h2 style="font-size:16px">Blitze</h2><div class="seg2" role="group" aria-label="Blitze"><button type="button" class="${blitzSchAn()?'on':''}" data-act="blitzSch" data-id="an">An</button><button type="button" class="${blitzSchAn()?'':'on'}" data-act="blitzSch" data-id="aus">Aus</button></div></div><div class="ch" style="margin-top:10px"><h2 style="font-size:16px">Töne</h2><div class="seg2" role="group" aria-label="Töne"><button type="button" class="${tonAn()?'on':''}" data-act="ton" data-id="an">An</button><button type="button" class="${tonAn()?'':'on'}" data-act="ton" data-id="aus">Aus</button></div></div>`:''}</section>`;
 h+=`<p class="foot">${esc(firm().name)} · Fragen? ${esc(firm().chef)}${firm().tel?', '+esc(firm().tel):''}</p>`;
 return h}
function vNews(){
 const seen=S.seenBefore;setTimeout(()=>{if(S.news[0])LS.set('seenNews',String(S.news[0].createdAt||''));updateChrome()},300);
 let h=backTo()+`<div class="ph"><div><h1>Neuigkeiten</h1><p>Wichtige News schickt ${esc(firm().chef)} zusätzlich per WhatsApp.</p></div>${S.admin?`<button type="button" class="btn" data-act="newnews">${ic('plus')}News schreiben</button>`:''}</div>`;
 h+=`<section class="card">${S.news.length?S.news.map(n=>newsItem(n,seen||'0')).join(''):empty('Noch keine Neuigkeiten.')}</section>`;
 return h}

function vAkt(){
 const list=S.admin?[...S.act,...(S.actA||[]).map(a=>({...a,nurAdmin:true}))].sort(byNew).slice(0,80):S.act;
 let h=backTo()+`<div class="ph"><div><h1>Aktivität</h1><p>${S.admin?'Was das Team sieht. Einträge mit «nur Admins» (Auszahlungen, Pipeline, Sperren, Rollen) sehen nur Admins.':'Die letzten Schritte im Team.'}</p></div></div>`;
 if(!list.length)return h+empty('Noch keine Aktivität.');
 let last='',body='';
 list.forEach(a=>{const d=a.createdAt?dstr(new Date(a.createdAt)):'';if(d!==last){body+=`<div class="day">${esc(d?relDay(d):'')}</div>`;last=d}const nm=who(a.by);body+=`<div class="fi"><span class="fav">${esc(a.by===S.me?initials(S.myName)||'DU':initials(S.names[a.by])||'?')}</span><div><p><b>${esc(nm)}</b> – ${esc(a.text)}${a.nurAdmin?' '+pill('nur Admins'):''}</p><small>${esc(a.createdAt?pad(new Date(a.createdAt).getHours())+':'+pad(new Date(a.createdAt).getMinutes()):'')}</small></div></div>`});
 return h+`<section class="card feed">${body}</section>`}

function vProv(){
 const c=pv(),ml=myLeads(),won=ml.filter(l=>bewOf(l).status==='gewonnen'),p=sumProv(ml);
 let h=backTo()+`<div class="ph"><div><h1>Provision</h1><p>Zählt, sobald ${esc(firm().chef)} deine Meldung auf «Gewonnen» setzt. Beträge brutto – netto nach den Lohnabzügen.</p></div></div>`;
 h+=`<div class="kpis"><div class="kpi"><b>${chf(p.o)}</b><span>Einmalig</span></div><div class="kpi"><b>${chf(p.m)}</b><span>Pro Monat aus Abos</span></div><div class="kpi"><b>${won.length}</b><span>Abschlüsse</span></div></div>`;
 h+=geldRechner();
 const cur=mkey(new Date()),months=[0,-1,-2,-3,-4,-5].map(n=>addM(cur,n)).map(M=>({M,r:(calcAbr(M)[S.me])||null,pay:S.pay[M+'_'+S.me]||null})).filter(x=>x.r||x.pay);
 h+=`<section class="card" style="margin-bottom:14px"><h2 style="margin-bottom:6px">Pro Monat</h2>${months.length?months.map(x=>{const br=x.r?x.r.total:(x.pay&&x.pay.betrag)||0,L=lohn(br,S.me),net=x.pay&&x.pay.netto!=null?x.pay.netto:L.netto;return `<div class="mini"><div><b>${esc(mlabel(x.M))}</b><small>${x.r?x.r.items.map(i=>esc(i.betrieb)+' ('+esc(i.art)+')').join(' · '):''}</small></div><div style="text-align:right"><b>${chf(br)}</b><small style="display:block;color:var(--mute);font-size:12.5px">${L.inhaber?'':net!==br?'netto '+chf(net)+' · ':''}${x.pay?'ausbezahlt '+esc(fdate(x.pay.bezahltAm)):'offen'}</small></div></div>`}).join(''):`<p class="meta">Noch keine Provision. Die erste kommt mit dem ersten Abschluss!</p>`}</section>`;
 h+=`<div class="g2"><section class="card"><h2>So wird gerechnet</h2><ol class="calc"><li><b>Verkaufspreis</b> des Kunden</li><li>minus MWST${c.mwst>0?' ('+c.mwst+' %)':' (zurzeit keine)'} und <b>direkte Kosten</b> des Auftrags</li><li>davon <b>${c.topf} % in den Firmen-Fonds</b></li><li>vom Rest bekommst du bei Verkäufen <b>${c.erster} % auf deinen allerersten Abschluss</b>, danach den <b>Satz deines Rangs</b> (zurzeit ${rangVon(gesamtPunkte(S.me)).r.satz} % als ${esc(rangVon(gesamtPunkte(S.me)).r.name)}), bei Abos <b>${c.aboAnteil} %</b>${c.aboMonate?' (höchstens '+c.aboMonate+' Monatsraten pro Abo)':''}</li></ol>${provBeispiel()}<div class="row-btns"><button type="button" class="btn sec sm" data-act="rechtdoc" data-id="reglement">Provisionsreglement</button><button type="button" class="btn ghost sm" data-go="topf">Firmen-Fonds ansehen</button></div></section>
 <section class="card"><h2>Deine Abschlüsse</h2>${won.length?won.map(l=>{const q=prov(l);return `<div class="mini"><div><b>${esc(l.betrieb)}</b><small>${esc([l.paket,l.abo&&('Abo '+l.abo)].filter(Boolean).join(' · '))}</small></div><b style="white-space:nowrap">${chf(q.o)}${q.m?' + '+chf(q.m)+'/Mt.':''}</b></div>`}).join(''):empty('Noch keine Abschlüsse – das kommt!')}</section></div>`+provRechnung()+umsListe();
 if(S.admin)h+=`<div class="row-btns"><button type="button" class="btn sec" data-go="abrechnung">Zur Abrechnung fürs ganze Team</button></div>`;
 return h}
function rulesHTML(t){let h='',open=false;const close=()=>{if(open){h+='</ul>';open=false}};
 String(t||'').split(/\r?\n/).forEach(raw=>{const l=raw.trim();if(!l){close();return}if(l.startsWith('# ')){close();h+=`<h3>${esc(l.slice(2))}</h3>`;return}const no=l.startsWith('! ');if(no||l.startsWith('- ')){if(!open){h+='<ul class="rl">';open=true}h+=`<li class="${no?'no':'ok'}">${ic(no?'x':'check')}<span>${esc(l.slice(2))}</span></li>`;return}close();h+=`<p>${esc(l)}</p>`});close();return h}
function vRegeln(){
 let h=backTo()+`<div class="ph"><div><h1>Regeln</h1><p>Für alle im Team. Wer Aufträge annimmt, hält sich daran.</p></div>${S.admin?`<button type="button" class="btn sec" data-act="rulesedit">Regeln bearbeiten</button>`:''}</div>`;
 if(!S.rules||!S.rules.text)return h+empty('Die Regeln werden gerade erstellt.');
 const c=S.me&&S.consent[S.me],q=c&&c.quiz&&c.quiz.ok;
 let box;
 if(S.admin&&!c)box=`<div class="okline">${ic('check')}Als Admin musst du die Regeln nicht bestätigen.</div>`;
 else if(consented()&&c)box=`<div class="okline">${ic('check')}Bestätigt am ${esc(fdate(dstr(new Date(c.at))))}${q?' · Kurzschulung bestanden':''}.</div>`;
 else box=`<div class="consent"><p style="margin:0">Lies die Regeln unten. Danach beantwortest du 5 kurze Fragen – dann kannst du Aufträge annehmen.</p><label class="check"><input type="checkbox" id="cons_ck"><span>Ich habe die Regeln gelesen und halte mich daran.</span></label><button type="button" class="btn block" data-act="quiz">Weiter zur Kurzschulung</button></div>`;
 if(S.admin&&regelnAlt())h+=`<div class="banner warn"><p>Der Abschnitt «Provision» in den Regeln ist nicht mehr aktuell. Mit einem Tipp steht dort die aktuelle Rechnung.</p><button type="button" class="btn sm" data-act="regelnprov">Regeln aktualisieren</button></div>`;
 h+=`<section class="card" style="margin-bottom:14px">${box}<p class="hint">Version ${esc(rulesV())}${S.rules.updatedAt?' · Stand '+esc(fdate(dstr(new Date(S.rules.updatedAt)))):''}</p></section>`;
 h+=`<section class="card rules">${rulesHTML(S.rules.text)}</section>`;
 return h}
function vHandy(){
 return backTo()+`<div class="ph"><div><h1>Aufs Handy</h1><p>So liegt die App wie jede andere App auf deinem Startbildschirm.</p></div></div>
 <div class="g2"><section class="card"><h2>iPhone</h2><ol class="steps"><li>Den Link zur App in <b>Safari</b> öffnen.</li><li>Unten auf <b>Teilen</b> tippen (Quadrat mit Pfeil nach oben).</li><li><b>«Zum Home-Bildschirm»</b> wählen, dann <b>«Hinzufügen»</b>.</li><li>Die App ab jetzt über das neue Symbol öffnen und einmal anmelden.</li></ol></section>
 <section class="card"><h2>Android</h2><ol class="steps"><li>Den Link in <b>Chrome</b> öffnen.</li><li>Oben rechts auf <b>⋮</b> tippen.</li><li><b>«App installieren»</b> oder <b>«Zum Startbildschirm hinzufügen»</b> wählen.</li><li>Die App über das neue Symbol öffnen und einmal anmelden.</li></ol></section></div>
 <section class="card" style="margin-bottom:14px"><h2>Erinnerungen</h2><p class="meta">So verpasst du keinen Rückruf:</p><ul class="rl"><li class="ok">${ic('check')}<span><b>Mitteilungen einschalten:</b> Unter Mehr → Mitteilungen auf «Einschalten» tippen. Auf dem iPhone geht das erst, wenn die App auf dem Home-Bildschirm liegt.</span></li><li class="ok">${ic('check')}<span><b>Termine und Rückrufe:</b> Beim Eintragen wählst du, wann dich die App erinnert – zum Beispiel 15 Minuten vorher. Ganz ohne Google- oder Outlook-Konto.</span></li><li class="ok">${ic('check')}<span><b>News:</b> Wichtiges schickt ${esc(firm().chef)} zusätzlich per WhatsApp.</span></li><li class="ok">${ic('check')}<span><b>Jeden Morgen kurz öffnen:</b> Unter «Heute» siehst du alle Rückrufe und Termine des Tages.</span></li></ul></section>
 <section class="card"><h2>Gut zu wissen</h2><ul class="rl"><li class="ok">${ic('check')}<span>Du meldest dich mit deiner E-Mail und deinem Passwort an. Passwort vergessen? Auf der Anmeldeseite auf «Passwort vergessen?» tippen.</span></li><li class="ok">${ic('check')}<span>Funktioniert auf iPhone, Android und am Computer.</span></li><li class="ok">${ic('check')}<span>Auf fremden Geräten nach der Arbeit abmelden: Mehr → Abmelden.</span></li></ul></section>`}
function memberStats(id){const c=S.consent[id],lj=S.leads.filter(l=>l.by===id),lim=new Date(Date.now()-7*864e5).toISOString();return{ok:!!c&&(+c.version||0)>=rulesV(),quiz:!!(c&&c.quiz&&c.quiz.ok),bei:S.jobs.filter(j=>j.status==='angenommen'&&j.assignee===id).length,done:S.jobs.filter(j=>j.doneBy===id&&String(j.doneAt||'')>=lim).length,leads:lj.length,won:lj.filter(l=>bewOf(l).status==='gewonnen').length,p:sumProv(lj)}}
function vTeam(){
 if(!S.admin)return backTo()+empty('Nur für Admins.');
 const pend=S.members.filter(m=>m.status==='pending').sort((a,b)=>String(a.createdAt||'').localeCompare(String(b.createdAt||'')));
 const actv=S.members.filter(m=>m.status==='active').map(m=>({...m,st:memberStats(m.id)})).sort((a,b)=>b.st.leads-a.st.leads||String(a.name||'').localeCompare(String(b.name||'')));
 const blk=S.members.filter(m=>m.status==='blocked');
 const stale=S.jobs.filter(j=>j.status==='angenommen'&&j.claimedAt&&Date.now()-new Date(j.claimedAt).getTime()>3*864e5);
 let h=backTo()+`<div class="ph"><div><h1>Team & Zugänge</h1><p>Nur für Admins sichtbar. Neue Konten sehen erst nach deiner Freigabe etwas.</p></div></div>`;
 h+=teamStartCard()||`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Aufträge fürs Team</h2>${pill('freigegeben','ok')}</div><p class="meta">Seit ${esc(S.betrieb&&S.betrieb.teamSeit?fdate(dstr(new Date(S.betrieb.teamSeit))):'–')}</p><div class="row-btns"><button type="button" class="btn sec" data-act="teamzu">Aufträge pausieren</button></div></section>`;
 h+=fortschrittKarte();
 h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Neue Anmeldungen</h2>${pend.length?pill(pend.length+' offen','new'):''}</div>${pend.length?pend.map(m=>`<div class="mini wrapm"><div><b>${esc(m.name||'Ohne Namen')}</b><small>${esc(m.email||'')} · ${esc(ago(m.createdAt))}</small></div><div class="row-btns"><button type="button" class="btn sm" data-act="approve" data-id="${esc(m.id)}">Freigeben</button><button type="button" class="btn sec sm danger" data-act="reject" data-id="${esc(m.id)}">Ablehnen</button></div></div>`).join(''):`<p class="meta">Keine offenen Anmeldungen. Schick deinen Leuten den Link zur App – sie erstellen dort selbst ein Konto, und du gibst es hier frei.</p>`}</section>`;
 h+=`<section class="card" style="margin-bottom:14px"><h2 style="margin-bottom:6px">Team</h2><div class="scroll"><table class="stack"><thead><tr><th>Person</th><th>Regeln</th><th class="r">In Arbeit</th><th class="r">Erledigt 7 T.</th><th class="r">Meldungen</th><th class="r">Gewonnen</th><th class="r">Provision</th><th></th></tr></thead><tbody>${actv.length?actv.map(m=>{const r=m.st;return `<tr><td class="nm" data-l="Person">${esc(m.name||'')}${m.role==='admin'?' '+pill('Admin','mine'):' '+rollenPills(m.id)}</td><td data-l="Regeln">${r.ok&&r.quiz?pill('bestanden','won'):m.role==='admin'?'–':r.ok?pill('Quiz fehlt','open'):pill('fehlt','lost')}</td><td class="r" data-l="In Arbeit">${r.bei}</td><td class="r" data-l="Erledigt 7 T.">${r.done}</td><td class="r" data-l="Meldungen">${r.leads}</td><td class="r" data-l="Gewonnen">${r.won}</td><td class="r" data-l="Provision">${chf(r.p.o)}${r.p.m?' + '+chf(r.p.m)+'/Mt.':''}</td><td class="r" data-l=""><button type="button" class="btn sec sm" data-act="member" data-id="${esc(m.id)}">Verwalten</button></td></tr>`}).join(''):'<tr><td colspan="8">Noch niemand freigegeben.</td></tr>'}</tbody></table></div></section>`;
 if(blk.length)h+=`<section class="card" style="margin-bottom:14px"><h2 style="margin-bottom:6px">Gesperrt</h2>${blk.map(m=>`<div class="mini wrapm"><div><b>${esc(m.name||'')}</b><small>${esc(m.email||'')}</small></div><button type="button" class="btn sec sm" data-act="unblock" data-id="${esc(m.id)}">Entsperren</button></div>`).join('')}</section>`;
 h+=`<h2 style="margin:6px 0 10px">Seit über 3 Tagen in Arbeit</h2>${stale.length?stale.map(jobCard).join(''):empty('Alles im grünen Bereich.')}`;
 return h}
const VIEWS={topf:vTopf,recht:vRecht,heute:vHeute,auftraege:vJobs,kalender:vKal,melden:vMelden,mehr:vMehr,news:vNews,aktivitaet:vAkt,provision:vProv,regeln:vRegeln,handy:vHandy,team:vTeam,rang:vRang,kontrolle:vKontrolle,abrechnung:vAbr,sperre:vSperre,push:vPush,umfragen:vUmfragen,rollen:vRollen,start:vStartFertig,uebung:vUebung,projekt:vProjekt,chat:vChat,chatraum:vChatraum};
const TAB_OF={chatraum:'chat',topf:'mehr',recht:'mehr',news:'mehr',aktivitaet:'mehr',provision:'mehr',regeln:'mehr',handy:'mehr',team:'mehr',rang:'mehr',kontrolle:'mehr',abrechnung:'mehr',sperre:'mehr',push:'mehr',umfragen:'mehr',rollen:'mehr',start:'heute',uebung:'heute',projekt:'melden'};

/* ---------- Formulare ---------- */
/* Ergebnis nach dem Anruf: ein Tipp speichert. Ansprechperson und Notiz sind freiwillig und werden mitgespeichert. */
const RQ=[['nicht','Nicht erreicht'],['spaeter','Später nochmals'],['interesse','Interesse','g'],['infos','Infos per Mail','g'],['rueckruf','Rückruf vereinbart','g'],['falsch','Nummer falsch'],['kein','Kein Interesse','x'],['werbung','Keine Werbung','x']];
function wvZeiten(){const d=new Date(),t=today(),h=d.getHours()+d.getMinutes()/60,L=[];
 if(h<19){const x=new Date(d.getTime()+36e5);let m=Math.ceil(x.getMinutes()/15)*15;if(m===60){x.setHours(x.getHours()+1);m=0}if(dstr(x)===t)L.push(['In 1 Std.',t,pad(x.getHours())+':'+pad(m)])}
 if(h<13.5)L.push(['Heute 14 Uhr',t,'14:00']);if(h<16.5)L.push(['Heute 17 Uhr',t,'17:00']);
 const wd=naechsteWerktage(2),lb=s=>s===addDays(t,1)?'Morgen':WD[pday(s).getDay()];
 L.push([lb(wd[0])+' 9 Uhr',wd[0],'09:00'],[lb(wd[0])+' 14 Uhr',wd[0],'14:00'],[lb(wd[1])+' 9 Uhr',wd[1],'09:00']);return L}
function naechsteWerktage(n){const L=[];let s=today();while(L.length<n){s=addDays(s,1);const g=pday(s).getDay();if(g>0&&g<6)L.push(s)}return L}
function openResult(j){const v=(+j.versuche||0)+1;
 openSheet({title:'Ergebnis eintragen',body:`<p class="shsub">${esc(j.betrieb)} · ${esc(j.telefon||'')}</p>
 <div class="f2 qin"><label class="f"><span>Ansprechperson</span><input name="kontakt" id="r_k" autocomplete="off" placeholder="freiwillig" value="${esc(j.kontakt||'')}"></label><label class="f"><span>Notiz</span><input name="notiz" id="r_n" autocomplete="off" placeholder="freiwillig" value="${esc(j.notiz||'')}"></label></div>
 <div id="r_step"><div class="qgrid">${RQ.map(([k,t,c])=>`<button type="button" class="qb${c==='x'?' bad':c==='g'?' good':''}" data-q="${k}">${esc(t)}${k==='nicht'?`<small>${v}. Versuch${v>=3?' · schliesst ab':''}</small>`:''}</button>`).join('')}</div></div>`,
 onOpen:f=>{const st=f.querySelector('#r_step');let sure=null;
  const run=async fn=>{f.querySelectorAll('.qb,.btn').forEach(x=>x.disabled=true);try{await fn()}catch(err){console.error(err);toast(errMsg(err));f.querySelectorAll('.qb,.btn').forEach(x=>x.disabled=false)}};
  f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!st.contains(b))return;const D=b.dataset,q=D.q;
   if(q==='kein'||q==='werbung'){if(sure!==b){if(sure){sure.classList.remove('sure');sure.textContent=sure.dataset.lbl}sure=b;D.lbl=b.textContent;b.classList.add('sure');b.textContent='Sicher? Nochmals tippen';return}}
   if(q==='nicht'||q==='falsch'||q==='kein'||q==='werbung')return run(()=>resFertig(j,q,f));
   if(q==='spaeter'||q==='rueckruf'){st.innerHTML=`<p class="lbl">${q==='rueckruf'?'Rückruf vereinbart – wann?':'Wann nochmals anrufen?'}</p><div class="qgrid">${wvZeiten().map(([t,d,h])=>`<button type="button" class="qb" data-wv="${q}" data-d="${d}" data-t="${h}">${esc(t)}<small>${esc(fdate(d))} · ${esc(h)}</small></button>`).join('')}<button type="button" class="qb" data-wvx="${q}">Andere Zeit</button></div>`;return}
   if(D.wv)return run(()=>resWv(j,D.wv,D.d,D.t,f));
   if(D.wvx){st.innerHTML=`<div class="f2"><label class="f"><span>Datum</span><input type="date" id="r_d" min="${today()}" value="${naechsteWerktage(1)[0]}"></label><label class="f"><span>Uhrzeit</span><input type="time" id="r_t" value="09:00"></label></div><button type="button" class="btn block" data-wvs="${D.wvx}" style="margin-top:12px">Speichern</button>`;return}
   if(D.wvs){const d=f.querySelector('#r_d').value,t=f.querySelector('#r_t').value;if(!d){toast('Bitte ein Datum wählen.');return}return run(()=>resWv(j,D.wvs,d,t,f))}
   if(q==='interesse'){const h=new Date().getHours(),w=naechsteWerktage(1)[0],o=[];if(h<17)o.push(['Heute',today()]);o.push([w===addDays(today(),1)?'Morgen':WDL[pday(w).getDay()],w],['Ohne Termin','']);
    st.innerHTML=`<p class="lbl">Wann soll ${esc(firm().chef)} zurückrufen?</p><div class="qgrid">${o.map(([t,d])=>`<button type="button" class="qb good" data-lead="interesse" data-d="${d}">${esc(t)}</button>`).join('')}</div><button type="button" class="lnk" data-mehr="interesse" style="margin-top:12px">Mehr Angaben (Paket, Abo, Wunschzeit)</button>`;return}
   if(q==='infos'){st.innerHTML=`<label class="f"><span>E-Mail-Adresse für die Infos</span><input type="email" id="r_m" autocomplete="off" inputmode="email" placeholder="z. B. info@betrieb.ch"></label><button type="button" class="btn block" data-lead="infos" style="margin-top:12px">Melden</button><button type="button" class="lnk" data-mehr="infos" style="margin-top:12px">Mehr Angaben (Paket, Abo, Wunschzeit)</button>`;f.querySelector('#r_m').focus();return}
   if(D.lead){let mail='';if(D.lead==='infos'){mail=f.querySelector('#r_m').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){toast('Bitte die E-Mail-Adresse eintragen.');return}}return run(()=>resLead(j,D.lead,f,{date:D.d||'',mail}))}
   if(D.mehr){const m=f.querySelector('#r_m');return run(()=>resLead(j,D.mehr,f,{mail:m?m.value.trim():'',mehr:true}))}})}})}
function resStart(j,r,f){const E=f.elements,kontakt=E.kontakt.value.trim(),notiz=E.notiz.value.trim(),label=(RES.find(x=>x[0]===r)||[])[1]||r;
 return {ref:db.doc('jobs/'+j.id),base:{ergebnis:label,notiz,kontakt,updatedAt:now()},label,kontakt,notiz}}
async function resFertig(j,r,f){const {ref,base,label}=resStart(j,r,f);
 if(r==='nicht'){const v=(+j.versuche||0)+1;if(v>=3){await ref.update({...base,ergebnis:'Nicht erreicht (3 Versuche)',versuche:v,status:'erledigt',doneBy:S.me,doneAt:now(),wiedervorlage:null});bumpStat('anrufe');await log('done',`«${j.betrieb}»: 3× nicht erreicht, abgeschlossen`);closeSheet();toast('3 Versuche – der Auftrag ist abgeschlossen.')}else{await ref.update({...base,versuche:v});bumpStat('anrufe');await log('try',`«${j.betrieb}»: nicht erreicht (${v}. Versuch)`);closeSheet();toast(`Notiert: ${v}. Versuch. Probier es später nochmals.`)}return}
 const status=(r==='kein'||r==='werbung')?'gesperrt':'erledigt';if(status==='gesperrt')await addSperre(j,label);
 await ref.update({...base,status,doneBy:S.me,doneAt:now(),wiedervorlage:null});bumpStat('anrufe');await log('done',`«${j.betrieb}»: ${label}`);
 closeSheet();toast(status==='gesperrt'?'Abgeschlossen. Der Betrieb wird nicht mehr angerufen.':'Abgeschlossen.')}
async function resWv(j,r,d,t,f){const {ref,base,label,kontakt,notiz}=resStart(j,r,f);
 await ref.update({...base,wiedervorlage:{date:d,time:t}});bumpStat('anrufe');
 await db.collection(privPath()).add({title:(r==='rueckruf'?'Rückruf: ':'Nochmals anrufen: ')+j.betrieb,date:d,time:t,dauer:15,erinnern:15,ort:'',notiz:[j.telefon,kontakt&&'Ansprechperson: '+kontakt,notiz].filter(Boolean).join(' · '),jobId:j.id,by:S.me,createdAt:now()});
 await log('wv',`«${j.betrieb}»: ${label} – ${fdate(d)}${t?' '+t:''}`);
 closeSheet();toast(`Gespeichert: ${relDay(d)}${t?' um '+t:''}. `+(S.pushState==='on'?'Die App erinnert dich 15 Minuten vorher.':'Schalte die Mitteilungen ein, damit die Erinnerung kommt.'))}
async function resLead(j,r,f,{date='',mail='',mehr=false}={}){const {ref,base,label,kontakt,notiz}=resStart(j,r,f),art=r==='infos'?'Infos per Mail':'Interesse';
 await ref.update({...base,status:'erledigt',doneBy:S.me,doneAt:now(),wiedervorlage:null});bumpStat('anrufe');await log('done',`«${j.betrieb}»: ${label}`);
 if(mehr){closeSheet();openLead({betrieb:j.betrieb,kontakt,telefon:mail||j.telefon,jobId:j.id,art,notiz});toast('Ergänze die Angaben und tippe auf «Meldung abgeben».');return}
 const lead={betrieb:j.betrieb,kontakt,kontaktinfo:[mail,j.telefon].filter(Boolean).join(' · '),art,paket:'',abo:'',rueckruf:date?{date,time:''}:null,notiz,jobId:j.id,stufe:einsch(j).stufe,by:S.me,createdAt:now()};
 const lr=await db.collection('leads').add(lead);bumpStat('meldungen');
 if(date)await db.collection('events').add({title:'Rückruf: '+lead.betrieb,date,time:'',dauer:15,fuer:'admin',ort:'',notiz:[kontakt,lead.kontaktinfo,notiz].filter(Boolean).join(' · '),leadId:lr.id,by:S.me,createdAt:now()});
 await log('lead',`${r==='infos'?'Infos-Wunsch':'Interesse'} gemeldet: «${lead.betrieb}»`);
 closeSheet();toast('Gemeldet. '+firm().chef+' übernimmt ab hier.')}

function openLead(p={}){
 const names=[...new Set([...myJobs(),...S.jobs.filter(j=>S.me&&j.doneBy===S.me)].map(j=>j.betrieb).filter(Boolean))];
 const sel=(v,x)=>v===x?' selected':'';
 openSheet({title:'Kunde melden',submit:'Meldung abgeben',body:`<label class="f"><span>Betrieb *</span><input name="betrieb" id="l_b" required list="l_dl" autocomplete="off" value="${esc(p.betrieb||'')}"><datalist id="l_dl">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
 <div class="f2"><label class="f"><span>Ansprechperson</span><input name="kontakt" id="l_k" autocomplete="off" value="${esc(p.kontakt||'')}"></label><label class="f"><span>Telefon oder E-Mail</span><input name="info" id="l_i" autocomplete="off" value="${esc(p.telefon||'')}"></label></div>
 <label class="f"><span>Was ist passiert? *</span><select name="art" id="l_a"><option value="Interesse"${sel(p.art,'Interesse')}>Interesse – bitte zurückrufen</option><option value="Infos per Mail"${sel(p.art,'Infos per Mail')}>Infos per Mail schicken</option><option value="Abschluss"${sel(p.art,'Abschluss')}>Abschluss – Kunde hat zugesagt</option></select></label>
 <div class="f2"><label class="f"><span>Website-Paket</span><select name="paket" id="l_p"><option value="">noch offen</option><option value="Start">Start · 490.–</option><option value="Business">Business · 890.–</option><option value="Business Plus">Business Plus · 1’390.–</option><option value="Anderes">Anderes</option></select></label><label class="f"><span>Betreuungs-Abo</span><select name="abo" id="l_ab"><option value="">keins / offen</option><option value="Basis">Basis · 39.–/Mt.</option><option value="Plus">Plus · 79.–/Mt.</option><option value="Premium">Premium · 149.–/Mt.</option></select></label></div>
 <p class="lbl">Wunschtermin für den Rückruf (optional)</p><div class="f2"><label class="f" style="margin-top:0"><span>Datum</span><input type="date" name="d" id="l_d" min="${today()}"></label><label class="f" style="margin-top:0"><span>Uhrzeit</span><input type="time" name="t" id="l_t"></label></div>
 <label class="f"><span>Notiz</span><textarea name="notiz" id="l_n" placeholder="Was wünscht der Kunde? Wann ist er erreichbar?">${esc(p.notiz||'')}</textarea></label><input type="hidden" name="jobId" value="${esc(p.jobId||'')}">`,
 onSubmit:async f=>{const E=f.elements,d=E.d.value,t=E.t.value;
  const lead={betrieb:E.betrieb.value.trim(),kontakt:E.kontakt.value.trim(),kontaktinfo:E.info.value.trim(),art:E.art.value,paket:E.paket.value,abo:E.abo.value,rueckruf:d?{date:d,time:t}:null,notiz:E.notiz.value.trim(),jobId:E.jobId.value||null,by:S.me,createdAt:now()};{const jj=lead.jobId&&S.jobs.find(x=>x.id===lead.jobId);if(jj)lead.stufe=einsch(jj).stufe}
  if(!lead.betrieb){toast('Bitte den Betrieb angeben.');return false}
  const ref=await db.collection('leads').add(lead);bumpStat('meldungen');
  if(d)await db.collection('events').add({title:'Rückruf: '+lead.betrieb,date:d,time:t,dauer:15,fuer:'admin',ort:'',notiz:[lead.kontakt,lead.kontaktinfo,lead.notiz].filter(Boolean).join(' · '),leadId:ref.id,by:S.me,createdAt:now()});
  await log('lead',`${lead.art==='Abschluss'?'Abschluss':lead.art==='Infos per Mail'?'Infos-Wunsch':'Interesse'} gemeldet: «${lead.betrieb}»`);
  toast('Gemeldet. '+firm().chef+' übernimmt ab hier.')}})}

function openBew(l){const b=bewOf(l),it=S.intern[l.id]||{},st=stOf(l),dE=b.betrag!=null?b.betrag:(PAKET[l.paket]||0),dM=b.aboBetrag!=null?b.aboBetrag:(ABO[l.abo]||0),nx=it.naechster||{};
 openSheet({title:'Meldung bearbeiten',submit:'Speichern',body:`<p class="shsub">${esc(l.betrieb)} · gemeldet von ${esc(who(l.by))}</p>
 <p class="lbl" style="margin-top:6px">Stufe</p><div class="opts two">${STUFEN.map(k=>`<label class="opt"><input type="radio" name="st" value="${k}"${k===st?' checked':''}><span><b>${esc(STL[k])}</b></span></label>`).join('')}</div>
 <p class="lbl">Nächster Schritt</p><div class="f2"><label class="f" style="margin-top:0"><span>Was</span><input name="nt" id="b_nt" value="${esc(nx.text||'')}" placeholder="z. B. Entwurf schicken"></label><label class="f" style="margin-top:0"><span>Bis wann</span><input type="date" name="nd" id="b_nd" value="${esc(nx.date||'')}"></label></div>
 <div class="f2"><label class="f"><span>Einmalig (CHF)</span><input type="number" inputmode="decimal" min="0" step="0.05" name="e" id="b_e" value="${esc(dE)}"></label><label class="f"><span>Abo pro Monat (CHF)</span><input type="number" inputmode="decimal" min="0" step="0.05" name="m" id="b_m" value="${esc(dM)}"></label></div>
 <label class="f"><span>Provisionssatz % (leer = automatisch nach Rang)</span><input type="number" inputmode="decimal" min="0" max="100" step="0.5" name="sz" id="b_sz" value="${esc(b.satz??'')}"></label>
 <div class="f2"><label class="f"><span>Direkte Kosten einmalig (CHF)</span><input type="number" inputmode="decimal" min="0" step="0.05" name="k" id="b_k" value="${esc(b.kosten||0)}"></label><label class="f"><span>Kosten Abo pro Monat (CHF)</span><input type="number" inputmode="decimal" min="0" step="0.05" name="km" id="b_km" value="${esc(b.aboKosten||0)}"></label></div>
 <div id="b_won"${st==='gewonnen'?'':' hidden'}><div class="f2"><label class="f"><span>Gewonnen am</span><input type="date" name="gw" id="b_gw" value="${esc(b.gewonnenAm||today())}"></label><label class="f"><span>Abo ab (Monat)</span><input type="month" name="as" id="b_as" value="${esc(b.aboStart||addM(mkey(new Date()),1))}"></label></div><label class="f"><span>Abo gekündigt per (leer = läuft)</span><input type="month" name="ae" id="b_ae" value="${esc(b.aboEnde||'')}"></label></div>
 <p class="hint" id="b_h"></p><label class="f"><span>Interne Notiz (nur Admins)</span><textarea name="n" id="b_n">${esc(it.notiz||b.notiz||'')}</textarea></label>${(it.verlauf||[]).length?`<p class="hint">Verlauf: ${it.verlauf.slice(-6).map(v=>esc(STL[v.status]||v.status)+' '+esc(fdate(dstr(new Date(v.at))))).join(' → ')}</p>`:''}`,
 onOpen:f=>{const u=()=>{f.querySelector('#b_won').hidden=f.elements.st.value!=='gewonnen';const c=pv(),E=f.elements,si=satzInfo(l,{status:'gewonnen',gewonnenAm:E.gw.value||today(),satz:E.sz.value===''?null:+E.sz.value}),x=rechne(E.e.value,E.k.value,si.satz),y=rechne(E.m.value,E.km.value,c.aboAnteil);f.querySelector('#b_h').textContent='Bei «Gewonnen»: Firmen-Fonds '+chf(x.topf)+', Provision '+chf(x.du)+' einmalig ('+si.satz+' %, '+si.grund+')'+((+E.m.value||0)?' · pro Monat Firmen-Fonds '+chf(y.topf)+', Provision '+chf(y.du):'')+'. Direkte Kosten nur mit Beleg.'};u();f.addEventListener('input',u);f.addEventListener('change',u)},
 onSubmit:async f=>{const E=f.elements,ns=E.st.value||'neu',won=ns==='gewonnen',ym=/^\d{4}-\d{2}$/;
  const as=E.as.value.trim(),ae=E.ae.value.trim();if((won&&as&&!ym.test(as))||(ae&&!ym.test(ae))){toast('Monat bitte als JJJJ-MM angeben, z. B. 2027-01.');return false}
  await saveStage(l,ns,{betrag:+E.e.value||0,aboBetrag:+E.m.value||0,kosten:Math.max(0,+E.k.value||0),aboKosten:Math.max(0,+E.km.value||0),satz:E.sz.value===''?null:Math.min(100,Math.max(0,+E.sz.value||0)),gewonnenAm:won?(E.gw.value||today()):(b.gewonnenAm||null),aboStart:won?(as||null):(b.aboStart||null),aboEnde:ae||null},{notiz:E.n.value.trim(),naechster:E.nt.value.trim()?{text:E.nt.value.trim(),date:E.nd.value||''}:null});toast('Gespeichert.')}})}
function openNewEvent(date){
 openSheet({title:'Termin eintragen',submit:'Termin speichern',body:`<label class="f"><span>Titel *</span><input name="title" id="e_t" required autocomplete="off" placeholder="z. B. Rückruf Coiffeur Rolly"></label>
 <div class="f2"><label class="f"><span>Datum *</span><input type="date" name="d" id="e_d" required value="${esc(date||S.calSel||today())}"></label><label class="f"><span>Uhrzeit</span><input type="time" name="tm" id="e_tm"></label></div>
 <div class="f2">${erinnernSel('e_er')}<label class="f"><span>Dauer</span><select name="du" id="e_du"><option value="15">15 Min.</option><option value="30" selected>30 Min.</option><option value="60">1 Std.</option><option value="90">1,5 Std.</option><option value="120">2 Std.</option></select></label></div>
 <label class="f"><span>Ort</span><input name="ort" id="e_o" autocomplete="off" placeholder="z. B. Telefon"></label>
 <label class="f"><span>Notiz</span><textarea name="n" id="e_n"></textarea></label>
 <p class="lbl">Wer sieht den Termin?</p><div class="opts two"><label class="opt"><input type="radio" name="vis" value="me" checked><span><b>Nur ich</b></span></label><label class="opt"><input type="radio" name="vis" value="team"><span><b>Ganzes Team</b></span></label></div><p class="hint">Ohne Uhrzeit wird es ein ganztägiger Termin, die Erinnerung kommt dann um 7.30 Uhr. Die App erinnert dich mit einer Mitteilung – ganz ohne Google- oder Outlook-Konto.</p>`,
 onSubmit:async f=>{const E=f.elements;if(!S.me){toast('Bitte zuerst anmelden.');return false}const team=E.vis.value==='team';
  const ev={title:E.title.value.trim(),date:E.d.value,time:E.tm.value,dauer:+E.du.value||30,erinnern:+E.er.value,ort:E.ort.value.trim(),notiz:E.n.value.trim(),by:S.me,createdAt:now()};
  if(!ev.title||!ev.date){toast('Bitte Titel und Datum angeben.');return false}
  const r=await db.collection(team?'events':privPath()).add(ev);if(team)await log('event',`Termin «${ev.title}» am ${fdate(ev.date)} eingetragen`);
  S.calSel=ev.date;{const d=pday(ev.date);S.calY=d.getFullYear();S.calM=d.getMonth()}
  closeSheet();openEvent({...ev,id:r.id,privat:!team},true);return false}})}

function openEvent(e,fresh){
 const canDel=e.privat||e.by===S.me||S.admin;const tm=e.time?e.time+' – '+endTime(e):'ganztägig';
 const m=erMin(e),fuerMich=e.privat||e.fuer!=='admin'||S.admin,pst=S.pushState;
 const wann=!e.time?'am Morgen um 7.30 Uhr':m===0?'zur Startzeit':(m>=60?(m/60)+(m===60?' Stunde':' Stunden'):m+' Minuten')+' vorher';
 const pushHint=m>=0&&fuerMich&&pst!=='on'?`<div class="banner warn"><p>${pst==='install'?'Leg die App zuerst auf den Home-Bildschirm und schalte dort die Mitteilungen ein – sonst kommt keine Erinnerung.':pst==='unconfigured'?'Die Mitteilungen sind noch nicht eingerichtet.':'Die Mitteilungen sind auf diesem Gerät noch aus – ohne sie kommt keine Erinnerung.'}</p>${pst==='install'?'<button type="button" class="btn sm" data-go="handy">Anleitung</button>':pst==='unconfigured'?'':'<button type="button" class="btn sm" data-go="push">Einschalten</button>'}</div>`:'';
 openSheet({title:e.title||'Termin',body:`${fresh?`<p class="okmsg">Gespeichert.${m>=0?' Die App erinnert dich '+esc(wann)+' mit einer Mitteilung.':''}</p>`:''}${pushHint}
 <dl class="dl"><div><dt>Wann</dt><dd>${esc(relDay(e.date))}${relDay(e.date)!==fdate(e.date)?', '+esc(fdate(e.date)):''} · ${esc(tm)}</dd></div>${e.ort?`<div><dt>Ort</dt><dd>${esc(e.ort)}</dd></div>`:''}${e.notiz?`<div><dt>Notiz</dt><dd>${esc(e.notiz)}</dd></div>`:''}<div><dt>Erinnerung</dt><dd>${esc(erinnernText(e))}${e.fuer==='admin'&&erMin(e)>=0?' · an '+esc(firm().chef):''}</dd></div><div><dt>Sichtbar</dt><dd>${e.privat?'Nur für dich':e.fuer==='admin'?'Team · Rückruf durch '+esc(firm().chef):'Ganzes Team'}</dd></div>${!e.privat&&e.by?`<div><dt>Eingetragen</dt><dd>${esc(who(e.by))}</dd></div>`:''}</dl>
 ${canDel?`<div class="btnstack"><button type="button" class="btn ghost danger block" data-act="evdel" data-id="${esc(e.id)}" data-p="${e.privat?1:0}">Termin löschen</button></div>`:''}`})}

function openNews(){openSheet({title:'News schreiben',submit:'Veröffentlichen',body:`<label class="f"><span>Titel *</span><input name="t" id="n_t" required autocomplete="off"></label><label class="f"><span>Text *</span><textarea name="x" id="n_x" required style="min-height:140px"></textarea></label><label class="check" style="margin-top:14px"><input type="checkbox" name="w" id="n_w"><span>Als wichtig markieren</span></label><p class="hint">Nach dem Veröffentlichen kannst du die News mit einem Tipp in eure WhatsApp-Gruppe schicken.</p>`,
 onSubmit:async f=>{const E=f.elements;await db.collection('news').add({title:E.t.value.trim(),text:E.x.value.trim(),wichtig:E.w.checked,by:S.me,createdAt:now()});await log('news',`News «${E.t.value.trim()}» veröffentlicht`);toast('Veröffentlicht.')}})}

function openNewJob(){openSheet({title:'Auftrag erfassen',submit:'Auftrag erstellen',body:`<label class="f"><span>Betrieb *</span><input name="b" id="j_b" required autocomplete="off"></label><div class="f2"><label class="f"><span>Telefon</span><input name="t" id="j_t" type="tel" autocomplete="off"></label><label class="f"><span>Branche</span><input name="br" id="j_br" autocomplete="off"></label></div><div class="f2"><label class="f"><span>Adresse</span><input name="a" id="j_a" autocomplete="off"></label><label class="f"><span>PLZ und Ort</span><input name="o" id="j_o" autocomplete="off"></label></div><label class="f"><span>Was anbieten</span><textarea name="an" id="j_an"></textarea></label><label class="f"><span>Argument</span><input name="ar" id="j_ar" autocomplete="off"></label><div class="f2"><label class="f"><span>Beste Anrufzeit</span><input name="w" id="j_w" autocomplete="off" placeholder="z. B. vormittags"></label><label class="f"><span>Priorität</span><select name="p" id="j_p"><option value="1">1 – zuerst</option><option value="2">2</option><option value="3">3</option></select></label></div>`,
 onSubmit:async f=>{const E=f.elements;if(S.sperre[telNorm(E.t.value)]){toast('Diese Nummer steht auf der Sperrliste – nicht erfassen.');return false}const nr=S.jobs.reduce((m,j)=>Math.max(m,+j.nr||0),0)+1;await db.collection('jobs').add({nr,prio:+E.p.value||1,betrieb:E.b.value.trim(),telefon:E.t.value.trim(),telNorm:telNorm(E.t.value),branche:E.br.value.trim(),adresse:E.a.value.trim(),ort:E.o.value.trim(),angebot:E.an.value.trim(),argument:E.ar.value.trim(),wann:E.w.value.trim(),status:'offen',assignee:null,createdAt:now()});await log('job',`Neuer Auftrag «${E.b.value.trim()}»`);toast('Auftrag erstellt.')}})}

function openSettings(){const fm=firmFull();openSheet({title:'Einstellungen',submit:'Speichern',body:`<label class="f"><span>Firmenname</span><input name="n" id="s_n" required value="${esc(fm.name)}"></label><div class="f2"><label class="f"><span>Telefon</span><input name="t" id="s_t" value="${esc(fm.tel)}"></label><label class="f"><span>Ansprechperson (Vorname)</span><input name="c" id="s_c" value="${esc(fm.chef)}"></label></div>
 <p class="lbl">Für Offerten</p><label class="f" style="margin-top:0"><span>Voller Name</span><input name="v" id="s_v" value="${esc(fm.voll)}" placeholder="Vorname Nachname"></label><div class="f2"><label class="f"><span>Adresse</span><input name="a" id="s_a" value="${esc(fm.adresse)}"></label><label class="f"><span>PLZ und Ort</span><input name="o" id="s_o" value="${esc(fm.ort)}"></label></div><div class="f2"><label class="f"><span>E-Mail</span><input name="e" id="s_e" type="email" value="${esc(fm.email)}"></label><label class="f"><span>Website</span><input name="w" id="s_w" value="${esc(fm.web)}"></label></div><label class="f"><span>Hinweis zur MWST (optional)</span><input name="mw" id="s_mw" value="${esc(fm.mwst)}" placeholder="z. B. Nicht mehrwertsteuerpflichtig."></label>
 <p class="hint">Der Firmenname erscheint überall in der App. Ändert ihr ihn, reicht es, ihn hier anzupassen.</p><div class="btnstack"><button type="button" class="btn sec block" data-act="rulesedit">Regeln bearbeiten</button><button type="button" class="btn sec block" data-act="leitfaden">Gesprächshilfe bearbeiten</button><button type="button" class="btn sec block" data-act="ziele">Wochenziele festlegen</button><button type="button" class="btn sec block" data-act="import">Daten importieren</button></div>`,
 onSubmit:async f=>{const E=f.elements;await db.doc('config/firma').set({name:E.n.value.trim(),telefon:E.t.value.trim(),inhaber:E.c.value.trim(),inhaberVoll:E.v.value.trim(),adresse:E.a.value.trim(),ort:E.o.value.trim(),email:E.e.value.trim(),web:E.w.value.trim(),mwst:E.mw.value.trim(),updatedAt:now()});toast('Gespeichert.')}})}
function openRulesEdit(){openSheet({title:'Regeln bearbeiten',submit:'Regeln speichern',body:`<p class="hint" style="margin-top:0">Format: <b># Überschrift</b> · <b>- Regel</b> · <b>! No-Go</b> (wird rot). Leere Zeile trennt Abschnitte.</p><label class="f"><span>Text</span><textarea name="t" id="re_t" style="min-height:52vh;font-size:15px">${esc((S.rules&&S.rules.text)||'')}</textarea></label><label class="check" style="margin-top:14px"><input type="checkbox" name="re" id="re_re" checked><span>Alle müssen die neuen Regeln wieder bestätigen</span></label>`,
 onSubmit:async f=>{const E=f.elements,v=rulesV()||0;await db.doc('config/regeln').set({text:E.t.value,version:E.re.checked||!v?v+1:v,updatedAt:now()});if(E.re.checked)await log('rules','Regeln aktualisiert – bitte neu bestätigen');toast('Regeln gespeichert.')}})}

/* ---------- Team & Zugänge ---------- */
function openMember(m){const st=memberStats(m.id),self=m.id===S.me;
 openSheet({title:m.name||'Teammitglied',submit:'Namen speichern',body:`<p class="shsub">${esc(m.email||'')}</p><dl class="dl"><div><dt>Status</dt><dd>${m.status==='active'?'Freigegeben':m.status==='blocked'?'Gesperrt':'Wartet auf Freigabe'}${m.role==='admin'?' · Admin':''}</dd></div><div><dt>Dabei seit</dt><dd>${esc(m.createdAt?fdate(dstr(new Date(m.createdAt))):'–')}</dd></div><div><dt>Regeln</dt><dd>${st.ok&&st.quiz?'bestätigt, Kurzschulung bestanden':st.ok?'bestätigt, Kurzschulung fehlt':'noch nicht bestätigt'}</dd></div><div><dt>In Arbeit</dt><dd>${st.bei} ${st.bei===1?'Auftrag':'Aufträge'}</dd></div><div><dt>Meldungen</dt><dd>${st.leads}, davon ${st.won} gewonnen</dd></div><div><dt>Start-Training</dt><dd>${m.role==='admin'?'nicht nötig (Admin)':(S.consent[m.id]&&S.consent[m.id].start&&S.consent[m.id].start.done)?'abgeschlossen am '+esc(fdate(dstr(new Date(S.consent[m.id].start.done)))):m.startFrei?'erlassen (darf ohne Training Aufträge annehmen)':(()=>{const c=S.consent[m.id]||{},st=c.start||{};return 'noch nicht – '+[(c.version||0)>=rulesV()?'Regeln ✓':'Regeln offen',rechtOk(m.id)?'Vertrag ✓':'Vertrag offen',c.quiz&&c.quiz.ok?'Kurzschulung ✓':'Kurzschulung offen'].join(', ')})()}</dd></div><div><dt>Verträge gelesen</dt><dd>${rechtOk(m.id)?'ja, am '+esc(fdate(dstr(new Date(S.consent[m.id].recht.at)))):'noch nicht'}</dd></div><div><dt>Vertrag unterschrieben</dt><dd>${m.vertragAm?esc(fdate(m.vertragAm)):'noch nicht'}</dd></div></dl>
 <label class="f"><span>Name</span><input name="nm" id="m_nm" required maxlength="60" value="${esc(m.name||'')}"></label>
 ${m.role==='admin'||self?'':`<label class="check"><input type="checkbox" name="sf"${m.startFrei?' checked':''}><span>Start-Training erlassen: darf sofort Aufträge annehmen</span></label>`}
 ${istInhaber(m.id)?'':`<p class="lbl">Lohn und Vertrag</p><label class="check"><input type="checkbox" name="ab"${m.abzug?' checked':''}><span>Sozialabzüge AHV/IV/EO und ALV (ab CHF 2'500 Jahreslohn oder auf Wunsch)</span></label><label class="check"><input type="checkbox" name="nb"${m.nbu?' checked':''}><span>Nichtberufsunfall abziehen (8 Std. oder mehr pro Woche)</span></label><label class="check"><input type="checkbox" name="f5"${m.ferien5?' checked':''}><span>5 Wochen Ferien (unter 20 Jahren)</span></label><div class="f2"><label class="f"><span>Quellensteuer in %</span><input type="number" inputmode="decimal" min="0" max="40" step="0.01" name="qs" value="${esc(m.qst||'')}" placeholder="0"></label><label class="f"><span>Vertrag unterschrieben am</span><input type="date" name="va" value="${esc(m.vertragAm||'')}"></label></div><button type="button" class="btn sec block" data-act="vertragneu" data-id="${esc(m.id)}">${ic('doc')}Rahmenvertrag erstellen</button>`}
 ${self?'<p class="hint">Das bist du.</p>':`<div class="btnstack">${m.role==='admin'?`<button type="button" class="btn sec block" data-act="rmadmin" data-id="${esc(m.id)}">Admin-Rechte entfernen</button>`:`<button type="button" class="btn sec block" data-act="mkadmin" data-id="${esc(m.id)}">Zum Admin machen</button>`}${m.status==='blocked'?`<button type="button" class="btn sec block" data-act="unblock" data-id="${esc(m.id)}">Entsperren</button>`:`<button type="button" class="btn ghost danger block" data-act="block" data-id="${esc(m.id)}">Zugang sperren</button>`}</div><p class="hint">Sperren: Die Person sieht sofort nichts mehr. Ihre offenen Aufträge gehen zurück in die Liste. Admins können alles bearbeiten, auch Regeln und Provisionen.</p>`}`,
 onSubmit:async f=>{const E=f.elements,nm=E.nm.value.trim();if(nm.length<2){toast('Bitte einen Namen angeben.');return false}
  const lo=E.ab?{abzug:E.ab.checked,nbu:E.nb.checked,ferien5:E.f5.checked,qst:Math.min(40,Math.max(0,+E.qs.value||0)),vertragAm:E.va.value||null}:{};
  const sf=E.sf?E.sf.checked:null,sc=sf!==null&&sf!==!!m.startFrei;if(sc)lo.startFrei=sf;
  const ch=nm!==m.name,lc=Object.keys(lo).some(k=>k!=='startFrei'&&(m[k]??(k==='qst'?0:k==='vertragAm'?null:false))!==lo[k]);if(!ch&&!lc&&!sc)return;
  const b=db.batch().update('members/'+m.id,{name:nm,...lo});if(ch)b.set('names/'+m.id,{name:nm});await b.commit();if(lc)await logA('lohn',`Lohneinstellungen für ${nm} geändert`);if(sc)await logA('team',`Start-Training für ${nm} ${sf?'erlassen':'wieder nötig'}`);if(m.id===S.me)S.myName=nm;toast('Gespeichert.')}})}
async function teamAct(k,id,a){
 const m=S.members.find(x=>x.id===id);if(!m)return;
 if((k==='block'||k==='reject')&&!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent=k==='block'?'Wirklich sperren? Nochmals tippen':'Wirklich ablehnen? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return}
 a.disabled=true;
 try{
  if(k==='approve'){await db.batch().update('members/'+id,{status:'active',approvedAt:now(),approvedBy:S.me}).set('names/'+id,{name:m.name||''}).commit();await log('team',`${m.name||'Neues Mitglied'} freigegeben`);toast((m.name||'Die Person')+' ist freigegeben.')}
  else if(k==='reject'||k==='block'){const b=db.batch().update('members/'+id,{status:'blocked',role:'member',blockedAt:now()});if(k==='block')b.set('names/'+id,{name:m.name||S.names[id]||'',aus:true});const js=S.jobs.filter(j=>j.status==='angenommen'&&j.assignee===id);js.forEach(j=>b.update('jobs/'+j.id,{status:'offen',assignee:null,claimedAt:null,wiedervorlage:null,updatedAt:now()}));await b.commit();await logA('team',`${m.name||'Teammitglied'} ${k==='block'?'gesperrt':'abgelehnt'}${js.length?' – '+js.length+(js.length>1?' Aufträge':' Auftrag')+' wieder offen':''}`);closeSheet();toast(k==='block'?'Gesperrt.':'Abgelehnt.')}
  else if(k==='unblock'){await db.batch().update('members/'+id,{status:'active'}).set('names/'+id,{name:m.name||''}).commit();await logA('team',`${m.name||'Teammitglied'} entsperrt`);closeSheet();toast('Entsperrt.')}
  else if(k==='mkadmin'){await db.doc('members/'+id).update({role:'admin'});await logA('team',`${m.name||'Teammitglied'} ist jetzt Admin`);closeSheet();toast('Admin-Rechte vergeben.')}
  else if(k==='rmadmin'){await db.doc('members/'+id).update({role:'member'});await logA('team',`${m.name||'Teammitglied'} ist nicht mehr Admin`);closeSheet();toast('Admin-Rechte entfernt.')}
 }catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}}

/* ---------- Import ---------- */
async function readImport(file){if(!file)throw new Error('Keine Datei gewählt.');if(file.size>3e6)throw new Error('Die Datei ist zu gross.');let d;try{d=JSON.parse(await file.text())}catch(e){throw new Error('Das ist keine gültige Importdatei.')}
 if(!d||!Array.isArray(d.jobs))throw new Error('In der Datei fehlen die Aufträge.');
 const F=['nr','prio','betrieb','telefon','adresse','ort','branche','angebot','argument','wann'];
 const jobs=d.jobs.filter(j=>j&&j.betrieb&&j.id&&/^[A-Za-z0-9_-]{1,40}$/.test(String(j.id))).map(j=>{const o={};F.forEach(k=>{if(j[k]!=null&&j[k]!=='')o[k]=(k==='nr'||k==='prio')?(+j[k]||0):String(j[k]).slice(0,800)});return{id:String(j.id),data:o}});
 return{jobs,regeln:d.regeln&&d.regeln.text?d.regeln:null,firma:d.firma&&d.firma.name?d.firma:null,news:Array.isArray(d.news)?d.news.filter(n=>n&&n.title).slice(0,20):[]}}

function importPlan(d){const have=new Set(S.jobs.map(j=>j.id)),haveTel=new Set(S.jobs.map(j=>telNorm(j.telefon)).filter(Boolean)),ops=[];let gesp=0,dop=0;
 d.jobs.filter(j=>!have.has(j.id)).forEach(j=>{const t=telNorm(j.data.telefon);if(t&&S.sperre[t]){gesp++;return}if(t&&haveTel.has(t)){dop++;return}if(t)haveTel.add(t);ops.push(['set','jobs/'+j.id,{...j.data,telNorm:t,status:'offen',assignee:null,createdAt:now()}])});
 const nj=ops.length;
 if(d.regeln&&!S.rules)ops.push(['set','config/regeln',{text:String(d.regeln.text),version:+d.regeln.version||1,updatedAt:now()}]);
 if(d.firma&&!(S.firma&&S.firma.name)){const f=d.firma,s=v=>String(v||'').slice(0,120);ops.push(['set','config/firma',{name:s(f.name),telefon:s(f.telefon),inhaber:s(f.inhaber),inhaberVoll:s(f.inhaberVoll),adresse:s(f.adresse),ort:s(f.ort),email:s(f.email),web:s(f.web),mwst:s(f.mwst),updatedAt:now()}])}
 if(d.news.length&&!S.news.length)d.news.forEach((n,i)=>ops.push(['set','news/import'+(i+1),{title:String(n.title).slice(0,120),text:String(n.text||'').slice(0,4000),wichtig:!!n.wichtig,by:S.me,createdAt:new Date(Date.now()-i*1000).toISOString()}]));
 return{ops,nj,gesp,dop}}
function openImport(){
 openSheet({title:'Daten importieren',submit:'Importieren',body:`<p class="shsub">Übernimmt Aufträge, Regeln, Firmendaten und News aus einer Importdatei (.json). Was schon da ist, wird nicht überschrieben. Nummern auf der Sperrliste und doppelte Nummern werden übersprungen.</p><label class="f"><span>Importdatei</span><input type="file" name="file" id="imp_f" accept=".json,application/json" required></label><p class="hint" id="imp_h">Noch keine Datei gewählt.</p>`,
 onOpen:f=>{f.elements.file.addEventListener('change',async()=>{const h=f.querySelector('#imp_h');try{const d=await readImport(f.elements.file.files[0]);const pl=importPlan(d);h.textContent=`${d.jobs.length} Aufträge in der Datei, davon ${pl.nj} neu.`+(pl.gesp?` ${pl.gesp} auf der Sperrliste – werden übersprungen.`:'')+(pl.dop?` ${pl.dop} mit schon vorhandener Nummer – werden übersprungen.`:'')+` Insgesamt ${pl.ops.length} Einträge.`}catch(e){h.textContent=e.message||'Die Datei konnte nicht gelesen werden.'}})},
 onSubmit:async f=>{let d;try{d=await readImport(f.elements.file.files[0])}catch(e){toast(e.message||'Die Datei konnte nicht gelesen werden.');return false}
  const pl=importPlan(d);if(!pl.ops.length){toast('Nichts Neues zum Importieren.');return}
  for(let i=0;i<pl.ops.length;i+=400){const b=db.batch();pl.ops.slice(i,i+400).forEach(([o,p,x])=>b[o](p,x));await b.commit()}
  await log('import',`${pl.nj} neue Aufträge importiert`);toast(`Import fertig: ${pl.nj} Aufträge`+(pl.gesp?`, ${pl.gesp} gesperrte übersprungen`:'')+'.')}})}

/* ---------- Erweiterungen: Grundlagen ---------- */
const telNorm=t=>{let d=String(t||'').replace(/[^\d+]/g,'');if(d.startsWith('+41'))d='0'+d.slice(3);else if(d.startsWith('0041'))d='0'+d.slice(4);return d.replace(/\D/g,'')};
const STUFEN=['neu','kontakt','entwurf','offerte','gewonnen','verloren'];
const mkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const addM=(k,n)=>{const p=String(k).split('-').map(Number);return mkey(new Date(p[0],p[1]-1+n,1))};
const mlabel=k=>{const p=String(k).split('-').map(Number);return (MONL[p[1]-1]||'')+' '+p[0]};
const fdateLong=s=>{if(!s)return'';const d=pday(s);return d.getDate()+'. '+MONL[d.getMonth()]+' '+d.getFullYear()};
function isoWeek(dt){const d=new Date(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate()));const day=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-day);const y=d.getUTCFullYear();const w=Math.ceil(((d-Date.UTC(y,0,1))/864e5+1)/7);return y+'-W'+pad(w)}
function weekRange(){const d=new Date();const day=(d.getDay()+6)%7;const mo=new Date(d.getFullYear(),d.getMonth(),d.getDate()-day);return{mo,su:new Date(mo.getFullYear(),mo.getMonth(),mo.getDate()+6)}}
const PUNKTE={anrufe:1,meldungen:5,gewonnen:20};
/* Preise und Leistungen wie auf dem Flyer */
const KAT=[
 {k:'start',g:'web',t:'Website Start',d:'Onepage-Website · Kontaktformular und Google Maps · Perfekt auf dem Handy · Impressum und Datenschutz-Vorlage',p:490,m:false},
 {k:'business',g:'web',t:'Website Business',d:'Bis 5 Unterseiten · Bildergalerie · Google-Grundoptimierung · 2 Korrekturrunden',p:890,m:false},
 {k:'bplus',g:'web',t:'Website Business Plus',d:'Bis 10 Unterseiten · Chatbot für Kundenfragen · Zwei Sprachen · 2 Korrekturrunden',p:1390,m:false},
 {k:'basis',g:'abo',t:'Website-Betreuung Basis',d:'Änderungen bis 30 Min. im Monat · Backups und Updates · Kurzer Monatsbericht · Erledigt innert 2 Arbeitstagen',p:39,m:true},
 {k:'aplus',g:'abo',t:'Website-Betreuung Plus',d:'Alles aus Basis · Änderungen bis 1,5 Std. im Monat · Google-Eintrag und Bewertungen · 1× im Monat «Aktuelles» · Erledigt innert 1 Arbeitstag',p:79,m:true},
 {k:'premium',g:'abo',t:'Website-Betreuung Premium',d:'Alles aus Plus · Änderungen bis 2 Std. im Monat · 2× im Monat «Aktuelles» · 4 Instagram-/Facebook-Posts · Saisonale Aktionen',p:149,m:true},
 {k:'google',g:'x',t:'Google-Profil mit Bewertungs-Aufsteller',d:'Google-Eintrag vollständig einrichten, inkl. 1 Aufsteller mit NFC und QR-Code',p:89,m:false},
 {k:'chatbot',g:'x',t:'Chatbot für die Website',d:'Beantwortet Fragen zu Öffnungszeiten, Preisen und Terminen',p:120,m:false},
 {k:'check',g:'x',t:'Ausführlicher Online-Check',d:'Website, Google-Profil, Bewertungen und Social Media prüfen',p:49,m:false},
 {k:'flyer',g:'x',t:'Flyer',d:'Druckfertig als PDF, mit Texten',p:40,m:false},
 {k:'posts',g:'x',t:'5 Social-Media-Posts',d:'Für Instagram und Facebook',p:35,m:false},
 {k:'kitel',g:'x',t:'KI-Telefonassistent – Einrichtung',d:'Nimmt Anrufe an, beantwortet Fragen, notiert Rückrufwünsche',p:290,m:false},
 {k:'kitelm',g:'x',t:'KI-Telefonassistent – Betrieb',d:'Pro Monat',p:99,m:true},
 {k:'seo',g:'x',t:'Social Media, SEO und Google Ads',d:'Posts, bessere Auffindbarkeit bei Google, kleine Werbekampagnen; Werbebudget separat',p:199,m:true}];
const LEADPAKET={'Start':'start','Business':'business','Business Plus':'bplus'},LEADABO={'Basis':'basis','Plus':'aplus','Premium':'premium'};
/* Gesprächshilfe nach Merkblatt und Spickzettel. Format: # Überschrift · - Punkt · ? Einwand (darunter die Antwort) */
const DEFAULT_LEITFADEN=`# Ziel des Anrufs
Nicht verkaufen, sondern einen Rückruf für Herrn Kabrane holen. Am Schluss hast du:
- den Namen der Person, die im Betrieb entscheidet
- eine Telefonnummer oder E-Mail
- eine Zeit, zu der Herr Kabrane zurückrufen darf

# So beginnst du
«Guten Tag, mein Name ist {name}. Ich rufe im Auftrag von Zinédine Kabrane aus Wil an. Er kümmert sich für kleine Betriebe hier in der Region um die Website. Hätten Sie zwei Minuten?»
Nicht die richtige Person? «Wer kümmert sich bei Ihnen um die Website, und wann erreiche ich die Person am besten?»

# Aufhänger für {betrieb}
Sinngemäss sagen, nicht ablesen:
{angebot}
{argument}

# Fragen und zuhören
- «Wer pflegt Ihre Website heute?»
- «Wie zufrieden sind Sie damit?»
- «Was fehlt Ihnen online?»

# Gespräch vorschlagen
«Darf Herr Kabrane Sie kurz anrufen? Er zeigt Ihnen gern einen ersten Entwurf, kostenlos und unverbindlich.»
Dann zwei Zeiten anbieten: «Passt es Ihnen eher am Vormittag oder am Nachmittag?»

# Wenn die Person sagt …
? «Keine Zeit.»
«Verstehe ich gut. Wann passt es Ihnen besser? Ich rufe gern nochmals an.» → Ergebnis «Später nochmals anrufen».
? «Wir haben schon eine Website.»
«Schön. Wer pflegt sie bei Ihnen? Herr Kabrane macht auch einen kostenlosen Kurzcheck, falls Sie eine zweite Meinung möchten.»
? «Eine Website brauchen wir nicht.»
«Viele Kunden suchen Sie zuerst bei Google. Herr Kabrane richtet Ihren Google-Eintrag ein, mit einem Aufsteller für Bewertungen, ab 89 Fr.»
? «Wir haben schon jemanden.»
«Dann sind Sie gut versorgt. Darf ich Ihnen die Kontaktdaten von Herrn Kabrane trotzdem per Mail schicken, falls sich etwas ändert?»
? «Zu teuer» oder «Kein Budget.»
«Der erste Entwurf ist kostenlos und unverbindlich. Bezahlt wird nur, wenn Ihnen die Offerte passt.»
? «Wir haben Instagram, das reicht.»
«Eine eigene Website erscheint bei Google und gehört Ihnen. Herr Kabrane zeigt Ihnen gern, wie das bei Ihnen aussehen könnte.»
? «Schicken Sie mir etwas per Mail.»
E-Mail notieren, buchstabieren lassen und zurücklesen. Dann: «Darf Herr Kabrane Sie danach kurz anrufen?» → Ergebnis «Infos per Mail gewünscht».
? «Was kostet das genau?»
«Websites ab 490 Fr., Betreuung ab 39 Fr. im Monat. Das genaue Angebot macht Herr Kabrane nach einem kurzen Gespräch.»
? «Woher haben Sie meine Nummer?»
«Aus Ihrem öffentlichen Eintrag bei local.ch.»
? «Ist das seriös?»
«Herr Kabrane ist aus Wil. Seine Website und Nummer gebe ich Ihnen gern: {tel}.»
? «Kein Interesse.»
«Danke für Ihre Zeit, schönen Tag.» → Ergebnis «Kein Interesse». Der Betrieb kommt auf die Sperrliste und wird nie mehr angerufen.
? «Rufen Sie nicht mehr an.»
«Selbstverständlich, ich trage das so ein. Schönen Tag.» → Ergebnis «Keine Werbung gewünscht».
? Eine Frage, die du nicht beantworten kannst
«Das klärt Herr Kabrane gern direkt mit Ihnen.» Die Frage in der Notiz festhalten.

# Abschliessen
Name, Nummer oder E-Mail und Zeit zurücklesen. «Vielen Dank. Herr Kabrane meldet sich zur abgemachten Zeit bei Ihnen.»
Danach sofort «Ergebnis eintragen» und bei Interesse den Kunden melden.`;
/* Kurzschulung: [Frage, [richtig, falsch, falsch], Erklärung] */
const QUIZ=[
 ['Ein Betrieb hat im Telefonbuch (local.ch) einen Stern. Was tust du?',['Nicht anrufen – der Betrieb will keine Werbung.','Anrufen, aber das Gespräch kurz halten.','Erst am Nachmittag anrufen.'],'Ein Stern heisst: keine Werbeanrufe. Solche Nummern sind ein No-Go.'],
 ['Jemand sagt klar «Kein Interesse». Was jetzt?',['Freundlich danken, «Kein Interesse» eintragen, nie mehr anrufen.','In einer Woche nochmals probieren.','Sofort ein günstigeres Angebot nennen.'],'Nein heisst nein. Der Betrieb kommt auf die Sperrliste.'],
 ['Was ist das Ziel eines Anrufs?',['Ein Rückruf für {chef} – mit Name, Kontakt und Zeit.','Den Auftrag direkt am Telefon abschliessen.','Möglichst viele Preise nennen.'],'Du öffnest die Tür. Das Fachgespräch und die Offerte macht {chef}.'],
 ['Was kostet eine neue Website mindestens?',['Ab 490 Fr. (Paket Start)','Ab 89 Fr.','Ab 1\'390 Fr.'],'Start 490 Fr., Business 890 Fr., Business Plus 1\'390 Fr.'],
 ['Ein Kunde will dir 50 Fr. bar als Anzahlung geben.',['Ablehnen – Rechnungen stellt nur die Firma.','Annehmen und eine Quittung schreiben.','Per TWINT annehmen.'],'Du nimmst nie Geld an, weder bar noch per TWINT.'],
 ['Darfst du ein Gespräch aufnehmen, um es später nachzuhören?',['Nein – ohne Einverständnis aller ist das strafbar.','Ja, wenn es nur für dich ist.','Ja, aber nur die ersten Minuten.'],'Gespräche aufnehmen ist ein No-Go.'],
 ['Ein Kunde will einen Rabatt, der nicht auf dem Flyer steht.',['«Das klärt Herr Kabrane gern direkt mit Ihnen.»','10 % zusagen, damit er zusagt.','Sagen, dass es nie Rabatt gibt.'],'Du versprichst nichts, was nicht auf dem Flyer steht.'],
 ['Wann darfst du anrufen?',['Montag bis Freitag, 8–12 und 13.30–18 Uhr','Jeden Tag bis 20 Uhr','Auch am Samstagvormittag'],'Nicht am Wochenende und nicht an Feiertagen.'],
 ['Ein Kunde möchte Infos per WhatsApp. Was tust du?',['«Infos per Mail» eintragen – Infos verschickt nur {chef}.','Den Flyer selbst per WhatsApp schicken.','Den Flyer per SMS schicken.'],'Du schickst keine Werbung per E-Mail, SMS oder WhatsApp.'],
 ['Dein allererster Abschluss: Website Business für 890 Fr., ohne Zusatzkosten. Wie viel Provision bekommst du (brutto)?',['{p890} Fr. – {erster} % nach dem Firmen-Fonds','445 Fr. – die Hälfte vom Preis','89 Fr. – 10 % vom Preis'],'Zuerst gehen Kosten und {topf} % Firmen-Fonds weg. Auf den ersten Abschluss gibt es {erster} %, danach den Satz deines Rangs (ab {basis} %).'],
 ['Die Person fragt: «Woher haben Sie meine Nummer?»',['«Aus Ihrem öffentlichen Eintrag bei local.ch.»','«Das darf ich nicht sagen.»','«Von Google.»'],'Ehrlich und kurz antworten.']];

/* ---------- Erweiterungen: Funktionen ---------- */
const stOf=l=>{const s=bewOf(l).status||'neu';return s==='in Arbeit'?'kontakt':s};
function firmFull(){const f=S.firma||{},b=firm();const ort=f.ort||CFG.ort||'';return{...b,voll:f.inhaberVoll||CFG.inhaberVoll||'',adresse:f.adresse||'',ort,ortKurz:ort.replace(/^\d{4}\s*/,''),email:f.email||CFG.email||'',web:f.web||CFG.web||'',mwst:f.mwst||''}}
function bumpStat(f,uid,n){uid=uid||S.me;if(!db||!uid||!db.inc)return;const wk=isoWeek(new Date());db.doc('stats/'+wk+'_'+uid).set({uid,woche:wk,[f]:db.inc(n||1),...(uid===S.me?{at:now()}:{})},{merge:true}).catch(e=>console.warn('stats',e));if(uid===S.me){if(f==='anrufe')gameXP(PUNKTE.anrufe*(n||1));else if(f==='meldungen')gameFx({kind:'start',t:'Kunde gemeldet',s:'+'+PUNKTE.meldungen+' Punkte'})}}
async function gesperrt(t){const k=telNorm(t);if(!k)return null;if(S.admin)return S.sperre[k]||null;try{const s=await db.doc('sperrliste/'+k).get();return s&&s.exists?s.data():null}catch(e){return null}}
async function addSperre(j,grund){const k=telNorm(j.telefon);if(!k)return;try{await db.doc('sperrliste/'+k).set({telefon:j.telefon||'',betrieb:j.betrieb||'',grund,by:S.me,createdAt:now(),jobId:j.id||null})}catch(e){/* steht schon drauf */}}

/* --- Gesprächshilfe --- */
function talkHTML(j){
 const txt=(S.leitfaden&&S.leitfaden.text)||DEFAULT_LEITFADEN,first=(S.myName||'').split(' ')[0]||'…';
 const fill=s=>esc(s).replace(/\{name\}/g,esc(first)).replace(/\{betrieb\}/g,esc(j.betrieb||'diesen Betrieb')).replace(/\{angebot\}/g,esc(j.angebot||'')).replace(/\{argument\}/g,esc(j.argument||'')).replace(/\{chef\}/g,esc(firm().chef)).replace(/\{firma\}/g,esc(firm().name)).replace(/\{tel\}/g,esc(firm().tel));
 let h='',ul=false,ob=null;const close=()=>{if(ob){h+=`<details class="obj"><summary>${ob.q}</summary><div>${ob.a.join('<br>')}</div></details>`;ob=null}if(ul){h+='</ul>';ul=false}};
 txt.split(/\r?\n/).forEach(raw=>{const l=raw.trim();if(!l){close();return}
  if(l.startsWith('# ')){close();h+=`<h4 class="tk">${fill(l.slice(2))}</h4>`;return}
  if(l.startsWith('? ')){close();ob={q:fill(l.slice(2)),a:[]};return}
  if(ob){ob.a.push(fill(l));return}
  if(l.startsWith('- ')){if(!ul){h+='<ul class="tl">';ul=true}h+=`<li>${fill(l.slice(2))}</li>`;return}
  if(ul){h+='</ul>';ul=false}const v=fill(l);if(v.trim())h+=`<p class="tp">${v}</p>`});
 close();return h}
/* ---------- Einschätzung pro Auftrag: Schwierigkeit und Payout. Wird aus den Auftrags- und Spickzettel-Daten berechnet, gilt also auch für alle neuen Aufträge. spick.stufe (0–3) und spick.payout (1–3) überschreiben von Hand. ---------- */
const SCHW=[['Leicht','s0'],['Mittel','s1'],['Schwer','s2'],['Jordan Belfort','s3']],PAY=['','Low','Medium','High'];
function einsch(j){const s=j.spick||{},hw=(s.hinweise||[]).join(' '),txt=[j.betrieb,j.branche,s.kurz,(s.punkte||[]).join(' '),hw].join(' '),n=+(s.bewertung&&s.bewertung.n)||0,wi=s.webInfo||'',an=j.angebot||'';
 const web=/^Keine/.test(wi)?'keine':(/^Nur eine Seite/.test(wi)||/Jimdo/i.test(txt))?'plattform':wi?'eigene':/aktuell halten|Website-Betreuung ab/i.test(an)&&!/Neue Website/i.test(an)?'eigene':'keine';
 const ag=/\bAG\b/.test(j.betrieb||''),hotel=/hotel|gasthof/i.test(txt),mich=/Michelin/i.test(txt),ma=/(\d+)\s*Mitarbeitende/.exec(txt),team=!!(ma&&+ma[1]>=15);
 const gross=n>=150||ag||hotel||team||mich,mittel=!gross&&(n>=50||/GmbH/.test(j.betrieb||''));
 const zu=/dauerhaft geschlossen|als geschlossen|Liquidation|Schliessung/i.test(hw),mehr=/Vereinslokal|Clublokal|Drei Läden|Filialen|mehrere Standorte/i.test(txt);
 const d=(gross?2:mittel?1:0)+(web==='eigene'?1:0)+(mich?2:0)+(s.person?0:1)+(zu?1:0)+(mehr?1:0);
 const pkg=/Business Plus|1.?390/i.test(an)?3:/Business\s*890/i.test(an)?3:/Start\s*490/i.test(an)?2:0;
 /* Payout = was sich verkaufen lässt. Ohne eigene Website: ganze Website (Business = High, nur Start bei kleinem Betrieb = Medium). Mit Website: nur bei grösseren Betrieben mehr als Betreuung. Ein Schliessungs-Hinweis ändert den Payout nicht, er steht separat auf der Karte. */
 let stufe=d<=1?0:d<=3?1:d===4?2:3,payout=web==='eigene'?(gross?3:mittel?2:1):(pkg===2&&!gross&&!mittel?2:3);
 if(Number.isInteger(s.stufe))stufe=Math.min(3,Math.max(0,s.stufe));if(Number.isInteger(s.payout))payout=Math.min(3,Math.max(1,s.payout));
 const schwer=[s.person?'':'Kein Name bekannt, frag nach der Chefin oder dem Chef',web==='eigene'?'Hat schon eine Website, braucht gute Argumente':'',gross?'Grösserer Betrieb':mittel?'Mittelgrosser Betrieb':'',mich?'Gehobenes Haus (Guide Michelin)':'',mehr?'Verein oder mehrere Standorte':'',zu?'Könnte geschlossen sein':''].filter(Boolean);
 const leicht=[s.person?'Ansprechperson bekannt':'',web!=='eigene'?'Keine eigene Website, der Bedarf ist klar':'',!gross&&!mittel?'Kleiner Betrieb':''].filter(Boolean);
 const wp=[web==='keine'?'Keine eigene Website: eine ganze Website lässt sich verkaufen':web==='plattform'?'Nur eine Plattform- oder Baukastenseite: eine eigene Website lässt sich verkaufen':(gross?'Hat schon eine Website: Neuauftritt oder Betreuung':'Hat schon eine Website: eher nur Betreuung'),web!=='eigene'&&pkg?'Passendes Paket: '+(pkg===3?'Business 890.–':'Start 490.–'):'',gross?'Grösserer Betrieb'+(n?' ('+n+' Google-Bewertungen)':'')+', mehr Budget wahrscheinlich':mittel?'Mittelgrosser Betrieb':'Kleiner Betrieb'].filter(Boolean);
 const paket=(zu?'Falls es den Betrieb noch gibt: ':'')+(web==='eigene'?(payout===3?'Neuauftritt (Business Plus 1\'390.–) oder Betreuung':payout===2?'Überarbeitung und Betreuung':'Betreuung ab 39.–/Mt.'):payout===3?(gross?'Neue Website (Business 890.– oder Business Plus 1\'390.–), Google-Profil und Betreuung':'Neue Website (Business 890.–) und Betreuung'):'Neue Website (Start 490.–) und Betreuung');
 return{stufe,payout,schwer,leicht,wp,paket,zu}}
const stufenBonus=st=>{const c=pv();return st===3?c.bonusJB:st===2?c.bonusSchwer:0};
function rateZeile(j,e){e=e||einsch(j);const bz=stufenBonus(e.stufe);return `<div class="rate"><span class="stf ${SCHW[e.stufe][1]}">${SCHW[e.stufe][0]}</span><span class="pay p${e.payout}" role="img" aria-label="Payout ${PAY[e.payout]}"><i></i><i></i><i></i><b>Payout ${PAY[e.payout]}</b></span>${bz?`<span class="bon">+${bz} % Provision</span>`:''}${e.zu?`<span class="zuh">Evtl. geschlossen</span>`:''}</div>`}
/* ---------- Spickzettel: geprüfte Infos zum Betrieb, vom Admin eingetragen ---------- */
const spUrl=u=>/^https?:\/\//.test(String(u||''))?String(u):'';
function spickZeile(j){const s=j.spick||{};return `<button type="button" class="spk" data-act="spick" data-id="${esc(j.id)}">${ic('doc')}<span><b>Spickzettel${s.person?' · Frag nach '+esc(s.person):''}</b><small>${esc(s.kurz||'Infos zum Betrieb')}</small></span></button>`}
function openSpick(j){const s=j.spick||{},mine=j.status==='angenommen'&&j.assignee===S.me;
 const row=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'',web=spUrl(s.webUrl);
 const e=einsch(j);
 openSheet({title:'Spickzettel',body:`<p class="shsub">${esc(j.betrieb)}${j.ort?' · '+esc(j.ort):''}</p>
 <div class="spk-rate">${rateZeile(j,e)}${e.schwer.length?`<p class="lbl">Macht es schwerer</p><ul class="spk-l">${e.schwer.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${e.leicht.length?`<p class="lbl">Macht es leichter</p><ul class="spk-l">${e.leicht.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<p class="lbl">Warum Payout ${PAY[e.payout]}</p><ul class="spk-l">${e.wp.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="meta">Was drin liegt: ${esc(e.paket)}</p></div>
 ${s.kurz?`<p class="spk-kurz">${esc(s.kurz)}</p>`:''}
 <div class="spk-ask"><span>Frag nach</span><b>${s.person?esc(s.person)+(s.rolle?` <i>${esc(s.rolle)}</i>`:''):'der Inhaberin oder dem Inhaber'}</b><small>${s.person&&s.personQ&&s.personQ.length?'Bestätigt durch '+esc(s.personQ.length>1?s.personQ.slice(0,-1).join(', ')+' und '+s.personQ[s.personQ.length-1]:s.personQ[0]):'Kein Name sicher bestätigt. Frag am Telefon nach dem Namen.'}</small></div>
 ${s.einstieg?`<div class="offer"><span>So kannst du einsteigen</span><p>${esc(s.einstieg)}</p></div>`:''}
 ${(s.punkte||[]).length?`<p class="lbl">Gut zu wissen</p><ul class="spk-l">${s.punkte.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${(s.hinweise||[]).length?`<div class="banner warn"><p>${s.hinweise.map(esc).join('<br>')}</p></div>`:''}
 <dl class="dl">${row('Beste Anrufzeit',esc(s.anruf||j.wann||''))}${row('Öffnungszeiten',(s.zeiten||[]).map(esc).join('<br>'))}${row('Website',web?`<a href="${esc(web)}" target="_blank" rel="noopener">${esc(s.web||web)}</a>${s.webInfo?'<br><small class="meta">'+esc(s.webInfo)+'</small>':''}`:esc(s.webInfo||''))}${row('Google',s.bewertung&&s.bewertung.n?esc(String(s.bewertung.r).replace('.',','))+' von 5 Sternen · '+esc(s.bewertung.n)+' Bewertungen':'')}${row('Adresse',esc([j.adresse,j.ort].filter(Boolean).join(', ')))}</dl>
 ${(s.quellen||[]).length?`<p class="lbl">Quellen</p><ul class="spk-q">${s.quellen.map(q=>{const t=q.t||q[0],u=spUrl(q.u||q[1]);return u?`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`:`<li>${esc(t)}</li>`}).join('')}</ul>`:''}
 <p class="meta">${s.geprueft?'Geprüft am '+esc(fdate(s.geprueft).replace(/\.$/,''))+'. ':''}Stimmt etwas nicht mehr? Schreib es beim Ergebnis in die Notiz.</p>
 <div class="btnstack">${mine?`<button type="button" class="btn block" data-act="result" data-id="${esc(j.id)}">Ergebnis eintragen</button>`:''}<button type="button" class="btn sec block" data-act="talk" data-id="${esc(j.id)}">Gesprächshilfe</button></div>`})}
function openTalk(j){const mine=j.status==='angenommen'&&j.assignee===S.me;
 openSheet({title:'Gesprächshilfe',body:`<p class="shsub">${esc(j.betrieb)}${j.ort?' · '+esc(j.ort):''}</p>${j.telefon?phoneRow(j.telefon,mine?j.id:''):''}${j.spick?spickZeile(j):''}<div class="talk">${talkHTML(j)}</div><div class="btnstack">${j.status==='offen'?`<button type="button" class="btn amber block" data-act="claim" data-id="${esc(j.id)}">Auftrag annehmen</button>`:mine?`<button type="button" class="btn block" data-act="result" data-id="${esc(j.id)}">Ergebnis eintragen</button>`:''}</div>`})}
function openLeitfadenEdit(){openSheet({title:'Gesprächshilfe bearbeiten',submit:'Speichern',body:`<p class="hint" style="margin-top:0">Format: <b># Überschrift</b> · <b>- Punkt</b> · <b>? Einwand</b> mit der Antwort auf den Zeilen darunter. Platzhalter: {name} (wer anruft), {betrieb}, {angebot}, {argument}, {chef}, {firma}, {tel}.</p><label class="f"><span>Text</span><textarea name="t" id="lf_t" style="min-height:52vh;font-size:15px">${esc((S.leitfaden&&S.leitfaden.text)||DEFAULT_LEITFADEN)}</textarea></label><div class="btnstack"><button type="button" class="btn ghost block" id="lf_def">Standardtext wiederherstellen</button></div>`,
 onOpen:f=>{f.querySelector('#lf_def').addEventListener('click',()=>{f.elements.t.value=DEFAULT_LEITFADEN})},
 onSubmit:async f=>{await db.doc('config/leitfaden').set({text:f.elements.t.value,updatedAt:now()});toast('Gesprächshilfe gespeichert.')}})}

/* --- Kurzschulung --- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const qv=s=>{const c=pv();return String(s).replace(/\{chef\}/g,firm().chef).replace(/\{p890\}/g,chf(rechne(890,0,c.erster).du)).replace(/\{erster\}/g,c.erster).replace(/\{basis\}/g,raenge()[0].satz).replace(/\{topf\}/g,c.topf)};
function openQuiz(){
 const qs=shuffle(QUIZ.map((q,i)=>i)).slice(0,5),fill=s=>esc(qv(s));
 openSheet({title:'Kurzschulung',submit:'Auswerten',body:`<p class="shsub">5 Fragen zu Regeln und Angebot. Alle richtig = bestanden. Du kannst es beliebig oft versuchen.</p>${qs.map((qi,n)=>{const q=QUIZ[qi];return `<fieldset class="qz" data-q="${qi}"><legend>${n+1}. ${fill(q[0])}</legend>${shuffle(q[1].map((t,i)=>[t,i])).map(([t,i])=>`<label class="opt"><input type="radio" name="q${n}" value="${i}" required><span><b>${fill(t)}</b></span></label>`).join('')}<p class="qx" hidden></p></fieldset>`}).join('')}`,
 onSubmit:async f=>{if(f.dataset.retried){closeSheet();openQuiz();return false}let ok=0;const sets=[...f.querySelectorAll('.qz')];
  sets.forEach((fs,n)=>{const v=(f.elements['q'+n]||{}).value,q=QUIZ[+fs.dataset.q],x=fs.querySelector('.qx'),right=v==='0';if(right)ok++;fs.classList.toggle('bad',!right);fs.classList.toggle('good',right);x.hidden=right;x.textContent=right?'':'Richtig wäre: '+qv(q[1][0])+' – '+qv(q[2])});
  if(ok<sets.length){toast(`${ok} von ${sets.length} richtig. Lies die Hinweise – dann gibt es neue Fragen.`);const b=f.querySelector('[type=submit]');if(b)b.textContent='Neue Fragen';f.dataset.retried='1';f.querySelectorAll('input[type=radio]').forEach(i=>i.disabled=true);return false}
  await db.doc('consent/'+S.me).set({version:rulesV(),at:now(),quiz:{ok:true,at:now(),n:sets.length}},{merge:true});
  await log('consent',`Regeln bestätigt und Kurzschulung bestanden (Version ${rulesV()})`);
  toast('Bestanden! Du kannst jetzt Aufträge annehmen.')}})}

/* --- Kunden-Pipeline --- */
function stepper(st){if(st==='verloren')return'';const i=STUFEN.indexOf(st);return `<div class="stp" aria-hidden="true">${STUFEN.slice(0,5).map((k,n)=>`<span class="${n<i?'done':n===i?'cur':''}"></span>`).join('')}</div>`}
async function saveStage(l,ns,bf,itf){const b=bewOf(l),old=stOf(l),it=S.intern[l.id]||{};
 const base={status:ns,betrag:b.betrag!=null?+b.betrag:(PAKET[l.paket]||0),aboBetrag:b.aboBetrag!=null?+b.aboBetrag:(ABO[l.abo]||0),gewonnenAm:b.gewonnenAm||null,aboStart:b.aboStart||null,aboEnde:b.aboEnde||null,...(bf||{}),leadBy:l.by||null,betrieb:l.betrieb||'',by:S.me,updatedAt:now()};
 if(ns==='gewonnen'&&!base.gewonnenAm)base.gewonnenAm=today();
 if(ns==='gewonnen'&&!base.aboStart&&base.aboBetrag)base.aboStart=addM(String(base.gewonnenAm).slice(0,7),1);
 const verlauf=(it.verlauf||[]).slice(-30);if(ns!==old)verlauf.push({status:ns,at:now(),by:S.me});
 await db.batch().set('bewertung/'+l.id,base).set('intern/'+l.id,{notiz:it.notiz||'',naechster:it.naechster||null,offerten:it.offerten||[],...(itf||{}),verlauf,updatedAt:now()}).commit();
 if(ns!==old){await logA('bew',`«${l.betrieb}»: ${STL[ns]}`);if(ns==='gewonnen')bumpStat('gewonnen',l.by)}}
async function advance(l){const i=STUFEN.indexOf(stOf(l));if(i<0||i>=3)return openBew(l);const ns=STUFEN[i+1];await saveStage(l,ns);toast(`«${l.betrieb}»: ${STL[ns]}`)}

/* --- Offerte --- */
function offerHTML(of){const fm=firmFull(),web=of.pos.some(p=>/^Website /.test(p.t)&&!p.m),abo=of.pos.some(p=>/Betreuung/.test(p.t));
 const rows=of.pos.map(p=>`<tr><td><b>${esc(p.t)}</b>${p.d?`<div class="od">${esc(p.d)}</div>`:''}</td><td class="r">${p.m?'':chf(p.p)}</td><td class="r">${p.m?chf(p.p):''}</td></tr>`).join('');
 return `<div class="offer-doc"><div class="ofirm">${esc(fm.name)}</div><div class="osub">${esc([fm.voll,fm.adresse,fm.ort].filter(Boolean).join(' · '))}</div><div class="osub">${esc([fm.tel,fm.email,fm.web].filter(Boolean).join(' · '))}</div>
 <div class="oaddr">${esc(of.empf.firma)}${of.empf.kontakt?'<br>'+esc(of.empf.kontakt):''}${of.empf.adresse?'<br>'+esc(of.empf.adresse):''}${of.empf.ort?'<br>'+esc(of.empf.ort):''}</div>
 <div class="ometa">${fm.ortKurz?esc(fm.ortKurz)+', ':''}${esc(fdateLong(of.datum))}</div><h1 class="otitle">Offerte ${esc(of.nr)}</h1>
 <p>Guten Tag${of.empf.kontakt?' '+esc(of.empf.kontakt):''}</p><p>Vielen Dank für Ihr Interesse. Gerne offeriere ich Ihnen:</p>
 <table class="otab"><thead><tr><th>Leistung</th><th class="r">Einmalig</th><th class="r">Pro Monat</th></tr></thead><tbody>${rows}${of.rabatt?`<tr><td>Rabatt</td><td class="r">– ${chf(of.rabatt)}</td><td></td></tr>`:''}</tbody><tfoot><tr><td>Total</td><td class="r">${chf(of.einmalig)}</td><td class="r">${of.monatlich?chf(of.monatlich):''}</td></tr></tfoot></table>
 ${of.bem?`<p>${esc(of.bem)}</p>`:''}<ul class="oterms"><li>Alle Preise in CHF.${fm.mwst?' '+esc(fm.mwst):''}</li>${web?'<li>Der erste Entwurf ist gratis und unverbindlich. Zahlung: 50 % zu Beginn, 50 % beim Livegang.</li><li>Die Website gehört Ihnen. Dazu kommt nur die Domain (ca. 15–20 Fr. pro Jahr), auf Ihren Namen.</li>':''}${abo?'<li>Die Website-Betreuung ist nach 3 Monaten monatlich kündbar.</li>':''}<li>Es gelten die beiliegenden Allgemeinen Geschäftsbedingungen (AGB).</li>${of.gueltig?`<li>Diese Offerte ist gültig bis ${esc(fdateLong(of.gueltig))}.</li>`:''}</ul>
 <p>Freundliche Grüsse</p><p><b>${esc(fm.voll||fm.chef)}</b><br>${esc(fm.name)}</p><div class="pgbrk"></div><div class="rdoc agbdoc">${(()=>{const d=RECHT().docs.find(x=>x.id==='agb');return d?rechtHTML(d.text,rvars()):''})()}</div></div>`}
function showOffer(l,of){closeSheet();let ov=document.getElementById('printArea');if(ov)ov.remove();ov=document.createElement('div');ov.id='printArea';ov.className='pa';
 const fm=firmFull(),mail=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(l.kontaktinfo||'').trim())?String(l.kontaktinfo).trim():'';
 const body=`Guten Tag${of.empf.kontakt?' '+of.empf.kontakt:''}\n\nVielen Dank für das Gespräch. Im Anhang finden Sie meine Offerte ${of.nr}.\n\nTotal einmalig: ${chf(of.einmalig)}${of.monatlich?'\nPro Monat: '+chf(of.monatlich):''}\n\nBei Fragen bin ich gern für Sie da.\n\nFreundliche Grüsse\n${fm.voll||fm.chef}\n${fm.name}${fm.tel?'\n'+fm.tel:''}`;
 ov.innerHTML=`<div class="pabar"><button type="button" class="btn" id="pa_print">Drucken / als PDF sichern</button><a class="btn sec" href="mailto:${esc(mail)}?subject=${esc(encodeURIComponent('Offerte '+of.nr+' – '+fm.name))}&body=${esc(encodeURIComponent(body))}">E-Mail vorbereiten</a><button type="button" class="btn ghost" id="pa_close">Schliessen</button></div><p class="pahint">Im Druckfenster kannst du die Offerte als PDF sichern oder teilen. Die PDF dann an die E-Mail anhängen.</p>${offerHTML(of)}`;
 document.body.appendChild(ov);document.body.classList.add('lock','printing');
 ov.querySelector('#pa_close').addEventListener('click',()=>{ov.remove();document.body.classList.remove('lock','printing')});
 ov.querySelector('#pa_print').addEventListener('click',()=>{try{window.print()}catch(e){toast('Drucken geht hier nicht.')}})}
function openOffer(l){const j=l.jobId?S.jobs.find(x=>x.id===l.jobId):null,pre=new Set([LEADPAKET[l.paket],LEADABO[l.abo]].filter(Boolean));
 const row=x=>`<label class="opt ofr"><input type="checkbox" name="k_${x.k}"${pre.has(x.k)?' checked':''}><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><span class="ofp"><input type="number" inputmode="decimal" min="0" step="0.05" name="p_${x.k}" value="${x.p}" aria-label="Preis ${esc(x.t)}"><em>${x.m?'pro Mt.':'CHF'}</em></span></label>`;
 const grp=(g,t)=>`<p class="lbl">${t}</p><div class="opts">${KAT.filter(x=>x.g===g).map(row).join('')}</div>`;
 openSheet({title:'Offerte erstellen',submit:'Vorschau und PDF',body:`<p class="shsub">${esc(l.betrieb)} · Preise wie auf dem Flyer, anpassbar.</p>
 <div class="f2"><label class="f"><span>Firma</span><input name="ef" value="${esc(l.betrieb||'')}"></label><label class="f"><span>Ansprechperson</span><input name="ek" value="${esc(l.kontakt||'')}"></label></div>
 <div class="f2"><label class="f"><span>Adresse</span><input name="ea" value="${esc((j&&j.adresse)||'')}"></label><label class="f"><span>PLZ und Ort</span><input name="eo" value="${esc((j&&j.ort)||'')}"></label></div>
 ${grp('web','Website (einmalig)')}${grp('abo','Betreuung (pro Monat)')}${grp('x','Weitere Leistungen')}
 <p class="lbl">Eigene Positionen</p>${[1,2].map(i=>`<div class="f3"><label class="f" style="margin-top:0"><span>Text</span><input name="ct${i}"></label><label class="f" style="margin-top:0"><span>CHF</span><input type="number" inputmode="decimal" min="0" step="0.05" name="cp${i}"></label><label class="f" style="margin-top:0"><span>Art</span><select name="cm${i}"><option value="0">einmalig</option><option value="1">pro Monat</option></select></label></div>`).join('')}
 <div class="f2"><label class="f"><span>Rabatt einmalig (CHF)</span><input type="number" inputmode="decimal" min="0" step="0.05" name="rb" value="0"></label><label class="f"><span>Gültig bis</span><input type="date" name="gb" value="${dstr(new Date(Date.now()+30*864e5))}"></label></div>
 <label class="f"><span>Bemerkung (steht auf der Offerte)</span><textarea name="bm"></textarea></label>`,
 onSubmit:async f=>{const E=f.elements,pos=[];KAT.forEach(x=>{if(E['k_'+x.k].checked)pos.push({t:x.t,d:x.d,p:+E['p_'+x.k].value||0,m:x.m})});
  [1,2].forEach(i=>{const t=E['ct'+i].value.trim(),p=+E['cp'+i].value||0;if(t&&p)pos.push({t,d:'',p,m:E['cm'+i].value==='1'})});
  if(!pos.length){toast('Bitte mindestens eine Position wählen.');return false}
  const d=new Date(),cnt=Object.values(S.intern).reduce((n,x)=>n+((x.offerten||[]).filter(o=>o.datum===today()).length),0)+1;
  const of={nr:'O-'+String(d.getFullYear()).slice(2)+pad(d.getMonth()+1)+pad(d.getDate())+'-'+cnt,datum:today(),gueltig:E.gb.value,empf:{firma:E.ef.value.trim(),kontakt:E.ek.value.trim(),adresse:E.ea.value.trim(),ort:E.eo.value.trim()},pos,rabatt:+E.rb.value||0,bem:E.bm.value.trim()};
  of.einmalig=Math.max(0,pos.filter(p=>!p.m).reduce((s,p)=>s+p.p,0)-of.rabatt);of.monatlich=pos.filter(p=>p.m).reduce((s,p)=>s+p.p,0);
  const it=S.intern[l.id]||{},st=stOf(l);
  try{await saveStage(l,STUFEN.indexOf(st)<3?'offerte':st,null,{offerten:[...(it.offerten||[]).slice(-9),of]})}catch(e){console.error(e);toast(errMsg(e))}
  showOffer(l,of);return false}})}

/* --- Abrechnung --- */
function calcAbr(M){const c=pv(),res={},R=id=>res[id]=res[id]||{items:[],o:0,m:0,u:0,topf:0};S.leads.forEach(l=>{const b=bewOf(l);if(b.status!=='gewonnen')return;const r=R(l.by);
 const gm=String(b.gewonnenAm||b.updatedAt||'').slice(0,7);
 if(gm===M&&(+b.betrag||0)>0){const si=satzInfo(l),x=rechne(b.betrag,b.kosten,si.satz);r.items.push({art:'Verkauf',betrieb:l.betrieb,...x,grund:si.grund,v:x.du});r.o+=x.du;r.topf+=x.topf}
 if(aboMitProv(b,M)){const x=rechne(b.aboBetrag,b.aboKosten,c.aboAnteil);r.items.push({art:'Abo',betrieb:l.betrieb,...x,v:x.du});r.m+=x.du;r.topf+=x.topf}});
 Object.values(S.ums||{}).forEach(u=>{if(u.status!=='abgenommen'||!u.uid||String(u.abgenommenAm||'').slice(0,7)!==M||!(+u.betrag>0))return;const r=R(u.uid),v=rd(+u.betrag);r.items.push({art:'Umsetzung',betrieb:u.betrieb||'',preis:v,mwst:0,kosten:0,topf:0,basis:v,satz:'',fix:true,grund:'',v});r.u+=v});
 Object.keys(res).forEach(k=>{const r=res[k];r.o=rd(r.o);r.m=rd(r.m);r.u=rd(r.u);r.total=rd(r.o+r.m+r.u);r.topf=rd(r.topf);if(!r.items.length)delete res[k]});return res}
function lohnBlock(id,r,M){const L=lohn(r.total,id);if(L.inhaber)return `<p class="hint">Inhaber – kein Lohn, keine Lohnabzüge.</p>`;
 const jb=jahrBrutto(id,M),warn=!L.abzug&&jb>2500?`<div class="banner warn" style="margin:10px 0 0"><p>Lohn ${esc(M.slice(0,4))} bis jetzt ${chf(jb)} – über CHF 2'500. Die AHV-Beiträge sind auf dem ganzen Jahreslohn geschuldet. Sozialabzüge einschalten?</p><button type="button" class="btn sm" data-act="member" data-id="${esc(id)}">Einstellungen</button></div>`:'';
 return `<div class="lohn"><div><span>${r.u>0?(r.o+r.m>0?'Provision und Umsetzung brutto':'Umsetzung brutto'):'Provision brutto'}</span><b>${chf(L.brutto)}</b></div><div class="sub"><span>davon Ferienentschädigung ${L.fs} %</span><span>${chf(L.ferien)}</span></div>${L.lines.map(x=>`<div><span>− ${esc(x.t)} ${x.p} %</span><span>− ${chf(x.v)}</span></div>`).join('')}<div class="tot"><span>Auszahlung netto</span><b>${chf(L.netto)}</b></div>${L.lines.length?'':`<p class="hint" style="margin:6px 0 0">Ohne Lohnabzüge (Jahreslohn bis CHF 2'500, AHV nur auf Wunsch). Ändern unter Team & Zugänge.</p>`}</div>${warn}`}
function vAbr(){if(!S.admin)return backTo()+empty('Nur für Admins.');const c=pv(),M=S.abrM,res=calcAbr(M),ids=Object.keys(res).sort((a,b)=>who(a).localeCompare(who(b)));
 const tot=ids.reduce((s,id)=>s+res[id].total,0),open=ids.filter(id=>!S.pay[M+'_'+id]),tm=(topfMonate()[M]||{ein:0}).ein;
 let h=backTo()+`<div class="ph"><div><h1>Abrechnung</h1><p>Preis minus MWST und direkte Kosten, davon ${c.topf} % in den Firmen-Fonds. Vom Rest bei Verkäufen ${c.erster} % auf den ersten Abschluss, sonst der Satz des Rangs; ${c.aboAnteil} % bei Abos${c.aboMonate?' (höchstens '+c.aboMonate+' Monate)':''}. Umsetzung: fester Betrag im Monat der Abnahme.</p></div><div class="row-btns"><button type="button" class="btn sec" data-act="provset">Sätze</button><button type="button" class="btn sec" data-act="csv">Excel-Export</button></div></div>`;
 h+=`<div class="calbar"><button type="button" class="iconbtn" data-act="abr" data-v="-1" aria-label="Vorheriger Monat">${ic('left')}</button><b>${esc(mlabel(M))}</b><button type="button" class="iconbtn" data-act="abr" data-v="1" aria-label="Nächster Monat">${ic('chev')}</button></div>`;
 h+=`<div class="kpis"><div class="kpi"><b>${chf(tot)}</b><span>Lohn brutto</span></div><div class="kpi"><b>${ids.length-open.length}/${ids.length}</b><span>Ausbezahlt</span></div><div class="kpi"><b>${chf(tm)}</b><span>In den Firmen-Fonds</span></div></div>`;
 if(!ids.length)return h+empty('In diesem Monat gibt es keine Provision.');
 h+=ids.map(id=>{const r=res[id],p=S.pay[M+'_'+id],L=lohn(r.total,id);return `<section class="card" style="margin-bottom:12px"><div class="ch"><h2>${esc(who(id))}</h2><b class="sum">${chf(r.total)}</b></div><div class="scroll"><table class="stack"><thead><tr><th>Betrieb</th><th>Art</th><th class="r">Preis</th><th class="r">MWST/Kosten</th><th class="r">Firmen-Fonds</th><th class="r">Basis</th><th class="r">Satz</th><th class="r">Provision</th></tr></thead><tbody>${r.items.map(i=>`<tr><td class="nm" data-l="">${esc(i.betrieb)}</td><td data-l="Art">${esc(i.art)}</td><td class="r" data-l="Preis">${chf(i.preis)}</td><td class="r" data-l="MWST/Kosten">${i.fix?'–':'− '+chf(rd(i.mwst+i.kosten))}</td><td class="r" data-l="Firmen-Fonds">${i.fix?'–':'− '+chf(i.topf)}</td><td class="r" data-l="Basis">${i.fix?'–':chf(i.basis)}</td><td class="r" data-l="Satz">${i.fix?'fester Betrag':esc(i.satz)+' %'}${i.grund?`<small class="sgr">${esc(i.grund)}</small>`:''}</td><td class="r" data-l="${i.fix?'Betrag':'Provision'}"><b>${chf(i.v)}</b></td></tr>`).join('')}</tbody></table></div>${lohnBlock(id,r,M)}<div class="row-btns">${p?`<span class="okline" style="flex:1 1 auto">${ic('check')}Ausbezahlt am ${esc(fdate(p.bezahltAm))}${p.netto!=null&&p.netto!==p.betrag?' · netto '+chf(p.netto):''}</span><button type="button" class="btn ghost sm danger" data-act="unpay" data-id="${esc(M+'_'+id)}">Rückgängig</button>`:`<button type="button" class="btn sm" data-act="pay" data-id="${esc(id)}">Als ausbezahlt markieren${L.inhaber?'':' (netto '+chf(L.netto)+')'}</button>`}</div></section>`}).join('');
 return h}
function csvExport(){const M=S.abrM,res=calcAbr(M),rows=[['Monat','Person','Art','Betrieb','Preis CHF','MWST CHF','Direkte Kosten CHF','Firmen-Fonds CHF','Basis CHF','Satz %','Lohn brutto CHF','Status']];
 Object.keys(res).forEach(id=>{const p=S.pay[M+'_'+id];res[id].items.forEach(i=>rows.push([M,who(id),i.art,i.betrieb,i.preis.toFixed(2),i.mwst.toFixed(2),i.kosten.toFixed(2),i.topf.toFixed(2),i.basis.toFixed(2),i.fix?'fester Betrag':String(i.satz),i.v.toFixed(2),p?'ausbezahlt '+p.bezahltAm:'offen']));const L=lohn(res[id].total,id);if(!L.inhaber)rows.push([M,who(id),'Lohn','Netto nach Abzügen ('+(L.lines.map(x=>x.t+' '+x.p+' %').join(', ')||'keine')+')','','','','','','',L.netto.toFixed(2),''])});
 const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return /[;"\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 const blob=new Blob(['﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='Provision_'+M+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Export erstellt: Provision_'+M+'.csv')}

/* --- Rangliste und Ziele --- */
const punkte=s=>(+s.anrufe||0)*PUNKTE.anrufe+(+s.meldungen||0)*PUNKTE.meldungen+(+s.gewonnen||0)*PUNKTE.gewonnen;
function zielOf(uid){const z=S.admin?(S.zieleAll[uid]||{}):(uid===S.me?(S.meinZiel||{}):{}),t=S.ziele||{};return{anrufe:+(z.anrufe||t.anrufe||0),meldungen:+(z.meldungen||t.meldungen||0)}}
function weekCard(){const st=(S.stats.find(s=>s.uid===S.me))||{},z=zielOf(S.me),ranked=S.stats.slice().sort((a,b)=>punkte(b)-punkte(a)),rank=ranked.findIndex(s=>s.uid===S.me)+1;
 const bar=(v,g,t)=>`<div class="goal"><div class="gl"><span>${esc(t)}</span><b>${v}${g?' / '+g:''}</b></div>${g?`<div class="gb"><i style="width:${Math.min(100,Math.round(v/g*100))}%"></i></div>`:''}</div>`;
 if(S.admin&&!st.uid){const t=S.stats.reduce((a,s)=>({a:a.a+(+s.anrufe||0),m:a.m+(+s.meldungen||0),g:a.g+(+s.gewonnen||0)}),{a:0,m:0,g:0});
  return `<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Team diese Woche</h2><button type="button" class="lnk" data-go="rang">Rangliste</button></div><div class="kpis" style="margin:4px 0 0"><div class="kpi"><b>${t.a}</b><span>Anrufe</span></div><div class="kpi"><b>${t.m}</b><span>Meldungen</span></div><div class="kpi"><b>${t.g}</b><span>Abschlüsse</span></div></div></section>`}
 return `<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Deine Woche</h2><button type="button" class="lnk" data-go="rang">Rangliste</button></div>${bar(+st.anrufe||0,z.anrufe,'Anrufe')}${bar(+st.meldungen||0,z.meldungen,'Meldungen')}<p class="meta">${rank?`Platz ${rank} von ${ranked.length} · ${punkte(st)} Punkte`:'Noch keine Punkte diese Woche – der erste Anruf zählt!'}</p><p class="rgline">${(()=>{const g=rangVon(gesamtPunkte(S.me));return rangIcon(g.i,20)+'<span>Rang <b>'+esc(g.r.name)+'</b>'+(g.nx?' · noch '+(g.nx.ab-gesamtPunkte(S.me))+' Punkte bis '+esc(g.nx.name):'')+'</span>'})()}</p></section>`}
function openNachtrag(){const act=S.members.filter(m=>m.status==='active'),wk=isoWeek(new Date());
 openSheet({title:'Anrufe nachtragen',submit:'Nachtragen',body:`<p class="shsub">Für Anrufe, die nicht über einen Auftrag eingetragen wurden. Sie zählen für diese Woche (${esc(wk.split('-W')[1])}) und stehen im Admin-Protokoll.</p><label class="f"><span>Person</span><select name="u" id="na_u" required>${act.map(m=>`<option value="${esc(m.id)}"${m.id===S.me?' selected':''}>${esc(m.name||m.email||'')}</option>`).join('')}</select></label><label class="f"><span>Anzahl Anrufe</span><input type="number" inputmode="numeric" name="n" id="na_n" min="1" max="500" step="1" required></label>`,
 onSubmit:async f=>{const E=f.elements,uid=E.u.value,n=Math.round(+E.n.value||0);if(!uid||n<1||n>500){toast('Bitte Person und Anzahl (1–500) angeben.');return false}
  await db.doc('stats/'+wk+'_'+uid).set({uid,woche:wk,anrufe:db.inc(n),...(uid===S.me?{at:now()}:{})},{merge:true});
  try{await db.collection('adminlog').add({typ:'stats',text:`${n} Anrufe für ${nameOf(uid)} nachgetragen (Woche ${wk.split('-W')[1]})`,uid,n,by:S.me,createdAt:now()})}catch(e){}toast(n+' Anrufe nachgetragen.')}})}
function openZiele(){const t=S.ziele||{},act=S.members.filter(m=>m.status==='active');
 openSheet({title:'Wochenziele',submit:'Speichern',body:`<p class="shsub">Ziel pro Person und Woche. Leer lassen = Teamziel.</p><p class="lbl">Teamziel</p><div class="f2"><label class="f" style="margin-top:0"><span>Anrufe</span><input type="number" min="0" step="1" name="ta" value="${esc(t.anrufe||'')}"></label><label class="f" style="margin-top:0"><span>Meldungen</span><input type="number" min="0" step="1" name="tm" value="${esc(t.meldungen||'')}"></label></div>
 ${act.map(m=>{const z=S.zieleAll[m.id]||{};return `<p class="lbl">${esc(m.name||'')}</p><div class="f2"><label class="f" style="margin-top:0"><span>Anrufe</span><input type="number" min="0" step="1" name="a_${esc(m.id)}" value="${esc(z.anrufe||'')}"></label><label class="f" style="margin-top:0"><span>Meldungen</span><input type="number" min="0" step="1" name="m_${esc(m.id)}" value="${esc(z.meldungen||'')}"></label></div>`}).join('')}`,
 onSubmit:async f=>{const E=f.elements,b=db.batch();b.set('config/ziele',{anrufe:+E.ta.value||0,meldungen:+E.tm.value||0,updatedAt:now()});
  act.forEach(m=>{const a=+E['a_'+m.id].value||0,me=+E['m_'+m.id].value||0;if(a||me)b.set('ziele/'+m.id,{anrufe:a,meldungen:me,updatedAt:now()});else if(S.zieleAll[m.id])b.delete('ziele/'+m.id)});
  await b.commit();toast('Ziele gespeichert.')}})}

/* --- Sperrliste --- */
function vSperre(){if(!S.admin)return backTo()+empty('Nur für Admins.');const q=String(S.sq||'').trim().toLowerCase();
 let L=Object.entries(S.sperre).map(([id,x])=>({id,...x})).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
 if(q)L=L.filter(x=>[x.betrieb,x.telefon,x.grund,x.id].join(' ').toLowerCase().includes(q));
 const hit=S.jobs.filter(j=>['offen','angenommen'].includes(j.status)&&S.sperre[telNorm(j.telefon)]),miss=S.jobs.filter(j=>j.status==='gesperrt'&&telNorm(j.telefon)&&!S.sperre[telNorm(j.telefon)]);
 let h=backTo()+`<div class="ph"><div><h1>Sperrliste</h1><p>Diese Nummern werden nie mehr angerufen. Neue Listen überspringen sie beim Import automatisch.</p></div><button type="button" class="btn sec" data-act="sperreadd">${ic('plus')}Nummer sperren</button></div>`;
 if(hit.length)h+=`<div class="banner warn"><p>${hit.length} ${hit.length>1?'offene Aufträge haben':'offener Auftrag hat'} eine gesperrte Nummer.</p><button type="button" class="btn sm" data-act="sperreclose">Alle abschliessen</button></div>`;
 if(miss.length)h+=`<div class="banner"><p>${miss.length} gesperrte ${miss.length>1?'Aufträge stehen':'Auftrag steht'} noch nicht auf der Liste.</p><button type="button" class="btn sm" data-act="sperretake">Übernehmen</button></div>`;
 h+=`<div class="search">${ic('search')}<input type="search" id="sq" value="${esc(S.sq||'')}" placeholder="Betrieb oder Nummer suchen" autocomplete="off" aria-label="Sperrliste durchsuchen"></div>`;
 return h+(L.length?`<section class="card"><p class="meta" style="margin:0 0 4px">${L.length} ${L.length>1?'Nummern':'Nummer'}</p>${L.slice(0,200).map(x=>`<div class="mini wrapm"><div><b>${esc(x.betrieb||'Ohne Namen')}</b><small>${esc(x.telefon||x.id)} · ${esc(x.grund||'')}${x.createdAt?' · '+esc(fdate(dstr(new Date(x.createdAt)))):''}${x.by?' · '+esc(who(x.by)):''}</small></div><button type="button" class="btn ghost sm danger" data-act="sperredel" data-id="${esc(x.id)}">Entfernen</button></div>`).join('')}</section>`:empty(q?'Nichts gefunden.':'Noch keine Nummern gesperrt.'))}
function openSperreAdd(){openSheet({title:'Nummer sperren',submit:'Sperren',body:`<label class="f"><span>Telefon *</span><input name="t" id="sp_t" type="tel" required autocomplete="off"></label><label class="f"><span>Betrieb</span><input name="b" id="sp_b" autocomplete="off"></label><label class="f"><span>Grund</span><select name="g" id="sp_g"><option>Keine Werbung gewünscht</option><option>Kein Interesse</option><option>Stern im Telefonbuch</option><option>Andere</option></select></label>`,
 onSubmit:async f=>{const E=f.elements,k=telNorm(E.t.value);if(k.length<6){toast('Bitte eine gültige Nummer angeben.');return false}await db.doc('sperrliste/'+k).set({telefon:E.t.value.trim(),betrieb:E.b.value.trim(),grund:E.g.value,by:S.me,createdAt:now(),jobId:null});await logA('sperre',`Nummer gesperrt: ${E.b.value.trim()||E.t.value.trim()}`);toast('Gesperrt.')}})}

/* --- Mitteilungen --- */
const PUSHMSG={on:'Auf diesem Gerät eingeschaltet.',off:'Auf diesem Gerät noch aus.',denied:'Blockiert. Erlaube Mitteilungen für diese App in den Einstellungen deines Handys oder Browsers.',unsupported:'Dieses Gerät oder dieser Browser kann keine Mitteilungen empfangen.',install:'Auf dem iPhone zuerst die App auf den Home-Bildschirm legen (Mehr → Aufs Handy) und von dort öffnen.',unconfigured:'Die Mitteilungen sind noch nicht eingerichtet.',unknown:'Wird geprüft …'};
function vPush(){const st=S.pushState||'unknown',pr=S.pushPrefs||{};
 const opts=[['erinnerungen','Erinnerungen an Termine und Rückrufe'],['auftraege','Neue Aufträge'],['news','News'],['umfragen','Neue Umfragen'],['chat','Chat: Nachrichten an dich und @Erwähnungen'],...(S.admin?[['meldungen','Neue Meldungen aus dem Team'],['anmeldungen','Neue Anmeldungen']]:[])];
 let h=backTo()+`<div class="ph"><div><h1>Mitteilungen</h1><p>Dein Handy erinnert dich an Rückrufe und meldet neue Aufträge und News.</p></div></div>`;
 h+=`<section class="card" style="margin-bottom:14px"><div class="acct"><span class="mic">${ic('bell')}</span><div class="acctt"><b>${st==='on'?'Eingeschaltet':'Mitteilungen'}</b><small>${esc(PUSHMSG[st]||'')}</small></div>${st==='off'?`<button type="button" class="btn sm" data-act="pushon">Einschalten</button>`:st==='on'?`<button type="button" class="btn sec sm" data-act="pushoff">Ausschalten</button>`:st==='install'?`<button type="button" class="btn sec sm" data-go="handy">Anleitung</button>`:''}</div></section>`;
 h+=`<section class="card"><h2 style="margin-bottom:6px">Was du bekommst</h2>${opts.map(([k,t])=>`<label class="check" style="padding:9px 0"><input type="checkbox" data-pref="${k}"${pr[k]===false?'':' checked'}><span>${esc(t)}</span></label>`).join('')}<p class="hint">Gilt für alle deine Geräte. Erinnerungen kommen zu der Zeit, die du beim Termin wählst (normalerweise 15 Minuten vorher), bei ganztägigen Terminen um 7.30 Uhr.</p></section>`;
 return h}
document.addEventListener('change',e=>{const p=e.target&&e.target.closest&&e.target.closest('[data-pref]');if(!p||!db||!S.me)return;const v={...(S.pushPrefs||{}),[p.dataset.pref]:p.checked};S.pushPrefs=v;db.doc('data/users/'+S.me+'/push').set({...v,updatedAt:now()}).then(()=>toast('Gespeichert.')).catch(err=>toast(errMsg(err)))});
async function pushRefresh(){if(B&&B.push){try{S.pushState=await B.push.status()}catch(e){S.pushState='unsupported'}}else S.pushState='unconfigured';schedule()}

/* --- Aktionen der Erweiterungen --- */
async function act2(k,id,a){
 if(k==='talk'){const j=S.jobs.find(x=>x.id===id);if(j)openTalk(j);return true}
 if(k==='spick'){const j=S.jobs.find(x=>x.id===id);if(j)openSpick(j);return true}
 if(k==='geldcalc'){if(geldBereit())openGeldRechnung();return true}
 if(k==='geldnav'){closeSheet();go(id);return true}
 if(k==='umfneu'){openUmfrageNeu();return true}
 if(k==='umfedit'){S.umfEdit=id;S.umfSel[id]=(meineWahl(id)||[]).slice();render();return true}
 if(k==='umfcancel'){S.umfEdit=null;delete S.umfSel[id];render();return true}
 if(k==='umfmore'){S.umfMore=(S.umfMore||5)+10;render();return true}
 if(k==='quiz'){const ck=$('#cons_ck');if(ck&&!ck.checked){toast('Bitte zuerst das Häkchen setzen.');return true}openQuiz();return true}
 if(k==='leitfaden'){openLeitfadenEdit();return true}
 if(k==='ziele'){openZiele();return true}if(k==='ktrper'){S.ktrP=+id===30?30:7;S.ktr=null;render();ktrLaden(true);return true}if(k==='ktrneu'){S.ktr=null;render();ktrLaden(true);return true}if(k==='sp'){if(S.admin)spSetzen(id);return true}if(k==='nachtrag'){if(S.admin)openNachtrag();return true}
 if(k==='sperreadd'){openSperreAdd();return true}
 if(k==='offer'){const l=S.leads.find(x=>x.id===id);if(l)openOffer(l);return true}
 if(k==='abr'){S.abrM=addM(S.abrM,+a.dataset.v||0);render();return true}
 if(k==='csv'){csvExport();return true}
 if(k==='pushon'){if(!B||!B.push)return true;a.disabled=true;try{S.pushState=await B.push.enable();toast(S.pushState==='on'?'Mitteilungen eingeschaltet.':PUSHMSG[S.pushState]||'Nicht eingeschaltet.')}catch(err){console.error(err);toast('Das hat nicht geklappt. Bitte nochmals versuchen.')}finally{a.disabled=false}render();return true}
 if(k==='pushoff'){if(!B||!B.push)return true;a.disabled=true;try{S.pushState=await B.push.disable();toast('Mitteilungen auf diesem Gerät ausgeschaltet.')}catch(err){console.error(err)}finally{a.disabled=false}render();return true}
 const danger=['sperredel','unpay','umfdel'];
 if(danger.includes(k)&&!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent='Sicher? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return true}
 const known=['adv','pay','unpay','sperredel','sperreclose','sperretake','umfclose','umfopen','umfdel'];if(!known.includes(k))return false;
 a.disabled=true;
 try{
  if(k==='adv'){const l=S.leads.find(x=>x.id===id);if(l)await advance(l)}
  else if(k==='pay'){const r=calcAbr(S.abrM)[id];if(!r)return true;const L=lohn(r.total,id);await db.doc('auszahlungen/'+S.abrM+'_'+id).set({uid:id,monat:S.abrM,betrag:r.total,netto:L.netto,abzuege:L.lines,topf:r.topf,bezahltAm:today(),by:S.me,createdAt:now()});await logA('pay',`Provision ${mlabel(S.abrM)} für ${who(id)} ausbezahlt: brutto ${chf(r.total)}, netto ${chf(L.netto)}`);toast('Als ausbezahlt markiert.')}
  else if(k==='unpay'){await db.doc('auszahlungen/'+id).delete();toast('Zurückgesetzt.')}
  else if(k==='umfclose'){await db.doc('umfragen/'+id).update({offen:false,beendetAm:now()});toast('Umfrage beendet.')}
  else if(k==='umfopen'){await db.doc('umfragen/'+id).update({offen:true,endet:null,beendetAm:null});toast('Die Umfrage ist wieder offen.')}
  else if(k==='umfdel'){const ss=await db.collection('umfragen/'+id+'/stimmen').get(),bt=db.batch();ss.docs.forEach(d=>bt.delete('umfragen/'+id+'/stimmen/'+d.id));{const uu=S.umfragen.find(x=>x.id===id);if(uu&&uu.ideen){const ii=await db.collection('umfragen/'+id+'/ideen').get();ii.docs.forEach(d=>bt.delete('umfragen/'+id+'/ideen/'+d.id))}}bt.delete('umfragen/'+id);await bt.commit();delete S.alleStimmen[id];toast('Umfrage gelöscht.')}
  else if(k==='sperredel'){await db.doc('sperrliste/'+id).delete();toast('Von der Sperrliste entfernt.')}
  else if(k==='sperreclose'){const js=S.jobs.filter(j=>['offen','angenommen'].includes(j.status)&&S.sperre[telNorm(j.telefon)]);for(let i=0;i<js.length;i+=400){const b=db.batch();js.slice(i,i+400).forEach(j=>b.update('jobs/'+j.id,{status:'gesperrt',ergebnis:'Auf der Sperrliste',assignee:null,wiedervorlage:null,doneBy:S.me,doneAt:now(),updatedAt:now()}));await b.commit()}await logA('sperre',`${js.length} Aufträge mit gesperrter Nummer abgeschlossen`);toast(js.length+' Aufträge abgeschlossen.')}
  else if(k==='sperretake'){const js=S.jobs.filter(j=>j.status==='gesperrt'&&telNorm(j.telefon)&&!S.sperre[telNorm(j.telefon)]);const seen=new Set();for(let i=0;i<js.length;i+=400){const b=db.batch();js.slice(i,i+400).forEach(j=>{const t=telNorm(j.telefon);if(seen.has(t))return;seen.add(t);b.set('sperrliste/'+t,{telefon:j.telefon||'',betrieb:j.betrieb||'',grund:j.ergebnis||'Gesperrt',by:S.me,createdAt:now(),jobId:j.id})});await b.commit()}toast(seen.size+' Nummern übernommen.')}
 }catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}
 return true}

/* ---------- Aktionen ---------- */
async function act(a){
 const k=a.dataset.act,id=a.dataset.id;
 if(k==='copy')return copy(a.dataset.v||'');
 if(k==='more'){S.more+=30;return render()}
 if(k==='jinfo'){const x=document.getElementById('jx_'+id);if(!x)return;const o=x.hidden;x.hidden=!o;a.setAttribute('aria-expanded',String(o));if(o)S.jopen.add(id);else S.jopen.delete(id);return}
 if(k==='ev'){const e=(a.dataset.p==='1'?S.priv:S.events).find(x=>x.id===id);if(e)openEvent({...e,privat:a.dataset.p==='1'});return}
 if(k==='logout'){a.disabled=true;if(B&&B.signOut)B.signOut();return}
 if(!db||!S.me){toast('Bitte zuerst anmelden.');return}
 if(k==='newlead')return openLead();
 if(k==='newevent')return openNewEvent(a.dataset.d);
 if(k==='newnews')return openNews();
 if(k==='newjob')return openNewJob();
 if(k==='settings')return openSettings();
 if(k==='rulesedit')return openRulesEdit();
 if(k==='import')return openImport();
 if(k==='member'){const m=S.members.find(x=>x.id===id);if(m)openMember(m);return}
 if(['approve','reject','block','unblock','mkadmin','rmadmin'].includes(k))return teamAct(k,id,a);
 {const r3=await act3(k,id,a);if(r3)return}
 {const r2=await act2(k,id,a);if(r2)return}
 if(k==='result'){const j=S.jobs.find(x=>x.id===id);if(j)openResult(j);return}
 if(k==='bew'){const l=S.leads.find(x=>x.id===id);if(l)openBew(l);return}
 if((k==='evdel'||k==='newsdel')&&!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent='Wirklich löschen? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return}
 a.disabled=true;
 try{
  if(k==='claim'){if(startNoetig()){toast('Bevor du Aufträge annimmst: zuerst das Start-Training.');return go('start')}if(!S.admin&&!teamOffen()){toast('Die Aufträge sind noch nicht freigeschaltet. '+firm().chef+' gibt Bescheid.');return}if(!hatRolle('akquise')){toast('Für Anrufe brauchst du die bestätigte Rolle «Akquise am Telefon».');return go('rollen')}if(!consented()){toast('Bitte zuerst die Regeln bestätigen.');return go('regeln')}if(myJobs().length>=LIMIT){toast(`Du hast schon ${LIMIT} Aufträge. Schliesse zuerst welche ab.`);return}
   if(!S.admin&&!startEchtDone()){const fehlt=startSchritte().find(x=>!x.ok);if(fehlt){toast('Vor dem ersten Auftrag fehlt noch: '+fehlt.t+'.');return go(fehlt.k==='quiz'?'start':fehlt.k)}await startCheck();if(!startEchtDone()){toast('Das Start-Training konnte nicht gespeichert werden. Bitte nochmals tippen.');return}}
   const ref=db.doc('jobs/'+id),s=await ref.get(),d=s.exists?s.data():null;if(!d||d.status!=='offen'){toast('Den hat gerade jemand anders genommen.');return}{const sp=await gesperrt(d.telefon);if(sp){toast('Diese Nummer steht auf der Sperrliste ('+(sp.grund||'gesperrt')+') – bitte nicht anrufen.');return}}
   try{await ref.update({status:'angenommen',assignee:S.me,claimedAt:now(),updatedAt:now()})}catch(err){if(err&&err.code==='not_granted'){const s2=await ref.get().catch(()=>null),d2=s2&&s2.exists?s2.data():null;toast(d2&&d2.status!=='offen'?'Den hat gerade jemand anders genommen.':'Annehmen ging nicht: Dir fehlt noch eine Freigabe. Frag '+firm().chef+'.');return}throw err}await log('claim',`Auftrag «${d.betrieb}» angenommen`);if(lookNow()==='game')gameFx({kind:'start',t:'Mission gestartet',s:d.betrieb});else toast('Angenommen. Viel Erfolg beim Anruf!')}
  else if(k==='release'){const j=S.jobs.find(x=>x.id===id);await db.doc('jobs/'+id).update({status:'offen',assignee:null,claimedAt:null,wiedervorlage:null,updatedAt:now()});await log('release',`Auftrag «${j?j.betrieb:''}» ${j&&j.assignee!==S.me?'freigegeben':'zurückgegeben'}`);toast('Der Auftrag ist wieder offen.')}
  else if(k==='reopen'){const j=S.jobs.find(x=>x.id===id);await db.doc('jobs/'+id).update({status:'offen',assignee:null,claimedAt:null,ergebnis:'',doneBy:null,doneAt:null,versuche:0,wiedervorlage:null,updatedAt:now()});await log('reopen',`Auftrag «${j?j.betrieb:''}» wieder geöffnet`);toast('Wieder geöffnet.')}
  else if(k==='consent'){const ck=$('#cons_ck');if(!ck||!ck.checked){toast('Bitte zuerst das Häkchen setzen.');return}await db.doc('consent/'+S.me).set({version:rulesV(),at:now()},{merge:true});await log('consent',`Regeln bestätigt (Version ${rulesV()})`);toast(startNoetig()?'Danke! Regeln bestätigt.':'Danke! Du kannst jetzt Aufträge annehmen.')}
  else if(k==='evdel'){await db.doc((a.dataset.p==='1'?privPath():'events')+'/'+id).delete();closeSheet();toast('Termin gelöscht.')}
  else if(k==='newsdel'){await db.doc('news/'+id).delete();toast('News gelöscht.')}
 }catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}}

document.addEventListener('click',e=>{
 const g=e.target.closest('[data-go]');if(g){e.preventDefault();if(g.dataset.jf){S.jf=g.dataset.jf;S.jfTouched=true;S.more=30}if(g.dataset.go==='recht')S.rechtSel=null;closeSheet();go(g.dataset.go);return}
 const x=e.target.closest('[data-x]');if(x){const p=x.dataset.x.split(':');if(p[0]==='go')go(p[1]);return}
 const so=e.target.closest('[data-js]');if(so){S.js=so.dataset.js;LS.set('jsort',S.js);S.more=30;render();return}
 const c=e.target.closest('[data-jf]');if(c){S.jf=c.dataset.jf;S.jfTouched=true;S.more=30;render();return}
 const lf=e.target.closest('[data-lf]');if(lf){S.lf=lf.dataset.lf;render();return}
 const dy=e.target.closest('[data-day]');if(dy){S.calSel=dy.dataset.day;const d=pday(S.calSel);if(d.getMonth()!==S.calM){S.calY=d.getFullYear();S.calM=d.getMonth()}render();return}
 const cm=e.target.closest('[data-cal]');if(cm){const v=+cm.dataset.cal;if(!v){const d=new Date();S.calY=d.getFullYear();S.calM=d.getMonth();S.calSel=today()}else{const d=new Date(S.calY,S.calM+v,1);S.calY=d.getFullYear();S.calM=d.getMonth()}render();return}
 {const ln=e.target.closest('a[href]');if(ln&&ln.closest('.mb'))return}
 const a=e.target.closest('[data-act]');if(a){e.preventDefault();act(a)}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='jq'){S.q=e.target.value;S.more=30;render()}else if(e.target&&e.target.id==='sq'){S.sq=e.target.value;render()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='jq')e.target.blur()});

/* ---------- Umfragen ---------- */
Object.assign(S,{umfragen:[],stimmen:{},alleStimmen:{},umfSub:{},umfSel:{},umfEdit:null,umfMore:5});
const umfOffen=u=>u.offen!==false&&!(u.endet&&u.endet<today());
const meineWahl=id=>S.stimmen[id]||null;
const offeneOhneStimme=()=>S.umfragen.filter(u=>umfOffen(u)&&(u.ideen?!meineIdeen(u.id).length:!meineWahl(u.id))).length;
function watchUmfragen(list){list.forEach(u=>{if(S.umfSub[u.id])return;S.umfSub[u.id]=1;
 if(u.ideen){watch(db.collection('umfragen/'+u.id+'/ideen'),d=>{S.ideen[u.id]=d});return}
 watchDoc(db.doc('umfragen/'+u.id+'/stimmen/'+S.me),d=>{if(d&&Array.isArray(d.wahl))S.stimmen[u.id]=d.wahl;else delete S.stimmen[u.id]});
 if(S.admin)watch(db.collection('umfragen/'+u.id+'/stimmen'),d=>{S.alleStimmen[u.id]=d})})}
function umfZahlen(u){const opts=(u.optionen||[]).map(t=>({t,n:0,wer:[]}));
 if(S.admin&&S.alleStimmen[u.id]){const st=S.alleStimmen[u.id];st.forEach(s=>[...new Set(s.wahl||[])].forEach(i=>{if(opts[i]){opts[i].n++;opts[i].wer.push(s.id)}}));return{opts,total:st.length}}
 const e=u.ergebnis;if(e&&Array.isArray(e.zahlen)){e.zahlen.forEach((n,i)=>{if(opts[i])opts[i].n=+n||0});return{opts,total:+e.total||0}}
 return null}
function umfrageCard(u){if(u.ideen)return ideenCard(u);const offen=umfOffen(u),mine=meineWahl(u.id),edit=S.umfEdit===u.id,fuerAlle=u.ergebnisFuerAlle!==false,chef=firm().chef;
 let h=`<article class="card umf${offen?'':' zu'}"><div class="ch"><h2>${esc(u.frage)}</h2>${offen?pill('Offen','open'):pill('Beendet')}</div>`;
 h+=`<p class="meta">${esc(who(u.by))} · ${esc(ago(u.createdAt))}${u.endet?(offen?' · läuft bis '+esc(fdate(u.endet)):' · lief bis '+esc(fdate(u.endet))):''}${u.mehrfach?' · mehrere Antworten möglich':''}</p>`;
 if(offen&&(!mine||edit)){const sel=S.umfSel[u.id]||mine||[];
  h+=`<form class="umfv" data-umf="${esc(u.id)}" novalidate><div class="opts">${(u.optionen||[]).map((t,i)=>`<label class="opt"><input type="${u.mehrfach?'checkbox':'radio'}" name="w" value="${i}"${sel.includes(i)?' checked':''}><span><b>${esc(t)}</b></span></label>`).join('')}</div><div class="row-btns"><button type="submit" class="btn">${mine?'Stimme ändern':'Abstimmen'}</button>${edit?`<button type="button" class="btn sec" data-act="umfcancel" data-id="${esc(u.id)}">Abbrechen</button>`:''}</div></form>`}
 else if(mine)h+=`<p class="umfmine">${ic('check')}<span>Deine Stimme: <b>${esc(mine.map(i=>(u.optionen||[])[i]).filter(Boolean).join(', '))}</b></span>${offen?`<button type="button" class="lnk" data-act="umfedit" data-id="${esc(u.id)}">Ändern</button>`:''}</p>`;
 if(S.admin||(fuerAlle&&(mine||!offen))){const r=umfZahlen(u);
  if(r)h+=`<div class="umfres">${r.opts.map(o=>`<div class="goal"><div class="gl"><span>${esc(o.t)}</span><b>${o.n}</b></div><div class="gb"><i style="width:${r.total?Math.round(o.n/r.total*100):0}%"></i></div>${S.admin&&o.wer.length?`<p class="meta wer">${esc(o.wer.map(who).join(', '))}</p>`:''}</div>`).join('')}<p class="meta">${r.total} ${r.total===1?'Stimme':'Stimmen'}${S.admin&&!fuerAlle?' · das Ergebnis siehst nur du':''}</p></div>`;
  else h+=`<p class="hint">Das Ergebnis erscheint hier, sobald die Stimmen ausgezählt sind.</p>`}
 else if(!fuerAlle&&(mine||!offen))h+=`<p class="hint">Das Ergebnis sieht nur ${esc(chef)}.</p>`;
 if(!S.admin&&offen)h+=`<p class="hint">${esc(chef)} sieht, wer was gewählt hat${fuerAlle?'. Das Team sieht nur die Zahlen.':'.'}</p>`;
 if(S.admin)h+=`<div class="row-btns">${offen?`<button type="button" class="btn sec" data-act="umfclose" data-id="${esc(u.id)}">Beenden</button>`:`<button type="button" class="btn sec" data-act="umfopen" data-id="${esc(u.id)}">Wieder öffnen</button>`}<button type="button" class="btn sec danger" data-act="umfdel" data-id="${esc(u.id)}">Löschen</button></div>`;
 return h+'</article>'}
function vUmfragen(){const op=S.umfragen.filter(umfOffen),zu=S.umfragen.filter(u=>!umfOffen(u)),n=S.umfMore||5;
 let h=backTo()+`<div class="ph"><div><h1>Umfragen</h1><p>${S.admin?'Frag dein Team – alle bekommen eine Mitteilung.':'Stimm ab – das dauert nur ein paar Sekunden.'}</p></div>${S.admin?`<button type="button" class="btn" data-act="umfneu">${ic('plus')}Umfrage starten</button>`:''}</div>`;
 if(!S.umfragen.length)return h+empty(S.admin?'Noch keine Umfrage. Starte die erste!':'Gerade läuft keine Umfrage.');
 h+=op.length?op.map(umfrageCard).join(''):empty('Gerade läuft keine Umfrage.');
 if(zu.length)h+=`<h2 class="umfsect">Beendet</h2>`+zu.slice(0,n).map(umfrageCard).join('')+(zu.length>n?`<button type="button" class="btn sec block" data-act="umfmore">Ältere anzeigen</button>`:'');
 return h}
function openUmfrageNeu(){openSheet({title:'Umfrage starten',submit:'Umfrage starten',body:`<label class="f"><span>Frage *</span><input name="q" id="u_q" required maxlength="140" autocomplete="off" placeholder="z. B. Wann passt euch der Team-Call?"></label><label class="check" style="margin:4px 0 8px"><input type="checkbox" name="i" id="u_i"><span>Ideen sammeln: Das Team schlägt selbst Antworten vor (bis 3 pro Person), danach startest du die Abstimmung</span></label>${[0,1,2,3,4,5,6,7].map(i=>`<label class="f"><span class="u_ol" data-n="${i+1}">Antwort ${i+1}${i<2?' *':' (optional)'}</span><input name="o${i}" id="u_o${i}" maxlength="80" autocomplete="off"${i<2?' required':''}></label>`).join('')}<label class="check" style="margin-top:14px"><input type="checkbox" name="m" id="u_m"><span>Mehrere Antworten erlaubt</span></label><label class="check" style="margin-top:10px"><input type="checkbox" name="r" id="u_r" checked><span>Ergebnis fürs Team sichtbar (nur Zahlen, ohne Namen)</span></label><label class="f"><span>Läuft bis (optional)</span><input type="date" name="e" id="u_e" min="${today()}"></label><p class="hint">Alle im Team bekommen eine Mitteilung. Du siehst, wer was gewählt hat – das steht auch bei der Umfrage.</p>`,
 onSubmit:async f=>{const E=f.elements,q=E.q.value.trim(),opts=[0,1,2,3,4,5,6,7].map(i=>E['o'+i].value.trim()).filter(Boolean);
  if(q.length<3){toast('Bitte eine Frage eingeben.');return false}
  const ideen=!!(E.i&&E.i.checked);if(!ideen&&opts.length<2){toast('Bitte mindestens zwei Antworten eingeben.');return false}
  if(new Set(opts.map(o=>o.toLowerCase())).size!==opts.length){toast('Zwei Antworten sind gleich.');return false}
  await db.collection('umfragen').add({frage:q,optionen:opts,mehrfach:ideen?false:E.m.checked,ergebnisFuerAlle:ideen?true:E.r.checked,endet:E.e.value||null,offen:true,by:S.me,createdAt:now(),...(ideen?{ideen:true}:{})});
  await log('umfrage',`${ideen?'Ideen-Umfrage':'Umfrage'} «${q}» gestartet`);toast(ideen?'Ideen-Umfrage gestartet.':'Umfrage gestartet.')},
 onOpen:f=>{const c=f.querySelector('#u_i');if(!c)return;const up=()=>{const on=c.checked;[0,1].forEach(i=>{const x=f.querySelector('#u_o'+i);if(x)x.required=!on});f.querySelectorAll('.u_ol').forEach(sp=>{const n=+sp.dataset.n;sp.textContent=on?'Startidee '+n+' (optional)':'Antwort '+n+(n<=2?' *':' (optional)')});['u_m','u_r'].forEach(id=>{const x=f.querySelector('#'+id);if(x){x.disabled=on;const l=x.closest('label');if(l)l.style.opacity=on?.45:''}})};c.addEventListener('change',up)}})}
document.addEventListener('change',e=>{const f=e.target&&e.target.closest&&e.target.closest('form.umfv');if(!f)return;S.umfSel[f.dataset.umf]=[...f.querySelectorAll('input[name=w]:checked')].map(x=>+x.value)});
document.addEventListener('submit',async e=>{const f=e.target&&e.target.closest&&e.target.closest('form.umfv');if(!f)return;e.preventDefault();
 const id=f.dataset.umf,u=S.umfragen.find(x=>x.id===id);if(!u||!db||!S.me)return;
 const wahl=[...f.querySelectorAll('input[name=w]:checked')].map(x=>+x.value).sort((a,b)=>a-b);if(!wahl.length){toast('Bitte eine Antwort wählen.');return}
 const bt=f.querySelector('[type=submit]');if(bt)bt.disabled=true;
 try{await db.doc('umfragen/'+id+'/stimmen/'+S.me).set({wahl:u.mehrfach?wahl:wahl.slice(0,1),uid:S.me,at:now()});S.stimmen[id]=u.mehrfach?wahl:wahl.slice(0,1);delete S.umfSel[id];S.umfEdit=null;toast('Danke für deine Stimme!');schedule()}
 catch(err){console.error(err);toast(err&&err.code==='not_granted'?'Diese Umfrage ist schon beendet.':errMsg(err))}finally{if(bt&&bt.isConnected)bt.disabled=false}});

/* ---------- Profilbilder ---------- */
Object.assign(S,{projekte:{},hinweise:{},teamziel:null,rollen:{},rollenOk:false,ums:{},umsOk:false,profil:{},praes:{},raenge:null,provCfg:null,topf:null,topfExists:false,topfLoaded:false,statsAll:[],lbP:'woche',rechtSel:null,meMember:{}});
const AV_ICONS=['🦁','🐺','🦅','🐯','🦊','🐻','🦈','🐉','🚀','⚡','🔥','⭐','🎯','💎','👑','🎧','📞','💪','🏆','🛡️','⚔️','🌙'];
const AV_COL=['#123528','#1d6247','#b42318','#c2410c','#e0a526','#2f5fbf','#7a3fb5','#0f766e','#374151'];
const safeCol=c=>/^#[0-9a-f]{6}$/i.test(String(c||''))?c:'#1d6247';
const okBild=b=>typeof b==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b);
const profOf=uid=>S.profil[uid]||{};
const nameOf=uid=>uid===S.me?(S.myName||'Du'):(S.names[uid]||'Teammitglied');
const vorname=uid=>String(nameOf(uid)).trim().split(/\s+/)[0]||'?';
function avatar(uid,size=36,cls=''){const p=profOf(uid),st=`width:${size}px;height:${size}px;font-size:${Math.round(size*.38)}px`;
 if(okBild(p.bild))return `<span class="avt ${cls}" style="${st}"><img src="${esc(p.bild)}" alt=""></span>`;
 if(p.icon)return `<span class="avt ${cls}" style="${st};background:${esc(safeCol(p.farbe))};font-size:${Math.round(size*.56)}px">${esc(String(p.icon).slice(0,8))}</span>`;
 return `<span class="avt ${cls}" style="${st}">${esc(initials(nameOf(uid))||'?')}</span>`}
function shrinkBild(file,px){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{try{const s=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,px,px);x.drawImage(img,(img.naturalWidth-s)/2,(img.naturalHeight-s)/2,s,s,0,0,px,px);URL.revokeObjectURL(u);let q=.86,d=c.toDataURL('image/jpeg',q);while(d.length>40000&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q)}if(!okBild(d))throw new Error('bild');res(d)}catch(e){rej(e)}};
 img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('bild'))};img.src=u})}
function openProfil(){const p=profOf(S.me);let neu={bild:okBild(p.bild)?p.bild:null,icon:p.icon||null,farbe:safeCol(p.farbe||AV_COL[1])};
 openSheet({title:'Profilbild',submit:'Speichern',body:`<div class="pfprev" id="pf_prev"></div>
 <div class="row-btns"><label class="btn sec" style="flex:1 1 auto">${ic('camera')}Foto wählen<input type="file" accept="image/*" id="pf_file" hidden></label><button type="button" class="btn ghost" id="pf_del">Entfernen</button></div>
 <p class="lbl">Oder ein Icon</p><div class="icgrid">${AV_ICONS.map(i=>`<button type="button" class="icb" data-i="${esc(i)}" aria-label="Icon ${esc(i)}">${esc(i)}</button>`).join('')}</div>
 <p class="lbl">Farbe fürs Icon</p><div class="colgrid">${AV_COL.map(c=>`<button type="button" class="colb" data-c="${c}" style="background:${c}" aria-label="Farbe ${c}"></button>`).join('')}</div>
 <p class="hint">Das ganze Team sieht dein Bild im Live-Board und in der Rangliste. Fotos werden verkleinert gespeichert.</p>`,
 onOpen:f=>{const pv=f.querySelector('#pf_prev'),draw=()=>{pv.innerHTML=neu.bild?`<span class="avt" style="width:104px;height:104px"><img src="${esc(neu.bild)}" alt=""></span>`:neu.icon?`<span class="avt" style="width:104px;height:104px;background:${esc(safeCol(neu.farbe))};font-size:58px">${esc(neu.icon)}</span>`:`<span class="avt" style="width:104px;height:104px;font-size:38px">${esc(initials(S.myName)||'?')}</span>`;
   f.querySelectorAll('.icb').forEach(b=>b.classList.toggle('on',!neu.bild&&b.dataset.i===neu.icon));f.querySelectorAll('.colb').forEach(b=>b.classList.toggle('on',b.dataset.c===neu.farbe))};draw();
  f.querySelector('#pf_file').addEventListener('change',async e=>{const fl=e.target.files&&e.target.files[0];if(!fl)return;try{neu.bild=await shrinkBild(fl,160);neu.icon=null;draw()}catch(err){toast('Dieses Bild geht leider nicht. Versuch ein anderes (JPG oder PNG).')}});
  f.querySelector('#pf_del').addEventListener('click',()=>{neu={bild:null,icon:null,farbe:neu.farbe};draw()});
  f.addEventListener('click',e=>{const b=e.target.closest('.icb,.colb');if(!b)return;if(b.dataset.i){neu.icon=b.dataset.i;neu.bild=null}if(b.dataset.c)neu.farbe=b.dataset.c;draw()})},
 onSubmit:async()=>{const d={bild:neu.bild||null,icon:neu.bild?null:(neu.icon||null),farbe:neu.farbe||null,updatedAt:now()};
  try{await db.doc('profil/'+S.me).set(d)}catch(e){if(e&&e.code==='not_granted'){toast('Profilbilder werden gerade freigeschaltet. Versuch es in ein paar Minuten nochmals.');return false}throw e}
  S.profil[S.me]=d;toast('Profilbild gespeichert.')}})}

/* ---------- Im Büro (Präsenz) ---------- */
const hm=iso=>{const d=new Date(iso);if(isNaN(d))return'';const t=pad(d.getHours())+':'+pad(d.getMinutes());return dstr(d)===today()?t:relDay(dstr(d))+' '+t};
function praesAktiv(){const t=Date.now();return Object.entries(S.praes||{}).filter(([u,x])=>x&&x.an&&(!x.bis||Date.parse(x.bis)>t)).map(([uid,x])=>({uid,...x}))}
const binDrin=()=>praesAktiv().some(x=>x.uid===S.me);
function praesBanner(){return praesAktiv().map(x=>`<div class="praes on">${avatar(x.uid,42)}<div class="pt"><b><span class="dot live"></span>${esc(x.uid===S.me?'Du bist':vorname(x.uid)+' ist')} im Büro – erreichbar</b><small>seit ${esc(hm(x.seit))}${x.bis?' · bis '+esc(hm(x.bis)):' · bis auf Weiteres'}</small></div>${x.uid!==S.me&&x.tel?`<a class="btn sm" href="tel:${esc(telHref(x.tel))}">${ic('phone')}Anrufen</a>`:x.uid===S.me?`<button type="button" class="btn sec sm" data-act="praesaus">Beenden</button>`:''}</div>`).join('')}
function praesBox(){const b=praesBanner();if(b)return b;return S.admin?`<div class="praes off"><span class="dot"></span><div class="pt"><b>Du bist gerade nicht als «im Büro» angezeigt</b><small>Schalte es ein, dann sieht das Team, dass du erreichbar bist.</small></div><button type="button" class="btn sm" data-act="praesan">${ic('office')}Ich bin im Büro</button></div>`:`<div class="praes off"><span class="dot"></span><div class="pt"><b>${esc(firm().chef)} ist gerade nicht im Büro</b><small>Melde Kunden in der App oder trag einen Rückruf ein – ${esc(firm().chef)} übernimmt.</small></div></div>`}
function openPraes(){openSheet({title:'Im Büro – erreichbar',submit:'Jetzt einschalten',body:`<p class="shsub">Das Team sieht sofort im Live-Board und auf «Heute»: ${esc(vorname(S.me))} ist im Büro und erreichbar.</p>
 <label class="f"><span>Wie lange?</span><select name="d" id="pr_d"><option value="0" selected>Bis ich es beende</option><option value="60">1 Stunde</option><option value="120">2 Stunden</option><option value="240">4 Stunden</option><option value="480">8 Stunden</option></select></label>
 <label class="f"><span>Telefon fürs Team</span><input name="t" id="pr_t" inputmode="tel" value="${esc(firm().tel||'')}"></label>`,
 onSubmit:async f=>{const E=f.elements,m=+E.d.value||0,x={an:true,seit:now(),bis:m?new Date(Date.now()+m*6e4).toISOString():null,name:S.myName||'',tel:E.t.value.trim()};
  await db.doc('config/praesenz').set({[S.me]:x},{merge:true});S.praes={...(S.praes||{}),[S.me]:x};await log('buero','ist jetzt im Büro – erreichbar');toast('Eingeschaltet. Das Team sieht, dass du erreichbar bist.')}})}
async function praesAus(){const old=(S.praes||{})[S.me]||{};const x={...old,an:false,ende:now()};await db.doc('config/praesenz').set({[S.me]:x},{merge:true});S.praes={...(S.praes||{}),[S.me]:x};await log('buero','ist nicht mehr im Büro');toast('Ausgeschaltet.')}

/* ---------- Ränge ---------- */
const RANG_DEF=[{name:'Rookie',ab:0,satz:25},{name:'Starter',ab:80,satz:26},{name:'Profi',ab:250,satz:27},{name:'Closer',ab:500,satz:29},{name:'Top-Closer',ab:1000,satz:30},{name:'Senior Closer',ab:1500,satz:32,bonus:40},{name:'Head of Sales',ab:3000,satz:33},{name:'Legende',ab:6000,satz:35}];
const RANG_FARBE=['#7d8a83','#a8693a','#b8773f','#8e9aa6','#a9b4be','#d39b1f','#e0b03a','#b3261e'];
function raenge(){const c=(S.raenge&&Array.isArray(S.raenge.stufen))?S.raenge.stufen:[];let prev=-1;
 return RANG_DEF.map((d,i)=>{const x=c[i]||{};let ab=i===0?0:(Number.isFinite(+x.ab)&&x.ab!==''&&x.ab!=null?Math.max(0,Math.round(+x.ab)):d.ab);if(ab<=prev)ab=prev+1;prev=ab;const num=(v,f)=>v!=null&&v!==''&&Number.isFinite(+v)?Math.min(100,Math.max(0,+v)):f;return{name:String(x.name||'').trim()||d.name,ab,vorteil:String(x.vorteil||'').trim(),satz:num(x.satz,d.satz),bonus:num(x.bonus,d.bonus||0),i}})}
/* Provisionssatz für einmalige Verkäufe: allererster Abschluss, Rang in der Woche des Abschlusses, Bonus für den ersten Abschluss in einem Rang, oder von Hand festgelegt */
const dealDatum=b=>String(b.gewonnenAm||b.updatedAt||today()).slice(0,10);
function wonList(uid,extra){const l=S.leads.filter(x=>x.by===uid&&bewOf(x).status==='gewonnen'&&(+bewOf(x).betrag||0)>0&&(!extra||x.id!==extra.l.id)).map(x=>({l:x,d:dealDatum(bewOf(x))}));if(extra)l.push(extra);return l.sort((a,b)=>a.d.localeCompare(b.d)||String(a.l.createdAt||'').localeCompare(String(b.l.createdAt||''))||String(a.l.id).localeCompare(String(b.l.id)))}
const punkteBis=(uid,datum)=>{const wk=isoWeek(pday(datum));return (S.statsAll||[]).filter(s=>s.uid===uid&&String(s.woche)<=wk).reduce((n,s)=>n+punkte(s),0)};
function satzInfo(l,hyp){const c=pv(),b=hyp?{...bewOf(l),...hyp}:bewOf(l);if(b.satz!=null&&b.satz!==''&&Number.isFinite(+b.satz))return{satz:Math.min(100,Math.max(0,+b.satz)),grund:'von Hand festgelegt'};
 const d=dealDatum(b),list=wonList(l.by,hyp?{l,d}:null),idx=list.findIndex(x=>x.l.id===l.id),rg=rangVon(punkteBis(l.by,d)),r=rg.r;let satz=r.satz,grund='Rang '+r.name;
 if(idx===0&&c.erster>satz){satz=c.erster;grund='erster Abschluss'}
 if(r.bonus>satz){const f=list.find(x=>rangVon(punkteBis(l.by,x.d)).i===rg.i);if(f&&f.l.id===l.id){satz=r.bonus;grund='Bonus: erster Abschluss als '+r.name}}
 const bz=stufenBonus(l.jobId?l.stufe:null);if(bz){satz=Math.min(100,satz+bz);grund+=' + '+bz+' % Bonus '+SCHW[l.stufe][0]}
 return{satz,grund,rang:r.name}}
const gesamtPunkte=uid=>(S.statsAll||[]).filter(s=>s.uid===uid).reduce((n,s)=>n+punkte(s),0);
function rangVon(p){const r=raenge();let k=0;r.forEach((x,i)=>{if(p>=x.ab)k=i});return{r:r[k],nx:r[k+1]||null,i:k}}
function rangIcon(i,size=28){const c=RANG_FARBE[i]||RANG_FARBE[0],rim=i>=6?'#f6d77a':'rgba(0,0,0,.25)';
 const star=(cx,cy,r)=>{let p='';for(let k=0;k<10;k++){const a=Math.PI/5*k-Math.PI/2,rr=k%2?r*.45:r;p+=(k?'L':'M')+(cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2)}return `<path d="${p}Z" fill="#fff"/>`};
 const chev=n=>[...Array(n)].map((_,k)=>{const cy=15.5+(k-(n-1)/2)*4.6;return `<path d="M10.5 ${(cy-2).toFixed(1)}l5.5 3.6 5.5-3.6" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
 let ins='';
 if(i===0)ins=`<circle cx="16" cy="15.5" r="2.6" fill="#fff"/>`;
 else if(i<=3)ins=chev(i);
 else if(i===4)ins=star(16,15.5,5.2);
 else if(i===5)ins=star(12.2,15.5,3.9)+star(19.8,15.5,3.9);
 else if(i===6)ins=star(16,14.2,4.6)+`<path d="M9.6 13.5c.2 4.3 2.9 7 6.4 7.6M22.4 13.5c-.2 4.3-2.9 7-6.4 7.6" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>`;
 else ins=`<path d="M10.2 19.6l-1.4-8.2 4.3 3.4L16 9l2.9 5.8 4.3-3.4-1.4 8.2z" fill="#fff"/><circle cx="16" cy="22.2" r="1.3" fill="#fff"/>`;
 return `<svg class="rgi" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5 27 6.5v8.2c0 7.1-4.6 12.2-11 14.8C9.6 26.9 5 21.8 5 14.7V6.5z" fill="${c}" stroke="${rim}" stroke-width="1.6"/>${ins}</svg>`}
function openRaengeEdit(){const r=raenge();openSheet({title:'Ränge bearbeiten',submit:'Speichern',body:`<p class="shsub">Punkte: Anruf 1 · Meldung 5 · Abschluss 20. Die Punkte zählen ab dem ersten Tag.</p>${r.map((x,i)=>`<div class="rged"><p class="lbl">${rangIcon(i,22)} Rang ${i+1}</p><div class="f2"><label class="f" style="margin-top:0"><span>Name</span><input name="n${i}" maxlength="30" value="${esc(x.name)}"></label><label class="f" style="margin-top:0"><span>Ab Punkten</span><input type="number" min="0" step="1" name="a${i}" value="${x.ab}"${i===0?' disabled':''}></label></div><div class="f2"><label class="f"><span>Provision Verkäufe %</span><input type="number" min="0" max="100" step="0.5" name="s${i}" value="${x.satz}"></label><label class="f"><span>Bonus 1. Abschluss im Rang %</span><input type="number" min="0" max="100" step="0.5" name="b${i}" value="${x.bonus||''}" placeholder="kein Bonus"></label></div><label class="f"><span>Weiterer Vorteil (sieht das Team)</span><input name="v${i}" maxlength="160" value="${esc(x.vorteil)}" placeholder="z. B. Vorrang bei neuen Aufträgen …"></label></div>`).join('')}<p class="hint">Der allererste Abschluss einer Person zählt immer mindestens ${pv().erster} % (unter Abrechnung → Sätze). Höhere Sätze gelten für neue Abschlüsse. Senkst du Sätze, gilt das fürs Team erst nach Ablauf der Kündigungsfrist.</p>`,
 onSubmit:async f=>{const E=f.elements,pc=v=>v===''?null:Math.min(100,Math.max(0,+v||0)),st=r.map((x,i)=>({name:E['n'+i].value.trim()||RANG_DEF[i].name,ab:i===0?0:Math.max(0,Math.round(+E['a'+i].value||0)),vorteil:E['v'+i].value.trim(),satz:pc(E['s'+i].value)??RANG_DEF[i].satz,bonus:pc(E['b'+i].value)}));
  await db.doc('config/raenge').set({stufen:st,updatedAt:now()});toast('Ränge gespeichert.')}})}

/* ---------- Live-Board und Rangliste ---------- */
function lbDaten(per){const wk=isoWeek(new Date()),m={},add=uid=>m[uid]=m[uid]||{uid,anrufe:0,meldungen:0,gewonnen:0,offen:0,at:''};
 (S.statsAll||[]).forEach(s=>{if(!s.uid||(per==='woche'&&s.woche!==wk))return;const x=add(s.uid);x.anrufe+=+s.anrufe||0;x.meldungen+=+s.meldungen||0;x.gewonnen+=+s.gewonnen||0;if(s.at&&s.at>x.at)x.at=s.at});
 S.jobs.forEach(j=>{if(j.status==='angenommen'&&j.assignee)add(j.assignee).offen++});
 add(S.me);
 if(S.admin)S.members.filter(x=>x.status==='active').forEach(x=>add(x.id));
 const gesperrt=new Set(S.admin?S.members.filter(x=>x.status!=='active').map(x=>x.id):[]);
 return Object.values(m).filter(x=>!gesperrt.has(x.uid)).map(x=>({...x,p:punkte(x),gp:gesamtPunkte(x.uid),sum:x.anrufe+x.meldungen+x.offen}))
  .sort((a,b)=>b.p-a.p||b.sum-a.sum||nameOf(a.uid).localeCompare(nameOf(b.uid)))}
const liveJetzt=r=>!!r.at&&Date.now()-Date.parse(r.at)<15*6e4;
function lbChart(rows){const max=Math.max(1,...rows.map(r=>r.p)),H=180,drin=new Set(praesAktiv().map(x=>x.uid));
 const seg=(n,pt,c,t)=>{if(!n)return '';const v=n*pt,h=Math.max(5,Math.round(v/max*H));return `<i class="sg ${c}" style="height:${h}px" title="${esc(t+': '+n+' ('+v+' Punkte)')}">${h>=20?`<em>${n}</em>`:''}</i>`};
 return `<div class="lbc" role="img" aria-label="Säulendiagramm: Punkte pro Person aus Anrufen, Meldungen und Abschlüssen">${rows.map((r,i)=>`<div class="lbcol${r.uid===S.me?' me':''}"><span class="rk r${i+1}">${i+1}</span><span class="lbav">${avatar(r.uid,46)}${liveJetzt(r)||drin.has(r.uid)?'<span class="dot live" title="gerade aktiv"></span>':''}<span class="lbrg">${rangIcon(rangVon(r.gp).i,20)}</span></span><div class="lbbar" style="height:${H}px">${r.p?'':'<i class="sg nil"></i>'}${seg(r.gewonnen,PUNKTE.gewonnen,'y','Abschlüsse')}${seg(r.meldungen,PUNKTE.meldungen,'g','Meldungen')}${seg(r.anrufe,PUNKTE.anrufe,'r','Anrufe')}</div><b class="lbn">${esc(r.uid===S.me?'Du':vorname(r.uid))}</b><small class="lbp">${r.p} P.</small></div>`).join('')}</div>
 <div class="legend"><span><i class="sg r"></i>Anrufe (1 P.)</span><span><i class="sg g"></i>Meldungen (5 P.)</span><span><i class="sg y"></i>Abschlüsse (20 P.)</span><span><span class="dot live"></span>gerade aktiv</span></div><p class="hint" style="margin:6px 0 0">Je höher die Säule, desto mehr Punkte. Die Zahl in der Farbe zeigt, wie viele es sind.</p>`}
function lbListe(rows,per){return `<div class="rlist">${rows.map((r,i)=>{const z=zielOf(r.uid),sh=per==='woche'&&(S.admin||r.uid===S.me),rg=rangVon(r.gp);
 return `<div class="rrow${r.uid===S.me?' me':''}"><span class="rk r${i+1}">${i+1}</span>${avatar(r.uid,42)}<div class="rt"><b>${esc(nameOf(r.uid))}${r.uid===S.me?' <small>(du)</small>':''}</b><span class="rgn">${rangIcon(rg.i,16)}${esc(rg.r.name)}${abzMini(r.uid)}</span></div><b class="rp">${r.p}<small>Punkte</small></b><span class="rchips"><span class="rc rcr">${r.anrufe}${sh&&z.anrufe?' / '+z.anrufe:''} ${r.anrufe===1&&!(sh&&z.anrufe)?'Anruf':'Anrufe'}</span><span class="rc rcg">${r.meldungen}${sh&&z.meldungen?' / '+z.meldungen:''} ${r.meldungen===1&&!(sh&&z.meldungen)?'Meldung':'Meldungen'}</span><span class="rc rcy">${r.gewonnen} ${r.gewonnen===1?'Abschluss':'Abschlüsse'}</span>${r.offen?`<span class="rc">${r.offen} offen</span>`:''}</span></div>`}).join('')}</div>`}
function rangKarte(){const gp=gesamtPunkte(S.me),{r,nx,i}=rangVon(gp),pct=nx?Math.max(3,Math.min(100,Math.round((gp-r.ab)/Math.max(1,nx.ab-r.ab)*100))):100;
 return `<section class="card rangk"><div class="rkh">${rangIcon(i,60)}<div><small>Dein Rang</small><b>${esc(r.name)}</b><span>${gp} Punkte insgesamt</span></div><button type="button" class="avbtn" data-act="profil" aria-label="Profilbild ändern">${avatar(S.me,48)}<i>${ic('camera')}</i></button></div>${nx?`<div class="gb"><i style="width:${pct}%"></i></div><p class="meta">Noch <b>${nx.ab-gp} Punkte</b> bis ${rangIcon(i+1,16)} ${esc(nx.name)}</p>`:'<p class="meta">Höchster Rang erreicht – stark!</p>'}<p class="rv">${ic('star')}<span><b>Deine Provision: ${r.satz} %</b> auf Verkäufe${nx?' · als '+esc(nx.name)+' '+nx.satz+' %'+(nx.bonus?' (erster Abschluss dort '+nx.bonus+' %)':''):''}${r.vorteil?'<br>'+esc(r.vorteil):''}</span></p></section>`}
function rangUebersicht(){const cur=rangVon(gesamtPunkte(S.me)).i;return `<section class="card"><div class="ch"><h2>Alle Ränge</h2>${S.admin?`<button type="button" class="lnk" data-act="raengeedit">Bearbeiten</button>`:''}</div><div class="rlv">${raenge().map((x,i)=>`<div class="rlvr${i===cur?' cur':''}${i>cur?' lock':''}">${rangIcon(i,38)}<div><b>${esc(x.name)}${i===cur?' '+pill('dein Rang','new'):''}</b><small>ab ${x.ab} Punkten</small><p><b>${x.satz} % Provision</b>${x.bonus?' · Bonus: erster Abschluss in diesem Rang '+x.bonus+' %':''}${x.vorteil?' · '+esc(x.vorteil):''}</p></div></div>`).join('')}</div><p class="hint">Auf deinen allerersten Abschluss gibt es ${pv().erster} %. Massgebend ist dein Rang in der Woche des Abschlusses.</p></section>`}
function liveFeed(){const l=(S.act||[]).slice(0,6);return `<section class="card"><div class="ch"><h2><span class="dot live"></span> Live</h2><button type="button" class="lnk" data-go="aktivitaet">Alle</button></div>${l.length?l.map(a=>`<div class="lf">${avatar(a.by,32)}<p><b>${esc(a.by===S.me?'Du':vorname(a.by))}</b> – ${esc(a.text)}</p><small>${esc(ago(a.createdAt))}</small></div>`).join(''):empty('Noch nichts los – der erste Anruf zählt!')}</section>`}
function vRang(){const per=S.lbP==='gesamt'?'gesamt':'woche',rows=lbDaten(per),{mo,su}=weekRange(),wk=isoWeek(new Date()).split('-W')[1];
 let h=backTo()+`<div class="ph"><div><h1>Live-Board</h1><p>Wer gerade aktiv ist, wer vorne liegt und welchen Rang du hast. Punkte: Anruf 1 · Meldung 5 · Abschluss 20.</p></div>${S.admin?`<div class="row-btns"><button type="button" class="btn sec" data-act="ziele">Ziele festlegen</button><button type="button" class="btn sec" data-act="nachtrag">Anrufe nachtragen</button></div>`:''}</div>`;
 h+=praesBox();h+=zielKarte(false);
 h+=`<section class="card lbcard"><div class="ch"><h2>${per==='woche'?`Woche ${esc(wk)} <small>${mo.getDate()}. ${esc(MONS[mo.getMonth()])} – ${su.getDate()}. ${esc(MONS[su.getMonth()])}</small>`:'Gesamt <small>seit Start</small>'}</h2><div class="seg2" role="group" aria-label="Zeitraum"><button type="button" class="${per==='woche'?'on':''}" data-act="lbp" data-id="woche">Woche</button><button type="button" class="${per==='gesamt'?'on':''}" data-act="lbp" data-id="gesamt">Gesamt</button></div></div>${lbChart(rows)}</section>`;
 h+=`<div class="g2">${rangKarte()}${liveFeed()}</div>`;
 h+=`<section class="card" style="margin-top:14px"><h2>Rangliste ${per==='woche'?'diese Woche':'gesamt'}</h2>${lbListe(rows,per)}</section>`;
 h+=abzKarte();
 h+=rangUebersicht();
 return h}

/* ---------- Anruf-Kontrolle (nur Admins): Auffälligkeiten und Stichproben ---------- */
const SP_LABELS=['Interesse – Rückruf gewünscht','Infos per Mail gewünscht','Rückruf vereinbart','Später nochmals anrufen'];
const fnv=s=>{let h=2166136261>>>0;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
const spKey=(uid,b)=>uid+'_'+fnv(b).toString(36);
function ktrRand(seed){let h=fnv(seed);return()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const ktrZeit=s=>{const d=new Date(s);return isNaN(d)?'':WD[d.getDay()]+', '+d.getDate()+'. '+MONS[d.getMonth()]+', '+pad(d.getHours())+':'+pad(d.getMinutes())};
async function ktrLaden(force){const per=S.ktrP||7,wk=isoWeek(new Date());if(!S.admin||S.ktrLoading)return;if(!force&&S.ktr&&S.ktr.per===per&&S.ktr.wk===wk&&Date.now()-S.ktr.t<60000)return;S.ktrLoading=true;
 try{const since=new Date(Date.now()-per*864e5).toISOString();
  const [a,l,sp]=await Promise.all([db.collection('activity').where('createdAt','>=',since).orderBy('createdAt','desc').get(),db.collection('adminlog').where('createdAt','>=',since).orderBy('createdAt','desc').get(),db.doc('intern/stichprobe_'+wk).get()]);
  S.ktr={per,wk,t:Date.now(),since,act:a.docs.map(d=>({id:d.id,...d.data()})),log:l.docs.map(d=>({id:d.id,...d.data()})),sp:((sp.exists&&sp.data())||{}).items||{}}}
 catch(e){console.error(e);S.ktr={per,wk,t:Date.now(),err:errMsg(e)}}
 finally{S.ktrLoading=false;if(S.view==='kontrolle')render()}}
function ktrDaten(){const k=S.ktr,mo=weekRange().mo.toISOString(),P={},add=uid=>P[uid]=P[uid]||{uid,calls:[],nach:0,nachWk:0};
 (k.act||[]).forEach(a=>{if(!['try','done','wv'].includes(a.typ)||!a.by)return;const m=/^«([^»]*)»:\s*(.*)$/.exec(a.text||'');if(m)add(a.by).calls.push({at:a.createdAt,betrieb:m[1],txt:m[2]})});
 (k.log||[]).forEach(x=>{if(x.typ!=='stats')return;const m=/^(\d+) Anrufe für (.+?) nachgetragen/.exec(x.text||''),uid=x.uid||(m&&(S.members.find(y=>(y.name||'')===m[2])||{}).id),n=+x.n||(m?+m[1]:0);if(!uid||!n)return;const p=add(uid);p.nach+=n;if(String(x.createdAt)>=mo)p.nachWk+=n});
 S.members.filter(m=>m.status==='active').forEach(m=>add(m.id));
 return Object.values(P).map(p=>{const c=p.calls.slice().sort((a,b)=>String(a.at).localeCompare(String(b.at))),fl=[];
  let best=0,bestAt='';for(let i=0,j=0;i<c.length;i++){while(Date.parse(c[i].at)-Date.parse(c[j].at)>5*6e4)j++;if(i-j+1>best){best=i-j+1;bestAt=c[i].at}}
  if(best>=8)fl.push(`${best} Ergebnisse innert 5 Minuten (${ktrZeit(bestAt)})`);
  const odd=c.filter(x=>{const d=new Date(x.at),h=d.getHours();return d.getDay()===0||h<7||h>=20}).length;if(odd>=3)fl.push(`${odd} Ergebnisse am Sonntag oder ausserhalb von 7 bis 20 Uhr`);
  const ne=c.filter(x=>/nicht erreicht/i.test(x.txt)).length;if(c.length>=10&&ne/c.length>=.8)fl.push(`${Math.round(ne/c.length*100)} % «nicht erreicht»`);
  const js=S.jobs.filter(j=>(j.doneBy===p.uid||j.assignee===p.uid)&&String(j.updatedAt||'')>=k.since&&j.ergebnis&&!/^Nicht erreicht|Nummer falsch/i.test(j.ergebnis)),leer=js.filter(j=>!String(j.notiz||'').trim()&&!String(j.kontakt||'').trim()).length;
  if(js.length>=8&&leer/js.length>=.9)fl.push(`${leer} von ${js.length} Gesprächen ohne Notiz und ohne Ansprechperson`);
  const st=(S.stats||[]).find(x=>x.uid===p.uid)||{},stA=+st.anrufe||0,wkC=c.filter(x=>String(x.at)>=mo).length,diff=stA-wkC-p.nachWk;
  if(diff>2)fl.push(`${diff} Anrufe diese Woche gezählt ohne Ergebnis bei einem Auftrag`);
  const sp=Object.values(k.sp||{}).filter(x=>x&&x.uid===p.uid),spN=sp.filter(x=>x.s==='nein').length;if(spN)fl.push(`${spN} Stichprobe${spN>1?'n':''} nicht bestätigt`);
  return{...p,c,fl,stA,spOk:sp.filter(x=>x.s==='ja').length,spN}}).filter(p=>p.c.length||p.nach||p.stA)
  .sort((a,b)=>b.fl.length-a.fl.length||b.c.length-a.c.length)}
function ktrStich(r){const k=S.ktr,mo=weekRange().mo.toISOString(),out=[],have=new Set();
 Object.entries(k.sp||{}).forEach(([key,v])=>{if(v&&v.uid===r.uid){out.push({key,uid:r.uid,betrieb:v.betrieb,txt:v.txt||'',at:v.callAt,j:S.jobs.find(j=>j.betrieb===v.betrieb)});have.add(v.betrieb)}});
 const seen=new Set(),cand=[];
 r.c.forEach(x=>{if(String(x.at)<mo||!SP_LABELS.some(l=>x.txt.startsWith(l))||seen.has(x.betrieb)||have.has(x.betrieb))return;seen.add(x.betrieb);
  const j=S.jobs.find(j=>j.betrieb===x.betrieb&&(j.doneBy===r.uid||j.assignee===r.uid))||S.jobs.find(j=>j.betrieb===x.betrieb);if(j&&j.telefon&&j.status!=='gesperrt')cand.push({...x,uid:r.uid,j})});
 cand.sort((a,b)=>a.betrieb.localeCompare(b.betrieb));const rnd=ktrRand(k.wk+r.uid);for(let i=cand.length-1;i>0;i--){const z=Math.floor(rnd()*(i+1));[cand[i],cand[z]]=[cand[z],cand[i]]}
 cand.slice(0,Math.max(0,3-out.length)).forEach(x=>out.push({...x,key:spKey(r.uid,x.betrieb)}));
 out.forEach(x=>{S.ktrCur[x.key]=x});return out}
async function spSetzen(v){const i=String(v).lastIndexOf('~'),key=v.slice(0,i),s=v.slice(i+1),x=(S.ktrCur||{})[key];if(!x||!S.ktr||S.ktr.err)return;
 const neu=(S.ktr.sp[key]||{}).s===s?null:s,item=neu?{uid:x.uid,betrieb:x.betrieb,txt:x.txt||'',callAt:x.at||'',s:neu,am:now()}:null;
 try{await db.doc('intern/stichprobe_'+S.ktr.wk).set({items:{[key]:item},updatedAt:now()},{merge:true});if(item)S.ktr.sp[key]=item;else delete S.ktr.sp[key];render();if(neu==='nein')toast('Vermerkt. Sprich die Person zuerst darauf an.')}catch(e){toast(errMsg(e))}}
function vKontrolle(){if(!S.admin)return backTo()+empty('Nur für Admins.');ktrLaden(false);const per=S.ktrP||7;S.ktrCur={};
 let h=backTo()+`<div class="ph"><div><h1>Anruf-Kontrolle</h1><p>Hinweise auf Einträge ohne echten Anruf und Stichproben zum Zurückrufen. Ein Hinweis ist noch kein Beweis: Frag zuerst nach.</p></div><div class="seg2" role="group" aria-label="Zeitraum"><button type="button" class="${per===7?'on':''}" data-act="ktrper" data-id="7">7 Tage</button><button type="button" class="${per===30?'on':''}" data-act="ktrper" data-id="30">30 Tage</button></div></div>`;
 const k=S.ktr;if(!k||k.per!==per)return h+`<section class="card"><p class="meta">Wird geladen …</p></section>`;
 if(k.err)return h+`<section class="card"><p class="meta">Konnte nicht geladen werden: ${esc(k.err)}</p><button type="button" class="btn sec sm" data-act="ktrneu">Nochmals laden</button></section>`;
 const rows=ktrDaten(),nPr=rows.filter(r=>r.fl.length).length;
 h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Auffälligkeiten</h2>${pill(nPr?nPr+' prüfen':'alles ruhig',nPr?'warn':'ok')}</div>${rows.length?rows.map(r=>`<div class="mini wrapm"><div><b>${esc(nameOf(r.uid))}</b><small>${r.c.length} Ergebnisse bei Aufträgen in ${per} Tagen · diese Woche ${r.stA} Anrufe gezählt${r.nachWk?', davon '+r.nachWk+' nachgetragen':''}${r.spOk||r.spN?' · Stichproben: '+r.spOk+' bestätigt'+(r.spN?', '+r.spN+' nicht bestätigt':''):''}</small>${r.fl.length?`<ul class="ktrfl">${r.fl.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}</div>${r.fl.length?pill('prüfen','warn'):pill('unauffällig','ok')}</div>`).join(''):empty('In diesem Zeitraum wurden keine Anrufe eingetragen.')}<p class="hint">Geprüft wird: viele Ergebnisse innert 5 Minuten, Einträge nachts oder am Sonntag, fast nur «nicht erreicht», Gespräche ohne Notiz, gezählte Anrufe ohne Ergebnis bei einem Auftrag und nicht bestätigte Stichproben. Nachgetragene Anrufe stehen separat.</p></section>`;
 const pr=rows.filter(r=>r.uid!==S.me).map(r=>({r,list:ktrStich(r)})).filter(x=>x.list.length);
 const lbl={ja:['bestätigt','won'],nein:['nicht bestätigt','lost'],weg:['nicht erreicht','open']};
 h+=`<section class="card"><div class="ch"><h2>Stichproben diese Woche</h2></div><p class="meta">Pro Person bis 3 Betriebe, die laut Eintrag erreicht wurden. Ruf kurz an: «Guten Tag, hier ist ${esc(firm().chef)} von ${esc(firm().name)}. Eine kurze Frage zur Qualität: Hat Sie diese Woche jemand von uns angerufen?» Betriebe mit «Kein Interesse» oder «Keine Werbung» kommen nie in die Stichprobe.</p>
 ${pr.length?pr.map(({r,list})=>`<h3 style="margin:14px 0 6px">${esc(nameOf(r.uid))}</h3>${list.map(x=>{const s=(k.sp[x.key]||{}).s,b=(v,t)=>`<button type="button" class="btn ${s===v?'':'sec '}sm" data-act="sp" data-id="${esc(x.key+'~'+v)}">${t}</button>`;
  return `<div class="mini wrapm"><div><b>${esc(x.betrieb)}</b><small>${esc(x.txt)}${x.at?' · '+esc(ktrZeit(x.at)):''}${x.j&&x.j.kontakt?' · '+esc(x.j.kontakt):''}${x.j&&x.j.notiz?'<br>'+esc(x.j.notiz):''}</small><div class="row-btns" style="margin-top:8px">${x.j&&x.j.telefon?`<a class="btn sec sm" href="tel:${esc(telHref(x.j.telefon))}">${ic('phone')}${esc(x.j.telefon)}</a>`:''}${b('ja','Bestätigt')}${b('nein','Nicht bestätigt')}${b('weg','Nicht erreicht')}</div></div>${s?pill(lbl[s][0],lbl[s][1]):''}</div>`}).join('')}`).join(''):empty('Diese Woche gibt es noch keine Gespräche für Stichproben.')}</section>`;
 return h}

/* ---------- Provision, Lohn und Firmen-Fonds ---------- */
const PROVDEF={mwst:0,topf:10,erster:50,aboAnteil:25,aboMonate:24,umsetz:40,bonusSchwer:1,bonusJB:2,ahv:5.3,alv:1.1,nbu:0,ferien:8.33,ferien5:10.64};
function pv(){const c=S.provCfg||{},o={...PROVDEF};Object.keys(PROVDEF).forEach(k=>{const v=c[k];if(v!=null&&v!==''&&Number.isFinite(+v))o[k]=+v});o.topf=Math.min(50,Math.max(0,o.topf));o.erster=Math.min(100,Math.max(0,o.erster));o.aboAnteil=Math.min(100,Math.max(0,o.aboAnteil));o.umsetz=Math.min(100,Math.max(0,o.umsetz));o.aboMonate=Math.max(0,Math.round(o.aboMonate));o.bonusSchwer=Math.min(20,Math.max(0,o.bonusSchwer));o.bonusJB=Math.min(20,Math.max(0,o.bonusJB));return o}
const rd=n=>{const v=+n||0;return Math.sign(v)*Math.round(Math.abs(v)*100+1e-7)/100};
function rechne(preis,kosten,satz){const c=pv(),p=Math.max(0,+preis||0),netto=c.mwst>0?p/(1+c.mwst/100):p,k=Math.max(0,+kosten||0),nettoerl=Math.max(0,rd(netto-k)),topf=rd(nettoerl*c.topf/100),basis=rd(nettoerl-topf),du=rd(basis*satz/100);return{preis:p,mwst:rd(p-netto),kosten:k,nettoerl,topf,basis,satz,du,firma:rd(basis-du)}}
const aboStartOf=b=>{const gm=String(b.gewonnenAm||b.updatedAt||'').slice(0,7);return b.aboStart||(gm?addM(gm,1):'')};
const aboLaeuft=(b,M)=>{const st=aboStartOf(b);return (+b.aboBetrag||0)>0&&!!st&&M>=st&&(!b.aboEnde||M<=b.aboEnde)};
const aboMitProv=(b,M)=>{const c=pv();return aboLaeuft(b,M)&&(!c.aboMonate||M<=addM(aboStartOf(b),c.aboMonate-1))};
const istInhaber=uid=>{if(uid===S.me&&S.admin&&String(S.email||'').toLowerCase()===String(CFG.email||'kabrane.studio@gmx.ch').toLowerCase())return true;const m=(S.members||[]).find(x=>x.id===uid);return !!m&&String(m.email||'').toLowerCase()===String(CFG.email||'kabrane.studio@gmx.ch').toLowerCase()};
const lohnDaten=uid=>uid===S.me&&!S.admin?(S.meMember||{}):((S.members||[]).find(x=>x.id===uid)||{});
function lohn(brutto,uid){const c=pv(),m=lohnDaten(uid),fs=m.ferien5?c.ferien5:c.ferien,ab=[];
 if(!istInhaber(uid)){if(m.abzug)ab.push(['AHV/IV/EO',c.ahv],['ALV',c.alv]);if(m.nbu&&c.nbu>0)ab.push(['Nichtberufsunfall',c.nbu]);if(+m.qst>0)ab.push(['Quellensteuer',+m.qst])}
 const lines=ab.map(([t,p])=>({t,p,v:rd(brutto*p/100)})),sum=rd(lines.reduce((s,x)=>s+x.v,0));
 return{brutto:rd(brutto),ferien:rd(brutto*fs/(100+fs)),fs,lines,netto:rd(brutto-sum),abzug:!!m.abzug,inhaber:istInhaber(uid)}}
function jahrBrutto(uid,M){const y=M.slice(0,4);let s=0;for(let k=1;k<=12;k++){const mm=y+'-'+pad(k);if(mm>M)break;const r=calcAbr(mm)[uid];if(r)s+=r.total}return rd(s)}
function topfMonate(){const c=pv(),cur=mkey(new Date()),o={},bump=(M,v,f)=>{const x=o[M]=o[M]||{ein:0,n:0,abo:0};x.ein=rd(x.ein+v);x[f]++};
 S.leads.forEach(l=>{const b=bewOf(l);if(b.status!=='gewonnen')return;const gm=String(b.gewonnenAm||b.updatedAt||'').slice(0,7);
  if(gm&&gm<=cur&&(+b.betrag||0)>0)bump(gm,rechne(b.betrag,b.kosten,0).topf,'n');
  if((+b.aboBetrag||0)>0){const st=aboStartOf(b);if(st){let M=st,guard=0;while(M<=cur&&(!b.aboEnde||M<=b.aboEnde)&&guard++<240){bump(M,rechne(b.aboBetrag,b.aboKosten,c.aboAnteil).topf,'abo');M=addM(M,1)}}}});
 Object.keys(o).forEach(k=>{if(!(o[k].ein>0))delete o[k]});return o}
function topfDaten(){const t=S.topf||{},mon=S.admin&&S.ldOk&&S.bwOk?topfMonate():(t.monate||{}),aus=(Array.isArray(t.aus)?t.aus:[]).slice().sort((a,b)=>String(b.datum||'').localeCompare(String(a.datum||''))||String(b.at||'').localeCompare(String(a.at||'')));
 const ein=rd(Object.values(mon).reduce((s,x)=>s+(+x.ein||0),0)),ausS=rd(aus.reduce((s,x)=>s+(+x.betrag||0),0));return{mon,aus,ein,ausS,stand:rd(ein-ausS)}}
const topfSig=o=>JSON.stringify(Object.keys(o||{}).sort().map(k=>[k,+o[k].ein||0,+o[k].n||0,+o[k].abo||0]));
let topfT=0;
function topfSync(){if(!S.admin||!db||!S.ldOk||!S.bwOk||!S.topfLoaded||!S.provLoaded)return;clearTimeout(topfT);topfT=setTimeout(async()=>{const mon=topfMonate();if(topfSig(mon)===topfSig((S.topf||{}).monate))return;
 try{if(S.topfExists)await db.doc('config/teamtopf').update({monate:mon,updatedAt:now()});else await db.doc('config/teamtopf').set({monate:mon,aus:[],updatedAt:now()})}catch(e){console.warn('Firmen-Fonds',e)}},1800)}
const fondsTeam=()=>(S.members||[]).filter(m=>m.status==='active'&&!istInhaber(m.id));
const fondsAntraege=()=>(S.umfragen||[]).filter(u=>u.fonds).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
function fondsZahl(u){const f=u.fonds||{};if(f.ja!=null&&f.n!=null)return{ja:f.ja,n:f.n,noetig:Math.floor(f.n/2)+1,ok:!!f.ok};
 const team=fondsTeam(),ids=new Set(team.map(m=>m.id)),st=(S.alleStimmen||{})[u.id]||[],ja=st.filter(x=>ids.has(x.uid||x.id)&&Array.isArray(x.wahl)&&x.wahl[0]===0).length,n=team.length,noetig=Math.floor(n/2)+1;return{ja,n,noetig,ok:n>0&&ja>=noetig}}
function fondsStatus(u){const f=u.fonds||{};if(f.ausId)return 'ausgegeben';if(f.abgelehnt)return 'abgelehnt';const z=fondsZahl(u);if(S.admin&&z.ok)return 'angenommen';if(f.ok)return 'angenommen';return umfOffen(u)?'offen':'abgelehnt'}
function openFondsAntrag(){const st=topfDaten().stand,e=new Date(Date.now()+7*864e5);openSheet({title:'Ausgabe zur Abstimmung stellen',submit:'Abstimmung starten',body:`<p class="shsub">Aus dem Firmen-Fonds wird erst ausgegeben, wenn mehr als die Hälfte des Teams Ja stimmt. Im Fonds: ${chf(st)}.</p>
 <label class="f"><span>Wofür? *</span><input name="z" id="fa_z" required maxlength="120" placeholder="z. B. Instagram-Werbung für Januar"></label>
 <div class="f2"><label class="f"><span>Betrag (CHF) *</span><input type="number" inputmode="decimal" min="0.05" step="0.05" name="b" id="fa_b" required></label><label class="f"><span>Abstimmung bis</span><input type="date" name="e" id="fa_e" value="${dstr(e)}" min="${today()}"></label></div>
 <label class="f"><span>Begründung (sieht das Team)</span><textarea name="n" id="fa_n" maxlength="400" placeholder="Was bringt es Kabra und dem Team?"></textarea></label>`,
 onSubmit:async f=>{const E=f.elements,b=rd(+E.b.value),z=E.z.value.trim(),n=E.n.value.trim();if(!(b>0)||!z){toast('Bitte Zweck und Betrag angeben.');return false}if(b>topfDaten().stand+0.001){toast('So viel ist nicht im Fonds. Stand: '+chf(topfDaten().stand));return false}
  await db.collection('umfragen').add({frage:`Firmen-Fonds: ${chf(b)} für «${z}»?`,optionen:['Ja','Nein'],mehrfach:false,ergebnisFuerAlle:true,endet:E.e.value||null,offen:true,by:S.me,createdAt:now(),fonds:{betrag:b,zweck:z,notiz:n}});
  await log('umfrage',`stellt ${chf(b)} aus dem Firmen-Fonds für «${z}» zur Abstimmung`);toast('Abstimmung gestartet. Das Team stimmt unter «Umfragen» ab.')}})}
function openTopfAus(u){const f=u.fonds||{},z=fondsZahl(u);if(!z.ok){toast('Die Mehrheit des Teams hat noch nicht Ja gestimmt.');return}
 openSheet({title:'Ausgabe aus dem Firmen-Fonds',submit:'Ausgabe speichern',body:`<p class="shsub">«${esc(f.zweck||'')}» – vom Team angenommen (${z.ja} von ${z.n} Ja). Höchstens ${chf(f.betrag)}.</p>
 <div class="f2"><label class="f"><span>Datum</span><input type="date" name="d" value="${today()}" required></label><label class="f"><span>Betrag (CHF)</span><input type="number" inputmode="decimal" min="0.05" step="0.05" name="b" id="ta_b" required value="${esc(f.betrag)}"></label></div>
 <label class="f"><span>Notiz (optional, sieht das Team)</span><textarea name="n" maxlength="400" placeholder="z. B. Rechnung von …"></textarea></label>`,
 onSubmit:async fm=>{const E=fm.elements,b=rd(+E.b.value);if(!(b>0)){toast('Bitte einen Betrag angeben.');return false}if(b>(+f.betrag||0)+0.001){toast('Höchstens '+chf(f.betrag)+' – so viel hat das Team angenommen.');return false}
  const {stand}=topfDaten();if(b>stand+0.001){toast('So viel ist nicht im Fonds. Stand: '+chf(stand));return false}
  const x={id:Math.random().toString(36).slice(2,10),datum:E.d.value||today(),betrag:b,zweck:f.zweck||'',notiz:E.n.value.trim(),antrag:u.id,ja:z.ja,n:z.n,by:S.me,at:now()},aus=[...((S.topf&&Array.isArray(S.topf.aus))?S.topf.aus:[]),x];
  if(S.topfExists)await db.doc('config/teamtopf').update({aus,updatedAt:now()});else await db.doc('config/teamtopf').set({monate:topfMonate(),aus,updatedAt:now()});
  await db.doc('umfragen/'+u.id).update({offen:false,fonds:{...f,ja:z.ja,n:z.n,ok:true,ausId:x.id}});
  await log('topf',`Firmen-Fonds: ${chf(b)} für «${f.zweck}» ausgegeben (Team: ${z.ja} von ${z.n} Ja)`);toast('Ausgabe gespeichert.')}})}

/* ---------- Firmen-Fonds als Glas: füllt sich, Wellen, Münzen bei neuem Geld ---------- */
const FONDS_MARKEN=[250,500,1000,2000,3000,5000,7500,10000,15000,20000,30000,50000,75000,100000];
function fondsMarke(v){return FONDS_MARKEN.find(m=>m>v)||Math.ceil((v+1)/50000)*50000}
const fondsFrac=v=>v>0?Math.max(.08,Math.min(1,v/fondsMarke(v))):0;
let fjN=0;
function fondsJar(v,cls=''){const id='fj'+(++fjN),f=fondsFrac(v),R=(a,b,i)=>a+((i*37+11)%97)/97*(b-a);
 const coins=Array.from({length:14},(_,i)=>`<ellipse cx="${R(22,98,i).toFixed(1)}" cy="${R(46,138,i*3+1).toFixed(1)}" rx="7.5" ry="3.2" class="fc"/>`).join('');
 return `<div class="fjar ${cls}" data-v="${v}" data-f="${f}" aria-hidden="true"><svg viewBox="0 0 120 150"><defs><clipPath id="${id}c"><path d="M18 30Q10 30 10 40V132Q10 144 22 144H98Q110 144 110 132V40Q110 30 102 30Z"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".45" stop-color="#f2b544"/><stop offset="1" stop-color="#c47f12"/></linearGradient></defs>
 <rect x="22" y="10" width="76" height="16" rx="5" class="flid"/><path d="M30 14v8M40 14v8M50 14v8M60 14v8M70 14v8M80 14v8M90 14v8" class="flids"/>
 <path d="M18 30Q10 30 10 40V132Q10 144 22 144H98Q110 144 110 132V40Q110 30 102 30Z" class="fglass"/>
 <g clip-path="url(#${id}c)"><g class="fliq" style="transform:translateY(${((1-f)*112).toFixed(1)}px)"><g class="fwave"><path d="M-130 34q15-5 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V160H-130Z" fill="url(#${id}g)"/></g>${coins}${f>.3?`<circle cx="36" cy="132" r="2.4" class="fb"/><circle cx="72" cy="136" r="1.8" class="fb b2"/><circle cx="58" cy="128" r="2" class="fb b3"/>`:''}</g><rect x="-60" y="20" width="26" height="140" class="fshine" transform="skewX(-18)"/></g>
 <path d="M22 44V120" class="fhl"/><path d="M18 30Q10 30 10 40V132Q10 144 22 144H98Q110 144 110 132V40Q110 30 102 30Z" class="frim"/></svg></div>`}
function countTo(el,from,to,t0,ms){const k=String(++countTo.n);el.dataset.cu=k;const e=t=>1-Math.pow(1-t,3);
 (function step(now){if(el.dataset.cu!==k||!el.isConnected)return;const p=Math.min(1,Math.max(0,(now-t0)/ms));el.textContent=chf(Math.round((from+(to-from)*e(p))*100)/100);if(p<1)requestAnimationFrame(step)})(performance.now())}
countTo.n=0;
let FA=null,fondsLastView=null;
function fondsCoins(el,plus){const r=el.getBoundingClientRect();if(!r.width)return;const n=Math.min(8,3+Math.floor(plus/100)),s=r.width/120;
 for(let i=0;i<n;i++){const c=document.createElement('i');c.className='fcoin';c.style.left=(r.left+r.width*(.32+((i*29)%40)/100))+'px';c.style.top=(r.top-40*s)+'px';c.style.width=c.style.height=Math.max(12,16*s)+'px';document.body.appendChild(c);
  const a=c.animate([{transform:'translateY(-40px) rotate(0)',opacity:0},{transform:'translateY(0) rotate(160deg)',opacity:1,offset:.25},{transform:`translateY(${(r.height*.62).toFixed(0)}px) rotate(420deg)`,opacity:1,offset:.85},{transform:`translateY(${(r.height*.7).toFixed(0)}px) rotate(460deg)`,opacity:0}],{duration:1100,delay:i*140,easing:'cubic-bezier(.45,0,.75,1)',fill:'both'});a.onfinish=()=>c.remove()}
 const p=document.createElement('b');p.className='fplus';p.textContent='+ '+chf(plus);p.style.left=(r.left+r.width/2)+'px';p.style.top=(r.top-6)+'px';document.body.appendChild(p);
 p.animate([{transform:'translate(-50%,10px)',opacity:0},{transform:'translate(-50%,-14px)',opacity:1,offset:.2},{transform:'translate(-50%,-34px)',opacity:1,offset:.8},{transform:'translate(-50%,-46px)',opacity:0}],{duration:2200,delay:n*140+300,fill:'both'}).onfinish=()=>p.remove();
 setTimeout(()=>{ton('cash');el.classList.add('fpop');setTimeout(()=>el.classList.remove('fpop'),600)},n*140+500)}
function fondsHook(){const els=[...document.querySelectorAll('.fjar')],newView=fondsLastView!==S.view;fondsLastView=S.view;if(!els.length)return;
 const to=+els[0].dataset.v||0,ok=!!S.topfLoaded,RMo=matchMedia('(prefers-reduced-motion: reduce)').matches,ms=1500,now=performance.now();
 const setLvl=(el,f,dur)=>{const l=el.querySelector('.fliq');if(!l)return;l.style.transition='none';if(dur){l.style.transform=`translateY(${((1-f.a)*112).toFixed(1)}px)`;l.getBoundingClientRect();l.style.transition=`transform ${dur}ms cubic-bezier(.2,.8,.2,1)`}l.style.transform=`translateY(${((1-f.b)*112).toFixed(1)}px)`};
 const nums=[...document.querySelectorAll('.fnum')];
 if(!ok||RMo){els.forEach(el=>setLvl(el,{b:+el.dataset.f},0));nums.forEach(n=>n.textContent=chf(to));if(ok&&RMo)LS.set('fondsSeen',to);return}
 if(newView||!FA)FA={from:0,to,t0:now};else if(FA.to!==to){const p=Math.min(1,(now-FA.t0)/ms),cur=FA.from+(FA.to-FA.from)*(1-Math.pow(1-p,3));FA={from:cur,to,t0:now}}
 const p=Math.min(1,(now-FA.t0)/ms),rest=Math.max(0,ms-(now-FA.t0)),e=1-Math.pow(1-p,3),curV=FA.from+(FA.to-FA.from)*e;
 els.forEach(el=>{const fT=+el.dataset.f||0,fC=to>0?fT*Math.max(0,curV)/to:0;if(p>=1)setLvl(el,{b:fT},0);else setLvl(el,{a:fC,b:fT},rest)});
 nums.forEach(n=>{if(p>=1)n.textContent=chf(to);else countTo(n,curV,to,now,rest)});
 const seen=+LS.get('fondsSeen',-1);if(seen<0||to<seen){LS.set('fondsSeen',to);return}
 if(to>seen){LS.set('fondsSeen',to);const el=els[0];setTimeout(()=>{if(el.isConnected)fondsCoins(el,rd(to-seen))},Math.min(rest,900)+150)}}
function vTopf(){const c=pv(),d=topfDaten(),mons=Object.keys(d.mon).sort().reverse(),an=fondsAntraege(),team=fondsTeam().length,PC={offen:'open',angenommen:'won',ausgegeben:'mine',abgelehnt:'lost'},TX={offen:'Abstimmung läuft',angenommen:'Angenommen',ausgegeben:'Ausgegeben',abgelehnt:'Abgelehnt'};
 let h=backTo()+`<div class="ph"><div><h1>Firmen-Fonds</h1><p>${c.topf} % von jedem Abschluss kommen in den Fonds, bevor die Provision verteilt wird – für Werbung und neue Projekte.</p></div>${S.admin?`<button type="button" class="btn" data-act="fondsneu">${ic('plus')}Ausgabe vorschlagen</button>`:''}</div>`;
 {const mk=fondsMarke(d.stand);h+=`<section class="card topfhero fwrap">${fondsJar(d.stand,'big')}<div class="fht"><small>Im Firmen-Fonds</small><b class="fnum">${chf(d.stand)}</b><span>Eingänge ${chf(d.ein)} · Ausgaben ${chf(d.ausS)}</span><span class="fmk"><span class="fmb"><i style="width:${Math.round(fondsFrac(d.stand)*100)}%"></i></span>${d.stand>0?'Nächste Marke '+chf(mk)+' · noch '+chf(rd(mk-d.stand)):'Der erste Abschluss füllt das Glas.'}</span></div></section>`}
 h+=`<section class="promise">${ic('shield')}<div><b>Unser Versprechen</b><p>Jeder Rappen im Firmen-Fonds wird erst ausgegeben, wenn die Mehrheit des Teams Ja stimmt.</p><small>Für Werbung, neue Projekte und andere Investitionen, die Kabra und das Team weiterbringen – nie für private Ausgaben. Jede Abstimmung und jede Ausgabe steht hier mit Datum, Betrag, Zweck und Ergebnis. Persönliche Auszahlungen gibt es nur mit mindestens 100 Anrufen im Monat und dazu CHF 1'500 Umsatz oder 3 Neukunden. Bei Teamanlässen ist dabei, wer in den 30 Tagen davor mindestens 100 Anrufe gemacht hat. Wer nur im Webdesign mitarbeitet, braucht die 100 Anrufe nicht, für Auszahlungen aber Umsetzungen im Wert von CHF 1'500 im Monat.</small></div></section>`;
 h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Abstimmungen</h2>${an.some(u=>fondsStatus(u)==='offen')?pill('läuft','open'):''}</div>${an.length?an.map(u=>{const f=u.fonds||{},st=fondsStatus(u),z=fondsZahl(u),stimme=meineWahl(u.id);
  return `<div class="mini wrapm"><div><b>${esc(f.zweck||'')}</b><small>${chf(f.betrag)} · ${pill(TX[st],PC[st])}${st==='offen'&&u.endet?' bis '+esc(fdate(u.endet)):''}${S.admin||f.ja!=null?` · ${z.ja} von ${z.n} Ja (nötig: ${z.noetig})`:''}${f.notiz?'<br>'+esc(f.notiz):''}</small></div><div class="row-btns">${st==='offen'&&!S.admin?`<button type="button" class="btn ${stimme?'sec ':''}sm" data-go="umfragen">${stimme?'Stimme ändern':'Abstimmen'}</button>`:''}${S.admin&&st==='angenommen'?`<button type="button" class="btn sm" data-act="fondsaus" data-id="${esc(u.id)}">Ausgabe erfassen</button>`:''}${S.admin&&st==='offen'?`<button type="button" class="btn ghost sm" data-act="fondszu" data-id="${esc(u.id)}">Beenden</button>`:''}</div></div>`}).join(''):`<p class="meta">Noch keine Abstimmung. ${S.admin?'Schlag eine Ausgabe vor – das Team stimmt in der App ab.':'Sobald '+esc(firm().chef)+' eine Ausgabe vorschlägt, stimmst du hier mit ab.'}</p>`}<p class="hint">Angenommen ist eine Ausgabe, wenn mehr als die Hälfte des Teams Ja stimmt${team?` – zurzeit ${Math.floor(team/2)+1} von ${team}`:''}.</p></section>`;
 h+=`<div class="g2"><section class="card"><h2>Ausgaben</h2>${d.aus.length?d.aus.map(x=>`<div class="mini"><div><b>${esc(x.zweck)}</b><small>${esc(x.datum?fdate(x.datum):'')}${x.ja!=null?' · Team: '+x.ja+' von '+x.n+' Ja':''}${x.notiz?' · '+esc(x.notiz):''}</small></div><div style="text-align:right"><b style="white-space:nowrap">− ${chf(x.betrag)}</b>${S.admin?`<button type="button" class="lnk danger" style="display:block;margin-left:auto" data-act="topfdel" data-id="${esc(x.id)}">Löschen</button>`:''}</div></div>`).join(''):empty('Noch keine Ausgaben – alles ist noch im Fonds.')}</section>
 <section class="card"><h2>Eingänge pro Monat</h2>${mons.length?mons.map(M=>{const x=d.mon[M];return `<div class="mini"><div><b>${esc(mlabel(M))}</b><small>${esc([x.n?x.n+(x.n===1?' Abschluss':' Abschlüsse'):'',x.abo?x.abo+(x.abo===1?' Abo':' Abos'):''].filter(Boolean).join(' · '))}</small></div><b style="white-space:nowrap">+ ${chf(x.ein)}</b></div>`}).join(''):empty('Der erste Abschluss füllt den Fonds.')}</section></div>`;
 h+=`<div class="row-btns" style="margin-top:14px"><button type="button" class="btn ghost" data-act="rechtdoc" data-id="reglement">Regeln zum Firmen-Fonds</button></div>`;
 return h}
function openProvSet(){const c=pv();const fld=(n,t,step,hint)=>`<label class="f"><span>${esc(t)}</span><input type="number" inputmode="decimal" min="0" step="${step}" name="${n}" value="${esc(c[n])}">${hint?`<small class="hint" style="margin:4px 0 0">${esc(hint)}</small>`:''}</label>`;
 openSheet({title:'Provision und Firmen-Fonds',submit:'Speichern',body:`<p class="shsub">Gilt für die Abrechnung, die Provision im Team und die Verträge. Änderungen zu Ungunsten des Teams gelten erst nach Ablauf der Kündigungsfrist und nur für neue Meldungen – kündige sie in den News an.</p>
 <div class="f2">${fld('topf','Firmen-Fonds in %',0.5)}${fld('mwst','MWST im Preis in %',0.1,'0 = nicht MWST-pflichtig')}</div>
 <div class="f2">${fld('erster','Erster Abschluss in %',1,'gilt für den allerersten Abschluss einer Person')}${fld('aboAnteil','Anteil Abos in %',1)}</div><p class="hint">Die Sätze je Rang und die Rang-Boni stellst du unter Live-Board → Alle Ränge → Bearbeiten ein.</p>
 <div class="f2">${fld('aboMonate','Abo-Provision höchstens … Monate',1,'0 = solange das Abo läuft')}${fld('umsetz','Umsetzung (Webdesign): % der Basis',1,'Nie weniger als die Provision fürs Holen; pro Auftrag erhöhbar')}</div>
 <p class="lbl">Lohnabzüge</p><div class="f2">${fld('ahv','AHV/IV/EO in %',0.05)}${fld('alv','ALV in %',0.05)}</div>
 <div class="f2">${fld('nbu','NBU-Prämie in %',0.01,'gemäss deiner Unfallversicherung')}${fld('ferien','Ferienanteil in %',0.01,'4 Wochen = 8.33')}</div>`,
 onSubmit:async f=>{const E=f.elements,o={};['topf','mwst','erster','aboAnteil','aboMonate','umsetz','ahv','alv','nbu','ferien'].forEach(k=>{o[k]=Math.max(0,+E[k].value||0)});
  if(o.topf>50||o.erster>100||o.aboAnteil>100||o.umsetz>100){toast('Bitte die Prozentwerte prüfen.');return false}
  await db.doc('config/provision').set({...o,ferien5:PROVDEF.ferien5,updatedAt:now()});await logA('prov',`Sätze geändert: Firmen-Fonds ${o.topf} %, erster Abschluss ${o.erster} %, Abos ${o.aboAnteil} %`);toast('Gespeichert.')}})}
function provRechnung(){const c=pv(),rr=raenge(),pk=Object.entries(PAKET),sel=pk.find(([k,p])=>p===S.pbsp)||pk.find(([k,p])=>p===890)||pk[0],[pn,preis]=sel,x=rechne(preis,0,0),basis=x.basis,topf=x.topf,mwst=x.mwst,
  akq=sz=>rechne(preis,0,sz).du,web=sz=>Math.max(rd(basis*c.umsetz/100),akq(sz)),ab=Object.entries(ABO)[0],ax=rechne(ab[1],0,c.aboAnteil),netto=v=>rd(v-rd(v*(c.ahv+c.alv)/100)),
  r=(t,v,cls,sub)=>`<tr${cls?` class="${cls}"`:''}><td>${t}${sub?`<small>${sub}</small>`:''}</td><td class="r">${v}</td></tr>`,bo=rr.filter(q=>q.bonus>0);
 return `<section class="card prech" style="margin-top:14px"><div class="ch"><h2>Beispielrechnung</h2><div class="seg2" role="group" aria-label="Paket">${pk.map(([k,p])=>`<button type="button" class="${p===preis?'on':''}" data-act="pbsp" data-id="${p}">${chf(p)}</button>`).join('')}</div></div>
 <p class="meta">Website ${esc(pn)} für ${chf(preis)}: So wird der Betrag aufgeteilt.</p>
 <table class="ptab"><tbody>${r('Kunde zahlt',chf(preis))}${mwst?r('− MWST',chf(mwst)):''}${r(`− Firmen-Fonds ${c.topf} %`,chf(topf),'','für Werbung und neue Projekte')}${r('= Basis',`<b>${chf(basis)}</b>`,'sum')}</tbody></table>
 <h3>Akquise-Anruf – wer den Kunden holt</h3><table class="ptab"><tbody>${r(`<b>Allererster Abschluss ${c.erster} %</b>`,`<b>${chf(akq(c.erster))}</b>`,'hi')}${rr.map(q=>r(`${esc(q.name)} ${q.satz} %`,chf(akq(q.satz)),'',`ab ${q.ab.toLocaleString('de-CH')} Punkten`)).join('')}${bo.map(q=>r(`Bonus ${esc(q.name)} ${q.bonus} %`,chf(akq(q.bonus)),'','erster Abschluss in diesem Rang')).join('')}</tbody></table>${c.bonusSchwer||c.bonusJB?`<p class="meta">Dazu bei schweren Aufträgen: «Schwer» +${c.bonusSchwer} %, «Jordan Belfort» +${c.bonusJB} % auf den Satz.</p>`:''}
 <h3>Webdesign – wer die Website baut</h3><table class="ptab"><tbody>${r(`${c.umsetz} % der Basis`,chf(rd(basis*c.umsetz/100)),'','nie weniger als die Akquise-Provision desselben Auftrags')}${r('Beim allerersten Abschluss',chf(web(c.erster)),'','gleich viel wie der Akquise-Anruf')}</tbody></table>
 <h3>Abo – Betreuung ${esc(ab[0])} ${chf(ab[1])}/Mt.</h3><table class="ptab"><tbody>${r(`${c.aboAnteil} % pro Monat`,chf(ax.du)+'<small>/Mt.</small>','',c.aboMonate?'bis '+c.aboMonate+' Monate':'')}</tbody></table>
 <p class="hint">Alle Beträge brutto, die Ferienentschädigung ist dabei. Ab CHF 2'500 Lohn im Jahr (oder auf Wunsch) gehen ${(c.ahv+c.alv).toFixed(1).replace('.0','')} % Lohnabzüge weg: ${chf(akq(c.erster))} brutto = ${chf(netto(akq(c.erster)))} netto. Direkte Kosten eines Auftrags (z. B. gekaufte Bilder) gehen vorher weg.</p></section>`}
function provBeispiel(){const c=pv(),rr=raenge(),s0=rr[0].satz,mine=rangVon(gesamtPunkte(S.me)).r,row=(t,p,a,b,mon)=>`<tr><td>${esc(t)}</td><td class="r">${chf(p)}${mon?'<small>/Mt.</small>':''}</td><td class="r"><b>${chf(rechne(p,0,a).du)}</b>${mon?'<small>/Mt.</small>':''}</td><td class="r">${b==null?'':chf(rechne(p,0,b).du)}</td></tr>`;
 return `<div class="scroll"><table class="pbsp"><thead><tr><th>Beispiel</th><th class="r">Kunde zahlt</th><th class="r">1. Abschluss</th><th class="r">${esc(mine.name)} ${mine.satz} %</th></tr></thead><tbody>${Object.entries(PAKET).map(([k,p])=>row('Website '+k,p,Math.max(c.erster,s0),mine.satz)).join('')}${Object.entries(ABO).map(([k,p])=>row('Betreuung '+k,p,c.aboAnteil,null,1)).join('')}</tbody></table></div><p class="hint">Brutto, ohne direkte Kosten gerechnet${c.mwst>0?', mit '+c.mwst+' % MWST im Preis':''}. Kosten für einen Auftrag (z. B. gekaufte Bilder) gehen vorher weg.</p>`}

/* ---------- Verträge & AGB ---------- */
const RECHT=()=>window.KABRA_RECHT||{version:'',docs:[]};
function rvars(x){const f=firmFull(),c=pv(),b=rechne(890,40,c.erster),ahv=rd(b.du*c.ahv/100),alv=rd(b.du*c.alv/100),num=v=>chf(v).replace('.–','.00');
 const mw=c.mwst>0?`Die Preise enthalten ${c.mwst} % MWST.`:(f.mwst||'Es wird keine MWST verrechnet.');
 const st=RECHT().version?pday(RECHT().version.slice(0,10)):new Date();
 return{FIRMA:f.name,INHABER:f.voll||f.chef,ADRESSE:f.adresse?f.adresse+',':'',ORT:f.ort||'',ORT_KURZ:f.ortKurz||f.ort||'Wil SG',TEL:f.tel||'',EMAIL:f.email||'',STAND:st.getDate()+'. '+MONL[st.getMonth()]+' '+st.getFullYear(),
  TOPF:String(c.topf),ERSTER:String(c.erster),BONUS_SCHWER:String(c.bonusSchwer),BONUS_JB:String(c.bonusJB),BASIS:String(raenge()[0].satz),RANG_SAETZE:raenge().map(r=>r.name+' '+r.satz+' %').join(' · '),RANG_BONUS:raenge().filter(r=>r.bonus>r.satz).map(r=>r.name+': '+r.bonus+' %').join(' · ')||'zurzeit keiner',BSP_DU2:num(rechne(890,40,raenge()[0].satz).du),ABOANTEIL:String(c.aboAnteil),UMSETZ:String(c.umsetz),ABOMONATE_TEXT:c.aboMonate?`für höchstens ${c.aboMonate} Monatsraten pro Abo`:'solange das Abo läuft',MWST_TEXT:mw,AHV:String(c.ahv),ALV:String(c.alv),FERIEN:String(c.ferien),FERIEN_WO:'4',
  BSP_PREIS:num(b.preis),BSP_KOSTEN:num(b.kosten),BSP_NETTO:num(b.nettoerl),BSP_TOPF:num(b.topf),BSP_BASIS:num(b.basis),BSP_DU:num(b.du),BSP_AHV:num(ahv),BSP_ALV:num(alv),BSP_NETTOLOHN:num(rd(b.du-ahv-alv)),
  MA:'________________________________',BEGINN:'________________',SPESEN:'Gesprächskosten, die nicht durch ein Pauschalabo gedeckt sind, gegen Beleg mit der nächsten Abrechnung.',KS_MONATE:'12',KS_STRAFE:"2'000",...(x||{})}}
function rechtHTML(t,v){const fill=s=>esc(s).replace(/\{([A-Z][A-Z0-9_]*)\}/g,(m,k)=>v[k]!=null?esc(v[k]):m).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 let h='',ul=false;const cl=()=>{if(ul){h+='</ul>';ul=false}};
 String(t||'').split(/\r?\n/).forEach(raw=>{const l=raw.trim();if(!l){cl();return}
  if(l==='~'){cl();h+='<div class="pgbrk"></div>';return}
  if(l.startsWith('# ')){cl();h+=`<h2 class="rh1">${fill(l.slice(2))}</h2>`;return}
  if(l.startsWith('## ')){cl();h+=`<h3>${fill(l.slice(3))}</h3>`;return}
  if(l.startsWith('- ')){if(!ul){h+='<ul>';ul=true}h+=`<li>${fill(l.slice(2))}</li>`;return}
  if(l.startsWith('> ')){cl();h+=`<p class="rprom">${ic('shield')}<b>${fill(l.slice(2))}</b></p>`;return}
  if(l.startsWith('= ')){cl();h+=`<p class="rcalc">${fill(l.slice(2))}</p>`;return}
  if(l.startsWith('_ ')){cl();h+=`<div class="rsig"><span></span><small>${fill(l.slice(2))}</small></div>`;return}
  cl();h+=`<p>${fill(l)}</p>`});cl();return h}
const rechtOk=uid=>{const c=S.consent[uid];return !!(c&&c.recht&&c.recht.version===RECHT().version)};
function vRecht(){const R=RECHT(),v=rvars(),d=S.rechtSel&&R.docs.find(x=>x.id===S.rechtSel);
 if(d){return `<button type="button" class="back" data-act="rechtzu">${ic('left')}Verträge & AGB</button><div class="row-btns" style="margin-bottom:12px"><button type="button" class="btn sec" data-act="rechtdruck" data-id="${esc(d.id)}">Drucken / als PDF</button>${S.admin&&d.id==='vertrag'?`<button type="button" class="btn" data-act="vertragneu">Vertrag für eine Person erstellen</button>`:''}</div><article class="card rdoc">${rechtHTML(d.text,v)}</article>`}
 let h=backTo()+`<div class="ph"><div><h1>Verträge & AGB</h1><p>Alles, was für die Zusammenarbeit gilt. Den Rahmenvertrag (ohne Arbeitspflicht) unterschreibt ihr zusätzlich auf Papier – erst dann gilt er.</p></div>${S.admin?`<div class="row-btns"><button type="button" class="btn" data-act="vertragneu">Vertrag erstellen</button><button type="button" class="btn sec" data-act="provset">Sätze</button></div>`:''}</div>`;
 const grp=(f,t)=>{const l=R.docs.filter(x=>x.fuer===f);return l.length?`<section class="card" style="margin-bottom:14px"><h2>${esc(t)}</h2><div class="menu">${l.map(x=>`<button type="button" class="mi" data-act="rechtdoc" data-id="${esc(x.id)}"><span class="mic">${ic('doc')}</span><span class="mt"><b>${esc(x.titel)}</b><small>${esc(String(x.kurz).replace(/\{FIRMA\}/g,v.FIRMA))}</small></span>${ic('chev','chev')}</button>`).join('')}</div></section>`:''};
 h+=grp('team','Für das Team')+grp('kunden','Für Kunden');
 if(!S.admin){const c=S.consent[S.me]||{};h+=rechtOk(S.me)?`<section class="card"><div class="okline">${ic('check')}Gelesen und bestätigt am ${esc(fdate(dstr(new Date(c.recht.at))))}.</div></section>`:`<section class="card"><div class="consent"><p style="margin:0">Lies das Provisionsreglement, das Merkblatt und den Arbeitsvertrag. Bestätige danach, dass du sie gelesen hast.</p><label class="check"><input type="checkbox" id="recht_ck"><span>Ich habe die Unterlagen gelesen und verstanden.</span></label><button type="button" class="btn block" data-act="rechtok">Bestätigen</button></div></section>`}
 else{const act=S.members.filter(m=>m.status==='active'&&!istInhaber(m.id)),ok=act.filter(m=>rechtOk(m.id)),sig=act.filter(m=>m.vertragAm);
  h+=`<section class="card"><h2>Stand im Team</h2><p class="meta">${ok.length} von ${act.length} haben die Unterlagen gelesen · ${sig.length} von ${act.length} Verträgen unterschrieben (eintragen unter Team & Zugänge).</p><p class="hint">Diese Vorlagen folgen dem Schweizer Recht (OR, AHV, UVG, UWG, DSG). Sie ersetzen keine Rechtsberatung: Lass sie vor dem ersten Einsatz von einer Treuhänderin oder einem Anwalt prüfen.</p></section>`}
 return h}
function druckDoc(html,titel){closeSheet();let ov=document.getElementById('printArea');if(ov)ov.remove();ov=document.createElement('div');ov.id='printArea';ov.className='pa';
 ov.innerHTML=`<div class="pabar"><button type="button" class="btn" id="pa_print">Drucken / als PDF sichern</button><button type="button" class="btn ghost" id="pa_close">Schliessen</button></div><p class="pahint">Im Druckfenster «Als PDF sichern» wählen, wenn du eine Datei willst.</p><div class="offer-doc rdoc">${html}</div>`;
 document.body.appendChild(ov);document.body.classList.add('lock');const old=document.title;
 ov.querySelector('#pa_print').addEventListener('click',()=>{document.title=titel;document.body.classList.add('printing');window.print();setTimeout(()=>{document.body.classList.remove('printing');document.title=old},400)});
 ov.querySelector('#pa_close').addEventListener('click',()=>{ov.remove();document.body.classList.remove('lock')})}
function openVertragNeu(pre){const act=S.members.filter(m=>m.status==='active'&&!istInhaber(m.id)).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
 openSheet({title:'Rahmenvertrag erstellen',submit:'Vertrag anzeigen',body:`<p class="shsub">Rahmenvertrag ohne Arbeitspflicht, mit Provisionsreglement und Merkblatt zum Drucken. Beide unterschreiben auf Papier.</p>
 <label class="f"><span>Für</span><select name="m" id="v_m">${act.map(m=>`<option value="${esc(m.id)}"${m.id===pre?' selected':''}>${esc(m.name||'')}</option>`).join('')}<option value="">Leer lassen (von Hand ausfüllen)</option></select></label>
 <div class="f2"><label class="f"><span>Gültig ab</span><input type="date" name="b" value="${today()}"></label><label class="f"><span>Ferien</span><select name="fw"><option value="4">4 Wochen (ab 20)</option><option value="5">5 Wochen (unter 20)</option></select></label></div>
 <div class="f2"><label class="f"><span>Spesenpauschale CHF/Monat</span><input type="number" min="0" step="1" name="sp" value="0"><small class="hint" style="margin:4px 0 0">0 = Gesprächskosten gegen Beleg</small></label><label class="f"><span>Kundenschutz (Monate)</span><input type="number" min="0" max="24" step="1" name="ks" value="12"></label></div>
 <label class="f"><span>Konventionalstrafe pro Fall (CHF)</span><input type="number" min="0" step="100" name="kv" value="2000"></label>`,
 onSubmit:async f=>{const E=f.elements,c=pv(),m=act.find(x=>x.id===E.m.value),sp=+E.sp.value||0,ks=Math.max(0,Math.round(+E.ks.value||0)),fw=E.fw.value==='5',bg=E.b.value;
  const v=rvars({MA:m?m.name:'________________________________',BEGINN:bg?pday(bg).getDate()+'. '+MONL[pday(bg).getMonth()]+' '+pday(bg).getFullYear():'________________',
   SPESEN:sp>0?`mit einer Pauschale von CHF ${sp} pro Monat, die alle notwendigen Auslagen (z. B. Gesprächskosten) deckt (Art. 327a Abs. 2 OR).`:'Gesprächskosten, die nicht durch ein Pauschalabo gedeckt sind, gegen Beleg mit der nächsten Abrechnung.',
   KS_MONATE:String(ks),KS_STRAFE:(+E.kv.value||0).toLocaleString('de-CH').replace(/[’,]/g,"'"),FERIEN:fw?String(c.ferien5):String(c.ferien),FERIEN_WO:fw?'5':'4'});
  let t=RECHT().docs.find(x=>x.id==='vertrag').text;if(!ks)t=t.replace(/## 11\. Kundenschutz nach dem Ende[\s\S]*?(?=## 12\.)/,'## 11. Kundenschutz nach dem Ende\n- Kein Konkurrenzverbot nach dem Ende. Ziffer 10 (Geheimhaltung) gilt weiter.\n\n');
  const R=RECHT().docs,html=rechtHTML(t,v)+'<div class="pgbrk"></div>'+rechtHTML(R.find(x=>x.id==='reglement').text,v)+'<div class="pgbrk"></div>'+rechtHTML(R.find(x=>x.id==='merkblatt').text,v);
  druckDoc(html,'Rahmenvertrag '+(m?m.name:'')+' – '+v.FIRMA);return false}})}
const provSek=t=>{const m=String(t||'').match(/# Provision[\s\S]*?(?=\n# |$)/);return m?m[0].trim():null};
const regelnAlt=()=>{if(!S.rules)return false;const x=provSek(S.rules.text);return x!=null&&x!==provRegelText().trim()};
function provRegelText(){const c=pv(),f=firm();return `# Provision
- Vom Verkaufspreis gehen zuerst die MWST (falls geschuldet) und die direkten Kosten des Auftrags weg. Davon kommen ${c.topf} % in den Firmen-Fonds.
- Vom Rest bekommst du bei Verkäufen (Website, Google-Profil, Flyer …) ${c.erster} % auf deinen allerersten Abschluss, danach den Satz deines Rangs (${raenge().map(r=>r.name+' '+r.satz+' %').join(', ')}), und ${c.aboAnteil} % bei Abos (Website-Betreuung usw.)${c.aboMonate?', für höchstens '+c.aboMonate+' Monatsraten pro Abo':''}.
- Wer gewonnene Aufträge umsetzt (Rolle «Webdesign und Umsetzung»), bekommt ${c.umsetz} % der Basis pro Auftrag – nie weniger als die Person, die den Auftrag geholt hat.
- Der Firmen-Fonds ist für Werbung und neue Projekte. Jeder Rappen wird erst ausgegeben, wenn die Mehrheit des Teams Ja stimmt. Stand und Abstimmungen unter Mehr → Firmen-Fonds.
- Die Provision zählt, sobald ${f.chef} deine Meldung auf «Gewonnen» setzt. Alles Weitere steht im Provisionsreglement unter Mehr → Verträge & AGB.`}
async function regelnProvUpdate(){const t=String(S.rules.text||''),neu=t.replace(/# Provision[\s\S]*?(?=\n# |$)/,provRegelText()+'\n');if(neu===t){toast('Kein Abschnitt «Provision» gefunden.');return}
 const v=(rulesV()||0)+1;await db.doc('config/regeln').set({text:neu,version:v,updatedAt:now()});await log('rules','Regeln aktualisiert (aktuelle Provision) – bitte neu bestätigen');toast('Regeln aktualisiert. Das Team bestätigt sie neu.')}

/* ---------- Aktionen der neuen Bereiche ---------- */
async function act3(k,id,a){
 if(/^chat/.test(k))return chatAct(k,id,a);
 if(/^idee/.test(k))return ideenAct(k,id,a);
 if(k==='profil'){openProfil();return true}
 if(k==='ums'){const l=S.leads.find(x=>x.id===id);if(l)openUms(l);return true}
 if(/^(rollensave|rolleok|rollenein|rolleaus)$/.test(k))return rollenAct(k,id,a);
 if(k==='pbsp'){S.pbsp=+id||890;render();return true}
 if(/^ueb(next|check|meld|reset)$/.test(k))return uebAct(k,a);
 if(k==='erinnern'){await erinnern(a);return true}
 if(k==='hinweisweg'){const w=LS.get('hinweisWeg',[])||[];w.push(id);LS.set('hinweisWeg',w.slice(-50));render();return true}
 if(k==='proj'){projOeffnen(id);return true}
 if(/^proj(st|link|linkdel|notiz|cl)$/.test(k))return projAct(k,id,a);
 if(k==='zielset'){if(S.admin)openZielSet();return true}
 if(/^ums(ja|nein|fertig|rueck|weg|zurueck|ok|nach|undo)$/.test(k))return umsAct(k,id,a);
 if(k==='uvgedit'){if(S.admin)openUvg();return true}
 if(k==='ton'){LS.set('ton',id!=='aus');render();if(id!=='aus'){acx();setTimeout(()=>ton('start'),60)}return true}
 if(k==='teamauf'||k==='teamzu'){if(!S.admin)return true;a.disabled=true;try{await teamSetzen(k==='teamauf')}finally{a.disabled=false}return true}
 if(k==='look'){LS.set('look',id==='klassisch'?'klassisch':'game');LS.set('voltGruss',true);applyLook();render();tabMark();if(id!=='klassisch')gameFx({kind:'start',t:'Unter Strom',s:'Volt-Look ist an. Viel Erfolg da draussen!'});return true}
 if(k==='grn'||k==='grp'){const g=grS(),alt=geldPlan(g.n,grPreis(g)).sum;if(k==='grn')g.n=Math.min(GRMAX,Math.max(1,g.n+(id==='+'?1:-1)));else if(PAKET[id])g.pk=id;render();grFx(alt);return true}
 if(k==='grziel'){const g=grS(),da=monatDeals()>=g.n;LS.set('geldZiel',{m:mkey(new Date()),n:g.n,fest:da});render();toast(da?'Schon geschafft – setz dir ein höheres Ziel.':'Monatsziel gemerkt: '+g.n+' '+abschl(g.n)+'.');return true}
 if(k==='grzielweg'){try{localStorage.removeItem('kteam.geldZiel')}catch(e){}render();toast('Monatsziel entfernt.');return true}
 if(k==='blitzSch'){LS.set('blitz',id!=='aus');render();if(id!=='aus')setTimeout(()=>einschlag(document.querySelector('[data-act=blitzSch].on')),90);return true}
 if(k==='praesan'){openPraes();return true}
 if(k==='praesaus'){a.disabled=true;try{await praesAus()}finally{a.disabled=false}return true}
 if(k==='lbp'){S.lbP=id==='gesamt'?'gesamt':'woche';render();return true}
 if(k==='raengeedit'){if(S.admin)openRaengeEdit();return true}
 if(k==='provset'){if(S.admin)openProvSet();return true}
 if(k==='fondsneu'){if(S.admin)openFondsAntrag();return true}
 if(k==='fondsaus'){const u=S.umfragen.find(x=>x.id===id);if(S.admin&&u)openTopfAus(u);return true}
 if(k==='fondszu'){const u=S.umfragen.find(x=>x.id===id);if(!S.admin||!u)return true;if(!a.classList.contains('armed')){a.classList.add('armed');a.textContent='Wirklich beenden?';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent='Beenden'}},4000);return true}
  const z=fondsZahl(u);await db.doc('umfragen/'+id).update({offen:false,fonds:{...u.fonds,ja:z.ja,n:z.n,ok:z.ok,...(z.ok?{}:{abgelehnt:true})}});toast(z.ok?'Beendet – angenommen.':'Beendet – nicht angenommen.');return true}
 if(k==='topfdel'){if(!S.admin)return true;if(!a.classList.contains('armed')){a.classList.add('armed');a.textContent='Wirklich? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent='Löschen'}},4000);return true}
  const aus=((S.topf&&S.topf.aus)||[]),x=aus.find(y=>y.id===id);await db.doc('config/teamtopf').update({aus:aus.filter(y=>y.id!==id),updatedAt:now()});if(x&&x.antrag){const u=S.umfragen.find(q=>q.id===x.antrag);if(u&&u.fonds)await db.doc('umfragen/'+u.id).update({fonds:{...u.fonds,ausId:null}})}await logA('topf',`Firmen-Fonds: Ausgabe gelöscht (${x?chf(x.betrag)+' «'+x.zweck+'»':id})`);toast('Gelöscht.');return true}
 if(k==='rechtdoc'){S.rechtSel=id;if(S.view!=='recht')go('recht');else{render();window.scrollTo(0,0)}return true}
 if(k==='rechtzu'){S.rechtSel=null;render();window.scrollTo(0,0);return true}
 if(k==='rechtdruck'){const d=RECHT().docs.find(x=>x.id===id);if(d)druckDoc(rechtHTML(d.text,rvars()),d.titel+' – '+firm().name);return true}
 if(k==='vertragneu'){if(S.admin)openVertragNeu(id);return true}
 if(k==='rechtok'){const ck=$('#recht_ck');if(!ck||!ck.checked){toast('Bitte zuerst das Häkchen setzen.');return true}await db.doc('consent/'+S.me).set({recht:{version:RECHT().version,at:now()}},{merge:true});await log('recht','Verträge und Provisionsreglement gelesen');toast('Danke! Bestätigt.');return true}
 if(k==='regelnprov'){if(!S.admin)return true;a.disabled=true;try{await regelnProvUpdate()}finally{a.disabled=false}return true}
 return false}

/* ---------- Look: «Volt» (intern game, Standard) und «Ruhig» (intern klassisch) ---------- */
if(LS.get('lookMig',null)!==2){LS.set('look','game');LS.set('lookMig',2)}
const lookNow=()=>LS.get('look','game')==='klassisch'?'klassisch':'game';
const volt=()=>lookNow()==='game';
function applyLook(){const l=lookNow();document.documentElement.dataset.look=l;const m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',l==='game'?'#000000':'#123528')}
const rmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---------- Blitze: echte, bei jedem Mal neu gezeichnete Lichtbögen (nur im Volt-Look, abschaltbar) ---------- */
const blitzAn=()=>lookNow()==='game'&&LS.get('blitz',true)!==false&&!rmo();
let BZ=null;
function bzInit(){if(BZ&&BZ.cv.isConnected)return BZ;const cv=document.createElement('canvas');cv.className='bz';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);BZ={cv,c:cv.getContext('2d'),bolts:[],fk:[],raf:0,d:1};bzSize();return BZ}
function bzSize(){if(!BZ)return;const d=Math.min(window.devicePixelRatio||1,2);BZ.d=d;BZ.cv.width=Math.round(innerWidth*d);BZ.cv.height=Math.round(innerHeight*d)}
window.addEventListener('resize',bzSize);
/* Zickzack-Linie: Strecke immer wieder halbieren und die Mitte seitlich versetzen */
function bzLinie(x1,y1,x2,y2,rau,tiefe){let p=[[x1,y1],[x2,y2]],off=Math.hypot(x2-x1,y2-y1)*rau;for(let t=0;t<tiefe;t++){const q=[p[0]];for(let k=1;k<p.length;k++){const a=p[k-1],b=p[k],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,o=(Math.random()-.5)*off;q.push([(a[0]+b[0])/2-dy/L*o,(a[1]+b[1])/2+dx/L*o],b)}p=q;off*=.55}return p}
function bzBau(b){const haupt=bzLinie(b.x1,b.y1,b.x2,b.y2,b.rau,b.tiefe),aeste=[],W=Math.atan2(b.y2-b.y1,b.x2-b.x1),D=Math.hypot(b.x2-b.x1,b.y2-b.y1);
 for(let k=0;k<b.ast&&haupt.length>6;k++){const s=haupt[2+Math.floor(Math.random()*(haupt.length-4))],w=W+(Math.random()<.5?-1:1)*(.35+Math.random()*.6),L=D*(.12+Math.random()*.22);aeste.push(bzLinie(s[0],s[1],s[0]+Math.cos(w)*L,s[1]+Math.sin(w)*L,.3,3))}return{haupt,aeste}}
function blitz(x1,y1,x2,y2,o={}){if(!blitzAn())return;const B=bzInit();B.bolts.push({x1,y1,x2,y2,t0:performance.now()+(o.delay||0),ms:o.ms||440,w:o.w||2.2,rau:o.rau||.2,tiefe:o.tiefe||5,ast:o.ast==null?2:o.ast,next:0,g:null});if(!B.raf)B.raf=requestAnimationFrame(bzBild)}
function funken(x,y,n){if(!blitzAn())return;const B=bzInit(),now=performance.now();for(let k=0;k<n;k++){const a=Math.random()*6.283,v=90+Math.random()*260;B.fk.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,t0:now,ms:320+Math.random()*380,gelb:Math.random()<.6})}if(!B.raf)B.raf=requestAnimationFrame(bzBild)}
function bzBild(now){const B=BZ;if(!B)return;const c=B.c;c.setTransform(B.d,0,0,B.d,0,0);c.clearRect(0,0,innerWidth,innerHeight);c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
 B.bolts=B.bolts.filter(b=>now<b.t0+b.ms);B.fk=B.fk.filter(f=>now<f.t0+f.ms);
 const zieh=(pts,w,al)=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length;k++)c.lineTo(pts[k][0],pts[k][1]);
  c.strokeStyle=`rgba(61,107,255,${(al*.2).toFixed(3)})`;c.lineWidth=w*10;c.stroke();c.strokeStyle=`rgba(111,232,255,${(al*.5).toFixed(3)})`;c.lineWidth=w*3.4;c.stroke();c.strokeStyle=`rgba(246,254,255,${al.toFixed(3)})`;c.lineWidth=w*1.15;c.stroke()};
 for(const b of B.bolts){if(now<b.t0)continue;const p=(now-b.t0)/b.ms;if(now>=b.next||!b.g){b.g=bzBau(b);b.next=now+50}const al=(p<.3?1:Math.pow(1-(p-.3)/.7,1.5))*(.78+Math.random()*.22);zieh(b.g.haupt,b.w,al);for(const a of b.g.aeste)zieh(a,b.w*.55,al*.7)}
 for(const f of B.fk){const t=(now-f.t0)/1000,p=(now-f.t0)/f.ms,al=Math.max(0,1-p);c.fillStyle=f.gelb?`rgba(255,212,0,${al.toFixed(3)})`:`rgba(220,248,255,${al.toFixed(3)})`;c.beginPath();c.arc(f.x+f.vx*t,f.y+f.vy*t+420*t*t,1.2+1.6*(1-p),0,6.283);c.fill()}
 if(B.bolts.length||B.fk.length)B.raf=requestAnimationFrame(bzBild);else{B.raf=0;c.clearRect(0,0,innerWidth,innerHeight)}}
/* Einschlag von oben in ein Element. «licht»: dazu ein kurzer Lichtschein. «gross»: zweiter Blitz, Lichtschein und Ruck. Immer nur ein einziger Lichtschein, kein Flackern. */
function einschlag(el,o={}){if(!blitzAn()||!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
 const x=r.left+r.width*(.25+Math.random()*.5),y=r.top+r.height*.5,gross=!!o.gross,licht=gross||!!o.licht;
 blitz(x+(Math.random()-.5)*140,-30,x,y,{ms:gross?680:licht?600:500,w:gross?3.4:licht?3:2.6,ast:gross?4:licht?3:2});
 if(gross)blitz(x+(Math.random()<.5?-1:1)*(90+Math.random()*80),-30,x+(Math.random()-.5)*60,y,{delay:110,ms:520,w:2.2,ast:2});
 funken(x,y,gross?20:licht?14:9);el.classList.remove('zap');void el.offsetWidth;el.classList.add('zap');ton('zap');
 try{const ua=navigator.userActivation;if(navigator.vibrate&&(!ua||ua.hasBeenActive))navigator.vibrate(gross?[25,40,70]:18)}catch(e){}
 if(licht){const f=document.createElement('div');f.className='bzf';document.body.appendChild(f);setTimeout(()=>f.remove(),460)}
 if(gross){const m=$('#main');
  try{m&&m.animate([{transform:'translate(0,0)'},{transform:'translate(-5px,3px)'},{transform:'translate(4px,-3px)'},{transform:'translate(-3px,2px)'},{transform:'translate(2px,-1px)'},{transform:'translate(0,0)'}],{duration:320,easing:'linear'})}catch(e){}}}
/* Kurzer Lichtbogen quer durch ein Element, z. B. wenn eine Zahl steigt */
function stromstoss(el){if(!blitzAn()||!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const y=r.top+r.height*.52,h=r.height*.35;
 blitz(r.left-14,y+(Math.random()-.5)*h,r.right+14,y+(Math.random()-.5)*h,{ms:300,w:1.7,ast:1,rau:.16});funken(r.right,y,6);el.classList.remove('zap');void el.offsetWidth;el.classList.add('zap')}
/* Kleiner Stromschlag an jedem gelben Knopf */
document.addEventListener('pointerdown',e=>{if(!blitzAn()||!e.target||!e.target.closest)return;const b=e.target.closest('.btn:not(.sec):not(.ghost):not(:disabled)');if(!b)return;const x=e.clientX,y=e.clientY;
 for(let k=0;k<3;k++){const a=Math.random()*6.283,L=24+Math.random()*34;blitz(x,y,x+Math.cos(a)*L,y+Math.sin(a)*L,{ms:190,w:1.3,ast:0,rau:.34,tiefe:3})}funken(x,y,5)},{passive:true});
/* Seitenwechsel: Inhalt gleitet kurz herein; die Markierung in der Leiste wandert mit */
function viewEnter(){if(rmo())return;const m=$('#main');try{m&&m.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}}
function tabMark(){const ti=document.querySelector('#tabs .tabi');if(!ti)return;const cur=document.querySelector('#tabs [aria-current=page]');if(!cur||!cur.offsetWidth){ti.style.opacity='0';return}ti.style.opacity='1';ti.style.transform=`translateX(${(cur.offsetLeft+cur.offsetWidth/2).toFixed(1)}px)`}
window.addEventListener('resize',()=>tabMark());
/* Konfetti (und Münzen bei Geld) – in beiden Looks, nicht bei «Bewegung reduzieren» */
function konfetti(kind){if(rmo())return;const W=innerWidth,H=innerHeight,N=kind==='cash'?46:36,cols=lookNow()==='game'?['#ffd400','#ffffff','#6fe8ff','#ffe866','#3d6bff']:['#f2b544','#1d6247','#5cc495','#ffe08a','#e8734a'];
 for(let i=0;i<N;i++){const c=document.createElement('i'),coin=kind==='cash'&&i%3===0,sz=coin?13+Math.random()*5:6+Math.random()*7;c.className='kf'+(coin?' coin':'');
  c.style.left=(W/2+(Math.random()-.5)*W*.28)+'px';c.style.top=(H*.52)+'px';c.style.width=sz+'px';c.style.height=(coin?sz:sz*.45)+'px';if(!coin)c.style.background=cols[i%cols.length];document.body.appendChild(c);
  const dx=(Math.random()-.5)*W*.95,up=H*(.22+Math.random()*.3),r=(Math.random()-.5)*900;
  const an=c.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${(dx*.55).toFixed(0)}px,${(-up).toFixed(0)}px) rotate(${(r*.5).toFixed(0)}deg)`,opacity:1,offset:.32},{transform:`translate(${dx.toFixed(0)}px,${(H*.5).toFixed(0)}px) rotate(${r.toFixed(0)}deg)`,opacity:0}],{duration:1900+Math.random()*900,delay:Math.random()*160,easing:'cubic-bezier(.15,.6,.4,1)',fill:'both'});an.onfinish=()=>c.remove()}}
function fxZaehler(c,cash,pre){const t0=performance.now(),D=1000,fmt=v=>(Math.round(v*100)/100).toLocaleString('de-CH',{minimumFractionDigits:2,maximumFractionDigits:2});const step=n=>{const p=Math.min(1,(n-t0)/D),e=1-Math.pow(1-p,3);c.textContent=pre+fmt(cash*e);if(p<1&&c.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step);try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch(e){}}
function gameFx(o){const fest=o.kind==='cash'||o.kind==='rang';
 if(lookNow()!=='game'){if(!fest){if(o.toast)toast(o.toast);return}
  /* Ruhig-Look: ruhige Karte statt Band */
  document.querySelectorAll('.cfx').forEach(x=>x.remove());const el=document.createElement('div');el.className='cfx '+o.kind;el.setAttribute('role','status');
  el.innerHTML=`<button type="button" class="cfc" aria-label="Schliessen">${o.icon||`<span class="cfi">${ic(o.kind==='cash'?'coin':'check')}</span>`}<b>${esc(o.t)}</b>${o.cash!=null?`<span class="cfm">+ CHF 0.00</span>`:''}${o.s?`<small>${esc(o.s)}</small>`:''}</button>`;
  document.body.appendChild(el);el.querySelector('.cfc').onclick=()=>el.remove();if(o.cash!=null)fxZaehler(el.querySelector('.cfm'),o.cash,'+ CHF ');konfetti(o.kind);setTimeout(()=>el.remove(),o.ms||3400);return}
 document.querySelectorAll('.gfx').forEach(x=>x.remove());const el=document.createElement('div');el.className='gfx '+(o.kind||'')+(o.lang?' lang':'');el.setAttribute('role','status');
 el.innerHTML=`<div class="band">${o.icon||''}<div class="gt">${esc(o.t)}</div>${o.cash!=null?`<div class="gcash">+CHF 0.00</div>`:''}${o.s?`<div class="gs">${esc(o.s)}</div>`:''}</div>`;
 document.body.appendChild(el);ton(o.kind||'start');if(blitzAn())setTimeout(()=>einschlag(el.querySelector('.gt'),{gross:fest||!!o.gross}),140);
 if(o.cash!=null)fxZaehler(el.querySelector('.gcash'),o.cash,'+CHF ');if(fest)konfetti(o.kind);
 setTimeout(()=>el.remove(),o.ms||3000)}
/* Einmal pro Gerät: Der neue Look stellt sich vor und sagt, wo man ihn umstellt. Ersetzt bei diesem Start den Einschlag in die Zahl (nur ein Lichtschein). */
function voltGruss(){if(!volt()||LS.get('voltGruss',false)===true)return;heroZap=true;
 setTimeout(()=>{if(!volt()||document.querySelector('.ov,.gfx'))return;LS.set('voltGruss',true);gameFx({kind:'start',t:'Unter Strom',s:'Look «Volt» ist an. Lieber ruhig? Unter «Mehr» umstellen.',ms:4700,lang:true,gross:true})},650)}
/* Eigenes Wochenziel: Feier, wenn es in dieser Sitzung erreicht wird */
let wzAlt=null;function wocheCheck(){if(!S.me||!S.statsLoaded)return;const st=S.stats.find(x=>x.uid===S.me)||{},z=zielOf(S.me),cur={anrufe:+st.anrufe||0,meldungen:+st.meldungen||0},wk=isoWeek(new Date());
 if(wzAlt&&wzAlt.wk===wk)[['anrufe','Anrufe'],['meldungen','Meldungen']].forEach(([f,t])=>{if(z[f]>0&&wzAlt[f]<z[f]&&cur[f]>=z[f])gameFx({kind:'rang',t:'Wochenziel erreicht!',s:z[f]+' '+t+' diese Woche – stark!',toast:'Wochenziel erreicht: '+z[f]+' '+t+'!',ms:3600})});
 wzAlt={wk,...cur}}
function gameXP(n){if(lookNow()!=='game'||!n)return;const el=document.createElement('div');el.className='gxp';el.textContent='+'+n+(n===1?' Punkt':' Punkte');document.body.appendChild(el);ton('xp');if(blitzAn()){const r=el.getBoundingClientRect();funken(r.left+r.width/2,r.top+r.height/2,7)}setTimeout(()=>el.remove(),1600)}
function dealCheck(alt,neu){if(!S.bwOk)return;Object.keys(neu).forEach(id=>{const b=neu[id],a=alt[id]||{};if(b.status==='gewonnen'&&a.status!=='gewonnen'&&b.leadBy===S.me){const l=S.leads.find(x=>x.id===id);gameFx({kind:'cash',t:'Deal abgeschlossen',s:b.betrieb||'',cash:l?prov(l).o:rechne(b.betrag,b.kosten,pv().erster).du,toast:'Abschluss! «'+(b.betrieb||'')+'» ist gewonnen.',ms:3600})}})}
function rangCheck(){if(!S.me||!S.statsLoaded||!S.raengeLoaded)return;const i=rangVon(gesamtPunkte(S.me)).i,k='rangI_'+S.me,last=LS.get(k,null);
 if(last===null||i<last){LS.set(k,i);return}if(i>last){LS.set(k,i);const r=raenge()[i];gameFx({kind:'rang',icon:rangIcon(i,84),t:'Befördert: '+r.name,s:r.vorteil?'Vorteil: '+r.vorteil:'Neuer Rang im Live-Board',toast:'Neuer Rang: '+r.name+'!',ms:4000})}}

/* ---------- Start-Training (Pflicht vor dem ersten Auftrag) ---------- */
const START_VIDEOS={tutorial:{t:'So funktioniert die App',s:'In knapp 2 Minuten durch alle Schritte.',src:'media/App-Tutorial.mp4?v=3',poster:'media/App-Tutorial.jpg'},training:{t:'Akquise-Training',s:'So führst du ein gutes Telefongespräch.',src:'media/Akquise-Training.mp4?v=3',poster:'media/Akquise-Training.jpg'}};
const startC=()=>S.consent[S.me]||{};
function startSchritte(){const c=startC(),st=c.start||{};return[
 /* Die zwei Videos sind seit 9.12.2026 freiwillig (siehe vStart), Pflicht sind nur noch diese drei Schritte */
 {k:'regeln',t:'Regeln lesen und bestätigen',ok:!S.rules||(c.version||0)>=rulesV()},
 {k:'recht',t:'Provision und Vertrag lesen',ok:rechtOk(S.me)},
 {k:'quiz',t:'Kurzschulung bestehen',ok:!!(c.quiz&&c.quiz.ok)}]}
/* Start-Training: erledigt, oder vom Admin erlassen (members/<id>.startFrei) */
const startFrei=uid=>{const m=uid===S.me&&!S.admin?S.meMember:(S.members||[]).find(x=>x.id===uid);return !!(m&&m.startFrei)};
const startDone=uid=>{const c=S.consent[uid]||{};return !!(c.start&&c.start.done)||startFrei(uid)};
const startNoetig=()=>!S.admin&&!!S.me&&!!S.consentLoaded&&!startDone(S.me);
let startWriting=false;
const startEchtDone=()=>!!((startC().start||{}).done);
async function startCheck(){if(S.admin||!S.me||!S.consentLoaded||startWriting||startEchtDone())return;if(!startSchritte().every(x=>x.ok))return;const frei=!startNoetig();startWriting=true;
 try{await db.doc('consent/'+S.me).set({start:{...(startC().start||{}),done:now()}},{merge:true});await log('start','hat das Start-Training abgeschlossen');if(!frei)gameFx({kind:'rang',t:'Training geschafft',s:'Jetzt kannst du Aufträge annehmen. Viel Erfolg!',toast:'Start-Training geschafft! Jetzt kannst du Aufträge annehmen.',ms:3600})}catch(e){console.error(e);toast(errMsg(e))}finally{startWriting=false}}
function startVideoHTML(k,done){const v=START_VIDEOS[k];return `<div class="svid"><video id="sv_${k}" data-k="${k}" playsinline controls controlslist="nodownload noplaybackrate" disablepictureinpicture preload="metadata" poster="${esc(v.poster)}" src="${esc(v.src)}"></video><div class="svbar"><i id="svp_${k}" style="width:${done?100:0}%"></i></div><p class="hint" id="svh_${k}">${done?'Angeschaut.':'Schau das Video bis zum Schluss. Vorspulen geht nur bis zur Stelle, die du schon gesehen hast.'}</p></div>`}
function vStart(){const st=startSchritte(),cur=st.findIndex(x=>!x.ok),n=st.filter(x=>x.ok).length;
 let h=`<section class="hello"><p class="kick">Start-Training · ${n} von ${st.length} erledigt</p><h1>Willkommen${S.myName?', '+esc(S.myName.split(' ')[0]):''}!</h1><p class="meta" style="margin-top:6px">Bevor du Aufträge annimmst, machst du diese ${st.length} Schritte. Das dauert etwa 10 Minuten. Die zwei Videos unten sind freiwillig. Bis dahin kannst du dich in Ruhe in der App umsehen. Du kannst aufhören und später weitermachen – dein Stand bleibt gespeichert.</p></section>`;
 h+=`<div class="sprog"><i style="width:${Math.round(n/st.length*100)}%"></i></div><ol class="steps">`;
 st.forEach((x,i)=>{const state=x.ok?'ok':i===cur?'cur':'lock';let body='';
  if(i===cur){if(x.k==='tutorial'||x.k==='training'){const v=START_VIDEOS[x.k];body=`<p class="meta">${esc(v.s)}</p>${startVideoHTML(x.k,false)}`}
   else if(x.k==='regeln')body=`<div class="sdoc rules">${rulesHTML(S.rules&&S.rules.text)}</div><div class="consent"><label class="check"><input type="checkbox" id="cons_ck"><span>Ich habe die Regeln gelesen und halte mich daran.</span></label><button type="button" class="btn block" data-act="consent">Regeln bestätigen</button></div>`;
   else if(x.k==='recht'){const R=RECHT(),v=rvars();body=`<p class="meta">So wirst du bezahlt und das steht in deinem Vertrag. Den Vertrag unterschreibst du später mit ${esc(firm().chef)} auf Papier.</p>${['reglement','merkblatt','vertrag'].map((id,j)=>{const d=R.docs.find(y=>y.id===id);return d?`<details class="sdet"${j===0?' open':''}><summary>${esc(d.titel)}</summary><div class="sdoc rdoc">${rechtHTML(d.text,v)}</div></details>`:''}).join('')}<div class="consent"><label class="check"><input type="checkbox" id="recht_ck"><span>Ich habe das Provisionsreglement, das Merkblatt und den Arbeitsvertrag gelesen und verstanden.</span></label><button type="button" class="btn block" data-act="rechtok">Bestätigen</button></div>`}
   else if(x.k==='quiz')body=`<p class="meta">5 Fragen zu Regeln, Angebot und Provision. Alle richtig = bestanden. Du kannst es beliebig oft versuchen.</p><button type="button" class="btn block amber" data-act="quiz">Kurzschulung starten</button>`}
  h+=`<li class="step ${state}"><div class="sth"><span class="stn">${x.ok?ic('check'):i+1}</span><b>${esc(x.t)}</b>${state==='lock'?'<small>gesperrt</small>':''}</div>${body?`<div class="stb">${body}</div>`:''}</li>`});
 h+=`</ol>`;
 if(cur<0)h+=`<section class="card"><div class="okline">${ic('check')}Alles erledigt – einen Moment …</div></section>`;
 h+=`<section class="card"><h2>Freiwillig: zwei kurze Videos</h2><p class="meta">Zeigen dir die App und ein gutes Telefongespräch. Nicht nötig fürs Annehmen von Aufträgen.</p>${['tutorial','training'].map(k=>`<h3 style="margin:12px 0 6px">${esc(START_VIDEOS[k].t)}</h3><video playsinline controls preload="none" poster="${esc(START_VIDEOS[k].poster)}" src="${esc(START_VIDEOS[k].src)}" style="width:100%;border-radius:12px;background:#000"></video>`).join('')}</section>`;
 h+=`<p class="foot">Fragen? ${esc(firm().chef)}${firm().tel?', <a href="tel:'+esc(telHref(firm().tel))+'">'+esc(firm().tel)+'</a>':''} · <button type="button" class="lnk" style="min-height:0;padding:0" data-act="logout">Abmelden</button></p>`;
 return h}
function vStartFertig(){return `<button class="back" data-go="heute">${ic('left')}Heute</button><div class="ph"><div><h1>Start-Training</h1><p>${S.admin?'Admins brauchen kein Start-Training.':'Erledigt – du kannst Aufträge annehmen.'}</p></div></div><section class="card"><h2>Videos nochmals ansehen</h2>${['tutorial','training'].map(k=>`<h3 style="margin:12px 0 6px">${esc(START_VIDEOS[k].t)}</h3><video playsinline controls preload="none" poster="${esc(START_VIDEOS[k].poster)}" src="${esc(START_VIDEOS[k].src)}" style="width:100%;border-radius:12px;background:#000"></video>`).join('')}<div class="row-btns" style="margin-top:12px"><button type="button" class="btn sec" data-go="regeln">Regeln</button><button type="button" class="btn sec" data-go="recht">Verträge & AGB</button></div></section>`}
function startKarte(kurz){if(!startNoetig())return '';const st=startSchritte(),n=st.filter(x=>x.ok).length;
 return `<section class="card stk" style="margin-bottom:14px"><div class="ch"><h2>Start-Training</h2>${pill(n+' von '+st.length,'open')}</div><div class="sprog"><i style="width:${Math.round(n/st.length*100)}%"></i></div><p class="meta">${kurz?'Aufträge annehmen geht erst nach dem Start-Training.':'Regeln, Vertrag und 5 Fragen – etwa 10 Minuten. Danach kannst du Aufträge annehmen. Die Videos sind freiwillig.'}</p><div class="row-btns"><button type="button" class="btn${kurz?' sec':''}" data-go="start">${n?'Weitermachen':'Start-Training öffnen'}</button></div></section>`}
const startSig=()=>JSON.stringify([startSchritte().map(x=>x.ok),rulesV(),!!S.rules,lookNow()]);
function startBind(){document.querySelectorAll('.svid video').forEach(v=>{if(v.dataset.bound)return;v.dataset.bound='1';const k=v.dataset.k,LK='svmax_'+S.me+'_'+k;let max=+LS.get(LK,0)||0,saved=0,done=false;
 const bar=document.getElementById('svp_'+k),hint=document.getElementById('svh_'+k);
 const show=()=>{const d=v.duration;if(bar&&d>0)bar.style.width=Math.min(100,Math.round(max/d*100))+'%'};
 v.addEventListener('loadedmetadata',()=>{if(max>2&&v.duration&&max<v.duration-2){try{v.currentTime=max}catch(e){}}show()});
 v.addEventListener('ratechange',()=>{if(v.playbackRate!==1)v.playbackRate=1});
 v.addEventListener('timeupdate',()=>{const t=v.currentTime;if(!v.seeking&&t<=max+2.5&&t>max){max=t;if(Date.now()-saved>2000){LS.set(LK,max);saved=Date.now()}}show()});
 v.addEventListener('seeking',()=>{if(v.currentTime>max+1.5){v.currentTime=max;if(hint)hint.textContent='Vorspulen geht erst, wenn du das Video einmal ganz gesehen hast.'}});
 v.addEventListener('ended',async()=>{const d=v.duration;LS.set(LK,max);if(done)return;if(!(d>0)||max<d-2.5){if(hint)hint.textContent='Bitte das ganze Video anschauen – ein Stück fehlt noch.';return}done=true;
  try{await db.doc('consent/'+S.me).set({start:{...(startC().start||{}),[k]:now()}},{merge:true});LS.del(LK);gameFx({kind:'start',t:'Video geschafft',s:START_VIDEOS[k].t,toast:'Video angeschaut. Weiter geht’s!'})}catch(e){done=false;toast(errMsg(e))}});
 v.addEventListener('webkitendfullscreen',()=>{})})}

/* ---------- Team-Start: Freigabe der Aufträge und Checkliste ---------- */
const teamOffen=()=>!!(S.betrieb&&S.betrieb.teamAktiv);
const uvgOk=()=>!!(S.betrieb&&S.betrieb.uvg&&S.betrieb.uvg.versicherer&&S.betrieb.uvg.ab);
function teamCheck(){const act=(S.members||[]).filter(m=>m.status==='active'&&m.role!=='admin'),st=act.filter(m=>startDone(m.id)).length,vt=act.filter(m=>m.vertragAm).length;
 return[
  {k:'regeln',t:'Regeln mit neuer Provision',ok:!!S.rules&&!regelnAlt(),s:!S.rules?'Wird geladen …':regelnAlt()?'Der Abschnitt «Provision» ist nicht mehr aktuell.':'Aktuell.',btn:regelnAlt()?`<button type="button" class="btn sec sm" data-act="regelnprov">Aktualisieren</button>`:''},
  {k:'start',t:'Start-Training im Team',ok:act.length>0&&st===act.length,s:act.length?`${st} von ${act.length} abgeschlossen`:'Noch niemand freigegeben.',btn:''},
  {k:'rollen',t:'Rollen bestätigt',ok:act.length>0&&act.every(m=>(rolleDoc(m.id).aktiv||[]).length>0),s:act.length?`${act.filter(m=>(rolleDoc(m.id).aktiv||[]).length>0).length} von ${act.length} mit bestätigter Rolle`:'–',btn:rollenOffen().length?`<button type="button" class="btn sec sm" data-go="rollen">Ansehen</button>`:''},
  {k:'vertrag',t:'Rahmenverträge unterschrieben',ok:act.length>0&&vt===act.length,s:act.length?`${vt} von ${act.length} eingetragen (Team & Zugänge)`:'–',btn:''}]}
function teamStartCard(){if(!S.admin)return '';const l=teamCheck(),offen=teamOffen();
 if(offen&&l.every(x=>x.ok))return '';
 return `<section class="card tstart" style="margin-bottom:14px"><div class="ch"><h2>Team-Start</h2>${offen?pill('Aufträge freigegeben','ok'):pill('Aufträge gesperrt','warn')}</div><p class="meta">Das Team kann sich anmelden und das Start-Training machen. Wenn du freigibst, kann jede Person Aufträge annehmen, sobald sie ihr Start-Training abgeschlossen hat.</p>
 <ul class="tcl">${l.map(x=>`<li class="${x.ok?'ok':''}"><span class="tci">${x.ok?ic('check'):''}</span><div><b>${esc(x.t)}</b><small>${esc(x.s)}</small></div>${x.btn}</li>`).join('')}</ul>
 <div class="row-btns">${offen?`<button type="button" class="btn sec" data-act="teamzu">Aufträge pausieren</button>`:`<button type="button" class="btn" data-act="teamauf">Aufträge fürs Team freigeben</button>`}</div></section>`}
function teamZuBanner(){if(S.admin||teamOffen())return '';return `<div class="praes off"><span class="dot"></span><div class="pt"><b>Bald geht’s los</b><small>${esc(firm().chef)} schaltet die Aufträge frei, sobald alles bereit ist. Bis dahin kannst du dich mit der Gesprächshilfe vorbereiten.</small></div></div>`}
function openUvg(){const u=(S.betrieb&&S.betrieb.uvg)||{};openSheet({title:'Unfallversicherung',submit:'Speichern',body:`<p class="shsub">Trag die Police ein, sobald du sie hast. Erst dann kannst du die Aufträge fürs Team freigeben.</p>
 <label class="f"><span>Versicherer *</span><input name="v" id="u_v" required maxlength="60" value="${esc(u.versicherer||'')}" placeholder="z. B. Mobiliar"></label>
 <div class="f2"><label class="f"><span>Gültig ab *</span><input type="date" name="a" id="u_a" required value="${esc(u.ab||'')}"></label><label class="f"><span>Policen-Nr. (nur für Admins sichtbar)</span><input name="p" id="u_p" maxlength="40" value="${esc((S.betriebIntern&&S.betriebIntern.police)||'')}"></label></div>
 <label class="check"><input type="checkbox" name="bu" id="u_bu" required${u.versicherer?' checked':''}><span>Die Police deckt Berufsunfälle aller Mitarbeitenden (UVG).</span></label>`,
 onSubmit:async f=>{const E=f.elements,v=E.v.value.trim(),a=E.a.value;if(!v||!a||!E.bu.checked){toast('Bitte Versicherer, Datum und Häkchen angeben.');return false}
  await db.doc('config/betrieb').set({uvg:{versicherer:v,ab:a},updatedAt:now()},{merge:true});await db.doc('intern/_betrieb').set({police:E.p.value.trim(),updatedAt:now()},{merge:true});
  await logA('uvg',`Unfallversicherung eingetragen: ${v}, ab ${fdate(a)}`);toast('Gespeichert.')}})}
async function teamSetzen(auf){
 await db.doc('config/betrieb').set({teamAktiv:!!auf,teamSeit:now(),updatedAt:now()},{merge:true});
 if(auf){await log('team','hat die Aufträge fürs Team freigeschaltet – los geht’s!');gameFx({kind:'rang',t:'Los geht’s!',s:'Die Aufträge sind fürs Team freigeschaltet.',toast:'Aufträge fürs Team freigegeben.'})}
 else{await logA('team','Aufträge fürs Team pausiert');toast('Aufträge pausiert. Das Team kann gerade nichts annehmen.')}}

/* ---------- Abzeichen (nur zur Motivation, ohne Einfluss auf Punkte oder Provision) ---------- */
const ABZ=[
 {k:'anruf1',e:'📞',t:'Erster Anruf',d:'Den ersten Anruf eingetragen.',ok:x=>x.anrufe>=1},
 {k:'anruf100',e:'🔥',t:'Telefon-Profi',d:'100 Anrufe insgesamt.',ok:x=>x.anrufe>=100},
 {k:'anruf500',e:'🏃',t:'Dauerläufer',d:'500 Anrufe insgesamt.',ok:x=>x.anrufe>=500},
 {k:'meld1',e:'🎯',t:'Erste Meldung',d:'Den ersten Kunden gemeldet.',ok:x=>x.meldungen>=1},
 {k:'meld10',e:'🕵️',t:'Spürnase',d:'10 Kunden gemeldet.',ok:x=>x.meldungen>=10},
 {k:'deal1',e:'💰',t:'Erster Deal',d:'Der erste Abschluss.',ok:x=>x.gewonnen>=1},
 {k:'deal5',e:'🤝',t:'Deal-Maker',d:'5 Abschlüsse.',ok:x=>x.gewonnen>=5},
 {k:'woche50',e:'⚡',t:'Starke Woche',d:'50 Punkte in einer Woche.',ok:x=>x.maxWoche>=50},
 {k:'champ',e:'👑',t:'Wochen-Champion',d:'Platz 1 in einer abgeschlossenen Woche.',ok:x=>x.champ>0},
 {k:'bild',e:'📸',t:'Gesicht zeigen',d:'Profilbild oder Icon gewählt.',ok:x=>x.bild},
 {k:'start',e:'🎓',t:'Ausgebildet',d:'Start-Training abgeschlossen.',ok:x=>x.start}];
function abzDaten(uid){const all=S.statsAll||[],st=all.filter(s=>s.uid===uid),sum=k=>st.reduce((n,s)=>n+(+s[k]||0),0),wk=isoWeek(new Date()),byW={};
 all.forEach(s=>{if(!s.woche||s.woche>=wk)return;(byW[s.woche]=byW[s.woche]||[]).push(s)});
 let champ=0;Object.values(byW).forEach(l=>{const r=l.slice().sort((a,b)=>punkte(b)-punkte(a));if(r[0]&&r[0].uid===uid&&punkte(r[0])>0&&(!r[1]||punkte(r[0])>punkte(r[1])))champ++});
 const p=profOf(uid),m=uid===S.me&&!S.admin?{}:((S.members||[]).find(x=>x.id===uid)||{});
 return{anrufe:sum('anrufe'),meldungen:sum('meldungen'),gewonnen:sum('gewonnen'),maxWoche:st.reduce((n,s)=>Math.max(n,punkte(s)),0),champ,bild:okBild(p.bild)||!!p.icon,start:startDone(uid)||m.role==='admin'||(uid===S.me&&S.admin)}}
const abzVon=uid=>{const x=abzDaten(uid);return ABZ.map(a=>({...a,has:!!a.ok(x)}))};
function abzKarte(){const l=abzVon(S.me),n=l.filter(a=>a.has).length;
 return `<section class="card" style="margin-top:14px"><div class="ch"><h2>Deine Abzeichen</h2><b class="sum">${n} von ${l.length}</b></div><div class="abzg">${l.map(a=>`<div class="abz${a.has?' on':''}" title="${esc(a.d)}"><span class="abze">${a.has?esc(a.e):'🔒'}</span><b>${esc(a.t)}</b><small>${esc(a.d)}</small></div>`).join('')}</div><p class="hint">Abzeichen sind zur Motivation – sie ändern weder Punkte noch Provision.</p></section>`}
const abzMini=uid=>{const l=abzVon(uid).filter(a=>a.has);return l.length?`<span class="abzm" title="${esc(l.map(a=>a.t).join(', '))}">${l.slice(-6).map(a=>esc(a.e)).join('')}</span>`:''};
function abzCheck(){if(!S.me||!S.statsLoaded||!S.consentLoaded)return;const has=abzVon(S.me).filter(a=>a.has).map(a=>a.k),k='abz_'+S.me,alt=LS.get(k,null);LS.set(k,has);
 if(!Array.isArray(alt))return;const neu=ABZ.filter(a=>has.includes(a.k)&&!alt.includes(a.k));
 neu.slice(0,2).forEach((a,i)=>setTimeout(()=>gameFx({kind:'rang',icon:`<span class="gbadge">${esc(a.e)}</span>`,t:'Abzeichen: '+a.t,s:a.d,toast:'Neues Abzeichen: '+a.t,ms:3200}),i*3400))}

/* ---------- Töne (nur im Volt-Look, zu Beginn aus) ---------- */
let AC=null;const tonAn=()=>LS.get('ton',false)===true;
const blitzSchAn=()=>LS.get('blitz',true)!==false;
function acx(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}catch(e){return null}}
document.addEventListener('pointerdown',()=>{if(lookNow()==='game'&&tonAn())acx()},{passive:true});
function ton(kind){if(lookNow()!=='game'||!tonAn())return;const a=acx();if(!a||a.state!=='running')return;const t0=a.currentTime+.02;
 const n=(f,s,d,type='square',g=.05)=>{try{const o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+s);v.gain.setValueAtTime(.0001,t0+s);v.gain.exponentialRampToValueAtTime(g,t0+s+.012);v.gain.exponentialRampToValueAtTime(.0001,t0+s+d);o.connect(v);v.connect(a.destination);o.start(t0+s);o.stop(t0+s+d+.03)}catch(e){}};
 if(kind==='cash'){n(1319,0,.09,'triangle',.07);n(1760,.08,.22,'triangle',.07);n(2637,.16,.35,'sine',.035);n(659,0,.18,'square',.025)}
 else if(kind==='rang'){[523,659,784,1047].forEach((f,i)=>n(f,i*.1,.3,'sawtooth',.035));n(1047,.42,.5,'triangle',.05)}
 else if(kind==='xp')n(988,0,.08,'sine',.04);
 else if(kind==='zap'){/* kurzes elektrisches Knistern */try{const len=Math.floor(a.sampleRate*.2),buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2)*(Math.random()<.35?1:.22);const q=a.createBufferSource(),hp=a.createBiquadFilter(),g=a.createGain();q.buffer=buf;hp.type='highpass';hp.frequency.value=1700;g.gain.value=.08;q.connect(hp);hp.connect(g);g.connect(a.destination);q.start(t0)}catch(e){}n(130,0,.13,'sawtooth',.028)}
 else{n(392,0,.1,'square',.035);n(587,.09,.2,'square',.035)}}

/* ---------- Umsetzung: gewonnene Aufträge bauen (fester Betrag pro Auftrag, Stücklohn) ---------- */
const UMS_ST={angeboten:'Angeboten',angenommen:'In Arbeit',abgegeben:'Zur Abnahme',abgenommen:'Abgenommen',abgelehnt:'Abgelehnt',zurueck:'Zurückgegeben'};
const UMS_PC={angeboten:'open',angenommen:'mine',abgegeben:'new',abgenommen:'won',abgelehnt:'lost',zurueck:'lost'};
const umsOf=id=>(S.ums||{})[id]||null;
const umsMeine=()=>Object.values(S.ums||{}).filter(u=>u.uid===S.me);
const umsFrei=u=>!u||u.status==='abgelehnt'||u.status==='zurueck';
const umsMin=l=>istInhaber(l.by)?0:rd(prov(l).o);
function umsRichtwert(l){const b=bewOf(l),x=rechne(b.betrag!=null?b.betrag:(PAKET[l.paket]||0),b.kosten,0);return Math.max(rd(x.basis*pv().umsetz/100),umsMin(l))}
function umsLine(l){const u=umsOf(l.id);if(!u)return '';return `<p class="meta">Umsetzung: <b>${esc(who(u.uid))}</b> · ${esc(UMS_ST[u.status]||u.status)} · ${chf(u.betrag)}${u.frist&&['angeboten','angenommen'].includes(u.status)?' · bis '+esc(fdate(u.frist)):''}</p>`}
function openUms(l){if(!S.admin)return;const u=umsOf(l.id),frei=umsFrei(u),rw=umsRichtwert(l),c=pv(),bezahlt=u&&u.abgenommenAm&&S.pay[String(u.abgenommenAm).slice(0,7)+'_'+u.uid];
 const act=(S.members||[]).filter(m=>m.status==='active'&&!istInhaber(m.id)&&hatRolle('web',m.id)).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''))),mn=umsMin(l);
 const btn=(k,t,cls)=>`<button type="button" class="btn ${cls||'sec'} sm" data-act="${k}" data-id="${esc(l.id)}">${esc(t)}</button>`;
 const info=u?`<div class="umsbox"><div class="mini"><div><b>${esc(who(u.uid))}</b><small>${esc(UMS_ST[u.status]||u.status)}${u.frist?' · Termin '+esc(fdate(u.frist)):''}${u.abgenommenAm?' · abgenommen am '+esc(fdate(u.abgenommenAm)):''}</small></div><b>${chf(u.betrag)}</b></div>${u.maNotiz?`<p class="meta">Notiz von ${esc(who(u.uid))}: ${esc(u.maNotiz)}</p>`:''}
  <div class="row-btns">${u.status==='angeboten'?btn('umsweg','Angebot zurückziehen','ghost danger'):''}${u.status==='angenommen'?btn('umszurueck','Zurücknehmen','ghost danger'):''}${u.status==='abgegeben'?btn('umsok','Abnehmen','')+btn('umsnach','Nachbessern lassen'):''}${u.status==='abgenommen'&&!bezahlt?btn('umsundo','Abnahme rückgängig','ghost'):''}</div></div>`:'';
 const kannForm=frei||u.status==='angeboten'||u.status==='angenommen';
 const form=!kannForm?'':!act.length&&frei?`<p class="hint">Noch niemand hat die bestätigte Rolle «Webdesign und Umsetzung». Bestätigen kannst du sie unter Mehr → Rollen.</p>`:`${frei||u.status==='angeboten'?`<label class="f"><span>Wer setzt um? *</span><select name="m" id="u_m" required>${frei?'<option value="">Bitte wählen</option>':''}${act.map(m=>`<option value="${esc(m.id)}"${u&&u.uid===m.id&&!frei?' selected':''}>${esc(m.name||'')}</option>`).join('')}</select></label>`:''}
  <div class="f2"><label class="f"><span>Betrag brutto (CHF) *</span><input type="number" inputmode="decimal" min="0" step="0.05" name="b" id="u_b" required value="${esc(u&&!frei?u.betrag:rw)}"><small class="hint" style="margin:4px 0 0">${c.umsetz} % der Basis, mindestens die Provision fürs Holen (${chf(mn)}) = ${chf(rw)}${u&&u.status==='angenommen'?'. Nach der Annahme nur noch erhöhen.':''}</small></label><label class="f"><span>Fertig bis</span><input type="date" name="fr" id="u_fr" value="${esc(u&&!frei?u.frist||'':'')}"></label></div>
  <label class="f"><span>Aufgabe (sieht nur diese Person)</span><textarea name="a" id="u_a" maxlength="1500" placeholder="z. B. Website mit 4 Seiten nach Entwurf, Texte und Bilder vom Kunden, Zugang zum Hosting folgt">${esc(u&&!frei?u.aufgabe||'':'')}</textarea></label>
  <p class="hint">Fester Betrag pro Auftrag. Die Person sieht Betrag, Termin und Aufgabe, bevor sie annimmt, und entscheidet frei. Abgerechnet wird im Monat der Abnahme. Setzt du selbst um, musst du nichts eintragen.</p>`;
 const ersterHinweis=frei&&!istInhaber(l.by)&&satzInfo(l).grund==='erster Abschluss'?`<div class="banner warn"><p>Allererster Abschluss von ${esc(who(l.by))}: Diese Website baust du selbst. Sonst bekommt die Person, die baut, ebenfalls ${pv().erster} % (${chf(mn)}).</p></div>`:'';
 openSheet({title:'Umsetzung',submit:kannForm&&(act.length||!frei)?(frei?'Anbieten':'Speichern'):'',body:`<p class="shsub">${esc(l.betrieb)}</p>${ersterHinweis}${info}${form}`,
  onSubmit:async f=>{const E=f.elements,bt=rd(Math.max(0,+E.b.value||0)),fr=E.fr.value||'',auf=E.a.value.trim().slice(0,1500);
   if(!(bt>0)){toast('Bitte einen Betrag angeben.');return false}
   if(bt<mn){toast('Mindestens '+chf(mn)+' – so viel bekommt die Person, die den Auftrag geholt hat.');return false}
   const cur=umsOf(l.id);
   if(umsFrei(cur)||cur.status==='angeboten'){const uid=E.m?E.m.value:'';if(!uid){toast('Bitte eine Person wählen.');return false}
    await db.doc('umsetzung/'+l.id).set({leadId:l.id,betrieb:l.betrieb||'',uid,betrag:bt,frist:fr,aufgabe:auf,status:'angeboten',by:S.me,createdAt:now(),updatedAt:now()});
    {const pr=projOf(l.id);await db.doc('projekte/'+l.id).set({...(pr?{}:{status:'entwurf',checkliste:PROJ_CL.map(t=>({t,ok:false})),links:[],notiz:'',createdAt:now()}),uid,betrieb:l.betrieb||'',updatedAt:now(),by:S.me},{merge:true})}
    await logA('ums',`Umsetzung «${l.betrieb}» an ${who(uid)} angeboten (${chf(bt)})`);toast('Angeboten. '+who(uid)+' sieht es in der App.');return}
   if(cur.status!=='angenommen'){toast('Das geht in diesem Stand nicht mehr.');return false}
   if(bt<cur.betrag){toast('Nach der Annahme darf der Betrag nicht sinken.');return false}
   await db.doc('umsetzung/'+l.id).update({betrag:bt,frist:fr,aufgabe:auf,updatedAt:now()});await logA('ums',`Umsetzung «${l.betrieb}» angepasst (${chf(bt)})`);toast('Gespeichert.')}})}
function umsKarte(){if(S.admin)return '';const l=umsMeine().filter(u=>['angeboten','angenommen','abgegeben'].includes(u.status)).sort((a,b)=>String(a.frist||'9').localeCompare(String(b.frist||'9')));if(!l.length)return '';
 return `<section class="card umsk" style="margin-bottom:14px"><div class="ch"><h2>Umsetzung</h2>${pill(String(l.length),'new')}</div>${l.map(u=>{const late=u.status==='angenommen'&&u.frist&&u.frist<today(),id=esc(u.id);
  const b=u.status==='angeboten'?(!hatRolle('web')?`<button type="button" class="btn amber sm" disabled>Rolle Webdesign nötig</button>`:teamOffen()?`<button type="button" class="btn amber sm" data-act="umsja" data-id="${id}">Annehmen</button>`:`<button type="button" class="btn amber sm" disabled>Noch nicht freigeschaltet</button>`)+`<button type="button" class="btn sec sm" data-act="umsnein" data-id="${id}">Ablehnen</button>`
   :u.status==='angenommen'?`<button type="button" class="btn sec sm" data-act="proj" data-id="${id}">Projekt öffnen</button><button type="button" class="btn sm" data-act="umsfertig" data-id="${id}">Fertig – zur Abnahme</button><button type="button" class="btn sec sm" data-act="umsrueck" data-id="${id}">Zurückgeben</button>`
   :`<span class="meta">Wartet auf die Abnahme durch ${esc(firm().chef)}.</span>`;
  return `<div class="umsi"><div class="mini"><div><b>${esc(u.betrieb)}</b><small>${esc(UMS_ST[u.status])}${u.frist?' · bis '+esc(fdate(u.frist)):''}${late?' · überfällig':''}</small></div><b>${chf(u.betrag)}</b></div>${u.aufgabe?`<details class="umsd"${u.status==='angeboten'?' open':''}><summary>Aufgabe</summary><p>${esc(u.aufgabe)}</p></details>`:''}<div class="row-btns">${b}</div></div>`}).join('')}<p class="hint">Fester Betrag pro Auftrag, brutto. Ob du annimmst, entscheidest du selbst. Abgerechnet wird im Monat, in dem ${esc(firm().chef)} die Arbeit abnimmt.</p></section>`}
function umsListe(){const l=umsMeine().filter(u=>u.status!=='abgelehnt').sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));if(!l.length)return '';
 return `<section class="card" style="margin-top:14px"><h2>Deine Umsetzungen</h2>${l.map(u=>`<div class="mini"><div><b>${esc(u.betrieb)}</b><small>${pill(UMS_ST[u.status]||u.status,UMS_PC[u.status]||'')}${u.abgenommenAm?' '+esc(fdate(u.abgenommenAm)):''}</small></div><b style="white-space:nowrap">${chf(u.betrag)}</b></div>`).join('')}</section>`}
function umsCheck(alt,neu){if(!S.umsOk||S.admin)return;Object.keys(neu).forEach(id=>{const u=neu[id],a=alt[id];if(u.uid!==S.me)return;
 if(u.status==='angeboten'&&(!a||a.status!=='angeboten'))gameFx({kind:'start',t:'Neuer Umsetzungsauftrag',s:(u.betrieb||'')+' · '+chf(u.betrag),toast:'Neuer Umsetzungsauftrag: «'+(u.betrieb||'')+'»',ms:3200});
 else if(u.status==='abgenommen'&&a&&a.status!=='abgenommen')gameFx({kind:'cash',t:'Umsetzung abgenommen',s:u.betrieb||'',cash:+u.betrag||0,toast:'Abgenommen! «'+(u.betrieb||'')+'» · '+chf(u.betrag),ms:3600})})}
function openUmsMa(u,art){const fertig=art==='fertig';
 openSheet({title:fertig?'Zur Abnahme abgeben':'Umsetzung zurückgeben',submit:fertig?'Abgeben':'Zurückgeben',body:`<p class="shsub">${esc(u.betrieb)} · ${chf(u.betrag)}</p><p class="meta">${fertig?'Ist alles nach der Aufgabe erledigt? '+esc(firm().chef)+' prüft die Arbeit und nimmt sie ab. Kleine Korrekturen gehören noch dazu.':'Du gibst den Auftrag zurück. Was schon fertig ist und weiterverwendet werden kann, wird anteilig bezahlt – sprich das mit '+esc(firm().chef)+' ab.'}</p><label class="f"><span>Notiz an ${esc(firm().chef)}</span><textarea name="n" id="um_n" maxlength="500" placeholder="${fertig?'z. B. Link zur Vorschau, offene Fragen':'z. B. warum, was schon fertig ist'}"></textarea></label>`,
  onSubmit:async f=>{const n=f.elements.n.value.trim().slice(0,500);await db.doc('umsetzung/'+u.id).update({status:fertig?'abgegeben':'zurueck',...(fertig?{abgegebenAm:now()}:{}),maNotiz:n,updatedAt:now()});
   await log('ums',fertig?`hat «${u.betrieb}» zur Abnahme abgegeben`:`hat die Umsetzung «${u.betrieb}» zurückgegeben`);toast(fertig?'Abgegeben. '+firm().chef+' prüft die Arbeit.':'Zurückgegeben.')}})}
async function umsAct(k,id,a){const u=umsOf(id);if(!u){toast('Nicht gefunden.');return true}
 if(['umsja','umsnein','umsfertig','umsrueck'].includes(k)){if(u.uid!==S.me)return true;
  if(k==='umsja'){if(startNoetig()){toast('Bevor du Aufträge annimmst: zuerst das Start-Training.');go('start');return true}if(!hatRolle('web')){toast('Dafür brauchst du die bestätigte Rolle «Webdesign und Umsetzung».');go('rollen');return true}if(!teamOffen()){toast('Die Aufträge sind noch nicht freigeschaltet.');return true}
   a.disabled=true;try{await db.doc('umsetzung/'+id).update({status:'angenommen',antwortAm:now(),updatedAt:now()});await log('ums',`hat die Umsetzung «${u.betrieb}» übernommen`);gameFx({kind:'start',t:'Umsetzung gestartet',s:u.betrieb||'',toast:'Angenommen. Viel Erfolg!'})}finally{a.disabled=false}return true}
  if(k==='umsnein'){a.disabled=true;try{await db.doc('umsetzung/'+id).update({status:'abgelehnt',antwortAm:now(),updatedAt:now()});toast('Abgelehnt. Kein Problem.')}finally{a.disabled=false}return true}
  openUmsMa(u,k==='umsfertig'?'fertig':'rueck');return true}
 if(!S.admin)return true;const l=S.leads.find(x=>x.id===id);
 a.disabled=true;try{
  if(k==='umsweg'){await db.doc('umsetzung/'+id).delete();await logA('ums',`Umsetzung «${u.betrieb}» zurückgezogen`);toast('Angebot zurückgezogen.')}
  else if(k==='umszurueck'){await db.doc('umsetzung/'+id).update({status:'zurueck',updatedAt:now()});await logA('ums',`Umsetzung «${u.betrieb}» zurückgenommen`);toast('Zurückgenommen. Bereits Erledigtes anteilig bezahlen (Reglement Ziffer 10).')}
  else if(k==='umsok'){await db.doc('umsetzung/'+id).update({status:'abgenommen',abgenommenAm:today(),updatedAt:now()});await logA('ums',`Umsetzung «${u.betrieb}» abgenommen (${chf(u.betrag)} für ${who(u.uid)})`);await log('ums',`hat die Arbeit von ${who(u.uid)} für «${u.betrieb}» abgenommen`);toast('Abgenommen. Kommt in die Abrechnung von '+mlabel(mkey(new Date()))+'.')}
  else if(k==='umsnach'){await db.doc('umsetzung/'+id).update({status:'angenommen',updatedAt:now()});await logA('ums',`Umsetzung «${u.betrieb}» zum Nachbessern zurück`);toast('Zurück zum Nachbessern. Sag '+who(u.uid)+', was fehlt.')}
  else if(k==='umsundo'){if(S.pay[String(u.abgenommenAm||'').slice(0,7)+'_'+u.uid]){toast('Schon ausbezahlt – zuerst die Auszahlung rückgängig machen.');return true}await db.doc('umsetzung/'+id).update({status:'abgegeben',abgenommenAm:null,updatedAt:now()});await logA('ums',`Abnahme «${u.betrieb}» rückgängig`);toast('Abnahme rückgängig.')}
 }finally{a.disabled=false}
 if(l&&sheet)setTimeout(()=>openUms(l),50);return true}

/* ---------- Rollen: Akquise am Telefon oder Webdesign – jede Person wählt, der Admin bestätigt ---------- */
const ROLLEN=[{k:'akquise',t:'Akquise am Telefon',kurz:'Akquise',icon:'phone'},{k:'web',t:'Webdesign und Umsetzung',kurz:'Webdesign',icon:'office'}];
const rolleDoc=uid=>(S.rollen||{})[uid]||{};
const rolleStatus=(k,uid)=>{const d=rolleDoc(uid);return (d.aktiv||[]).includes(k)?'aktiv':(d.antrag||[]).includes(k)?'beantragt':''};
const hatRolle=(k,uid=S.me)=>(uid===S.me&&S.admin)||rolleStatus(k,uid)==='aktiv';
const rolleName=k=>(ROLLEN.find(r=>r.k===k)||{}).t||k;
const rollenOffen=()=>(S.members||[]).filter(m=>m.status==='active'&&m.role!=='admin').map(m=>({m,d:rolleDoc(m.id)})).filter(x=>(x.d.antrag||[]).some(k=>!(x.d.aktiv||[]).includes(k)));
const rollenPills=uid=>ROLLEN.map(r=>{const s=rolleStatus(r.k,uid);return s?pill(r.kurz+(s==='beantragt'?' (offen)':''),s==='aktiv'?'won':'open'):''}).filter(Boolean).join(' ');
function rollenText(k){const c=pv(),f=firm(),r=raenge(),s=r.map(x=>x.satz),bo=r.filter(x=>x.bonus>0);
 if(k==='akquise')return{was:['Betriebe aus der Auftragsliste anrufen und das Angebot kurz vorstellen.',`Interesse, Infos-Wunsch oder Abschluss in der App melden – ${f.chef} übernimmt ab da.`,'Rückrufe im Kalender eintragen und das Ergebnis gleich nach dem Anruf festhalten.'],
  braucht:['Start-Training abgeschlossen.','Eigenes Handy und ein ruhiger Ort zum Telefonieren.','Freundlich und klar sprechen – Hochdeutsch oder Schweizerdeutsch.','Regeln und Gesprächshilfe einhalten: kein Druck, Nummern mit Stern nie anrufen.'],
  perks:[`${c.erster} % auf deinen allerersten Abschluss.`,`Danach ${Math.min(...s)}–${Math.max(...s)} % je nach Rang${bo.length?' – '+bo.map(x=>x.bonus+' % auf den ersten Abschluss als '+x.name).join(', '):''}.`,`${c.aboAnteil} % auf Abos${c.aboMonate?' (bis '+c.aboMonate+' Monate)':''}.`,'Punkte, Ränge, Abzeichen und Live-Board.','Du entscheidest selbst, wann und wie viel du anrufst.']};
 return{was:['Websites, Google-Profile oder Flyer für gewonnene Kunden bauen – nach Entwurf und Vorgaben.','Korrekturen des Kunden im Rahmen der Offerte einarbeiten.','Die fertige Arbeit in der App zur Abnahme abgeben.'],
  braucht:['Start-Training abgeschlossen.','Eigener Computer.','Erfahrung mit einem Website-Baukasten (z. B. WordPress oder Wix) oder mit HTML und CSS – zeig 1–2 Beispiele.','Sorgfältig arbeiten und Termine einhalten.',`Nur Bilder, Texte und Schriften verwenden, an denen der Kunde oder ${f.name} die Rechte hat. Zugangsdaten bleiben vertraulich.`],
  perks:[`${c.umsetz} % der Basis pro Auftrag – nie weniger als die Provision der Person, die den Auftrag geholt hat.`,'Betrag, Aufgabe und Termin siehst du, bevor du annimmst.','Du entscheidest frei, welche Aufträge du übernimmst.','Echte Projekte für dein Portfolio (wenn der Kunde einverstanden ist).']}}
function rolleKarte(r,uid,wahl){const x=rollenText(r.k),s=rolleStatus(r.k,uid),li=l=>`<ul class="rli">${l.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 return `<section class="card rolk${s==='aktiv'?' on':''}"><div class="ch"><h2><span class="rolic">${ic(r.icon)}</span>${esc(r.t)}</h2>${s==='aktiv'?pill('Bestätigt','won'):s==='beantragt'?pill('Wartet auf Bestätigung','open'):''}</div>
  <h3>Was du machst</h3>${li(x.was)}<h3>Das brauchst du</h3>${li(x.braucht)}<h3>Das bekommst du</h3>${li(x.perks)}
  ${wahl?`<label class="check rolck"><input type="checkbox" name="rolle" value="${r.k}"${s?' checked':''}><span>Diese Rolle möchte ich${s==='aktiv'?' (abwählen = Rolle abgeben)':''}</span></label>`:''}</section>`}
function rollenBanner(){if(S.admin){const n=rollenOffen().length;return n?banner(n+(n>1?' Rollen-Anfragen warten':' Rollen-Anfrage wartet')+' auf deine Bestätigung.','Ansehen','go:rollen'):''}
 if(!S.rollenOk)return '';const d=rolleDoc(S.me),a=d.aktiv||[],w=(d.antrag||[]).filter(k=>!a.includes(k));
 if(!a.length&&!w.length)return `<div class="praes off"><span class="dot"></span><div class="pt"><b>Wähle deine Rolle</b><small>Akquise am Telefon, Webdesign – oder beides. ${esc(firm().chef)} bestätigt deine Wahl.</small></div><button type="button" class="btn sm" data-go="rollen">Rolle wählen</button></div>`;
 if(w.length)return `<div class="praes off"><span class="dot"></span><div class="pt"><b>Rolle beantragt</b><small>${esc(w.map(rolleName).join(' und '))} – wartet auf die Bestätigung von ${esc(firm().chef)}.</small></div></div>`;
 return ''}
function rolleHinweis(k){return `<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Rolle «${esc(rolleName(k))}» nötig</h2>${rolleStatus(k,S.me)==='beantragt'?pill('Beantragt','open'):''}</div><p class="meta">${rolleStatus(k,S.me)==='beantragt'?'Du hast die Rolle beantragt. Sobald '+esc(firm().chef)+' sie bestätigt, geht es los.':'Wähle die Rolle zuerst unter «Rollen». '+esc(firm().chef)+' bestätigt sie.'}</p><div class="row-btns"><button type="button" class="btn sec" data-go="rollen">Zu den Rollen</button></div></section>`}
function vRollen(){const f=firm();let h=backTo();
 if(!S.admin){const d=rolleDoc(S.me);
  h+=`<div class="ph"><div><h1>Deine Rolle</h1><p>Wähle, was du machen willst – eine Rolle oder beide. ${esc(f.chef)} bestätigt deine Wahl. Du kannst sie später ändern.</p></div></div><form id="rolf" novalidate>${ROLLEN.map(r=>rolleKarte(r,S.me,true)).join('')}
  <section class="card"><label class="f"><span>Erfahrung und Beispiele (freiwillig)</span><textarea name="notiz" id="rol_n" maxlength="500" placeholder="z. B. Link zu einer Website, die du gebaut hast, oder wo du schon telefoniert hast">${esc(d.notiz||'')}</textarea></label><div class="row-btns"><button type="button" class="btn" data-act="rollensave">Wahl senden</button></div></section></form>`;
  return h}
 const offen=rollenOffen(),act=(S.members||[]).filter(m=>m.status==='active'&&m.role!=='admin').sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
 h+=`<div class="ph"><div><h1>Rollen</h1><p>Wer was macht. Das Team wählt selbst, du bestätigst. Anrufe gibt es nur mit «Akquise», Umsetzungen nur mit «Webdesign».</p></div></div>`;
 h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Anfragen</h2>${offen.length?pill(offen.length+' offen','new'):''}</div>${offen.length?offen.map(({m,d})=>`<div class="rolreq"><div class="mini"><div><b>${esc(m.name||'')}</b><small>${esc(ago(d.antragAm||d.updatedAt))}</small></div></div>${d.notiz?`<p class="meta" style="white-space:pre-wrap">${esc(d.notiz)}</p>`:''}${(d.antrag||[]).filter(k=>!(d.aktiv||[]).includes(k)).map(k=>`<div class="mini"><div><b>${esc(rolleName(k))}</b></div><div class="row-btns"><button type="button" class="btn sm" data-act="rolleok" data-id="${esc(m.id)}|${k}">Bestätigen</button><button type="button" class="btn sec sm danger" data-act="rollenein" data-id="${esc(m.id)}|${k}">Ablehnen</button></div></div>`).join('')}</div>`).join(''):`<p class="meta">Keine offenen Anfragen.</p>`}</section>`;
 h+=`<section class="card" style="margin-bottom:14px"><h2 style="margin-bottom:6px">Team</h2>${act.length?act.map(m=>`<div class="mini wrapm"><div><b>${esc(m.name||'')}</b><small>${rollenPills(m.id)||'Noch keine Rolle gewählt'}</small></div><div class="row-btns">${ROLLEN.map(r=>{const s=rolleStatus(r.k,m.id);return s==='aktiv'?`<button type="button" class="btn ghost sm" data-act="rolleaus" data-id="${esc(m.id)}|${r.k}">${esc(r.kurz)} entfernen</button>`:`<button type="button" class="btn sec sm" data-act="rolleok" data-id="${esc(m.id)}|${r.k}">${esc(r.kurz)} geben</button>`}).join('')}</div></div>`).join(''):`<p class="meta">Noch niemand freigegeben.</p>`}</section>`;
 h+=`<h2 style="margin:6px 0 10px">So sehen die Rollen für das Team aus</h2>`+ROLLEN.map(r=>rolleKarte(r,'',false)).join('');
 return h}
async function rollenAct(k,id,a){
 if(k==='rollensave'){if(S.admin)return true;const f=$('#rolf');if(!f)return true;const w=[...f.querySelectorAll('input[name=rolle]:checked')].map(x=>x.value).filter(x=>ROLLEN.some(r=>r.k===x)),d=rolleDoc(S.me),n=String(($('#rol_n')||{}).value||'').trim().slice(0,500);
  if(!w.length){toast('Bitte mindestens eine Rolle wählen.');return true}
  const neu=w.filter(x=>!(d.aktiv||[]).includes(x));a.disabled=true;
  try{await db.doc('rollen/'+S.me).set({uid:S.me,antrag:w,aktiv:(d.aktiv||[]).filter(x=>w.includes(x)),notiz:n,antragAm:now(),updatedAt:now()},{merge:true});
   if(neu.length)await log('rolle',`möchte die Rolle ${neu.map(x=>'«'+rolleName(x)+'»').join(' und ')} übernehmen`);
   toast(neu.length?'Gesendet. '+firm().chef+' bestätigt deine Rolle.':'Gespeichert.')}finally{a.disabled=false}return true}
 if(!S.admin)return true;const [uid,r]=String(id||'').split('|'),m=(S.members||[]).find(x=>x.id===uid);if(!m||!ROLLEN.some(x=>x.k===r))return true;
 const d=rolleDoc(uid),an=new Set(d.antrag||[]),ak=new Set(d.aktiv||[]);a.disabled=true;
 try{if(k==='rolleok'){an.add(r);ak.add(r);await db.doc('rollen/'+uid).set({uid,antrag:[...an],aktiv:[...ak],bestaetigtAm:now(),updatedAt:now()},{merge:true});await logA('rolle',`Rolle «${rolleName(r)}» für ${m.name} bestätigt`);await log('rolle',`hat ${m.name} die Rolle «${rolleName(r)}» gegeben`);toast('Bestätigt.')}
  else if(k==='rollenein'||k==='rolleaus'){an.delete(r);ak.delete(r);await db.doc('rollen/'+uid).set({uid,antrag:[...an],aktiv:[...ak],updatedAt:now()},{merge:true});await logA('rolle',`Rolle «${rolleName(r)}» für ${m.name} ${k==='rollenein'?'abgelehnt':'entfernt'}`);toast(k==='rollenein'?'Abgelehnt.':'Entfernt.')}}finally{a.disabled=false}return true}
function rolleCheck(alt,neu){if(!S.rollenOk||S.admin)return;const a=(alt[S.me]||{}).aktiv||[],b=(neu[S.me]||{}).aktiv||[];b.filter(k=>!a.includes(k)).slice(0,1).forEach(k=>gameFx({kind:'rang',t:'Rolle bestätigt',s:rolleName(k),toast:'Deine Rolle «'+rolleName(k)+'» ist bestätigt.',ms:3200}))}

/* ---------- Übungsmodus: ganzer Ablauf mit einem erfundenen Betrieb, nichts wird gespeichert ---------- */
const UEB_JOB={id:'uebung',betrieb:'Coiffeur Muster (Übung)',ort:'9500 Wil',branche:'Coiffeur',telefon:'071 000 00 00',angebot:'Neue Website: Business 890.– · Gratis-Entwurf in 24 Std.',argument:'Kundinnen buchen lieber online und wollen vorher Bilder sehen.',status:'offen'};
const UEB_FB={interesse:'Stark! Im echten Ablauf meldest du den Kunden jetzt unter «Melden» – das zeigen wir gleich.',infos:'Infos verschickt nur '+'{chef}'+'. Du trägst es ein, und er schickt die Unterlagen.',rueckruf:'Die App erinnert dich vor dem Rückruf – ohne Google- oder Outlook-Konto.',spaeter:'Der Auftrag bleibt bei dir. Die App erinnert dich zur gewählten Zeit.',nicht:'Nach 3 Versuchen schliesst du mit «Nicht erreicht» ab.',kein:'Freundlich danken. Der Betrieb kommt auf die Sperrliste und wird nie mehr angerufen.',werbung:'Der Betrieb wird gesperrt – niemand ruft dort mehr an.',falsch:'Der Auftrag wird abgeschlossen, '+'{chef}'+' prüft die Nummer.'};
const uebS=()=>S.ueb||(S.ueb={schritt:0,erg:'',meld:null});
function vUebung(){const u=uebS(),c=pv(),f=firm(),chefFill=s=>s.replace(/\{chef\}/g,f.chef),j=UEB_JOB,erst=rechne(890,0,c.erster).du,web=u.erg==='interesse'||u.erg==='infos';
 let h=`<button class="back" data-go="${S.admin?'mehr':'heute'}">${ic('left')}${S.admin?'Mehr':'Heute'}</button><div class="ph"><div><h1>Übungsrunde</h1><p>Spiel einen Auftrag einmal ganz durch – mit einem erfundenen Betrieb. Nichts wird gespeichert, nichts zählt für Punkte oder Provision.</p></div></div>`;
 const st=['Auftrag annehmen','Gesprächshilfe lesen','Ergebnis eintragen','Kunde melden','Fertig'];
 h+=`<div class="sprog"><i style="width:${Math.round(Math.min(u.schritt,4)/4*100)}%"></i></div><p class="hint" style="margin:6px 0 12px">Schritt ${Math.min(u.schritt+1,5)} von 5: ${esc(st[Math.min(u.schritt,4)])}</p>`;
 if(u.schritt===0)h+=`<article class="card"><div class="ch"><h2>${esc(j.betrieb)}</h2>${pill('Offen','open')}</div><p class="meta">${esc(j.branche)} · ${esc(j.ort)}</p><p class="meta" style="font-size:20px;font-weight:700">${esc(j.telefon)}</p><p class="meta"><b>Anbieten:</b> ${esc(j.angebot)}</p><p class="hint">Im echten Auftrag siehst du hier die Nummer, das Angebot und das Argument. Du nimmst höchstens 10 Aufträge gleichzeitig.</p><div class="row-btns"><button type="button" class="btn amber" data-act="uebnext">Auftrag annehmen</button></div></article>`;
 else if(u.schritt===1)h+=`<article class="card"><div class="ch"><h2>Gesprächshilfe</h2>${pill('Bei dir','mine')}</div><p class="hint">So ist ein Gespräch aufgebaut. Tipp auf einen Einwand, um die Antwort zu sehen.</p><div class="talk">${talkHTML(j)}</div><div class="row-btns"><button type="button" class="btn" data-act="uebnext">Angerufen – Ergebnis eintragen</button></div></article>`;
 else if(u.schritt===2)h+=`<form id="uebf" class="card" novalidate><h2>Was ist beim Anruf passiert?</h2><p class="hint">Wähl ein Ergebnis – du bekommst eine Rückmeldung, was im echten Ablauf passiert.</p><div class="opts">${RES.map(([k,t,s])=>`<label class="opt"><input type="radio" name="r" value="${k}"${u.erg===k?' checked':''}><span><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span></label>`).join('')}</div>${u.erg?`<div class="banner ok" style="margin-top:12px"><p>${esc(chefFill(UEB_FB[u.erg]||''))}</p></div>`:''}<div class="row-btns" style="margin-top:12px"><button type="button" class="btn sec" data-act="uebcheck">Rückmeldung zeigen</button>${u.erg?`<button type="button" class="btn" data-act="uebnext">${web?'Weiter: Kunde melden':'Weiter'}</button>`:''}</div></form>`;
 else if(u.schritt===3)h+=web?`<form id="uebm" class="card" novalidate><h2>Kunde melden</h2><p class="hint">Im echten Ablauf öffnet sich dieses Formular nach «Interesse». ${esc(f.chef)} übernimmt ab da.</p><label class="f"><span>Was ist es?</span><select name="a"><option>Interesse</option><option>Infos per Mail</option><option>Abschluss</option></select></label><label class="f"><span>Paket</span><select name="p">${Object.entries(PAKET).map(([k,p])=>`<option value="${esc(k)}"${k==='Business'?' selected':''}>${esc(k)} · ${chf(p)}</option>`).join('')}</select></label><label class="f"><span>Ansprechperson</span><input name="k" value="Frau Muster" autocomplete="off"></label><div class="row-btns"><button type="button" class="btn" data-act="uebmeld">Melden (Übung)</button></div></form>`
  :`<article class="card"><h2>Kein Kunde zu melden</h2><p class="meta">Bei diesem Ergebnis gibt es nichts zu melden. Probier die Runde nochmals mit «Interesse», um auch das Melden zu üben.</p><div class="row-btns"><button type="button" class="btn" data-act="uebnext">Weiter</button></div></article>`;
 else{const m=u.meld,p=m?PAKET[m.p]||890:890,x=rechne(p,0,c.erster),r0=raenge()[0];
  h+=`<article class="card"><div class="ch"><h2>Geschafft!</h2>${pill('Übung','won')}</div><p class="meta">So hätte es im echten Ablauf gezählt:</p><ul class="rli"><li>Anruf eingetragen: <b>+${PUNKTE.anrufe} Punkt</b></li>${m?`<li>Kunde gemeldet: <b>+${PUNKTE.meldungen} Punkte</b></li><li>Wird daraus ein Abschluss (${esc(m.p)} ${chf(p)}): <b>+${PUNKTE.gewonnen} Punkte</b> und als allererster Abschluss <b>${chf(x.du)}</b> Provision (${c.erster} %), danach als ${esc(r0.name)} ${chf(rechne(p,0,r0.satz).du)} (${r0.satz} %).</li>`:''}</ul>
  <div class="row-btns"><button type="button" class="btn sec" data-act="uebreset">Nochmals üben</button>${startNoetig()?`<button type="button" class="btn" data-go="start">Zum Start-Training</button>`:`<button type="button" class="btn" data-go="auftraege">Zu den echten Aufträgen</button>`}</div></article>`;
  try{LS.set('uebDone',1)}catch(e){}}
 return h}
function uebAct(k,a){const u=uebS();
 if(k==='uebnext'){u.schritt=Math.min(4,u.schritt+1);if(u.schritt===2&&!u.erg)u.erg='';render();window.scrollTo(0,0);return true}
 if(k==='uebcheck'){const f=$('#uebf'),v=f&&f.elements.r.value;if(!v){toast('Bitte ein Ergebnis wählen.');return true}u.erg=v;render();return true}
 if(k==='uebmeld'){const f=$('#uebm');u.meld={a:f.elements.a.value,p:f.elements.p.value,k:f.elements.k.value};u.schritt=4;render();window.scrollTo(0,0);return true}
 if(k==='uebreset'){S.ueb={schritt:0,erg:'',meld:null};render();window.scrollTo(0,0);return true}
 return false}
function uebKarte(){if(S.admin||LS.get('uebDone',0))return '';return `<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Übungsrunde</h2>${pill('neu','new')}</div><p class="meta">Spiel einen Auftrag einmal ganz durch – mit einem erfundenen Betrieb. Nichts wird gespeichert.</p><div class="row-btns"><button type="button" class="btn sec" data-go="uebung">Übung starten</button></div></section>`}

/* ---------- Team-Fortschritt: wer hat was erledigt, Erinnerung an alle mit Offenem ---------- */
function startSchritteVon(uid){const c=S.consent[uid]||{};return[{k:'regeln',ok:!S.rules||(c.version||0)>=rulesV()},{k:'recht',ok:rechtOk(uid)},{k:'quiz',ok:!!(c.quiz&&c.quiz.ok)}]}
function offenVon(m){const o=[],d=rolleDoc(m.id),a=d.aktiv||[],w=(d.antrag||[]).filter(k=>!a.includes(k));
 if(!a.length&&!w.length)o.push('Rolle wählen (Mehr → Rollen)');
 if(!startDone(m.id)){const s=startSchritteVon(m.id),n=s.filter(x=>x.ok).length;o.push(`Start-Training (${n} von ${s.length})`)}
 else{if(S.rules&&!((S.consent[m.id]||{}).version>=rulesV()))o.push('Neue Regeln bestätigen');if(!rechtOk(m.id))o.push('Neue Verträge bestätigen')}
 return o}
function fortschrittKarte(){if(!S.admin)return '';const act=(S.members||[]).filter(m=>m.status==='active'&&m.role!=='admin').sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));if(!act.length)return '';
 const ck=ok=>ok?`<span class="fsok">${ic('check')}</span>`:'<span class="fsno">–</span>',mitOffen=act.filter(m=>offenVon(m).length);
 return `<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Team-Fortschritt</h2>${mitOffen.length?pill(mitOffen.length+' mit Offenem','open'):pill('alle bereit','won')}</div><div class="scroll"><table class="stack fstab"><thead><tr><th>Person</th><th>Rolle</th><th>Start-Training</th><th>Regeln</th><th>Verträge</th><th>Unterschrieben</th></tr></thead><tbody>${act.map(m=>{const s=startSchritteVon(m.id),n=s.filter(x=>x.ok).length,c=S.consent[m.id]||{};
  return `<tr><td class="nm" data-l="Person">${esc(m.name||'')}</td><td data-l="Rolle">${rollenPills(m.id)||'<span class="fsno">–</span>'}</td><td data-l="Start-Training">${startDone(m.id)?ck(true):`${n} von ${s.length}`}</td><td data-l="Regeln">${ck(!S.rules||(c.version||0)>=rulesV())}</td><td data-l="Verträge">${ck(rechtOk(m.id))}</td><td data-l="Unterschrieben">${m.vertragAm?esc(fdate(m.vertragAm)):'<span class="fsno">–</span>'}</td></tr>`}).join('')}</tbody></table></div>
 <div class="row-btns" style="margin-top:10px"><button type="button" class="btn sec" data-act="erinnern"${mitOffen.length?'':' disabled'}>Erinnerung an ${mitOffen.length} ${mitOffen.length===1?'Person':'Personen'} schicken</button></div><p class="hint">Jede Person bekommt nur ihre eigenen offenen Punkte – auf «Heute» und als Mitteilung aufs Handy, wenn sie Mitteilungen für News eingeschaltet hat.</p></section>`}
async function erinnern(a){if(!S.admin)return;const act=(S.members||[]).filter(m=>m.status==='active'&&m.role!=='admin'),l=act.map(m=>({m,o:offenVon(m)})).filter(x=>x.o.length);if(!l.length){toast('Alle sind bereit.');return}
 if(!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent='Wirklich schicken? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return}
 a.disabled=true;try{for(const x of l)await db.collection('hinweise').add({an:[x.m.id],titel:'Erinnerung von '+firm().chef,text:'Noch offen für dich: '+x.o.join(' · '),by:S.me,createdAt:now()});await logA('erinnern',`Erinnerung an ${l.length} Personen geschickt`);toast('Erinnerung an '+l.length+(l.length===1?' Person':' Personen')+' geschickt.')}finally{a.disabled=false}}
function hinweisBanner(){if(S.admin)return '';const weg=LS.get('hinweisWeg',[])||[],l=Object.values(S.hinweise||{}).filter(h=>!weg.includes(h.id)).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));if(!l.length)return '';const h=l[0];
 return `<div class="banner warn hinw"><p><b>${esc(h.titel||'Erinnerung')}</b><br>${esc(h.text||'')}</p><button type="button" class="btn sm sec" data-act="hinweisweg" data-id="${esc(h.id)}">Erledigt</button></div>`}

/* ---------- Kundenprojekte: Status, Checkliste, Links und Notizen pro gewonnenem Kunden ---------- */
const PROJ_ST=[['entwurf','Entwurf'],['korrektur','Korrektur'],['abnahme','Abnahme'],['live','Live']];
const PROJ_CL=['Inhalte vom Kunden erhalten (Texte, Bilder, Logo)','Domain und Hosting bereit','Erster Entwurf erstellt','Entwurf an den Kunden geschickt','Korrekturen eingearbeitet','Impressum und Datenschutz drin','Auf dem Handy geprüft','Google-Profil verknüpft','Website live geschaltet','Übergabe und Abo gestartet'];
const projOf=id=>(S.projekte||{})[id]||null;
function projDarf(id){if(S.admin)return true;const u=umsOf(id);return !!u&&u.uid===S.me&&['angenommen','abgegeben','abgenommen'].includes(u.status)}
function projListe(){return Object.values(S.projekte||{}).filter(p=>p.id&&projDarf(p.id))}
function vProjekt(){const id=S.projId,l=S.leads.find(x=>x.id===id),p=projOf(id)||{},u=umsOf(id),b=l?bewOf(l):{};
 if(!id||!projDarf(id))return `<button class="back" data-go="${S.admin?'melden':'heute'}">${ic('left')}Zurück</button>`+empty('Dieses Projekt siehst du nicht.');
 const betrieb=(l&&l.betrieb)||(u&&u.betrieb)||p.betrieb||'Projekt',st=p.status||'entwurf',si=PROJ_ST.findIndex(x=>x[0]===st),cl=Array.isArray(p.checkliste)&&p.checkliste.length?p.checkliste:PROJ_CL.map(t=>({t,ok:false})),done=cl.filter(x=>x.ok).length;
 let h=`<button class="back" data-go="${S.admin?'melden':'heute'}">${ic('left')}${S.admin?'Melden':'Heute'}</button><div class="ph"><div><h1>${esc(betrieb)}</h1><p>${esc([l&&l.paket&&('Paket '+l.paket),l&&l.abo&&('Abo '+l.abo),u&&('Webdesign: '+who(u.uid))].filter(Boolean).join(' · ')||'Kundenprojekt')}</p></div></div>`;
 h+=`<section class="card" style="margin-bottom:14px"><h2>Status</h2><div class="pstep">${PROJ_ST.map(([k,t],i)=>`<button type="button" class="${i<si?'ok':i===si?'cur':''}" data-act="projst" data-id="${k}">${i<si?ic('check'):''}${esc(t)}</button>`).join('')}</div>${p.updatedAt?`<p class="hint">Zuletzt geändert ${esc(ago(p.updatedAt))}${p.by?' von '+esc(who(p.by)):''}.</p>`:''}</section>`;
 h+=`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Checkliste</h2>${pill(done+' von '+cl.length,done===cl.length?'won':'open')}</div><div class="pcl">${cl.map((x,i)=>`<label class="check"><input type="checkbox" data-act="projcl" data-id="${i}"${x.ok?' checked':''}><span>${esc(x.t)}</span></label>`).join('')}</div></section>`;
 h+=`<section class="card" style="margin-bottom:14px"><h2>Links</h2>${(p.links||[]).length?(p.links||[]).map((x,i)=>`<div class="mini"><div><b>${esc(x.t)}</b><small>${esc(x.url)}</small></div><div class="row-btns"><a class="btn sec sm" href="${esc(x.url)}" target="_blank" rel="noopener">Öffnen</a><button type="button" class="lnk danger" data-act="projlinkdel" data-id="${i}">Entfernen</button></div></div>`).join(''):'<p class="meta">Noch keine Links – z. B. Entwurf, Vorschau oder Ordner mit Bildern.</p>'}
  <div class="f2" style="margin-top:10px"><label class="f"><span>Titel</span><input id="pl_t" maxlength="60" placeholder="z. B. Vorschau"></label><label class="f"><span>Link (https://…)</span><input id="pl_u" type="url" maxlength="300" placeholder="https://"></label></div><div class="row-btns"><button type="button" class="btn sec sm" data-act="projlink">Link hinzufügen</button></div></section>`;
 h+=`<section class="card"><h2>Notizen</h2><label class="f"><span>Für dich und ${esc(S.admin?(u?who(u.uid):'wer baut'):firm().chef)}</span><textarea id="pn_t" data-keep maxlength="3000" placeholder="Wünsche des Kunden, Farben, offene Fragen …" style="min-height:140px">${esc(p.notiz||'')}</textarea></label><div class="row-btns"><button type="button" class="btn sec sm" data-act="projnotiz">Notiz speichern</button></div><p class="hint">Passwörter und Zugangsdaten nie hier speichern – die gibt dir ${esc(firm().chef)} direkt.</p></section>`;
 return h}
async function projSave(patch){const id=S.projId,l=S.leads.find(x=>x.id===id),u=umsOf(id),p=projOf(id);
 const base={uid:(u&&u.uid)||(p&&p.uid)||'',betrieb:(l&&l.betrieb)||(u&&u.betrieb)||(p&&p.betrieb)||'',updatedAt:now(),by:S.me};
 if(!p&&!S.admin){toast(firm().chef+' muss das Projekt zuerst öffnen.');return}
 await db.doc('projekte/'+id).set({...(p?{}:{status:'entwurf',checkliste:PROJ_CL.map(t=>({t,ok:false})),links:[],notiz:'',createdAt:now()}),...base,...patch},{merge:true})}
async function projAct(k,id,a){if(!projDarf(S.projId))return true;const p=projOf(S.projId)||{},cl=Array.isArray(p.checkliste)&&p.checkliste.length?p.checkliste.map(x=>({...x})):PROJ_CL.map(t=>({t,ok:false}));
 if(k==='projst'){if(!PROJ_ST.some(x=>x[0]===id))return true;await projSave({status:id});if(id==='live')await log('projekt',`Website «${(S.leads.find(x=>x.id===S.projId)||{}).betrieb||(p.betrieb||'')}» ist live`);toast('Status: '+PROJ_ST.find(x=>x[0]===id)[1]);return true}
 if(k==='projlink'){const t=($('#pl_t')||{}).value||'',u=String(($('#pl_u')||{}).value||'').trim();if(!/^https:\/\/[^\s]+$/.test(u)){toast('Bitte einen Link mit https:// angeben.');return true}const links=[...(p.links||[]),{t:t.trim().slice(0,60)||'Link',url:u.slice(0,300)}].slice(0,20);await projSave({links});toast('Link gespeichert.');return true}
 if(k==='projlinkdel'){const links=(p.links||[]).filter((x,i)=>String(i)!==String(id));await projSave({links});return true}
 if(k==='projnotiz'){await projSave({notiz:String(($('#pn_t')||{}).value||'').slice(0,3000)});toast('Notiz gespeichert.');return true}
 if(k==='projcl'){const i=+id;if(cl[i]){cl[i].ok=!!a.checked;await projSave({checkliste:cl})}return true}
 return true}
function projOeffnen(id){S.projId=id;go('projekt')}

/* ---------- Team-Ziel: ein Monatsziel fürs ganze Team ---------- */
const ZIEL_ART={abschluesse:['Abschlüsse','Abschluss','Abschlüssen'],meldungen:['Meldungen','Meldung','Meldungen'],anrufe:['Anrufe','Anruf','Anrufen']};
const thuMonth=wk=>{const m=/^(\d{4})-W(\d{2})$/.exec(String(wk||''));if(!m)return '';const y=+m[1],w=+m[2],j4=new Date(Date.UTC(y,0,4)),d=(j4.getUTCDay()||7),mon=new Date(j4.getTime()+((w-1)*7-(d-1))*864e5),thu=new Date(mon.getTime()+3*864e5);return thu.getUTCFullYear()+'-'+String(thu.getUTCMonth()+1).padStart(2,'0')};
function zielStand(z){if(!z||!z.monat)return 0;const M=z.monat;
 if(z.art==='meldungen')return S.leads.filter(l=>String(l.createdAt||'').slice(0,7)===M).length;
 if(z.art==='anrufe')return (S.statsAll||[]).filter(s=>thuMonth(s.woche)===M).reduce((n,s)=>n+(+s.anrufe||0),0);
 return S.leads.filter(l=>bewOf(l).status==='gewonnen'&&dealDatum(bewOf(l)).slice(0,7)===M).length}
let zielT=0;function zielSync(){if(!S.admin||!S.teamziel||!S.teamziel.monat||!S.ldOk||!S.bwOk)return;clearTimeout(zielT);zielT=setTimeout(async()=>{const n=zielStand(S.teamziel);if(n===S.teamziel.stand)return;try{await db.doc('config/teamziel').update({stand:n,standAm:now()})}catch(e){console.warn('Team-Ziel',e)}},1500)}
function zielKarte(gross){const z=S.teamziel,M=mkey(new Date());if(!z||!z.monat||z.monat!==M||!(+z.ziel>0))return S.admin&&gross?`<section class="card" style="margin-bottom:14px"><div class="ch"><h2>Team-Ziel</h2></div><p class="meta">Noch kein Ziel für ${esc(mlabel(M))}. Ein gemeinsames Ziel spornt an.</p><div class="row-btns"><button type="button" class="btn sec" data-act="zielset">Ziel setzen</button></div></section>`:'';
 const n=+z.stand||0,ziel=+z.ziel,pc=Math.min(100,Math.round(n/ziel*100)),art=ZIEL_ART[z.art]||ZIEL_ART.abschluesse,ok=n>=ziel;
 return `<section class="card zielk${ok?' ok':''}" style="margin-bottom:14px"><div class="ch"><h2>Team-Ziel ${esc(mlabel(M))}</h2>${ok?pill('erreicht!','won'):pill(n+' von '+ziel,'open')}</div><p class="zbig"><b>${n}</b> von ${ziel} ${esc(ziel===1?art[1]:art[2])}</p><div class="sprog zbar"><i style="width:${pc}%"></i></div>${z.belohnung?`<p class="meta" style="margin-top:8px">Belohnung: <b>${esc(z.belohnung)}</b></p>`:''}${S.admin?`<div class="row-btns"><button type="button" class="btn ghost sm" data-act="zielset">Ändern</button></div>`:''}</section>`}
function openZielSet(){const z=S.teamziel||{},M=mkey(new Date()),cur=z.monat===M;openSheet({title:'Team-Ziel für '+mlabel(M),submit:'Speichern',body:`<p class="shsub">Ein gemeinsames Ziel fürs ganze Team. Alle sehen den Fortschritt auf «Heute».</p>
 <div class="f2"><label class="f"><span>Was zählt?</span><select name="a">${Object.entries(ZIEL_ART).map(([k,v])=>`<option value="${k}"${(cur?z.art:'abschluesse')===k?' selected':''}>${esc(v[0])}</option>`).join('')}</select></label><label class="f"><span>Ziel *</span><input type="number" name="z" id="zs_z" min="1" step="1" required value="${esc(cur?z.ziel:'')}"></label></div>
 <label class="f"><span>Belohnung (optional)</span><input name="b" id="zs_b" maxlength="120" value="${esc(cur?z.belohnung||'':'')}" placeholder="z. B. Pizza-Abend fürs ganze Team"></label>
 <p class="hint">Kostet die Belohnung Geld aus dem Firmen-Fonds, stimmt das Team darüber ab (unter Firmen-Fonds → Ausgabe vorschlagen).</p>`,
 onSubmit:async f=>{const E=f.elements,n=Math.round(+E.z.value);if(!(n>0)){toast('Bitte ein Ziel angeben.');return false}const zz={monat:M,art:E.a.value,ziel:n,belohnung:E.b.value.trim(),by:S.me,updatedAt:now()};zz.stand=zielStand(zz);
  await db.doc('config/teamziel').set(zz);await log('ziel',`Team-Ziel ${mlabel(M)}: ${n} ${(ZIEL_ART[zz.art]||ZIEL_ART.abschluesse)[0]}${zz.belohnung?' – Belohnung: '+zz.belohnung:''}`);toast('Team-Ziel gespeichert.')}})}
let zielAlt=null;function zielCheck(z){if(!z||!z.monat||!(+z.ziel>0)){zielAlt=null;return}const ok=(+z.stand||0)>=+z.ziel,key=z.monat+'_'+z.ziel;if(zielAlt&&zielAlt.key===key&&!zielAlt.ok&&ok)gameFx({kind:'rang',t:'Team-Ziel erreicht!',s:z.belohnung?'Belohnung: '+z.belohnung:'Stark gemacht, Team!',toast:'Team-Ziel erreicht!',ms:3800});zielAlt={key,ok}}

/* ---------- Ideen-Umfrage: das Team schlägt selbst vor, danach Abstimmung ---------- */
Object.assign(S,{ideen:{}});
const IDEEN_MAX=3;
const meineIdeen=id=>(S.ideen[id]||[]).filter(x=>x.by===S.me);
function ideenKandidaten(u){const l=[...(u.optionen||[]).map(t=>({t,by:u.by,start:true})),...(S.ideen[u.id]||[]).slice().sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))).map(x=>({t:String(x.text||''),by:x.by,id:x.id}))];
 const seen=new Set();return l.filter(x=>{const k=x.t.trim().toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})}
function ideenCard(u){const offen=umfOffen(u),alle=S.ideen[u.id]||[],meine=meineIdeen(u.id),k=ideenKandidaten(u);
 let h=`<article class="card umf${offen?'':' zu'}"><div class="ch"><h2>${esc(u.frage)}</h2>${offen?pill('Ideen gesucht','open'):pill(u.abstimmung?'Abstimmung gestartet':'Beendet')}</div>`;
 h+=`<p class="meta">${esc(who(u.by))} · ${esc(ago(u.createdAt))}${u.endet?(offen?' · Ideen bis '+esc(fdate(u.endet)):' · lief bis '+esc(fdate(u.endet))):''} · ${k.length} ${k.length===1?'Idee':'Ideen'}</p>`;
 if(offen)h+=`<p class="hint" style="margin-top:0">Schlag bis zu ${IDEEN_MAX} eigene Ideen vor. Danach stimmt das Team über die besten ab.</p>`;
 h+=k.length?`<div class="idl">${k.map(x=>`<div class="idi"><div><b>${esc(x.t)}</b><small>${esc(x.start?'Startidee von '+vorname(x.by):x.by===S.me?'deine Idee':'von '+vorname(x.by))}</small></div>${offen&&!x.start&&(x.by===S.me||S.admin)?`<button type="button" class="lnk danger" data-act="ideedel" data-id="${esc(u.id)}" data-i="${esc(x.id)}">Entfernen</button>`:''}</div>`).join('')}</div>`:`<p class="meta">Noch keine Ideen – mach den Anfang!</p>`;
 if(offen&&meine.length<IDEEN_MAX)h+=`<div class="idadd"><input id="idee_${esc(u.id)}" data-keep maxlength="40" autocomplete="off" placeholder="Deine Idee (${meine.length+1} von ${IDEEN_MAX})" aria-label="Deine Idee"><button type="button" class="btn" data-act="ideeadd" data-id="${esc(u.id)}">Vorschlagen</button></div>`;
 else if(offen)h+=`<p class="hint">Du hast ${IDEEN_MAX} Ideen eingereicht – danke!</p>`;
 if(offen)h+=`<p class="hint">Alle im Team sehen die Ideen mit Vornamen.</p>`;
 if(S.admin)h+=`<div class="row-btns">${!u.abstimmung&&k.length>=2?`<button type="button" class="btn" data-act="ideenvote" data-id="${esc(u.id)}">Abstimmung starten</button>`:''}${offen?`<button type="button" class="btn sec" data-act="umfclose" data-id="${esc(u.id)}">Sammeln beenden</button>`:`<button type="button" class="btn sec" data-act="umfopen" data-id="${esc(u.id)}">Wieder öffnen</button>`}<button type="button" class="btn sec danger" data-act="umfdel" data-id="${esc(u.id)}">Löschen</button></div>`;
 return h+'</article>'}
const ideenVoteFrage=f=>{const t=String(f||'').split(/\s[–-]\s/)[0].replace(/[?\s]+$/,'').trim();return (t&&t.length<=90?t+' – ':'')+'welche Ideen gefallen dir am besten?'};
function openIdeenVote(u){const k=ideenKandidaten(u);
 openSheet({title:'Abstimmung starten',submit:'Abstimmung starten',body:`<p class="shsub">Wähle 2 bis 8 Ideen. Das Team stimmt darüber ab und bekommt eine Mitteilung.</p><label class="f"><span>Frage *</span><input name="q" id="iv_q" required maxlength="140" autocomplete="off" value="${esc(ideenVoteFrage(u.frage))}"></label>
 <div class="opts">${k.map((x,i)=>`<label class="opt"><input type="checkbox" name="k" value="${i}"${i<8?' checked':''}><span><b>${esc(x.t)}</b> <small class="meta">${esc(x.start?'Startidee':vorname(x.by))}</small></span></label>`).join('')}</div>
 <label class="check" style="margin-top:14px"><input type="checkbox" name="m" id="iv_m" checked><span>Mehrere Antworten erlaubt</span></label><label class="f"><span>Läuft bis (optional)</span><input type="date" name="e" id="iv_e" min="${today()}"></label><p class="hint">Das Ergebnis sieht das Team als Zahlen, du siehst auch, wer was gewählt hat.</p>`,
 onSubmit:async f=>{const E=f.elements,q=E.q.value.trim(),sel=[...f.querySelectorAll('input[name=k]:checked')].map(x=>k[+x.value].t.slice(0,80));
  if(q.length<3){toast('Bitte eine Frage eingeben.');return false}if(sel.length<2||sel.length>8){toast('Bitte 2 bis 8 Ideen wählen.');return false}
  await db.collection('umfragen').add({frage:q,optionen:sel,mehrfach:E.m.checked,ergebnisFuerAlle:true,endet:E.e.value||null,offen:true,by:S.me,createdAt:now(),ausIdeen:u.id});
  await db.doc('umfragen/'+u.id).update({offen:false,beendetAm:now(),abstimmung:true});
  await log('umfrage',`Abstimmung «${q}» gestartet`);toast('Abstimmung gestartet.')}})}
async function ideenAct(k,id,a){const u=S.umfragen.find(x=>x.id===id);if(!u)return true;
 if(k==='ideenvote'){if(S.admin)openIdeenVote(u);return true}
 if(k==='ideeadd'){const inp=document.getElementById('idee_'+id),t=String(inp&&inp.value||'').replace(/\s+/g,' ').trim();
  if(t.length<2){toast('Bitte eine Idee mit mindestens 2 Zeichen.');return true}if(!umfOffen(u)){toast('Das Sammeln ist schon beendet.');return true}
  if(ideenKandidaten(u).some(x=>x.t.trim().toLowerCase()===t.toLowerCase())){toast('Diese Idee gibt es schon.');return true}
  const belegt=new Set(meineIdeen(id).map(x=>x.id)),slot=[1,2,3].map(n=>S.me+'_'+n).find(s=>!belegt.has(s));if(!slot){toast('Du hast schon '+IDEEN_MAX+' Ideen.');return true}
  a.disabled=true;try{await db.doc('umfragen/'+id+'/ideen/'+slot).set({by:S.me,text:t.slice(0,40),at:now()});const el=document.getElementById('idee_'+id);if(el){el.value='';el.defaultValue=''}toast('Danke für deine Idee!')}catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}return true}
 if(k==='ideedel'){if(!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent='Wirklich? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return true}
  a.disabled=true;try{await db.doc('umfragen/'+id+'/ideen/'+a.dataset.i).delete();toast('Entfernt.')}catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}return true}
 return false}

/* ---------- Chat: Team-Chat für alle und Nachrichten zu zweit ---------- */
Object.assign(S,{teamchat:[],tcOk:false,direkt:[],dmMsgs:{},dmSub:null,chatGel:{},chatGelOk:false,chatGelPend:{},chatId:null,chatSel:null,chatDraft:{},chatStick:true,namesAus:{},namesDocs:null});
P.chat='<path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-8.5L6 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V6.5A1.5 1.5 0 0 1 5 5z"/><path d="M8 9.5h8M8 12.5h5"/>';
const CHAT_MAX=1000;
const dmId=(a,b)=>[String(a),String(b)].sort().join('~');
const dmPartner=cid=>String(cid||'').split('~').find(u=>u&&u!==S.me)||'';
const chatKey=cid=>cid==='team'?'team':'d_'+cid;
const reEsc=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* @Vorname im Text? (gleiche Regel wie in der Cloud Function) */
const chatErwaehnt=(t,name)=>{const v=String(name||'').trim().split(/\s+/)[0];return !!v&&new RegExp('(^|[^\\p{L}\\d])@'+reEsc(v)+'(?![\\p{L}\\d])','iu').test(String(t||''))};
function chatLeute(){const ids=S.admin?(S.members||[]).filter(m=>m.status==='active').map(m=>m.id):Object.keys(S.names).filter(u=>S.names[u]&&!S.namesAus[u]);
 return [...new Set(ids)].filter(u=>u&&u!==S.me).sort((a,b)=>String(nameOf(a)).localeCompare(String(nameOf(b)),'de'))}
const chatAktiv=u=>chatLeute().includes(u);
const chatErw=t=>chatLeute().filter(u=>chatErwaehnt(t,nameOf(u))).slice(0,20);
const chatKurz=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t};
function chatZeit(at){const d=new Date(at);if(isNaN(d))return '';const s=dstr(d),t=today();return s===t?pad(d.getHours())+':'+pad(d.getMinutes()):s===addDays(t,-1)?'Gestern':pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'}
function chatHTML(t){let h=esc(t).replace(/https:\/\/[^\s<]+/g,u=>{const m=u.match(/[.,;:!?)]+$/),tail=m?m[0]:'',url=tail?u.slice(0,-tail.length):u;return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>${tail}`});
 h=h.replace(/(^|[\s(])@([\p{L}][\p{L}\d-]*)/gu,(m,a,b)=>`${a}<b class="men">@${b}</b>`);return h.replace(/\n/g,'<br>')}
function chatLetzte(cid){if(cid==='team')return S.teamchat.reduce((a,m)=>String(m.at||'')>a?String(m.at):a,'');const l=S.dmMsgs[cid];if(l&&l.length)return String(l[l.length-1].at||'');const d=S.direkt.find(x=>x.id===cid);return d&&d.zuletzt?String(d.zuletzt.at||''):''}
function chatUngelesen(cid){if(!S.chatGelOk)return 0;const g=S.chatGel[chatKey(cid)]||'';
 if(cid==='team')return S.teamchat.filter(m=>m.by!==S.me&&String(m.at||'')>g).length;
 const d=S.direkt.find(x=>x.id===cid);return d&&d.zuletzt&&d.zuletzt.by!==S.me&&String(d.zuletzt.at||'')>g?1:0}
const chatUngelesenAlle=()=>chatUngelesen('team')+S.direkt.reduce((n,d)=>n+chatUngelesen(d.id),0);
const chatMichErwaehnt=()=>S.chatGelOk&&S.teamchat.some(m=>m.by!==S.me&&String(m.at||'')>(S.chatGel.team||'')&&chatErwaehnt(m.text,nameOf(S.me)));
function chatGelesen(cid,at){const k=chatKey(cid);if(!at||String(S.chatGel[k]||'')>=at||S.chatGelPend[k]===at)return;S.chatGelPend[k]=at;S.chatGel[k]=at;
 db.doc('data/users/'+S.me+'/chat').set({[k]:at},{merge:true}).catch(e=>console.error(e));updateChrome()}
function chatSub(cid){if(S.dmSub&&S.dmSub.cid===cid)return;if(S.dmSub){try{S.dmSub.un()}catch(e){}}
 let un=()=>{};try{un=db.collection('direkt/'+cid+'/nachrichten').orderBy('at','desc').limit(150).onSnapshot(s=>{S.dmMsgs[cid]=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>String(a.at||'').localeCompare(String(b.at||'')));schedule()},e=>{console.error(e);if(!S.dmMsgs[cid])S.dmMsgs[cid]=[];schedule()})}catch(e){console.error(e);S.dmMsgs[cid]=[]}
 S.dmSub={cid,un:typeof un==='function'?un:()=>{}}}
/* nach jedem Aufbau: Abo für das offene Gespräch, gelesen markieren, nach unten scrollen */
function chatHook(){const inRoom=S.view==='chatraum'&&!!S.chatId;
 if(S.dmSub&&(!inRoom||S.dmSub.cid!==S.chatId)){try{S.dmSub.un()}catch(e){}S.dmSub=null}
 if(!inRoom)return;const cid=S.chatId,ok=cid==='team'||cid.split('~').includes(S.me);if(!ok)return;
 if(cid!=='team')chatSub(cid);
 if(document.visibilityState==='visible'){const l=chatLetzte(cid);if(l)setTimeout(()=>{if(S.view==='chatraum'&&S.chatId===cid)chatGelesen(cid,l)},0)}
 const ta=document.getElementById('chat_in');if(ta&&ta.value){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,160)+'px'}
 if(S.chatStick)setTimeout(()=>{if(S.view==='chatraum')window.scrollTo(0,document.documentElement.scrollHeight)},0)}
window.addEventListener('scroll',()=>{if(S.view!=='chatraum')return;const el=document.documentElement;S.chatStick=el.scrollHeight-(window.scrollY+window.innerHeight)<160},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.view==='chatraum')schedule()});
function chatOpen(cid){S.chatSel=null;S.chatStick=true;if(location.hash==='#chat/'+cid){S.chatId=cid;S.view='chatraum';render()}else location.hash='chat/'+cid}

function vChat(){const tl=S.teamchat.reduce((a,m)=>!a||String(m.at||'')>String(a.at||'')?m:a,null);
 const row=(cid,av,titel,vorschau,at,n,men)=>`<button type="button" class="chrow${n?' neu':''}" data-act="chatopen" data-id="${esc(cid)}">${av}<span class="chrt"><b>${esc(titel)}</b><small>${esc(vorschau||'Noch keine Nachrichten')}</small></span><span class="chrm">${at?`<small>${esc(chatZeit(at))}</small>`:''}${n?`<i class="chn">${men?'@':n>9?'9+':n}</i>`:''}</span></button>`;
 let h=`<button class="back" data-go="heute">${ic('left')}Heute</button><div class="ph"><div><h1>Chat</h1><p>Team-Chat für alle und Nachrichten zu zweit.</p></div><button type="button" class="btn sm" data-act="chatneu">${ic('plus')}Neue Nachricht</button></div>`;
 h+=`<section class="card chcard">`+row('team',`<span class="avt chgrp" style="width:46px;height:46px">${ic('team')}</span>`,'Team-Chat',tl?(tl.by===S.me?'Du':vorname(tl.by))+': '+chatKurz(tl.text,80):'Alle im Team lesen mit',tl&&tl.at,chatUngelesen('team'),chatMichErwaehnt());
 const dms=S.direkt.slice().sort((a,b)=>String((b.zuletzt&&b.zuletzt.at)||b.at||'').localeCompare(String((a.zuletzt&&a.zuletzt.at)||a.at||'')));
 dms.forEach(d=>{const p=dmPartner(d.id),z=d.zuletzt||{};h+=row(d.id,avatar(p,46),nameOf(p)+(chatAktiv(p)?'':' (nicht mehr im Team)'),z.text?(z.by===S.me?'Du: ':'')+chatKurz(z.text,80):'',z.at,chatUngelesen(d.id),false)});
 h+=`</section>`;
 if(!dms.length)h+=`<p class="hint" style="margin-top:10px">Noch keine Nachrichten zu zweit. Tippe auf «Neue Nachricht» und wähle jemanden aus dem Team.</p>`;
 h+=`<p class="hint" style="margin-top:10px">Nachrichten zu zweit sehen nur die beiden Beteiligten – auch Admins nicht. Keine Passwörter oder Zugangsdaten in den Chat.</p>`;
 return h}

function vChatraum(){const cid=S.chatId||'',team=cid==='team',ok=team||cid.split('~').includes(S.me);
 const back=`<button class="back" data-go="chat">${ic('left')}Chat</button>`;
 if(!ok)return back+empty('Dieses Gespräch gibt es nicht.');
 const p=team?'':dmPartner(cid),aktiv=team||chatAktiv(p),list=team?(S.tcOk?S.teamchat.slice().sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))):null):(S.dmMsgs[cid]||null);
 let h=back+`<div class="chhead">${team?`<span class="avt chgrp" style="width:44px;height:44px">${ic('team')}</span>`:avatar(p,44)}<div><h1>${esc(team?'Team-Chat':nameOf(p))}</h1><p>${esc(team?(chatLeute().length+1)+(chatLeute().length?' Personen':' Person')+' · mit @Name bekommt jemand eine Mitteilung':aktiv?'Nur ihr zwei seht diese Nachrichten':'Nicht mehr im Team')}</p></div></div>`;
 if(list===null)h+=`<div class="boot" style="min-height:120px"><div class="spin"></div></div>`;
 else if(!list.length)h+=empty(team?'Noch keine Nachrichten im Team-Chat. Schreib die erste!':'Noch keine Nachrichten. Schreib die erste!');
 else{h+='<div class="chlist">';let lastD='',lastBy='',lastT=0;const ich=nameOf(S.me);
  list.forEach(m=>{const dt=m.at?new Date(m.at):null,d=dt&&!isNaN(dt)?dstr(dt):'',t=d?dt.getTime():0,mine=m.by===S.me;
   if(d!==lastD){h+=`<div class="day">${esc(d?relDay(d):'')}</div>`;lastD=d;lastBy=''}
   const gr=m.by!==lastBy||t-lastT>5*60000;lastBy=m.by;lastT=t;
   const darf=mine||(team&&S.admin),menMe=team&&!mine&&chatErwaehnt(m.text,ich);
   h+=`<div class="msg${mine?' me':''}${gr?' gr':''}">${!mine&&team?(gr?avatar(m.by,30,'mav'):'<span class="mav sp"></span>'):''}<div class="mb${menMe?' menme':''}${S.chatSel===m.id?' sel':''}" data-act="chatsel" data-id="${esc(m.id)}">${!mine&&team&&gr?`<b class="mn">${esc(nameOf(m.by))}</b>`:''}<span class="mt">${chatHTML(m.text)}</span><small>${esc(t?pad(dt.getHours())+':'+pad(dt.getMinutes()):'')}</small></div></div>`;
   if(S.chatSel===m.id&&darf)h+=`<div class="msga${mine?' me':''}"><button type="button" class="lnk danger" data-act="chatdel" data-id="${esc(m.id)}">${mine?'Nachricht löschen':'Nachricht entfernen'}</button></div>`});
  h+='</div>'}
 if(aktiv){const leute=team?chatLeute():[];
  h+=`<div class="chin">${leute.length?`<div class="chat-at" aria-label="Jemanden erwähnen">${leute.map(u=>`<button type="button" data-act="chatat" data-id="${esc(u)}">@${esc(vorname(u))}</button>`).join('')}</div>`:''}<div class="chbar"><textarea id="chat_in" data-keep rows="1" maxlength="${CHAT_MAX}" placeholder="${esc(team?'Nachricht ans Team …':'Nachricht an '+vorname(p)+' …')}" aria-label="Nachricht">${esc(S.chatDraft[cid]||'')}</textarea><button type="button" class="btn chsend" data-act="chatsend" aria-label="Senden">${ic('send')}</button></div><p class="hint">Keine Passwörter oder Zugangsdaten in den Chat.</p></div>`}
 else if(list&&list.length)h+=`<p class="hint">Diese Person ist nicht mehr im Team – du kannst nur noch lesen.</p>`;
 return h}

function openChatNeu(){const l=chatLeute();
 openSheet({title:'Neue Nachricht',body:l.length?`<p class="shsub">Wem willst du schreiben? Nur ihr zwei seht die Nachrichten.</p><div class="chpick">${l.map(u=>`<button type="button" class="chrow" data-act="chatmit" data-id="${esc(u)}">${avatar(u,40)}<span class="chrt"><b>${esc(nameOf(u))}</b></span>${ic('chev')}</button>`).join('')}</div>`:'<p class="shsub">Noch niemand sonst im Team.</p>'})}

async function chatSend(){const ta=document.getElementById('chat_in'),cid=S.chatId;if(!ta||!cid)return;
 const t=ta.value.trim();if(!t){ta.focus();return}if(t.length>CHAT_MAX){toast('Höchstens '+CHAT_MAX+' Zeichen pro Nachricht.');return}
 if(S.chatBusy)return;S.chatBusy=true;const at=now(),msg={by:S.me,text:t,at};
 try{if(cid==='team'){msg.erw=chatErw(t);await db.collection('teamchat').add(msg)}
  else{const mit=cid.split('~');if(!mit.includes(S.me)||mit.length!==2)return;
   await db.doc('direkt/'+cid).set({mit,zuletzt:{by:S.me,text:chatKurz(t,120),at},at},{merge:true});
   await db.collection('direkt/'+cid+'/nachrichten').add(msg)}
  S.chatDraft[cid]='';const el=document.getElementById('chat_in');if(el){el.value='';el.style.height=''}S.chatStick=true;chatGelesen(cid,at);render()}
 catch(err){console.error(err);toast(err&&err.code==='not_granted'?'Senden ging nicht – ist die Person noch im Team?':errMsg(err))}
 finally{S.chatBusy=false}}

async function chatAct(k,id,a){
 if(k==='chatopen'){chatOpen(id);return true}
 if(k==='chatneu'){openChatNeu();return true}
 if(k==='chatmit'){closeSheet();chatOpen(dmId(S.me,id));return true}
 if(k==='chatsend'){await chatSend();return true}
 if(k==='chatsel'){if(window.getSelection&&String(window.getSelection())){return true}S.chatSel=S.chatSel===id?null:id;render();return true}
 if(k==='chatat'){const ta=document.getElementById('chat_in');if(!ta)return true;const ins='@'+vorname(id)+' ',s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s,pre=ta.value.slice(0,s);
  const v=pre+(pre&&!/\s$/.test(pre)?' ':'')+ins+ta.value.slice(e);ta.value=v.slice(0,CHAT_MAX);S.chatDraft[S.chatId]=ta.value;ta.focus();const pos=Math.min(ta.value.length,(pre+(pre&&!/\s$/.test(pre)?' ':'')+ins).length);try{ta.setSelectionRange(pos,pos)}catch(x){}return true}
 if(k==='chatdel'){if(!a.classList.contains('armed')){a.classList.add('armed');a.dataset.old=a.textContent;a.textContent='Wirklich löschen? Nochmals tippen';setTimeout(()=>{if(a.isConnected){a.classList.remove('armed');a.textContent=a.dataset.old}},4000);return true}
  const cid=S.chatId;a.disabled=true;
  try{if(cid==='team')await db.doc('teamchat/'+id).delete();
   else{const l=S.dmMsgs[cid]||[],m=l.find(x=>x.id===id);await db.doc('direkt/'+cid+'/nachrichten/'+id).delete();
    const d=S.direkt.find(x=>x.id===cid);if(m&&d&&d.zuletzt&&d.zuletzt.by===S.me&&d.zuletzt.at===m.at)await db.doc('direkt/'+cid).set({zuletzt:{by:S.me,text:'Nachricht gelöscht',at:m.at}},{merge:true}).catch(()=>{})}
   S.chatSel=null;toast('Gelöscht.')}catch(err){console.error(err);toast(errMsg(err))}finally{a.disabled=false}return true}
 return false}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='chat_in'){S.chatDraft[S.chatId]=t.value;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px'}});
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='chat_in'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){e.preventDefault();chatSend()}});

/* Namen fürs Team: wer nicht mehr aktiv ist, wird markiert (nur Admins schreiben) */
let namesSynced=false;
async function namesSync(){if(namesSynced||!S.admin||!S.namesDocs||!(S.members||[]).length)return;namesSynced=true;const b=db.batch();let n=0;
 for(const m of S.members){if(m.status==='pending')continue;const aus=m.status!=='active',has=S.namesDocs.has(m.id),nm=m.name||S.names[m.id]||'';
  if(!has&&!aus){b.set('names/'+m.id,{name:nm});n++}
  else if(has&&aus!==!!S.namesAus[m.id]){b.set('names/'+m.id,aus?{name:nm,aus:true}:{name:nm});n++}}
 if(n){try{await b.commit()}catch(e){console.error(e)}}}

/* ---------- Navigation & Darstellung ---------- */
function fromHash(){const h=(location.hash||'').slice(1);if(/^chat\/[A-Za-z0-9_~-]{1,130}$/.test(h)){const c=h.slice(5);if(S.chatId!==c){S.chatId=c;S.chatSel=null;S.chatStick=true}return 'chatraum'}return VIEWS[h]&&h!=='chatraum'?h:'heute'}
function go(v){if(v==='news')S.seenBefore=LS.get('seenNews','');if(location.hash!=='#'+v){try{location.hash=v}catch(e){S.view=v;S.viewT=Date.now();render();window.scrollTo(0,0);viewEnter()}}else{S.view=v;S.viewT=Date.now();render();window.scrollTo(0,0);viewEnter()}}
window.addEventListener('hashchange',()=>{const v=fromHash();if(v==='news')S.seenBefore=LS.get('seenNews','');S.view=v;closeSheet();S.viewT=Date.now();render();window.scrollTo(0,0);viewEnter()});
function renderTabs(){$('#tabs').innerHTML=[['heute','home','Heute'],['auftraege','list','Aufträge'],['kalender','cal','Kalender'],['chat','chat','Chat'],['melden','plus','Melden'],['mehr','more','Mehr']].map(([v,i,t])=>`<button type="button" data-go="${v}" data-tab="${v}">${ic(i)}<span>${t}</span><i class="bdg" id="bg-${v}" hidden></i></button>`).join('')+'<i class="tabi" aria-hidden="true"></i>'}
function setB(k,n){const b=document.getElementById('bg-'+k);if(!b)return;b.hidden=!n;b.textContent=typeof n==='number'?(n>9?'9+':String(n)):String(n)}
function updateChrome(){const fm=firm();$('#firmName').textContent=fm.name;$('#logo').textContent=(fm.name.trim()[0]||'K').toUpperCase();{const me=$('#me'),pr=profOf(S.me);if(okBild(pr.bild)||pr.icon)me.innerHTML=avatar(S.me,40,'hd');else me.textContent=initials(S.myName)||'···'}
 const tab=TAB_OF[S.view]||S.view;document.querySelectorAll('#tabs [data-tab]').forEach(b=>{if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const t=today();setB('heute',myJobs().filter(j=>j.wiedervorlage&&j.wiedervorlage.date&&j.wiedervorlage.date<=t).length);setB('kalender',dayEvents(t).length);setB('melden',S.admin?S.leads.filter(l=>bewOf(l).status==='neu').length:0);setB('chat',chatUngelesenAlle());setB('mehr',newsUnread()+offeneOhneStimme()+(S.rules&&!consented()?1:0)+(S.admin?S.members.filter(m=>m.status==='pending').length:0))}
function render(){const main=$('#main');if(!main||!S.ready)return;updateChrome();tabMark();if(S.admin){topfSync();zielSync();namesSync()}
 if(!S.admin&&!S.consentLoaded){main.innerHTML='<div class="boot" style="min-height:200px"><div class="spin"></div></div>';return}
 if(S.view==='start'&&startNoetig()){const sig=startSig();if(main.dataset.startSig===sig&&main.querySelector('.steps'))return;main.dataset.startSig=sig;main.innerHTML=`<button class="back" data-go="heute">${ic('left')}Heute</button>`+vStart();startBind();return}
 delete main.dataset.startSig;
 const ae=document.activeElement,keep=ae&&ae.id&&main.contains(ae)&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA')?{id:ae.id,s:ae.selectionStart,e:ae.selectionEnd}:null,y=window.scrollY;
 const kv={};main.querySelectorAll('[data-keep][id]').forEach(el=>{if(el.value!==el.defaultValue)kv[el.id]=el.value});
 let html='';try{html=(VIEWS[S.view]||vHeute)()}catch(err){console.error(err);html=empty('Diese Ansicht konnte nicht geladen werden. Bitte die Seite neu laden.')}
 main.innerHTML=(S.err?banner('Verbindung unterbrochen – die Daten sind vielleicht nicht aktuell.','','','warn'):'')+html;
 Object.entries(kv).forEach(([id,v])=>{const el=document.getElementById(id);if(el&&el.hasAttribute('data-keep'))el.value=v});
 if(keep){const el=document.getElementById(keep.id);if(el){el.focus({preventScroll:true});try{el.setSelectionRange(keep.s,keep.e)}catch(e){}}}
 if(Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);
 chatHook();fondsHook();heroHook();geldZielCheck()}
let rq=0,nt=0;
function schedule(){if(!rq)rq=requestAnimationFrame(()=>{rq=0;render()});clearTimeout(nt);nt=setTimeout(resolveNames,200)}
function resolveNames(){}
function watch(q,apply,fb,onFirst){let first=true;const fin=()=>{if(first){first=false;onFirst&&onFirst()}};
 try{q.onSnapshot(s=>{apply(s.docs.map(d=>({id:d.id,...d.data()})));S.err='';fin();schedule()},e=>{console.error(e);if(fb){watch(fb,apply,null,onFirst)}else{S.err=(e&&e.code)||'error';fin();schedule()}})}catch(e){if(fb)watch(fb,apply,null,onFirst);else fin()}}
function watchDoc(ref,apply,onErr){try{ref.onSnapshot(s=>{apply(s.exists?s.data():null);schedule()},e=>{console.error(e);if(onErr){onErr();schedule()}})}catch(e){onErr&&onErr()}}
const byNew=(a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''));

/* ---------- Start ---------- */
let started=false;
function start(backend){
 if(started)return;started=true;B=backend;db=B.db;
 applyLook();S.me=B.me.id;S.myName=B.me.name||'';S.email=B.me.email||'';S.admin=!!B.me.admin;S.names[S.me]=S.myName;
 renderTabs();updateChrome();
 S.view=fromHash();
 const timer=setTimeout(()=>{if(!S.ready){const m=$('#bootMsg');if(m)m.textContent='Das dauert länger als üblich. Prüfe die Internetverbindung und lade die Seite neu.'}},12000);
 const ready=()=>{if(!S.ready){S.ready=true;clearTimeout(timer);render();voltGruss()}};
 watch(db.collection('jobs'),d=>{S.jobs=d},null,ready);
 watch(S.admin?db.collection('leads'):db.collection('leads').where('by','==',S.me),d=>{S.leads=d},null,()=>{S.ldOk=true});
 watch(S.admin?db.collection('bewertung'):db.collection('bewertung').where('leadBy','==',S.me),d=>{const m={};d.forEach(x=>{m[x.id]=x});const alt=S.bew||{};S.bew=m;dealCheck(alt,m)},null,()=>{S.bwOk=true});
 watch(S.admin?db.collection('projekte'):db.collection('projekte').where('uid','==',S.me),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.projekte=m});
 if(!S.admin)watch(db.collection('hinweise').where('an','array-contains',S.me),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.hinweise=m});
 watchDoc(db.doc('config/teamziel'),d=>{S.teamziel=d||null;zielCheck(S.teamziel)});
 watch(S.admin?db.collection('rollen'):db.collection('rollen').where('uid','==',S.me),d=>{const m={};d.forEach(x=>{m[x.uid||x.id]=x});const alt=S.rollen||{};S.rollen=m;rolleCheck(alt,m)},null,()=>{S.rollenOk=true});
 watch(S.admin?db.collection('umsetzung'):db.collection('umsetzung').where('uid','==',S.me),d=>{const m={};d.forEach(x=>{m[x.id]=x});const alt=S.ums||{};S.ums=m;umsCheck(alt,m)},null,()=>{S.umsOk=true});
 watch(db.collection('news').orderBy('createdAt','desc').limit(40),d=>{S.news=d.sort(byNew)});
 watch(db.collection('umfragen').orderBy('createdAt','desc').limit(30),d=>{S.umfragen=d.sort(byNew);watchUmfragen(S.umfragen)});
 watch(db.collection('events'),d=>{S.events=d});
 watch(db.collection(privPath()),d=>{S.priv=d});
 watch(db.collection('activity').orderBy('createdAt','desc').limit(60),d=>{S.act=d.sort(byNew)});
 if(S.admin)watch(db.collection('adminlog').orderBy('createdAt','desc').limit(60),d=>{S.actA=d.sort(byNew)});
 watch(db.collection('consent'),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.consent=m;startCheck();abzCheck()},null,()=>{S.consentLoaded=true;startCheck();abzCheck()});
 watch(db.collection('names'),d=>{const aus={};d.forEach(x=>{S.names[x.id]=x.name||'';if(x.aus)aus[x.id]=true});S.namesAus=aus;S.namesDocs=new Set(d.map(x=>x.id));if(S.myName)S.names[S.me]=S.myName});
 watch(db.collection('teamchat').orderBy('at','desc').limit(150),d=>{S.teamchat=d},null,()=>{S.tcOk=true});
 watch(db.collection('direkt').where('mit','array-contains',S.me),d=>{S.direkt=d});
 watchDoc(db.doc('data/users/'+S.me+'/chat'),d=>{const g=d||{};Object.keys(S.chatGel).forEach(k=>{if(String(S.chatGel[k]||'')>String(g[k]||''))g[k]=S.chatGel[k]});S.chatGel=g;S.chatGelOk=true});
 if(S.admin)watch(db.collection('members'),d=>{S.members=d;const me=d.find(x=>x.id===S.me);if(me&&me.name)S.myName=me.name});
 watchDoc(db.doc('config/regeln'),d=>{S.rules=d});
 watchDoc(db.doc('config/firma'),d=>{S.firma=d||{}});
 S.abrM=mkey(new Date());
 if(S.admin){watch(db.collection('sperrliste'),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.sperre=m});watch(db.collection('intern'),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.intern=m});watch(db.collection('ziele'),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.zieleAll=m})}
 else watchDoc(db.doc('ziele/'+S.me),d=>{S.meinZiel=d});
 watch(S.admin?db.collection('auszahlungen'):db.collection('auszahlungen').where('uid','==',S.me),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.pay=m});
 watch(db.collection('stats'),d=>{S.statsAll=d;const wk=isoWeek(new Date());S.stats=d.filter(x=>x.woche===wk);rangCheck();abzCheck();wocheCheck()},null,()=>{S.statsLoaded=true;rangCheck();abzCheck();wocheCheck()});
 watch(db.collection('profil'),d=>{const m={};d.forEach(x=>{m[x.id]=x});S.profil=m;abzCheck()});
 watchDoc(db.doc('config/praesenz'),d=>{S.praes=d||{}});
 watchDoc(db.doc('config/betrieb'),d=>{S.betrieb=d||{}});
 if(S.admin)watchDoc(db.doc('intern/_betrieb'),d=>{S.betriebIntern=d||{}});
 watchDoc(db.doc('config/raenge'),d=>{S.raenge=d;S.raengeLoaded=true;rangCheck()},()=>{S.raengeLoaded=true});
 watchDoc(db.doc('config/provision'),d=>{S.provCfg=d;S.provLoaded=true},()=>{S.provLoaded=true});
 watchDoc(db.doc('config/teamtopf'),d=>{S.topf=d;S.topfExists=!!d;S.topfLoaded=true});
 if(!S.admin)watchDoc(db.doc('members/'+S.me),d=>{S.meMember=d||{}});
 watchDoc(db.doc('config/ziele'),d=>{S.ziele=d||{}});
 watchDoc(db.doc('config/leitfaden'),d=>{S.leitfaden=d});
 watchDoc(db.doc('data/users/'+S.me+'/push'),d=>{S.pushPrefs=d||{}});
 pushRefresh();
}
return{start};
})();
