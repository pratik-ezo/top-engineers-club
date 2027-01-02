/* Home page (index.html). Needs config.js, site.js, sample/data.js and faces.js.
   1. help button, phone bar   2. rank steps, quiz and FAQs   3. the pictures   4. the moving rows */
/* ---------- 1. help button and phone bar ---------- */
{
document.body.insertAdjacentHTML('beforeend','<div class="wa" id="wa"><p class="tip" id="waTip" role="status"><span>Need any help?</span><button type="button" id="waClose" aria-label="Hide message">×</button></p><a id="waBtn" href="#" target="_blank" rel="noopener" aria-label="Chat with Top Engineers Club support on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3.2 29l6.9-1.8c1.9 1 4 1.6 6 1.6 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.7-1.6-3.7-1.6-5.7 0-5.8 4.8-10.5 10.7-10.5s10.6 4.7 10.6 10.5S21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a></div>');
{/* support WhatsApp number: set once at the top of this file (SITE.WHATSAPP) */
const g=id=>document.getElementById(id);let mid='';try{const q=new URLSearchParams(location.search);mid=localStorage.getItem('tec-id-'+(q.get('me')?'me':(q.get('rank')||'')))||''}catch(e){}
g('waBtn').href='https://wa.me/'+SITE.WHATSAPP+'?text='+encodeURIComponent('Hi, I need help with Top Engineers Club.'+(mid?' My member ID: '+mid:''));
/* phones, public pages: a slim bar at the bottom with the main action and WhatsApp, so the round button never covers a card's button
   (member pages have their own tab bar, see member.js) */
{const li=!!loginGet(),onLogin=false;
 const main=onLogin?'':li?'<a class="pb-go" href="onboarding.html#home">My dashboard</a>':'<a class="pb-go" href="login.html?explorer=1">Join free</a>';
 document.body.insertAdjacentHTML('beforeend','<div class="pbar'+(onLogin?' solo':'')+'" id="pBar">'+main+'<a class="pb-wa" href="'+g('waBtn').href+'" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg><span>'+(onLogin?'Need help? Chat with us':'WhatsApp')+'</span></a></div>')}
const tip=g('waTip');let hidden=false;try{hidden=sessionStorage.getItem('tec-wa-hide')==='1'}catch(e){}
/* the "Need any help?" note shows once per visit, for 5 seconds, above the button.
   Not on phones: there it would cover buttons, and the green WhatsApp button speaks for itself. */
const show=()=>{if(hidden||innerWidth<700)return;tip.classList.add('on');setTimeout(()=>tip.classList.remove('on'),5000);hidden=true;try{sessionStorage.setItem('tec-wa-hide','1')}catch(e){}};
if(!hidden)setTimeout(show,3000);
g('waClose').addEventListener('click',()=>{hidden=true;tip.classList.remove('on');try{sessionStorage.setItem('tec-wa-hide','1')}catch(e){}})}
}
/* the top bar links */
document.querySelectorAll('.tbar').forEach(el=>{
  const cur=el.dataset.cur||'',L=el.dataset.l||'tb-l',Bc=el.dataset.b||'tb-b',q=new URLSearchParams(location.search),rk=+q.get('rank');
  const li=!!loginGet(),sample=rk>=1&&rk<=4&&demoOn(),join=cur==='login'&&q.get('explorer');
  const a=(h,t,c,k)=>k===cur?'':'<a class="'+c+'" href="'+h+'">'+t+'</a>';
  const dash='<a class="'+Bc+'" href="onboarding.html'+(sample&&!li?'?rank='+rk:'')+'#home">My dashboard</a>';
  if(cur==='member'){el.innerHTML=dash;return}
  const sec=cur==='home'?'<a class="'+L+' tb-nav" href="#why">Why join</a>':'';
  el.innerHTML=a('index.html','Home',L+(cur==='login'?'':' tb-nav'),'home')+sec+a('plans.html','Plans',L+' tb-nav','plans')+(cur==='home'?'<a class="'+L+' tb-nav" href="#faq">FAQs</a>':'')
   +(li?dash:(join?'<a class="'+L+'" href="login.html">Log in</a>':a('login.html','Log in',L,'login')+(cur==='login'?'':'<a class="'+Bc+'" href="login.html?explorer=1"><span class="tb-lg">Join free</span><span class="tb-sh">Join</span></a>')))});
/* ---------- 2. rank steps, quiz, FAQs ---------- */
{
/* quiz */
const LV={1:{n:LEVEL[1],d:'Industry experts, consultants',c:'#FF6B4A',st:'exp',lh:'What you get',learn:['Engineers at every level you can hire','Get known among senior engineers','Meet other industry experts'],earn:['Paid talks for members','Consulting work through the club','Hire good people at lower cost']},
2:{n:LEVEL[2],d:'5+ years of experience',c:'#FFC233',st:'work',lh:'What you’ll learn',learn:['Guidance and contacts from Experts','How to lead and manage teams','Help with certifications, chances to speak at events'],earn:['Teach PMP, SAP or ERP to Professionals','Paid workshops and guidance sessions','Your company’s referral bonus when someone you refer gets hired']},
3:{n:LEVEL[3],d:'1 to 4 years of experience',c:'#B9A8FF',st:'work',lh:'What you’ll learn',learn:['Career advice and job referrals from Seniors','Help with PMP, SAP and ERP certifications','Courses that help you become a Senior'],earn:['Teach weekend classes in Excel, SQL, Power BI and AI','Paid 1-to-1 guidance for students','Paid interview practice and CV checks']},
4:{n:LEVEL[4],d:'Students, freshers, interns',c:'#35C78E',st:'study',lh:'What you’ll learn',learn:['1-to-1 career guidance from Professionals','Interview practice and CV checks','Job and internship openings from members','Popular Udemy courses for your branch'],earn:['You can start earning when you become a Professional, or sooner with the Mentor plan.']}};
const Q={who:{q:'Where are you in your career?',o:[['study','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#cap\"/></svg> I’m studying engineering'],['fresh','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#rocket\"/></svg> I just finished college, or I’m an intern'],['work','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#briefcase\"/></svg> I have a full-time engineering job'],['exp','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#trophy\"/></svg> I run a business or I’m a consultant']]},
yrs:{q:'How many years have you worked?',o:[['0','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#seed\"/></svg> Less than 1 year'],['1','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#trend\"/></svg> 1 to 2 years'],['3','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#zap\"/></svg> 3 to 4 years'],['5','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#compass\"/></svg> 5 to 9 years'],['10','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#mountain\"/></svg> 10 years or more']]},
hire:{q:'Do you make hiring decisions?',o:[['yes','Yes, I hire or lead a team that hires'],['no','Not yet']]},
goal:{q:'Last one! What do you need most?',o:[['mentor','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#handshake\"/></svg> A senior to guide me'],['ref','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#target\"/></svg> A referral for a better job'],['cert','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#cert\"/></svg> Help with a certification'],['earn','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#rupee\"/></svg> To earn by teaching what I know'],['hire','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#search\"/></svg> Good engineers to hire']]}};
let A={},hist=[],pickedSt='work';
const steps=()=>{const s=['who'];if(A.who==='work')s.push('yrs');s.push('goal');return s};
const levelOf=()=>A.who==='exp'?1:A.who!=='work'?4:A.yrs==='0'?4:(A.yrs==='1'||A.yrs==='3')?3:2;
const whyOf=k=>A.who==='study'?'You’re still studying, so seniors a few years ahead of you will guide you.':A.who==='fresh'?'You’re just starting out, so seniors who were in your place a few years ago will guide you.':A.who==='exp'?'You run a business or you’re a consultant, so you fit with our industry experts.':A.yrs==='0'?'You have worked less than a year. You start as a Fresher and move up after your first full year.':(A.yrs==='1'||A.yrs==='3')?'You have worked 1 to 4 years.':A.yrs==='5'?'You have worked 5 or more years.':'You have worked 10 or more years.';
const above={1:'other Experts',2:'an Expert',3:'a Senior',4:'a Professional'};
const firstOf=(g,k)=>({mentor:k===1?'Join a meeting with other Experts.':'Ask to connect with '+above[k]+' who guides juniors.',ref:k===1?'Share job openings from your company with members.':'Look at the job openings and ask '+above[k]+' to refer you.',cert:k<=2?'Start or join a PMP, SAP or ERP study group.':'Join a PMP, SAP or ERP study group.',earn:k===4?'You can start earning when you become a Professional, or sooner with the Mentor plan. For now, get guidance so you’re ready.':k===1?'Give a paid talk to members.':'Teach a weekend class or give paid 1-to-1 guidance to '+levels(k+1)+'.',hire:'Share your job openings and meet checked Seniors and Professionals.'})[g];
/* first question: a "Click here" hand glides from answer to answer and taps each one. It goes to the answer under the mouse or keyboard, and rests while off screen */
const HAND='<span class="cue" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="4" r="5" fill="none" stroke="#5A35C8" stroke-width="1.8"/><g fill="#FFC94D" stroke="#1B1140" stroke-width="1.6"><path d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z"/><path d="M10 9v3M14 10v2M18 11v1.5"/></g></svg><b>Click here</b></span>';
let cueT,cueFit=()=>{};
const cue=()=>{clearTimeout(cueT);cueFit=()=>{};const c=$('quiz').querySelector('.cue');if(!c)return;
  const bs=[...$('quiz').querySelectorAll('.opts button')];let n=0;
  const fit=()=>{const b=bs[n];c.style.transform='translate('+(b.offsetLeft+b.offsetWidth-c.offsetWidth-8)+'px,'+(b.offsetTop+b.offsetHeight-c.offsetHeight+11)+'px)'};
  const to=k=>{n=k;c.classList.remove('tap');bs.forEach(b=>b.classList.remove('at'));fit()},tap=()=>{c.classList.add('tap');bs[n].classList.add('at')};
  cueFit=fit;fit();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const go=k=>{clearTimeout(cueT);if(!c.isConnected)return;if(document.hidden||$('find').classList.contains('paused')){cueT=setTimeout(()=>go(k),500);return}
    to(k);cueT=setTimeout(()=>{tap();cueT=setTimeout(()=>go((k+1)%bs.length),1100)},650)};
  const hold=k=>{clearTimeout(cueT);to(k);cueT=setTimeout(tap,450)},free=k=>{clearTimeout(cueT);cueT=setTimeout(()=>go((k+1)%bs.length),600)};
  bs.forEach((b,k)=>{b.addEventListener('mouseenter',()=>hold(k));b.addEventListener('mouseleave',()=>free(k));b.addEventListener('focus',()=>hold(k));b.addEventListener('blur',()=>free(k))});
  go(0)};
addEventListener('resize',()=>cueFit());if(document.fonts)document.fonts.ready.then(()=>cueFit());
const ask=()=>{const st=steps(),i=hist.length,key=st[i];if(!key)return result();const q=Q[key];
  $('quiz').innerHTML='<div class="pop"><div class="qtop"><span>'+(i===st.length-1?'Last question':'Question '+(i+1))+'</span><span class="dots">'+st.map((_,j)=>'<i'+(j<=i?' class="on"':'')+'></i>').join('')+'</span></div>'+'<p class="q">'+q.q+'</p><div class="opts'+(i===0?' hint':'')+'">'+q.o.map(o=>'<button type="button" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+(i?'':HAND)+'</div>'+(i?'<button type="button" class="lnk" id="qBack" >Back</button>':'')+'</div>';cue()};
const mark=()=>{};
const result=()=>{const k=levelOf(),l=LV[k];pickedSt=l.st;mark(k);quizRank=k;quizRankSet(k);pickWho(k);if(window.tecWhyPick)tecWhyPick(k);
  $('quiz').innerHTML='<div class="pop res"><p><b>This is your level</b></p><span class="lvb" style="background:'+l.c+'">'+l.n+' · '+l.d+'</span><p>'+whyOf(k)+(k===1?' Our team verifies every Expert application.':'')+'</p><div class="le"><div><h3>'+l.lh+'</h3><ul>'+l.learn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div><div><h3>How you can earn</h3><ul>'+l.earn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div></div><p><b>Your first step:</b> '+firstOf(A.goal,k)+'</p><a class="btn" href="login.html?explorer=1&rank='+k+'" id="goApply">Join free as '+anLevel(k)+'</a><button type="button" class="lnk" id="qAgain">Start again</button></div>'};
$('quiz').addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.v){const key=steps()[hist.length];A[key]=b.dataset.v;hist.push(key);if(key==='who'){delete A.yrs;delete A.hire}if(key==='yrs')delete A.hire;ask();return}
  if(b.id==='qBack'){delete A[hist.pop()];mark(0);ask();return}
  if(b.id==='qAgain'){A={};hist=[];mark(0);ask();return}
  if(b.id==='goApply'){quizRankSet(quizRank);pickWho(quizRank)}});
ask();


/* faq filter */
document.getElementById('fchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;document.querySelectorAll('#fchips button').forEach(x=>x.setAttribute('aria-pressed',x===b));let first=null;document.querySelectorAll('#fqlist .fq').forEach(f=>{const on=c==='*'||f.dataset.c===c;f.hidden=!on;if(on&&!first)first=f;if(!on)f.open=false});if(first&&!document.querySelector('#fqlist .fq[open]:not([hidden])'))first.open=true});
/* application: name, WhatsApp and LinkedIn now; email, experience and goals come in setup after we verify you */
let quizRank=0;
/* rank from the quiz is remembered; prices are shown only on the Plans page */
const pickWho=()=>{};

/* a friend's referral link (?ref=CODE) is kept and used at billing */
{const r=incomingRef();if(r&&!loginGet()){const e=$('refOn');e.hidden=false;e.textContent='Friend’s code '+r+' saved. You get '+coins(CLUB.REF_FRIEND)+' when you join free.'}}
}
/* on phones, keep the WhatsApp button off the hero picture until the visitor scrolls past it */
{const wa=document.getElementById('wa'),hero=document.querySelector('.hero');const away=()=>wa.classList.toggle('away',hero.getBoundingClientRect().bottom>innerHeight*0.35);away();addEventListener('scroll',away,{passive:true})}
/* ---------- 3. pictures ---------- */
(function(){
const T=window.TECF;if(!T)return;
const face=T.face,RC=T.RC,HD='font-family="Bricolage Grotesque,system-ui,sans-serif" font-weight="700"';
/* "Why join": flat two-tone graphics, no faces. INK, VIO and GLD are the page's own colours */
const INK='fill="#1B1140"',VIO='fill="#5A35C8"',GLD='fill="#FFC94D"',GLN='fill="none" stroke="#FFC94D" stroke-linecap="round" stroke-linejoin="round" stroke-width=';
/* one picture for each level: graduation cap, laptop, briefcase, certificate */
const LVART={
 4:['#D2F3E5','<path '+VIO+' d="M29 49v13.5c0 4.7 8.5 8.5 19 8.5s19-3.8 19-8.5V49L48 57.6z"/><path '+INK+' d="M48 25 80 39.5 48 54 16 39.5z"/><path '+INK+' d="M73.5 42h3v18h-3z"/><rect '+GLD+' x="72" y="59" width="6" height="9" rx="1.5"/>'],
 3:['#E8E1FF','<rect '+INK+' x="23" y="27" width="50" height="36" rx="4"/><rect fill="#fff" x="27" y="31" width="42" height="27" rx="1.5"/><path '+VIO+' d="M35 46h6v8h-6zM45 41h6v13h-6z"/><path '+GLD+' d="M55 35h6v19h-6z"/><path '+VIO+' d="M16 63h64l-3.5 7h-57z"/>'],
 2:['#FFE9B8','<path '+INK+' d="M38 34v-5a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5h-5v-5H43v5z"/><rect '+VIO+' x="18" y="34" width="60" height="38" rx="5"/><path '+INK+' d="M18 39a5 5 0 0 1 5-5h50a5 5 0 0 1 5 5v13H18z"/><rect '+GLD+' x="43" y="47" width="10" height="10" rx="2"/>'],
 1:['#FFD9CF','<rect '+INK+' x="18" y="24" width="60" height="41" rx="4"/><rect fill="#fff" x="22" y="28" width="52" height="33" rx="1.5"/><path '+INK+' d="M28 35h28v4H28z"/><path fill="#CFC6EE" d="M28 44h19v3H28zM28 51h15v3H28z"/><path '+VIO+' d="M57 56h12v20l-6-4-6 4z"/><circle '+GLD+' cx="63" cy="52" r="10"/><path '+INK+' d="M63 46.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8-3.4-1.8-3.4 1.8.7-3.8-2.8-2.7 3.8-.5z"/>']};
const lvArt=k=>'<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="22" fill="'+LVART[k][0]+'"/>'+LVART[k][1]+'</svg>';
/* table heads: one engineer with broken links, then the same engineer (in the level's colour) linked to others */
const linkArt=(k,on)=>{const P=[[7,9],[47,9],[7,45],[47,45]];return '<svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">'
 +P.map(([x,y])=>'<path d="M27 27 '+x+' '+y+'" stroke="'+(on?'#1B1140':'#A59FBA')+'" stroke-width="2"'+(on?'':' stroke-dasharray="2 4"')+'/><circle cx="'+x+'" cy="'+y+'" r="5" '+(on?VIO:'fill="#EFEDF4" stroke="#A59FBA" stroke-width="2"')+'/>').join('')
 +'<circle cx="27" cy="27" r="14.5" fill="'+(on?RC[k]:'#CBC6DA')+'"/><g fill="'+(on?'#1B1140':'#55516A')+'"><circle cx="27" cy="22.5" r="4.6"/><path d="M18.5 35.5c.6-5 4-7 8.5-7s7.9 2 8.5 7z"/></g></svg>'};
/* the small graphic beside each point */
const DUO={
 compass:'<circle '+INK+' cx="12" cy="12" r="10"/><path '+GLD+' d="M17.2 6.8 13.8 13.8 10.2 10.2z"/><path fill="#fff" d="M6.8 17.2 10.2 10.2 13.8 13.8z"/>',
 cap:'<path '+VIO+' d="M5.5 12v4.8c0 1.7 2.9 3.2 6.5 3.2s6.5-1.5 6.5-3.2V12L12 15.2z"/><path '+INK+' d="M12 4 23 9.3 12 14.6 1 9.3zM20.4 10.5H22V17h-1.6z"/>',
 briefcase:'<path '+INK+' d="M8.5 7V5.2A2.2 2.2 0 0 1 10.7 3h2.6a2.2 2.2 0 0 1 2.2 2.2V7h-2V5h-3v2z"/><rect '+VIO+' x="2" y="7" width="20" height="13.5" rx="2"/><path '+INK+' d="M2 9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4H2z"/><rect '+GLD+' x="10.2" y="11.2" width="3.6" height="3.6" rx=".7"/>',
 rupee:'<circle '+INK+' cx="12" cy="12" r="10"/><path '+GLN+'"1.7" d="M8.3 7h7.4M8.3 10.2h7.4M8.3 7h2.2a3.2 3.2 0 0 1 0 6.4H8.3l5 4.4"/>',
 bell:'<path '+INK+' d="M12 2.5A6.5 6.5 0 0 0 5.5 9v5l-2 3.5h17l-2-3.5V9A6.5 6.5 0 0 0 12 2.5z"/><path '+VIO+' d="M9 19h6a3 3 0 0 1-6 0z"/><circle '+GLD+' stroke="#FFF3D3" stroke-width="1.4" cx="18" cy="5.5" r="3.8"/>',
 trend:'<path '+VIO+' d="M3 14h4.5v7H3zM9.8 9h4.5v12H9.8z"/><path '+INK+' d="M16.5 3.5H21V21h-4.5z"/>',
 chat:'<path '+INK+' d="M4 3h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-4 3.2V13a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path '+VIO+' d="M19 9h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v3l-3.8-3H11a2 2 0 0 1-2-2v-2h6.5a3.5 3.5 0 0 0 3.5-3.5z"/>',
 shield:'<path '+INK+' d="M12 2l8.5 3v6.5c0 5-3.6 8.7-8.5 10.5-4.9-1.8-8.5-5.5-8.5-10.5V5z"/><path '+GLN+'"2.2" d="M8 12l3 3 5.2-6"/>',
 clock:'<circle '+INK+' cx="12" cy="12" r="10"/><path '+GLN+'"2" d="M12 6.5V12l3.6 2.2"/>',
 network:'<path d="M4.5 5l15 14M19.5 5l-15 14" stroke="#1B1140" stroke-width="1.8"/><circle '+INK+' cx="12" cy="12" r="4"/><g '+VIO+'><circle cx="4.5" cy="5" r="2.9"/><circle cx="19.5" cy="5" r="2.9"/><circle cx="4.5" cy="19" r="2.9"/><circle cx="19.5" cy="19" r="2.9"/></g>',
 users:'<g '+VIO+'><circle cx="16.3" cy="8" r="3.3"/><path d="M10 20.5c.2-4.6 2.8-7 6.3-7s6 2.4 6.2 7z"/></g><g '+INK+' stroke="#FFF3D3" stroke-width="1.2"><circle cx="8.5" cy="7.5" r="4.3"/><path d="M1 21c0-5 3.2-8 7.5-8s7.5 3 7.5 8z"/></g>',
 medal:'<path '+VIO+' d="M6.5 2h11l-3 8.5h-5z"/><circle '+INK+' cx="12" cy="15.2" r="6.8"/><path '+GLD+' d="M12 11.2l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z"/>'};
const duo=n=>'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">'+DUO[n]+'</svg>';
const pic=(r,i,s,o)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100" aria-hidden="true">'+face(50,50,47,r,i,o||{})+'</svg>';

/* hero, first picture: one engineer alone. A question goes out to one person at a time, lights up, then fades with no answer (.ask, .noa and .sigh in home.css) */
function alone(){const P=[[28,34],[92,20],[258,20],[322,34],[60,92],[290,92]],c='#9A90C4',wait=i=>'animation-delay:'+[0,2,5,3,4,1][i]*1.5+'s';
 return '<svg class="alone" viewBox="0 0 350 118" role="img" aria-label="One engineer on their own, with no one to ask.">'+P.map(([x,y])=>'<path d="M'+x+' '+y+'L175 60" stroke="'+c+'" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/>').join('')
  +P.map(([x,y],i)=>'<circle class="ask" cx="175" cy="60" r="4.5" fill="#fff" style="--x:'+(x-175)+'px;--y:'+(y-60)+'px;'+wait(i)+'"/>').join('')
  +P.map(([x,y],i)=>'<g class="noa" style="color:'+c+';'+wait(i)+'"><circle cx="'+x+'" cy="'+y+'" r="14" fill="#1B1140" stroke="currentColor" stroke-width="1.6"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="17" '+HD+' fill="currentColor">?</text></g>').join('')+'<g class="sigh">'+face(175,60,44,3,'alone')+'</g></svg>'}
/* hero, second picture: the four ranks. Gold lines are seniors helping you, green lines are juniors you help.
   It builds up around "You" once, then repeats: help travels down from the seniors, reaches you, and goes on to the juniors (.hn in home.css) */
function network(){const Y=[34,102,178,256],N=[2,3,4,5],X=(r,i)=>204+(i-(N[r]-1)/2)*[104,84,68,57][r],you=[X(2,2),Y[2]];let L='',H='',B='',F='';
 for(let r=0;r<3;r++)for(let i=0;i<N[r];i++)for(let j=0;j<N[r+1];j++)if(Math.abs(X(r,i)-X(r+1,j))<75)L+='<path d="M'+X(r,i)+' '+Y[r]+'L'+X(r+1,j)+' '+Y[r+1]+'" stroke="#4A3C85" stroke-width="1.6"/>';
 const NOD={'1,1':0,'1,2':.3,'0,1':.6,'3,2':3.4,'3,3':3.7},
  man=(x,y,d,t,s)=>{const o='transform-origin:'+x+'px '+y+'px;';return '<g class="pop" style="'+o+'--d:'+d.toFixed(2)+'s">'+(t==null?s:'<g class="nod" style="'+o+'--t:'+t+'s">'+s+'</g>')+'</g>'};
 const to=(r,i,c,up,t)=>{const a=[X(r,i),Y[r]],[s,e]=up?[a,you]:[you,a],d='M'+s[0]+' '+s[1]+'L'+e[0]+' '+e[1];H+='<path class="draw" pathLength="1" d="'+d+'" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>';
  B+='<circle class="bead" cx="'+s[0]+'" cy="'+s[1]+'" r="6.5" fill="#fff" stroke="'+c+'" stroke-width="3" style="--x:'+(e[0]-s[0])+'px;--y:'+(e[1]-s[1])+'px;--t:'+t+'s"/>'};
 to(1,1,'#FFC94D',1,0);to(1,2,'#FFC94D',1,.3);to(0,1,'#FFC94D',1,.6);to(3,2,'#35C78E',0,2.2);to(3,3,'#35C78E',0,2.5);
 N.forEach((n,r)=>{for(let i=0;i<n;i++)if(!(r===2&&i===2))F+=man(X(r,i),Y[r],.25+Math.hypot(X(r,i)-you[0],Y[r]-you[1])*.003,NOD[r+','+i],face(X(r,i),Y[r],24,r+1,i+(r===3?0:r)))});
 return '<svg class="hn" viewBox="0 0 350 292" role="img" aria-label="A network of four levels of engineers. Seniors above help you, and you help juniors below."><g class="fade">'+L+'</g>'+H+B+'<circle class="ring" cx="'+you[0]+'" cy="'+you[1]+'" r="36" fill="none" stroke="#FFC94D" stroke-width="4" style="transform-origin:'+you[0]+'px '+you[1]+'px"/>'+F+man(you[0],you[1],0,1.4,face(you[0],you[1],35,3,'you')
  +'<rect x="'+(you[0]-24)+'" y="'+(you[1]+22)+'" width="48" height="24" rx="12" fill="#FFC94D" stroke="#17181F" stroke-width="2"/><text x="'+you[0]+'" y="'+(you[1]+39)+'" text-anchor="middle" font-size="15" '+HD+' fill="#17181F">You</text>')
  +[1,2,3,4].map(k=>'<text x="0" y="'+(Y[k-1]+5)+'" font-size="12" '+HD+' fill="#fff">'+LEVEL[k]+'</text>').join('')+'</svg>'}

/* ---------- why join: for each rank, the pain on the left and what the network gives on the right, each with its own graphic (DUO, above) ---------- */
const WHY={
 4:{who:'Students and new graduates',icons:['compass','cap','briefcase','rupee'],
  pains:["Don't know which path to take","Never seen real work life","CV lost in a big pile","Need pocket money, no skill to sell"],
  sols:["Seniors guide you","Learn from people already working","Get a job referral","Earn while you learn"]},
 3:{who:'Working engineers, early in their career',icons:['bell','trend','chat','rupee'],
  pains:["Stuck in one job","Skills getting old","No senior to ask","Want extra income, no idea how"],
  sols:["Get job alerts","Upskill with seminars and seniors","Ask Seniors and Experts","Teach juniors and earn"]},
 2:{who:'Experienced engineers',icons:['chat','shield','clock','network'],
  pains:["Career plateau","Hard to find honest engineers","No time or place to mentor","Network stays inside one company"],
  sols:["Talk to Experts","Meet engineers we know","Mentor in your own time","Meet people across companies"]},
 1:{who:'Retired or very senior engineers',icons:['compass','users','medal','rupee'],
  pains:["Knowledge, but no one to pass it to","Feel cut off after work life","Experience not seen outside office","Want to stay useful and earn"],
  sols:["Guide the next generation","Stay connected with engineers","Be known as an expert","Teach and earn"]}
};
const whyCard=k=>{const w=WHY[k];return '<article class="wc" data-k="'+k+'" aria-label="'+LEVEL[k]+': '+w.who+'"><p class="wh">'+w.who+'</p><div class="wt" role="table"><div role="row"><div class="wp" role="columnheader">'+linkArt(k,false)+'<b>The pain</b></div><div class="wn" role="columnheader">'+linkArt(k,true)+'<b>In the network</b></div></div>'
 +w.pains.map((p,j)=>'<div role="row"><div class="wp" role="cell">'+p+'</div><div class="wn" role="cell"><span class="wi" aria-hidden="true">'+duo(w.icons[j])+'</span><span>'+w.sols[j]+'</span></div></div>').join('')+'</div></article>'};
let wk=4;const TABS=[4,3,2,1],NAME={4:'Student, intern',3:'1 to 4 years',2:'5+ years',1:'Consultant'};
/* all four ranks sit in the same place and only one shows, so the page below never moves when the rank changes */
const showRank=()=>{document.querySelectorAll('#wtabs button').forEach(b=>{const on=+b.dataset.k===wk;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
 document.querySelectorAll('#stairs .step,#wgrid .wc').forEach(c=>c.classList.toggle('on',+c.dataset.k===wk))};
function init(){
 $('heroAlone').innerHTML=alone();$('heroNet').innerHTML=network();
 /* the network picture plays only while it is on screen, so phones see it build up when they scroll to it */
 {const n=$('heroNet').firstChild;if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>n.classList.toggle('on',e.isIntersecting)),{threshold:.25}).observe($('heroNet'));else n.classList.add('on')}
 $('semFaces').innerHTML=[[4,2],[3,1],[2,0],[1,3]].map(f=>pic(f[0],f[1],34)).join('');
 document.querySelectorAll('[data-face]').forEach(e=>{e.innerHTML=e.dataset.face.split(' ').map(f=>{const [r,i]=f.split(',');return pic(+r,+i,34)}).join('')});
 $('wtabs').innerHTML=TABS.map(k=>'<button type="button" role="tab" data-k="'+k+'" aria-controls="ranks"><b>'+LEVEL[k]+'</b><span>'+NAME[k]+'</span></button>').join('');
 $('wgrid').innerHTML=TABS.map(whyCard).join('');
 document.querySelectorAll('#stairs .step').forEach(c=>{const k=+c.className.match(/\bs([1-4])\b/)[1];c.dataset.k=k;c.querySelector('.top').insertAdjacentHTML('afterbegin',lvArt(k))});
 showRank();
 /* the ranks change by themselves every 4 seconds while this part is on screen, until someone touches it */
 let auto=!matchMedia('(prefers-reduced-motion:reduce)').matches,vis=false;const sec=$('why'),pick=k=>{auto=false;wk=k;showRank()};
 if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting})).observe($('ranks'));
 setInterval(()=>{if(auto&&vis&&!document.hidden){wk=TABS[(TABS.indexOf(wk)+1)%4];showRank()}},4000);
 ['pointerdown','keydown','mouseenter'].forEach(ev=>$('ranks').addEventListener(ev,()=>{auto=false}));
 $('wtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.k)});
 $('wtabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:3}[e.key];if(!d)return;e.preventDefault();pick(TABS[(TABS.indexOf(wk)+d)%4]);$('wtabs').querySelector('[data-k="'+wk+'"]').focus()});
 /* the quiz picks the same rank here */
 window.tecWhyPick=k=>{if(k>=1&&k<=4)pick(k)}}
init();
})();
/* ---------- 4. moving rows (examples) ---------- */
(function(){
const RC=RANK_COL;
/* Club members and Member stories: a stock photo with a level, marked Example on every card, and never with a name.
   Replace the story photos and quotes with real members' own before launch: Pexels doesn't allow its people to look like supporters */
const ph=(rank,i)=>window.TECF?'<svg class="av2" viewBox="0 0 72 72" aria-hidden="true">'+TECF.face(36,36,34,rank,i)+'</svg>':'';
const rk=k=>'<span class="rkp" style="background:'+RC[k]+'">'+LEVEL[k]+'</span>';
/* D26: visitors see what a card leads to ("Join free to …"); logged-in members go straight to the matching dashboard page */
const LI=!!loginGet();
const act=(visitor,member)=>'<span class="act">'+(LI?member:visitor)+'</span>';
const card=(inner,why,go)=>'<button type="button" class="mc" data-lock="'+esc(why)+'" data-go="'+esc(go||'onboarding.html#home')+'">'+inner+'</button>';

const members=SAMPLE.home.members;
const stories=SAMPLE.home.stories;
const day=s=>{const d=new Date(s+'T00:00:00');return{n:d.getDate(),m:d.toLocaleString('en-US',{month:'short'})}};
const events=SAMPLE.home.events;
const jobs=SAMPLE.jobs.slice(0,8);
const earn=[['Teach a paid class','Every level · Mentor plan','A weekend SQL or Excel class for juniors. The money goes to your club wallet.','rupee'],['Give paid 1-to-1 sessions','Professional and above · Member plan','Guide one junior at a time, at a time that suits you.','handshake'],['Speak at a seminar','Every level · Mentor plan','Mentors get speaker slots at club seminars.','mic'],['Refer a friend','Free for everyone','Your friend gets 100 TEC coins for joining. You get 200 when they pick a paid plan.','users'],['Share a job opening','Every member','Post a vacancy from your company and refer the people you trust.','briefcase']];

/* Our partners (sample names; the logos are drawn here, not taken from any company). PMARK: one flat mark for each, by name,
   in the partner's colour (lt is the lighter tone). A partner without a mark gets initials:
   recruitment agencies (rounded square), training institutes (circle), companies (hexagon) */
const lt='<g opacity=".45">',PMARK={
 'BrightPath Recruiters':'<path d="M14 30a14 14 0 0 1 28 0z"/>'+lt+'<path d="M24 34h8l6 10H18z"/></g>',
 'SkillNest Academy':'<path d="M12 26a16 16 0 0 0 32 0h-6a10 10 0 0 1-20 0z"/>'+lt+'<circle cx="28" cy="21" r="6.5"/></g>',
 'Vertex Plant Systems':'<path d="M12 14h9l7 15v15z"/>'+lt+'<path d="M44 14h-9l-7 15v15z"/></g>',
 'HireBridge Staffing':'<path d="M12 14h7v28h-7zM37 14h7v28h-7z"/>'+lt+'<path d="M19 23h18v15a9 9 0 0 0-18 0z"/></g>',
 'CADPro Training Centre':'<path d="M13 23l13.5 7.7V45L13 37z"/><path opacity=".75" d="M43 23l-13.5 7.7V45L43 37z"/>'+lt+'<path d="M28 12l14 8-14 8-14-8z"/></g>',
 'Meridian Infra Projects':'<path d="M12 44V14l10 8v22zM44 44V14l-10 8v22z"/>'+lt+'<path d="M24 24l4 3 4-3v20h-8z"/></g>',
 'Northline Talent Partners':'<path d="M28 11l15 33-15-8z"/>'+lt+'<path d="M28 11L13 44l15-8z"/></g>',
 'DataWise Institute':'<path d="M14 13h13a15 15 0 0 1 0 30H14z"/><path fill="#fff" d="M18.5 29h4v8h-4zM24.5 24h4v13h-4zM30.5 19h4v18h-4z"/>',
 'Orbitron Automation':'<circle cx="27" cy="29" r="13" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="27" cy="29" r="4.5"/><circle cx="38" cy="18" r="8" fill="#fff"/>'+lt+'<circle cx="38" cy="18" r="5"/></g>',
 'Sahyog Placements':'<circle cx="21.5" cy="28" r="9.5" fill="none" stroke="currentColor" stroke-width="5"/>'+lt+'<circle cx="34.5" cy="28" r="9.5" fill="none" stroke="currentColor" stroke-width="5"/></g>',
 'Udaan Tech Classes':'<path d="M45 12L11 27l12 5z"/><path d="M23 34.5l5 4-5 5.5z"/>'+lt+'<path d="M45 12L26 33l12 9z"/></g>',
 'Kalpa Software Labs':'<path d="M14 13h7v30h-7z"/>'+lt+'<path d="M42 13h-9L23 28l10 15h9L32 28z"/></g>'};
const partners=SAMPLE.home.partners;
const plogo=(name,kind,col)=>{if(PMARK[name])return '<svg class="plg" viewBox="0 0 56 56" aria-hidden="true"><rect x="1" y="1" width="54" height="54" rx="12" style="fill:#fff;stroke:var(--line);stroke-width:1.5"/><g fill="currentColor" style="color:'+col+'">'+PMARK[name]+'</g></svg>';
 const ini=name.split(' ').slice(0,2).map(w=>w[0]).join('');
 const shape=kind==='a'?'<rect x="2" y="2" width="52" height="52" rx="14"/>':kind==='t'?'<circle cx="28" cy="28" r="26"/>':'<path d="M28 2l22.5 13v26L28 54 5.5 41V15z"/>';
 return '<svg class="plg" viewBox="0 0 56 56" aria-hidden="true"><g fill="'+col+'">'+shape+'</g><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5">'+shape.replace('/>',' transform="translate(28 28) scale(.78) translate(-28 -28)"/>')+'</g><text x="28" y="34" text-anchor="middle" font-family="Bricolage Grotesque,system-ui,sans-serif" font-weight="700" font-size="18" fill="#fff">'+ini+'</text></svg>'};
const pcard=p=>'<div class="mc pcd">'+plogo(p[0],p[2],p[3])+'<b class="nm">'+esc(p[0])+'</b><span class="ptag t-'+p[2]+'">'+esc(p[1])+'</span></div>';

const rows=[
 ['rMem','users','Club members','Engineers one level above you',members.map(m=>card('<span class="exm">Example</span>'+ph(m[0],m[3])+'<b class="nm">'+esc(m[1])+'</b><span class="sb rs2">'+esc(m[2])+'</span>'+rk(m[0])+act('Join free to connect','Ask to connect'),'Join free to see who is in the club and send connection requests.','network.html')),'t-mem'],
 ['rSto','chat','Member stories','What members say',stories.map(s=>card('<span class="exm">Example</span><span class="qt">“'+esc(s[0])+'”</span><span class="by">'+ph(s[1],s[3])+'<span><b>'+LEVEL[s[1]]+' member</b><span class="sb">'+esc(s[2])+'</span></span></span>','Join free to read more member stories.','onboarding.html#home')),'t-sto'],
 ['rSem','calendar','Upcoming seminars','Talks and meetups coming up',events.map(e=>{const d=day(e.d);return card('<span class="rdt"><b>'+d.n+'</b><span>'+d.m+'</span></span><b class="nm">'+esc(e.t)+'</b><span class="sb">'+esc(e.place)+'</span><span class="sb rs2">'+esc(e.who)+'</span>'+act('Join free to save a seat','Save my seat'),'Join free to save your seat. Online seminars are free; level meetups are for members.','seminars.html')}),'t-sem'],
 ['rJob','briefcase','Latest jobs','Fresh openings from members',jobs.map(j=>card('<b class="nm">'+esc(j.title)+'</b><span class="sb">'+j.no+' · '+esc(j.company)+' · '+esc(j.loc)+'</span><span class="cl">'+j.ranks.map(rk).join('')+(j.ref?'<span class="rkp ref">Referral</span>':'')+'</span><span class="sb rs2">'+(!j.sal?esc(j.type):/month/.test(j.sal)?rupee(parseFloat(j.sal)*1e5)+' a month':'₹'+esc(j.sal)+' LPA')+' · '+esc(j.type)+'</span>'+act('Join free to see the job','See the job'),'Join free to see the full job and apply. The job portal is free.','jobs.html')),'t-job'],
 ['rEar','rupee','Earning opportunities','Ways members earn in the club',earn.map(x=>card('<span class="eic" aria-hidden="true"><svg class="i"><use href="assets/icons.svg#'+x[3]+'"/></svg></span><b class="nm">'+esc(x[0])+'</b><span class="sb">'+esc(x[1])+'</span><span class="sb rs2">'+esc(x[2])+'</span>'+act('Join free to start','How it works'),'Join free to start. Teaching, 1-to-1s and speaker slots come with the Mentor plan.','onboarding.html#earn')),'t-ear'],
 ['rPar','handshake','Our partners','Recruitment agencies, training institutes and companies',partners.map(pcard),'t-par']
];

const HOST={rMem:'rowsA',rSto:'rowsA',rSem:'rowsB',rJob:'rowsB',rEar:'rowsC',rPar:'rowsC'};
rows.forEach(r=>{const host=$(HOST[r[0]]);if(host)host.insertAdjacentHTML('beforeend','<div class="mrow '+r[5]+'"><div class="mr-h"><h3>'+r[2]+'</h3><span class="mr-t lg">'+r[3]+'</span><button type="button" class="mr-all" data-lock="Join free to see everything in this list." data-go="onboarding.html#home">See all</button></div>'
 +'<div class="mr-v" id="'+r[0]+'" tabindex="-1"><div class="mr-tr">'+r[4].join('')+'</div></div></div>')});
/* repeat the moving row (Club members) once so it loops without a gap; the other rows stand still and need no copy; the copy is hidden from screen readers and the tab key */
document.querySelectorAll('.t-mem .mr-tr,.t-par .mr-tr').forEach(t=>{const c=t.cloneNode(true);c.querySelectorAll('button').forEach(b=>{b.tabIndex=-1});c.setAttribute('aria-hidden','true');c.classList.add('dup');
 /* the copy gets its own ids (face clip paths), so no id appears twice on the page */
 let h=c.innerHTML;c.querySelectorAll('[id]').forEach(x=>{const id=x.id;h=h.split('id="'+id+'"').join('id="'+id+'c"').split('url(#'+id+')').join('url(#'+id+'c)').split('url(&quot;#'+id+'&quot;)').join('url(#'+id+'c)')});c.innerHTML=h;t.parentNode.appendChild(c);
 t.parentNode.style.setProperty('--n',t.children.length)});

/* rows that stand still: line them up with the page margin, and give mouse users ‹ › buttons to move through them */
const arrows=(h,v)=>{if(!v||!h)return;
 const ic='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#arrow"/></svg>';
 h.insertAdjacentHTML('beforeend','<span class="mr-arw"><button type="button" class="prev" aria-label="Scroll back">'+ic+'</button><button type="button" class="next" aria-label="Scroll forward">'+ic+'</button></span>');
 const [pb,nb]=h.querySelectorAll('.mr-arw button');
 const upd=()=>{pb.disabled=v.scrollLeft<4;nb.disabled=v.scrollLeft+v.clientWidth>=v.scrollWidth-4};
 const go=d=>v.scrollBy({left:d*Math.max(260,v.clientWidth*.8),behavior:'smooth'});
 pb.addEventListener('click',()=>go(-1));nb.addEventListener('click',()=>go(1));v.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()};
document.querySelectorAll('.t-sto,.t-sem,.t-job,.t-ear').forEach(row=>arrows(row.querySelector('.mr-h'),row.querySelector('.mr-v')));
/* the plan cards ("Start free, unlock more") */
arrows($('frNav'),$('frV'));

/* members-only popup */
const dlg=$('lockDlg');
/* the first card a visitor opens is shown in full ("a look inside"); after that, cards show the members-only note */
let peeked=false;try{peeked=sessionStorage.getItem('tec-peek')==='1'}catch(e){}
const setDlg=(t,note,href,label)=>{$('lockT').textContent=t;$('lockNote').textContent=note;$('lockGo').href=href;$('lockGoT').textContent=label};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lock]');if(!b)return;
 if(LI&&b.dataset.go){location.href=b.dataset.go;return}
 if(b.classList.contains('mc')&&!peeked){peeked=true;try{sessionStorage.setItem('tec-peek','1')}catch(err){}
  const pv=document.createElement('div');pv.className='peek';pv.innerHTML=b.innerHTML;pv.querySelectorAll('.act').forEach(x=>x.remove());
  $('lockWhy').textContent='';$('lockWhy').appendChild(pv);setDlg('A look inside',b.dataset.lock,'login.html?explorer=1','Join free')}
 else{$('lockWhy').textContent='';setDlg('Join free to continue',b.dataset.lock,'login.html?explorer=1','Join free')}
 try{dlg.showModal()}catch(err){dlg.setAttribute('open','')}});
/* touch a moving row to hold it still while you read; it starts again a few seconds after you let go */
document.querySelectorAll('.mr-v').forEach(v=>{let t;v.addEventListener('touchstart',()=>{clearTimeout(t);v.classList.add('hold')},{passive:true});
 v.addEventListener('touchend',()=>{clearTimeout(t);t=setTimeout(()=>v.classList.remove('hold'),3000)},{passive:true})});
$('lockX').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
/* pause the moving parts while they are off screen, to save battery on phones */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)));
 document.querySelectorAll('section').forEach(s=>io.observe(s))}
})();
