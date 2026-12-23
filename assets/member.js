/* Member area menu, shared by onboarding.html (dashboard), profile.html, jobs.html and courses.html.
   Free and paid members see the same menu and pages. Buttons in MEMBER_ONLY (site.js) open the
   Upgrade popup for free members (window.tecAskUpgrade, below). Needs site.js first. */
(function(){
const q=new URLSearchParams(location.search),rk=+q.get('rank'),sample=!q.get('me')&&rk>=1&&rk<=4&&demoOn();
const free=!sample&&!hasPaid('me');
const qs=sample?'?rank='+rk:'?me=1';
const page=(location.pathname.split('/').pop()||'onboarding.html').replace('.html','');
const D='onboarding.html'+qs;
const ITEMS=[
 ['home','Home','home',D+'#home'],['alerts','Notifications','bell','notifications.html'+qs],['jobs','Jobs','briefcase','jobs.html'+qs],['courses','Courses','cap','courses.html'+qs],['network','Grow network','network','network.html'+qs],['events','Seminars','calendar',D+'#events'],
 ['earn','Earn','rupee',D+'#earn'],['settings','Settings','tool','settings.html'+qs]].concat(free?[['upgrade','Upgrade','star','plans.html']]:[]);
const icon=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const LOGO='<svg width="22" height="20" viewBox="0 0 32 28" aria-hidden="true"><rect x="11" y="0" width="10" height="5" rx="1.5" fill="#FF6B4A"/><rect x="7" y="7.5" width="18" height="5" rx="1.5" fill="#FFC233"/><rect x="3.5" y="15" width="25" height="5" rx="1.5" fill="#B9A8FF"/><rect x="0" y="22.5" width="32" height="5" rx="1.5" fill="#35C78E"/></svg>';

const build=()=>{
 document.body.classList.add('mshell');
 /* profile card: shown on the Settings page (#setWho), not in the menu */
 const WHO='<a class="ms-who" id="msWho" href="profile.html'+qs+'" aria-label="Edit my profile"><span class="ms-ph" id="msPh"></span><b id="msWn">Engineer</b><span class="ms-wt" id="msWt"></span>'
  +'<span class="ms-pc"><span class="ms-pcl"><span>Profile</span><span id="msPct">0%</span></span><span class="ms-bar"><i id="msBar"></i></span><span class="ms-cta" id="msCta">Edit profile</span></span></a>';
 const sb=document.createElement('aside');sb.className='msb';sb.setAttribute('aria-label','My club menu');
 sb.innerHTML='<button type="button" class="ms-logo" id="msLogo" aria-controls="msNv" aria-expanded="true" aria-label="Collapse menu" title="Collapse menu"><i>'+LOGO+'</i><span class="ms-ln">Top Engineers Club</span><span class="ms-hb">'+icon('menu')+'</span></button>'
  +'<div class="ms-top"><b id="msCur">Home</b><button type="button" class="ms-btn" id="msMenu" aria-expanded="false" aria-controls="msNv">'+icon('menu')+'Menu</button></div>'
<<<<<<< assets/member.js
  +'<div class="ms-id" id="msIdRow"><span id="msIdT">Your ID <b id="msId"></b></span><button type="button" class="ms-cp" id="msCp" aria-label="Copy your member ID">Copy ID</button><span class="ms-rp" id="msRp"></span></div>'
  +'<div class="ms-nv" id="msNv" role="navigation" aria-label="My club">'+ITEMS.map(i=>'<a href="'+(page==='onboarding'&&!['profile','upgrade','jobs','courses','settings','alerts','network'].includes(i[0])?'#'+i[0]:i[3])+'" data-v="'+i[0]+'"'+(i[0]==='upgrade'?' class="up"':'')+' title="'+i[1]+'">'+icon(i[2])+'<span class="ms-lb">'+i[1]+'</span>'+(i[0]==='alerts'?'<span class="ms-nb" id="msNb" hidden></span>':'')+'</a>').join('')+'</div>'
=======
  +'<div class="ms-id" id="msIdRow"><b class="ms-nm" id="msNm" hidden></b><span id="msIdT">Your ID <b id="msId"></b></span><button type="button" class="ms-cp" id="msCp" aria-label="Copy your member ID">Copy ID</button><span class="ms-rp" id="msRp"></span></div>'
  +'<div class="ms-nv" id="msNv" role="navigation" aria-label="My club">'+ITEMS.map(i=>'<a href="'+(page==='onboarding'&&!['profile','upgrade','jobs','courses','settings','alerts'].includes(i[0])?'#'+i[0]:i[3])+'" data-v="'+i[0]+'"'+(i[0]==='upgrade'?' class="up"':'')+' title="'+i[1]+'">'+icon(i[2])+'<span class="ms-lb">'+i[1]+'</span>'+(i[0]==='alerts'?'<span class="ms-nb" id="msNb" hidden></span>':'')+'</a>').join('')+'</div>'
>>>>>>> /tmp/theirs.js
  +'<div class="ms-sp"></div>'
  ;
  /* the Website link lives on the Settings page (Account section) */
 document.body.insertBefore(sb,document.body.firstChild);
 {const wh=document.getElementById('setWho');if(wh)wh.innerHTML=WHO}
 /* who is logged in */
 const wt=document.getElementById('msWt');if(wt)wt.textContent=sample?'Sample rank '+rk:free?'Free plan':'Member';
 const drawWho=()=>{const acct=sample?String(rk):'me';let pf=null;try{pf=JSON.parse(localStorage.getItem('tec-profile-'+acct))}catch(e){}const ex=sample?null:exGet();
  const n=(pf&&pf.name)||(ex&&ex.name)||'';
  {const full=(pf&&pf.name?[pf.name,pf.last].filter(Boolean).join(' '):(ex&&ex.name)||'')||(sample?{1:'Rajesh Kulkarni',2:'Anita Patil',3:'Priya Shah',4:'Rohan More'}[rk]:'');const nm=document.getElementById('msNm');if(nm){nm.textContent=full;nm.title=full;nm.hidden=!full}}const wn=document.getElementById('msWn');if(n&&wn)wn.textContent=n.split(' ')[0];
  const ini=n?n.split(/\s+/).filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase():'E';
  const R=sample?rk:myRank();
  let mentor=false;try{mentor=(JSON.parse(localStorage.getItem('tec-mentor-'+acct))||{}).status==='approved'}catch(e){}
  /* profile completion: the dashboard works it out (self.COMP); other pages use the same checks */
  /* profile completion: 4 sections, 25% each (site.js profileSections) */
  const pct=profilePct(acct),href='profile.html'+qs;
  const RCOL=RANK_COL,pic=pf&&pf.photo,L=2*Math.PI*64;
  const PH='<svg viewBox="0 0 140 140" aria-hidden="true"><defs><clipPath id="msPc"><circle cx="70" cy="70" r="56"/></clipPath><path id="msRib" d="M 22 70 A 48 48 0 0 0 118 70"/></defs>'
   +'<circle cx="70" cy="70" r="64" fill="#fff" stroke="#E3DCCD" stroke-width="8"/>'
   +'<circle class="ms-arc" cx="70" cy="70" r="64" fill="none" stroke="#2457D6" stroke-width="8" stroke-linecap="round" stroke-dasharray="0 '+L+'" transform="rotate(-90 70 70)"/>'
   +'<circle cx="70" cy="70" r="57.5" fill="#fff" stroke="#16181F" stroke-width="2.5"/>'
   +(pic?'<image href="'+String(pic).replace(/"/g,'&quot;')+'" x="14" y="14" width="112" height="112" clip-path="url(#msPc)" preserveAspectRatio="xMidYMid slice"/>'
        :'<circle cx="70" cy="70" r="56" fill="'+RCOL[R]+'"/><text x="70" y="56" text-anchor="middle" dominant-baseline="central" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="34" fill="#16181F">'+ini+'</text>')
   +'<g clip-path="url(#msPc)"><path d="M 22 70 A 48 48 0 0 0 118 70" fill="none" stroke="'+RCOL[R]+'" stroke-width="20"/></g>'
   +'<text font-family="system-ui,sans-serif" font-weight="800" font-size="14" fill="#16181F" letter-spacing="1"><textPath href="#msRib" startOffset="50%" text-anchor="middle" dominant-baseline="central">#RANK'+R+(mentor?' · MENTOR':'')+'</textPath></text></svg>';
  /* current rank and plan, under the member ID in the menu */
  {const rp=document.getElementById('msRp');if(rp){let pl='member';if(!sample){try{pl=(JSON.parse(localStorage.getItem('tec-onboard'))||{}).plan||'member'}catch(e){}}
   const plan=free?'Free plan':pl==='mentor'?'Mentor plan':'Member plan';
   rp.innerHTML='<span class="ms-rk" style="background:'+(R?RCOL[R]:'#CBD5E1')+'">Rank '+(R||0)+'</span><span class="ms-pl">'+plan+'</span>'}}
  const phEl=document.getElementById('msPh');if(phEl)phEl.innerHTML=PH+'<span class="ms-ed" aria-hidden="true">'+icon('edit')+'</span>';
  /* small copy of the photo at the top right of Home, with Edit profile */
  const hm=document.getElementById('hubMe');
  if(hm){hm.href=href;hm.hidden=false;
   hm.innerHTML='<span class="hm-ph">'+PH.replace(/msPc/g,'hmPc').replace(/msRib/g,'hmRib').replace(' class="ms-arc"','').replace('stroke-dasharray="0 '+L+'"','stroke-dasharray="'+(L*pct/100)+' '+L+'"')+'</span><span class="hm-tx"><span>'+icon('edit')+' Edit profile</span><small>'+pct+'% complete</small></span>'}
  if(!document.getElementById('msWho'))return;
  document.getElementById('msWho').href=href;
  document.getElementById('msPct').textContent=pct+'%';
  document.getElementById('msCta').textContent='Edit profile';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{document.getElementById('msBar').style.width=pct+'%';const a=document.querySelector('.ms-arc');if(a)a.setAttribute('stroke-dasharray',(L*pct/100)+' '+L)}))};
 drawWho();window.tecMenuRefresh=drawWho;
 /* member ID with a copy button */
 {const mid=memberId(sample?String(rk):'me')||'',row=document.getElementById('msIdRow'),cp=document.getElementById('msCp');
  if(!mid){document.getElementById('msIdT').hidden=true;cp.hidden=true}else{document.getElementById('msId').textContent=mid;
   const ok=()=>{cp.textContent='Copied ✓';clearTimeout(cp._t);cp._t=setTimeout(()=>{cp.textContent='Copy ID'},1800)};
   const fb=()=>{const t=document.createElement('textarea');t.value=mid;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){}t.remove()};
   cp.addEventListener('click',()=>{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(mid).then(ok,fb);else fb()})}}
 /* Log out lives on the Settings page (#msOut there) */
 {const out=document.getElementById('msOut');if(out)out.addEventListener('click',()=>{if(!sample)signOut();location.href='login.html'})}
 /* D29 phones: a tab bar at the bottom (Home, Learn, Jobs, Profile, Help on WhatsApp) instead of opening the menu for everything */
 const tabHref=v=>v==='network'?'network.html'+qs:v==='jobs'?'jobs.html'+qs:v==='profile'?'profile.html'+qs:(page==='onboarding'?'#'+v:D+'#'+v);
 document.body.insertAdjacentHTML('beforeend','<nav class="mtab" id="mTab" aria-label="Quick menu">'
  +[['home','Home','home'],['jobs','Jobs','briefcase'],['network','Network','network'],['profile','Profile','user']].map(t=>'<a href="'+tabHref(t[0])+'" data-v="'+t[0]+'">'+icon(t[2])+'<span>'+t[1]+'</span></a>').join('')
  +'<a href="https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent('Hi, I need help with Top Engineers Club.')+'" target="_blank" rel="noopener" data-v="help">'+icon('chat')+'<span>Help</span></a></nav>');
 /* which item is open */
 const nv=document.getElementById('msNv'),btn=document.getElementById('msMenu');
 const setMenu=o=>{sb.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.innerHTML=icon(o?'x':'menu')+(o?'Close':'Menu')};
 btn.addEventListener('click',()=>setMenu(!sb.classList.contains('open')));
 /* laptops: the logo folds the menu down to icons (remembered on this device); phones: it opens the menu */
 const lg=document.getElementById('msLogo');
 const setMini=m=>{document.body.classList.toggle('ms-mini',m);const t=m?'Expand menu':'Collapse menu';lg.setAttribute('aria-label',t);lg.title=t;lg.setAttribute('aria-expanded',!m);try{localStorage.setItem('tec-menu-mini',m?'1':'0')}catch(e){}};
 {let m0=false;try{m0=localStorage.getItem('tec-menu-mini')==='1'}catch(e){}setMini(m0)}
 lg.addEventListener('click',()=>{if(matchMedia('(max-width:860px)').matches)setMenu(!sb.classList.contains('open'));else setMini(!document.body.classList.contains('ms-mini'))});
 addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 const mark=()=>{let v=page==='onboarding'?((location.hash.slice(1)==='learn'?'network':location.hash.slice(1))||'home'):page==='jobs'?'jobs':page==='courses'?'courses':page==='profile'?'profile':page==='settings'?'settings':page==='notifications'?'alerts':page==='network'?'network':'home';
  if(v==='wallet')v='earn';/* the wallet is part of Earn */
  if(v!=='profile'&&!ITEMS.some(i=>i[0]===v))v='home';
  nv.querySelectorAll('a').forEach(a=>{const on=a.dataset.v===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  document.querySelectorAll('#mTab a').forEach(a=>{const on=a.dataset.v===(['events','earn','wallet'].includes(v)?'':v==='courses'?'':v);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  document.getElementById('msCur').textContent=v==='profile'?'My profile':(ITEMS.find(i=>i[0]===v)||ITEMS[0])[1];setMenu(false)};
 addEventListener('hashchange',mark);mark();
 nv.addEventListener('click',()=>setMenu(false));
 /* upgrade popup */
 const dlg=document.createElement('dialog');dlg.id='msUp';dlg.setAttribute('aria-labelledby','msUpT');
 dlg.innerHTML='<div class="ms-upb"><span class="ms-lk">'+icon('lock')+'</span><h2 id="msUpT">Member feature</h2>'
  +'<p id="msUpP"></p><ul class="ms-upl" id="msUpL"></ul>'
  +'<a class="ms-go" id="msUpGo" href="plans.html"></a><button type="button" class="ms-x" id="msUpX">Not now</button></div>';
 document.body.appendChild(dlg);
 document.getElementById('msUpX').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 /* kind: 'member' (default) or 'mentor' */
 const UP={member:['Member feature','Upgrade to <b>Member</b> to unlock this and every member feature:',['Your rank’s WhatsApp group','4 meetups a year and 2 free 1-to-1 sessions','5 courses with certificates'],'See paid plans','plans.html'],
  mentor:['Mentor feature','Upgrade to <b>Mentor</b> to unlock this and every mentor feature:',['Teach paid classes and paid 1-to-1s','Mentor badge and a place on the mentor list','Speaker slots at seminars','Priority introductions'],'See the Mentor plan','plans.html']};
 window.tecAskUpgrade=kind=>{const u=UP[kind==='mentor'?'mentor':'member'];document.getElementById('msUpT').textContent=u[0];document.getElementById('msUpP').innerHTML=u[1];
  document.getElementById('msUpL').innerHTML=u[2].map(x=>'<li>'+x+'</li>').join('');const g=document.getElementById('msUpGo');g.textContent=u[3];g.href=u[4];
  try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}};
 /* 'complete profile' popup: shown when an action needs a 100% profile */
 const pd=document.createElement('dialog');pd.id='msPf';pd.setAttribute('aria-labelledby','msPfT');
 pd.innerHTML='<div class="ms-upb"><span class="ms-lk">'+icon('user')+'</span><h2 id="msPfT">Complete your profile</h2><p id="msPfP"></p><a class="ms-go" href="profile.html'+qs+'">Complete profile</a><button type="button" class="ms-x" id="msPfX">Not now</button></div>';
 document.body.appendChild(pd);
 document.getElementById('msPfX').addEventListener('click',()=>pd.close());
 pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});
 window.tecProfileOk=()=>profilePct(sample?String(rk):'me')>=100;
 window.tecAskProfile=why=>{const p=profilePct(sample?String(rk):'me');document.getElementById('msPfP').innerHTML='Your profile is <b>'+p+'%</b> complete. '+(why||'Finish it to use this.');try{pd.showModal()}catch(e){pd.setAttribute('open','')}};
};
/* ---------- first visit after joining: ask for name, email and phone, then open the dashboard ----------
   Shows on the dashboard until these four details are filled in.
   Demo: no email is really sent. The live site sends the welcome email from the server. */
const details=()=>{
 if(sample||page!=='onboarding')return;
 const ex=exGet()||{name:'',phone:'',since:new Date().toISOString().slice(0,10)};
 if(ex.first&&ex.last&&ex.email&&ex.phone)return;
 const d=document.createElement('dialog');d.id='msDet';d.setAttribute('aria-labelledby','msDetT');
 const f=(id,l,type,ac,ph,val,extra)=>'<label for="'+id+'">'+l+'</label>'+(extra||'')+'<input id="'+id+'" type="'+type+'" autocomplete="'+ac+'" placeholder="'+ph+'" value="'+(val||'').replace(/"/g,'&quot;')+'"'+(type==='tel'?' inputmode="numeric" maxlength="16"':type==='email'?' inputmode="email"':'')+'>';
 d.innerHTML='<form class="ms-upb ms-det" novalidate><h2 id="msDetT">Welcome to the club!</h2><p>Tell us a little about you. We’ll send a welcome email.</p>'
  +'<div class="ms-two"><div>'+f('dFn','First name','text','given-name','First name',ex.first)+'</div><div>'+f('dLn','Last name','text','family-name','Last name',ex.last)+'</div></div>'
  +f('dEm','Email','email','email','name@gmail.com',ex.email)
  +'<label for="dPh">Phone number</label><div class="ms-cc"><span aria-hidden="true">+91</span><input id="dPh" type="tel" inputmode="numeric" maxlength="16" autocomplete="tel-national" placeholder="10-digit mobile number" value="'+(ex.phone||'')+'"></div>'
  +'<p class="ms-msg" id="dMsg" role="status"></p><button class="ms-go" type="submit">Submit</button></form>';
 document.body.appendChild(d);
 d.addEventListener('cancel',e=>e.preventDefault());
 const $=id=>document.getElementById(id),msg=t=>{$('dMsg').textContent=t;$('dMsg').style.display=t?'block':'none'};msg('');
 d.querySelector('form').addEventListener('input',()=>msg(''));
 d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();
  const fn=$('dFn').value.trim(),ln=$('dLn').value.trim(),em=$('dEm').value.trim().toLowerCase(),ph=$('dPh').value.replace(/[\s()+-]/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
  if(fn.length<2){msg('Type your first name.');$('dFn').focus();return}
  if(!ln){msg('Type your last name.');$('dLn').focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){msg('Enter your email, like name@gmail.com');$('dEm').focus();return}
  if(!/^[6-9]\d{9}$/.test(ph)){msg('Enter a 10-digit Indian mobile number.');$('dPh').focus();return}
  Object.assign(ex,{first:fn,last:ln,name:fn+' '+ln,email:em,phone:ph,welcomeSent:new Date().toISOString()});exSave(ex);
  /* welcome email goes out from the server on the live site; here we go straight to the dashboard */
  d.close();location.reload()});
 try{d.showModal()}catch(e){d.setAttribute('open','')}
 setTimeout(()=>{const first=[...d.querySelectorAll('input')].find(i=>!i.value);(first||$('dFn')).focus()},50)};
/* unread notifications count on the menu item (and the Home tab on phones) */
const drawNb=()=>{const b=document.getElementById('msNb');if(!b||typeof notesUnread!=='function')return;const n=notesUnread();b.hidden=!n;b.textContent=n>9?'9+':n;
  const a=b.closest('a');if(a)a.setAttribute('aria-label','Notifications'+(n?', '+n+' unread':''))};
window.tecNotesRefresh=drawNb;
/* plan credit goes into the wallet before any page draws its balance */
if(typeof walletPlanCredit==='function')try{walletPlanCredit()}catch(e){}
const start=()=>{build();details();drawNb()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
