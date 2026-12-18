/* login.html page script */
/* left panel picture: four rows of example members, help flowing toward "You" */
window.addEventListener('load',()=>{const T=window.TECF,el=document.getElementById('lart');if(!T||!el)return;
 const W=420,H=320,rows={1:[110,310],2:[70,210,350],3:[40,150,270,380],4:[30,120,210,300,390]},ys={1:36,2:112,3:190,4:272},R=24;let L='',N='',c=0;
 const pt=(k,i)=>[rows[k][i],ys[k]];
 [[1,2],[2,3],[3,4]].forEach(([u,d])=>rows[d].forEach((x,i)=>{let best=rows[u].map((q,j)=>[j,Math.abs(q-x)]).sort((a,b)=>a[1]-b[1]).slice(0,2);best.forEach(([j])=>{const q=pt(u,j);L+='<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+x+'" y2="'+ys[d]+'" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>'})}));
 const you=pt(3,2),hl=[pt(2,1),pt(2,2),pt(1,1),pt(4,1),pt(4,2),pt(4,3)];let H2='';
 hl.forEach((q,i)=>{const col=q[1]>you[1]?'#35C78E':'#FFC233';H2+='<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+you[0]+'" y2="'+you[1]+'" stroke="'+col+'" stroke-width="4" stroke-linecap="round"/><line class="lfl" x1="'+q[0]+'" y1="'+q[1]+'" x2="'+you[0]+'" y2="'+you[1]+'" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'});
 [1,2,3,4].forEach(k=>rows[k].forEach((x,i)=>{if(k===3&&i===2)return;N+='<g class="lb" style="animation-delay:'+(-(c%7)*.5)+'s">'+T.face(x,ys[k],R,k,c++)+'</g>'}));
 N+='<circle class="lrg" cx="'+you[0]+'" cy="'+you[1]+'" r="36" fill="#fff" opacity=".5"/><circle cx="'+you[0]+'" cy="'+you[1]+'" r="38" fill="#fff" opacity=".25"/><g class="lb">'+T.face(you[0],you[1],33,3,0)+'</g><rect x="'+(you[0]-24)+'" y="'+(you[1]+26)+'" width="48" height="20" rx="10" fill="#FFC233" stroke="#16181F" stroke-width="2"/><text x="'+you[0]+'" y="'+(you[1]+41)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="12" fill="#16181F">You</text>';
 el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Engineers helping each other">'+L+H2+N+'</svg>'});
{
/* member ID: 9 letters and numbers, made once at first log in.
   Letters and numbers that look alike (0/O, 1/I) are left out. On the real site the
   server should make the ID and check it isn't already used. */
const $=id=>document.getElementById(id),f=$('lf'),m=$('msg');
const say=(el,t)=>{el.style.display=t?'block':'none';el.textContent=t||''};
document.querySelectorAll('.demo a').forEach(x=>x.addEventListener('click',e=>{const k=new URL(x.href).searchParams.get('rank');memberId(k);
  if(setupDone(k)&&profilePct(k)===100){e.preventDefault();location.href=dashFor(k)}}));
/* where a logged-in member goes: dashboard (all set), setup (paid), or their free Explorer page */
const dest=()=>{const ready=setupDone('me');return ready?dashFor('me'):hasPaid('me')?'setup.html?me=1':'onboarding.html?me=1#home'};
const prettyLogin=v=>{const d=phoneOf(v);return d?'+91 '+d.slice(0,5)+' '+d.slice(5):String(v)};
let goTo='onboarding.html';
/* after any way of logging in: remember who, start the 30-day session, then open their page */
const finish=(loginId,via,el,newAcct)=>{switchMe(loginId);try{localStorage.setItem('tec-login-id',JSON.stringify(loginId));localStorage.setItem('tec-login-via',via)}catch(e){}
  loginStamp();memberId('me');const paid=hasPaid('me');
  /* not paid yet: they are a free Explorer (the page asks for a WhatsApp number if there isn't one) */
  if(!paid){const ex=exGet()||{name:'',phone:'',since:new Date().toISOString().slice(0,10)};
    if(!ex.email&&/@/.test(loginId))ex.email=String(loginId);const ph=phoneOf(loginId);if(ph)ex.phone=ph;exSave(ex)}
  goTo=dest();
  say(el,goTo.startsWith('dashboard')?'Welcome back! Opening your dashboard…':paid?'Welcome back! Opening your setup…':newAcct||XMODE?'You’re in. Opening your club page…':'Logged in. Opening your page…');
  setTimeout(()=>{location.href=goTo},800)};
/* Free sign-up (?explorer=1): first name, last name, email and WhatsApp number, no payment */
const XMODE=new URLSearchParams(location.search).has('explorer');
if(XMODE){$('tg').textContent='Free';$('lh').textContent='Join free';
  $('ls').textContent='Free for every engineer. No card needed.';
  f.hidden=false;$('pf').hidden=true;$('xNew').hidden=true;$('sampleBox').hidden=true;$('xAlready').hidden=false;document.title='Join free · Top Engineers Club'}
/* already logged in on this device (within 30 days): no need to log in again */
{const who=loginGet();if(who&&sessionLeft()>0){$('forms').hidden=true;$('stillIn').hidden=false;$('xAlready').hidden=true;$('xNew').hidden=true;
  $('stWho').textContent=prettyLogin(who);const d=sessionLeft();$('stLeft').textContent='You stay logged in on this device for '+d+' more day'+(d===1?'':'s')+'.';
  goTo=dest();$('stGo').href=goTo;
  $('stOut').addEventListener('click',()=>{signOut();$('stillIn').hidden=true;$('forms').hidden=false;(XMODE?$('id'):$('pu')).focus()})}}
const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
/* joining free: the rank comes only from the quiz they just took (?rank=N); a direct join starts at Rank 0 */
const joinRank=()=>{const r=+new URLSearchParams(location.search).get('rank');try{r>=1&&r<=4?localStorage.setItem('tec-quiz-rank',String(r)):localStorage.removeItem('tec-quiz-rank')}catch(e){}};
/* ---------- Gmail (demo: the live site uses Google's own sign-in window) ---------- */
const gD=$('gD');
$('gBtn').addEventListener('click',()=>{$('gEm').value='';say($('gmsg'),'');try{gD.showModal()}catch(e){gD.setAttribute('open','')}$('gEm').focus()});
$('gX').addEventListener('click',()=>gD.close());gD.addEventListener('click',e=>{if(e.target===gD)gD.close()});
$('gf').addEventListener('submit',e=>{e.preventDefault();const v=$('gEm').value.trim().toLowerCase();
  if(!okEmail(v)){say($('gmsg'),'Enter your full Gmail address.');return}
  gD.close();if(XMODE)joinRank();finish(v,'google',$('msg'),false)});
/* ---------- join free: phone number and password ---------- */
const phone10=v=>String(v||'').replace(/[\s()+-]/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
f.addEventListener('submit',async e=>{e.preventDefault();
  const dg=phone10($('id').value),pw=$('xp').value;
  if(!/^[6-9]\d{9}$/.test(dg)){say(m,'Enter a 10-digit Indian mobile number.');$('id').focus();return}
  if(pw.length<8){say(m,'Use 8 or more characters for the password.');$('xp').focus();return}
  if(credGet()[dg]){say(m,'This number already has an account. Log in instead.');return}
  await saveCred(dg,pw);joinRank();finish(dg,'password',m,true)});
['id','xp'].forEach(k=>$(k).addEventListener('input',()=>say(m,'')));

/* ---------- password (demo) ----------
   Demo only: a salted SHA-256 of the password is kept in this browser. The real site must keep
   passwords on a server with a slow hash (bcrypt or argon2), rate-limit tries and offer a safe password reset. */
const credGet=()=>{try{return JSON.parse(localStorage.getItem('tec-cred'))||{}}catch(e){return{}}};
const sha=async t=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const normId=v=>{v=String(v||'').trim();if(v.includes('@'))return v.toLowerCase();return v.replace(/[\s()+-]/g,'').replace(/^(91|0)(?=\d{10}$)/,'')};
const saveCred=async(id,pw)=>{const salt=[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');const c=credGet();c[id]={s:salt,h:await sha(salt+':'+pw)};try{localStorage.setItem('tec-cred',JSON.stringify(c))}catch(e){}};
document.querySelectorAll('[data-eye]').forEach(b=>b.addEventListener('click',()=>{const i=$(b.dataset.eye),on=i.type==='password';i.type=on?'text':'password';b.textContent=on?'Hide':'Show';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Hide password':'Show password')}));
$('pf').addEventListener('input',()=>say($('pmsg'),''));
$('pf').addEventListener('submit',async e=>{e.preventDefault();const id=phone10($('pu').value),pw=$('pp').value,pm=$('pmsg');
  if(!id){say(pm,'Enter your phone number.');$('pu').focus();return}
  if(!/^[6-9]\d{9}$/.test(id)){say(pm,'Enter a 10-digit mobile number.');$('pu').focus();return}
  if(!pw){say(pm,'Enter your password.');$('pp').focus();return}
  const c=credGet()[id];
  if(!c){say(pm,'No account with this number. Check it, or join free.');return}
  if(await sha(c.s+':'+pw)!==c.h){say(pm,'Wrong password. Try again.');$('pp').select();return}
  finish(id,'password',pm,false)});
/* admin: small team link with a demo passcode */
const td=$('teamD');
$('teamBtn').addEventListener('click',()=>{$('pass').value='';say($('tmsg'),'');teamView();try{td.showModal()}catch(e){td.setAttribute('open','')}if(!demoOn())$('pass').focus()});
$('teamX').addEventListener('click',()=>td.close());td.addEventListener('click',e=>{if(e.target===td)td.close()});
const teamView=()=>{const on=demoOn();$('teamIn').hidden=on;$('teamOk').hidden=!on;$('sampleBox').hidden=!on};
$('tf').addEventListener('submit',e=>{e.preventDefault();if($('pass').value.trim()==='2026'){try{localStorage.setItem('tec-demo','1')}catch(x){}teamView()}else say($('tmsg'),'Wrong passcode.')});
document.querySelectorAll('[data-free]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();
  const r=a.dataset.free,id='900000000'+r,nm=r==='4'?'Rohan':'Anita';
  switchMe(id);try{localStorage.setItem('tec-login-id',JSON.stringify(id));localStorage.setItem('tec-login-via','password');
   localStorage.removeItem('tec-onboard');localStorage.setItem('tec-quiz-rank',r);
   exSave({name:nm,phone:id,since:new Date().toISOString().slice(0,10)});liSave({url:'https://www.linkedin.com/in/sample-'+nm.toLowerCase(),at:new Date().toISOString().slice(0,10)})}catch(x){}
  loginStamp();location.href='onboarding.html#home'}));
$('teamEnd').addEventListener('click',()=>{try{localStorage.removeItem('tec-demo')}catch(x){}teamView();$('pass').value='';$('pass').focus()});
teamView();
/* a sample page opened without team access comes here with ?team=1 */
if(new URLSearchParams(location.search).has('team')){try{td.showModal()}catch(e){td.setAttribute('open','')}}
}
