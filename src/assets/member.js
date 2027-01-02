/* The members' area frame: side menu on laptops, top bar and tab bar on phones, upgrade and profile popups.
   Loaded on every page with <html data-page="…">, after club.js. */
(()=>{
const D='onboarding.html'+QS;
const ITEMS=[['home','Home','home',D+'#home'],['alerts','Notifications','bell','notifications.html'+QS],['jobs','Jobs','briefcase','jobs.html'+QS],['courses','Courses','cap','courses.html'+QS],
 ['network','Grow network','network','network.html'+QS],['meetup','1-to-1 meetup','handshake','meetup.html'+QS],['seminars','Seminars','calendar','seminars.html'+QS],['earn','Earn','rupee','earn.html'+QS],['settings','Settings','gear','settings.html'+QS]]
 .concat([['upgrade',MENTOR?'My plan':'Upgrade','star','plans.html']]);
const TABS=['home','earn','network','courses','jobs'].map(k=>ITEMS.find(i=>i[0]===k));
const LOGO='<i><svg width="22" height="20" viewBox="0 0 32 28" aria-hidden="true"><rect x="11" width="10" height="5" rx="1.5" fill="#FF6B4A"/><rect x="7" y="7.5" width="18" height="5" rx="1.5" fill="#FFC233"/><rect x="3.5" y="15" width="25" height="5" rx="1.5" fill="#B9A8FF"/><rect y="22.5" width="32" height="5" rx="1.5" fill="#35C78E"/></svg></i>';
const b=document.body,mid=memberId(ACCT),plan=FREE?'Free plan':MENTOR?'Mentor plan':'Member plan';
b.classList.add('mshell');
b.insertAdjacentHTML('afterbegin','<aside class="msb" id="msb" aria-label="My club menu"><div class="ms-bar"><button type="button" class="ms-logo" id="msLogo">'+LOGO+'<span>Top Engineers Club</span></button>'
 +'<button type="button" class="btn sm ms-btn" id="msMenu" aria-expanded="false" aria-controls="msNv">'+ic('menu')+'Menu</button></div>'
 +'<div class="ms-in"><div class="ms-id">'+(MY.full?'<b class="ms-nm">'+esc(MY.full)+'</b>':'')+'<span class="ms-pl"><span class="rk" style="--rc:'+RANK_COL[KNOWN_RANK]+'">'+LEVEL[KNOWN_RANK]+'</span> '+plan+'</span>'
 +(mid?'<span class="ms-mid">ID <b>'+mid+'</b><button type="button" class="lnk" id="msCp" aria-label="Copy your member ID">Copy</button></span>':'')+'</div>'
 +'<nav id="msNv" aria-label="My club">'+ITEMS.map(i=>'<a href="'+i[3]+'" data-v="'+i[0]+'"'+(i[0]==='upgrade'&&!MENTOR?' class="up"':'')+' title="'+i[1]+'">'+ic(i[2])+'<span>'+i[1]+'</span>'+(i[0]==='alerts'?'<em id="msNb" hidden></em>':'')+'</a>').join('')
 +'<a data-help href="#" title="Help on WhatsApp">'+ic('chat')+'<span>Help</span></a></nav></div></aside>');
b.insertAdjacentHTML('beforeend','<nav class="mtab" id="mTab" aria-label="Quick menu">'+TABS.map(i=>'<a href="'+i[3]+'" data-v="'+i[0]+'">'+ic(i[2])+'<span>'+i[1]+'</span></a>').join('')+'</nav>');

document.querySelectorAll('a[data-qs]').forEach(a=>{a.href=a.getAttribute('href')+QS});

/* copy the member ID */
if($('msCp'))$('msCp').addEventListener('click',async e=>{const c=e.currentTarget;try{await navigator.clipboard.writeText(mid);c.textContent='Copied ✓'}catch(x){toast('Your member ID is '+mid)}setTimeout(()=>{c.textContent='Copy'},1800)});
/* phones: the menu opens under the top bar. laptops: the logo folds the menu to icons (remembered on this device) */
const sb=$('msb'),btn=$('msMenu'),lg=$('msLogo'),phone=matchMedia('(max-width:860px)');
const setMenu=o=>{sb.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.innerHTML=ic(o?'x':'menu')+(o?'Close':'Menu')};
const setMini=m=>{b.classList.toggle('ms-mini',m);const t=phone.matches?'Open or close the menu':m?'Expand menu':'Collapse menu';lg.setAttribute('aria-label',t);lg.title=t;try{localStorage.setItem('tec-menu-mini',m?'1':'0')}catch(e){}};
let mini=false;try{mini=localStorage.getItem('tec-menu-mini')==='1'}catch(e){}setMini(mini);
btn.addEventListener('click',()=>setMenu(!sb.classList.contains('open')));
lg.addEventListener('click',()=>phone.matches?setMenu(!sb.classList.contains('open')):setMini(!b.classList.contains('ms-mini')));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* which item is open */
const mark=()=>{const v=PAGE==='onboarding'?'home':PAGE==='notifications'?'alerts':PAGE;
  document.querySelectorAll('#msNv a[data-v],#mTab a').forEach(a=>{const on=a.dataset.v===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});setMenu(false)};
addEventListener('hashchange',mark);mark();
$('msNv').addEventListener('click',()=>setMenu(false));
window.tecNotesRefresh=()=>{const n=notesUnread(),x=$('msNb');x.hidden=!n;x.textContent=n>9?'9+':n;x.parentNode.setAttribute('aria-label','Notifications'+(n?', '+n+' unread':''))};
tecNotesRefresh();

/* ---------- popups: upgrade, and complete your profile ---------- */
b.insertAdjacentHTML('beforeend','<dialog id="msUp" aria-labelledby="msUpT"><div class="dlg mid"></div></dialog>');
const ask=(icon,title,text,list,label,href)=>{$('msUp').firstChild.innerHTML='<span class="okic">'+ic(icon)+'</span><h2 id="msUpT">'+title+'</h2><p>'+text+'</p>'+(list?'<ul class="ticks">'+list.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')
  +'<a class="btn b" href="'+href+'">'+label+'</a><button type="button" class="btn" data-close>Not now</button>';openD($('msUp'))};
const UP={
 member:['Member feature','Upgrade to <b>Member</b> to unlock this and every member feature:',['See your connections and their LinkedIn','Book 1-to-1s with mentors','Job referrals from members','Your level’s WhatsApp group and 4 meetups a year',coinT(coins(memberCoins()))+' to use inside the club'],'See the Member plan'],
 network:['See your connections','Sending requests is free. Upgrade to <b>Member</b> to:',['See everyone you’re connected with','Open their LinkedIn profiles','Book 1-to-1s with mentors','Join your level’s WhatsApp group and 4 meetups a year'],'See the Member plan'],
 mentor:['Mentor feature','Upgrade to <b>Mentor</b> to unlock this and every mentor feature:',['Withdraw the TEC coins you earn to UPI','Teach paid classes and courses','Speaker slots at seminars','Priority introductions','Job searches and a WhatsApp group that use no TEC coins'],'See the Mentor plan']};
window.tecAskUpgrade=k=>{const u=UP[k]||UP.member;ask('lock',u[0],u[1],u[2],u[3],'plans.html')};
window.tecAskProfile=why=>ask('user','Complete your profile','Your profile is <b>'+profilePct()+'%</b> complete. '+why,null,'Complete profile','profile.html'+QS);
/* any button marked data-member (or data-mentor) opens the upgrade popup */
document.addEventListener('click',e=>{const m=e.target.closest('[data-member],[data-mentor]');if(m){e.preventDefault();e.stopImmediatePropagation();tecAskUpgrade(m.hasAttribute('data-mentor')?'mentor':'member')}},true);

/* ---------- first visit after joining: name, email, phone and what they need ---------- */
const ex=exGet()||{since:TODAY};
if(isMe&&PAGE==='onboarding'&&loginGet()&&!(ex.first&&ex.last&&ex.email&&ex.phone)){
 /* a friend's code: shown as used when they came by an invite link (login.js already gave the coins), else typed here, free accounts only */
 const usedRef=load('tec-refby-me',''),refBox=!FREE?'':'<div><label for="dRef">Referral code <span class="mute">(optional)</span></label><input id="dRef" type="text" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="dRefH" placeholder="For example: TEC7K2M4P" value="'+esc(usedRef)+'"'+(usedRef?' readonly':'')+'><p class="hint" id="dRefH">'+(usedRef?'Your friend’s code is added. You got ':'Have a friend’s code? You get ')+coinT(coins(CLUB.REF_FRIEND))+'.</p></div>';
 const f=(id,l,type,ac,ph,v)=>'<div><label for="'+id+'">'+l+'</label><input id="'+id+'" type="'+type+'" autocomplete="'+ac+'" placeholder="'+ph+'" value="'+esc(v||'')+'"></div>';
 b.insertAdjacentHTML('beforeend','<dialog id="msDet" data-stay="1" aria-labelledby="msDetT"><form class="dlg" novalidate><h2 id="msDetT">Welcome to the club!</h2><p class="mute">Tell us a little about you. We’ll send a welcome email.</p><div class="two">'
  +f('dFn','First name','text','given-name','First name',ex.first)+f('dLn','Last name','text','family-name','Last name',ex.last)+'</div>'+f('dEm','Email','email','email','name@gmail.com',ex.email)
  +'<div><label for="dPh">Phone number</label><div class="cc"><span aria-hidden="true">+91</span><input id="dPh" type="tel" inputmode="numeric" maxlength="16" autocomplete="tel-national" placeholder="10-digit mobile number" value="'+esc(ex.phone||'')+'"></div></div>'+refBox+needBoxes(needGet('me'))+'<p class="err" id="dMsg" role="status"></p><button class="btn b" type="submit">Submit</button></form></dialog>');
 const d=$('msDet'),bad=(id,t)=>{$('dMsg').textContent=t;$(id).focus()};
 d.addEventListener('cancel',e=>e.preventDefault());d.addEventListener('input',()=>{$('dMsg').textContent=''});
 d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=id=>$(id).value.trim(),em=v('dEm').toLowerCase(),ph=phone10(v('dPh'));
  if(v('dFn').length<2)return bad('dFn','Type your first name.');if(!v('dLn'))return bad('dLn','Type your last name.');
  if(!mailOk(em))return bad('dEm','Enter your email, like name@gmail.com');if(!phoneOk(ph))return bad('dPh','Enter a 10-digit Indian mobile number.');
  const other=findAcct('email',em)||findAcct('phone',ph);
  if(other){$('dMsg').innerHTML='You already have an account with this '+(findAcct('email',em)?'email':'phone number')+'. <button type="button" class="lnk" id="dOther">Log in to it</button>';
   $('dOther').onclick=()=>{signOut();location.href='login.html'};return $('dOther').focus()}
  const ref=$('dRef')&&!usedRef?v('dRef').toUpperCase().replace(/\s+/g,''):'';
  if(ref&&!/^TEC[A-Z0-9]{6}$/.test(ref))return bad('dRef','Check the referral code. It starts with TEC and has 9 characters.');
  if(ref&&ref===refCode)return bad('dRef','This is your own code. Use a friend’s code, or leave it empty.');
  const nd=needRead(d);if(!nd.length){$('dMsg').textContent='Tick what you need, at least one.';d.querySelector('[name=need]').focus();return}save('tec-need-me',nd);
  if(ref){save('tec-refby-me',ref);walletAdd('in',CLUB.REF_FRIEND,'Welcome coins, with friend’s code '+ref,{kind:'gift'})}
  exSave(Object.assign(ex,{first:v('dFn'),last:v('dLn'),name:v('dFn')+' '+v('dLn'),email:em,phone:ph}));d.close();wantPlan.get()?location.href='plans.html':location.reload()});
 openD(d);const first=[...d.querySelectorAll('input')].find(i=>!i.value);if(first)first.focus()}
document.documentElement.classList.add('ready');
})();
