/* Member area menu, shared by onboarding.html (dashboard), setup.html, jobs.html and courses.html.
   Free and paid members see the same menu and pages. Buttons in MEMBER_ONLY (site.js) open the
   Upgrade popup for free members (window.tecAskUpgrade, below). Needs site.js first. */
(function(){
const q=new URLSearchParams(location.search),rk=+q.get('rank'),sample=!q.get('me')&&rk>=1&&rk<=4&&demoOn();
const free=!sample&&!hasPaid('me');
const qs=sample?'?rank='+rk:'?me=1';
const page=(location.pathname.split('/').pop()||'onboarding.html').replace('.html','');
const D='onboarding.html'+qs;
const ITEMS=[
 ['home','Home','home',D+'#home'],['learn','Learn','book',D+'#learn'],['events','Events','calendar',D+'#events'],
 ['jobs','Jobs','briefcase',D+'#jobs'],['earn','Earn','rupee',D+'#earn'],['wallet','Wallet','trophy',D+'#wallet'],
 ['setup',free?'Upgrade':'My profile',free?'star':'edit','setup.html'+qs+(free?'':'&step=1')]];
const icon=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const LOGO='<svg width="22" height="20" viewBox="0 0 32 28" aria-hidden="true"><rect x="11" y="0" width="10" height="5" rx="1.5" fill="#FF6B4A"/><rect x="7" y="7.5" width="18" height="5" rx="1.5" fill="#FFC233"/><rect x="3.5" y="15" width="25" height="5" rx="1.5" fill="#B9A8FF"/><rect x="0" y="22.5" width="32" height="5" rx="1.5" fill="#35C78E"/></svg>';

const build=()=>{
 document.body.classList.add('mshell');
 const sb=document.createElement('aside');sb.className='msb';sb.setAttribute('aria-label','My club menu');
 sb.innerHTML='<a class="ms-logo" href="index.html"><i>'+LOGO+'</i>Top Engineers Club</a>'
  +'<div class="ms-top"><b id="msCur">Home</b><button type="button" class="ms-btn" id="msMenu" aria-expanded="false" aria-controls="msNv">'+icon('menu')+'Menu</button></div>'
  +'<div class="ms-who"><span class="ms-dot" id="msDot">E</span><div><b id="msWn">Engineer</b><span id="msWt"></span></div></div>'
  +'<div class="ms-nv" id="msNv" role="navigation" aria-label="My club">'+ITEMS.map(i=>'<a href="'+(page==='onboarding'&&i[0]!=='setup'?'#'+i[0]:i[3])+'" data-v="'+i[0]+'"'+(free&&i[0]==='setup'?' class="up"':'')+'>'+icon(i[2])+i[1]+'</a>').join('')+'</div>'
  +'<div class="ms-sp"></div>'
  +'<div class="ms-nv" role="navigation" aria-label="More"><a href="index.html">'+icon('arrow')+'Website</a><button type="button" class="out" id="msOut">'+icon('logout')+'Log out</button></div>';
 document.body.insertBefore(sb,document.body.firstChild);
 /* who is logged in */
 document.getElementById('msWt').textContent=sample?'Sample rank '+rk:free?'Free plan':'Member';
 {let pf=null;try{pf=JSON.parse(localStorage.getItem('tec-profile-'+(sample?rk:'me')))}catch(e){}const ex=sample?null:exGet();
  const n=(pf&&pf.name)||(ex&&ex.name)||'';if(n){document.getElementById('msWn').textContent=n.split(' ')[0];document.getElementById('msDot').textContent=n[0].toUpperCase()}}
 document.getElementById('msOut').addEventListener('click',()=>{if(!sample)signOut();location.href='login.html'});
 /* which item is open */
 const nv=document.getElementById('msNv'),btn=document.getElementById('msMenu');
 const setMenu=o=>{sb.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.innerHTML=icon(o?'x':'menu')+(o?'Close':'Menu')};
 btn.addEventListener('click',()=>setMenu(!sb.classList.contains('open')));
 addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 const mark=()=>{let v=page==='onboarding'?(location.hash.slice(1)||'home'):page==='jobs'?'jobs':page==='courses'?'learn':'setup';
  if(!ITEMS.some(i=>i[0]===v))v='home';
  nv.querySelectorAll('a').forEach(a=>{const on=a.dataset.v===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  document.getElementById('msCur').textContent=(ITEMS.find(i=>i[0]===v)||ITEMS[0])[1];setMenu(false)};
 addEventListener('hashchange',mark);mark();
 nv.addEventListener('click',()=>setMenu(false));
 /* upgrade popup */
 const dlg=document.createElement('dialog');dlg.id='msUp';dlg.setAttribute('aria-labelledby','msUpT');
 dlg.innerHTML='<div class="ms-upb"><span class="ms-lk">'+icon('lock')+'</span><h2 id="msUpT">Member feature</h2>'
  +'<p>Upgrade for <b>₹1,000</b> to unlock this and every member feature:</p>'
  +'<ul class="ms-upl"><li>Your rank’s WhatsApp group</li><li>4 meetups a year and 2 free 1-to-1 sessions</li><li>5 courses with certificates</li></ul>'
  +'<a class="ms-go" href="setup.html?me=1">Upgrade for ₹1,000</a><button type="button" class="ms-x" id="msUpX">Not now</button></div>';
 document.body.appendChild(dlg);
 document.getElementById('msUpX').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 window.tecAskUpgrade=()=>{try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}};
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
