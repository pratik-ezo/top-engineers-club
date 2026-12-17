/* Top Engineers Club: code shared by every page (loaded once, then cached) */
/* ---------- member ID ---------- */
const ID_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
/* Demo: the member ID is worked out from the login (WhatsApp number or email), so the same person
   gets the same ID on every phone and laptop. On the real site the server makes and stores it. */
const idFrom=seed=>{let h1=0x811c9dc5,h2=0x1b873593,out='';for(let i=0;i<seed.length;i++){const c=seed.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,2246822519)}
  for(let i=0;i<9;i++){h1=Math.imul(h1^(h2>>>13),16777619)>>>0;h2=Math.imul(h2^(h1>>>11),2246822519)>>>0;out+=ID_CHARS[((h1^h2)>>>0)%32]}
  if(!/[A-Z]/.test(out))out='K'+out.slice(1);if(!/[0-9]/.test(out))out=out.slice(0,8)+'7';return out};
const loginSeed=()=>{let v='';try{v=JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){}v=String(v).trim().toLowerCase();
  if(!v)return'';if(v.includes('@'))return'mail:'+v;const dg=v.replace(/\D/g,'');return dg?'wa:'+dg.slice(-10):''};
const newId=()=>{let id;do{const r=crypto.getRandomValues(new Uint32Array(9));id=[...r].map(x=>ID_CHARS[x%32]).join('')}while(!/[A-Z]/.test(id)||!/[0-9]/.test(id));return id};
const memberId=acct=>{const k='tec-id-'+acct;const seed=acct==='me'?loginSeed():'sample-member-rank-'+acct;let id=null;
  if(seed)id=idFrom(seed);else{try{id=localStorage.getItem(k)}catch(e){}if(!id||!/^[A-Z0-9]{9}$/.test(id))id=newId()}
  try{localStorage.setItem(k,id)}catch(e){}return id};
/* ---------- setup and profile progress ---------- */
const profilePct=acct=>{let pf=null;try{pf=JSON.parse(localStorage.getItem('tec-profile-'+acct))}catch(e){}
  if(!pf||!pf.profile)return 0;const P=pf.profile,pre=pf.prefs||{},loc=(P.location&&P.location.parsed)||{};
  const c=[!!pf.photo,!!P.headline,!!P.about,!!(P.experience||[]).length,!!(P.education||[]).length,(P.skills||[]).length>=3,!!loc.postalCode,!!(pre.role&&pre.locations),!!(pre.email&&pre.whatsapp),!!pre.resume,!!P.linkedinUrl];
  return Math.round(c.filter(Boolean).length/c.length*100)};
const setupDone=acct=>{try{const st=JSON.parse(localStorage.getItem(acct==='me'?'tec-onboard':'tec-onboard-'+acct));return !!(st&&st.rankDone)}catch(e){return false}};
const dashFor=acct=>'dashboard.html?'+(acct==='me'?'me=1':'rank='+acct)+'#home';
/* ---------- WhatsApp help button ---------- */
document.addEventListener('DOMContentLoaded',()=>{
document.body.insertAdjacentHTML('beforeend','<div class="wa" id="wa"><p class="tip" id="waTip" role="status"><span>Need any help?</span><button type="button" id="waClose" aria-label="Hide message">×</button></p><a id="waBtn" href="#" target="_blank" rel="noopener" aria-label="Chat with Top Engineers Club support on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3.2 29l6.9-1.8c1.9 1 4 1.6 6 1.6 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.7-1.6-3.7-1.6-5.7 0-5.8 4.8-10.5 10.7-10.5s10.6 4.7 10.6 10.5S21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a></div>');
{/* support WhatsApp number (country code + number, digits only) */
const SUPPORT_WA='917666555854';
const g=id=>document.getElementById(id);let mid='';try{const q=new URLSearchParams(location.search);mid=localStorage.getItem('tec-id-'+(q.get('me')?'me':(q.get('rank')||'')))||''}catch(e){}
g('waBtn').href='https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent('Hi, I need help with Top Engineers Club.'+(mid?' My member ID: '+mid:''));
const tip=g('waTip');let hidden=false;try{hidden=sessionStorage.getItem('tec-wa-hide')==='1'}catch(e){}
const show=()=>{if(hidden)return;tip.classList.add('on');setTimeout(()=>tip.classList.remove('on'),5000)};
if(!hidden){setTimeout(show,2500);setInterval(show,25000)}
g('waClose').addEventListener('click',()=>{hidden=true;tip.classList.remove('on');try{sessionStorage.setItem('tec-wa-hide','1')}catch(e){}})}
});
