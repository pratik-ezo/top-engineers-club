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
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* staircase: each step has a member face (the same faces as the rest of the site);
   on laptops a dashed arrow runs from each rank down to the one below: "each one helps the next" */
const stairs=$('stairs'),sk=$('sticks');
const stairUp=()=>{const cs=[...stairs.querySelectorAll('.step')];cs.forEach(c=>c.style.minHeight=innerWidth<=900?'':'0px');if(innerWidth<=900)return;
  const H=Math.max(...cs.map(c=>c.offsetHeight));cs.forEach(c=>c.style.minHeight=H+'px')};
const addFaces=()=>{const T=window.TECF;if(!T)return;stairs.querySelectorAll('.step').forEach(c=>{if(c.querySelector('.sav'))return;const k=+c.className.match(/\bs([1-4])\b/)[1];
  c.querySelector('.top').insertAdjacentHTML('afterbegin','<span class="sav" aria-hidden="true"><svg viewBox="0 0 72 72">'+T.face(36,36,34,k,{4:0,3:1,2:2,1:3}[k])+'</svg></span>')})};
const drawSticks=()=>{stairUp();if(innerWidth<=900||!sk){if(sk)sk.innerHTML='';return}
  /* layout offsets, not screen boxes, so the scroll-in animation of the cards does not move the arrows */
  const pos=e=>{let x=0,y=0,n=e;while(n&&n!==stairs){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return [x,y]};
  const av=[...stairs.querySelectorAll('.step .sav')].map(e=>{const [x,y]=pos(e),w=e.offsetWidth||44;return [x+w/2,y+w/2,w/2]});
  if(av.length<4){sk.innerHTML='';return}
  let out='<defs><marker id="hlpA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#A78BFA"/></marker></defs>';
  /* DOM order s4,s3,s2,s1: the arrow goes from the higher rank (i+1) down to the lower (i) */
  for(let i=0;i<3;i++){const [x1,y1,r1]=av[i+1],[x0,y0,r0]=av[i];const sx=x1-r1-4,sy=y1,ex=x0+r0+6,ey=y0-4,mx=(sx+ex)/2,my=Math.min(sy,ey)-34;
    out+='<path d="M'+sx.toFixed(1)+' '+sy.toFixed(1)+' Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" fill="none" stroke="#A78BFA" stroke-width="2" stroke-dasharray="5 6" marker-end="url(#hlpA)"/>'
     +'<g class="spk" fill="#22D3EE"><path d="M'+mx.toFixed(1)+' '+(my+8).toFixed(1)+'l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/></g>'}
  sk.innerHTML=out};
const stairsGo=()=>{addFaces();drawSticks()};
if(window.TECF)stairsGo();else document.addEventListener('DOMContentLoaded',stairsGo);
addEventListener('resize',drawSticks);if(document.fonts)document.fonts.ready.then(drawSticks);

/* mobile menu */
const hdr=document.querySelector('header'),mb=$('menuBtn');
const setMenu=o=>{hdr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.innerHTML='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+(o?'x':'menu')+'"/></svg>';mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
mb.addEventListener('click',()=>setMenu(!hdr.classList.contains('open')));
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

/* quiz */
const LV={1:{n:'Rank 1',d:'Industry experts, consultants',c:'#FF6B4A',st:'exp',lh:'What you get',learn:['Engineers at every rank you can hire','Get known among senior engineers','Meet other industry experts'],earn:['Paid talks for members','Consulting work through the club','Hire good people at lower cost']},
2:{n:'Rank 2',d:'5+ years of experience',c:'#FFC233',st:'work',lh:'What you’ll learn',learn:['Guidance and contacts from Rank 1 experts','How to lead and manage teams','Help with certifications, chances to speak at events'],earn:['Teach PMP, SAP or ERP to Rank 3','Paid workshops and guidance sessions','Your company’s referral bonus when someone you refer gets hired']},
3:{n:'Rank 3',d:'1 to 4 years of experience',c:'#B9A8FF',st:'work',lh:'What you’ll learn',learn:['Career advice and job referrals from Rank 2','Help with PMP, SAP and ERP certifications','Courses that help you reach Rank 2'],earn:['Teach weekend classes in Excel, SQL, Power BI and AI','Paid 1-to-1 guidance for students','Paid interview practice and CV checks']},
4:{n:'Rank 4',d:'Students, freshers, interns',c:'#35C78E',st:'study',lh:'What you’ll learn',learn:['1-to-1 career guidance from Rank 3','Interview practice and CV checks','Job and internship openings from members','Free recorded starter courses'],earn:['You can start earning at Rank 3. After your first job, you can teach paid classes to students.']}};
const Q={who:{q:'Where are you right now?',o:[['study','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#cap\"/></svg> I’m studying engineering'],['fresh','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#rocket\"/></svg> I just finished college, or I’m an intern'],['work','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#briefcase\"/></svg> I have a full-time engineering job'],['exp','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#trophy\"/></svg> I run a business or I’m a consultant']]},
yrs:{q:'How many years have you worked?',o:[['0','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#seed\"/></svg> Less than 1 year'],['1','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#trend\"/></svg> 1 to 2 years'],['3','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#zap\"/></svg> 3 to 4 years'],['5','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#compass\"/></svg> 5 to 9 years'],['10','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#mountain\"/></svg> 10 years or more']]},
hire:{q:'Do you make hiring decisions?',o:[['yes','Yes, I hire or lead a team that hires'],['no','Not yet']]},
goal:{q:'Last one! What do you need most?',o:[['mentor','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#handshake\"/></svg> A senior to guide me'],['ref','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#target\"/></svg> A referral for a better job'],['cert','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#cert\"/></svg> Help with a certification'],['earn','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#rupee\"/></svg> To earn by teaching what I know'],['hire','<svg class=\"i\" aria-hidden=\"true\"><use href=\"assets/icons.svg#search\"/></svg> Good engineers to hire']]}};
let A={},hist=[],pickedSt='work';
const steps=()=>{const s=['who'];if(A.who==='work')s.push('yrs');s.push('goal');return s};
const levelOf=()=>A.who==='exp'?1:A.who!=='work'?4:A.yrs==='0'?4:(A.yrs==='1'||A.yrs==='3')?3:2;
const whyOf=k=>A.who==='study'?'You’re still studying, so seniors a few years ahead of you will guide you.':A.who==='fresh'?'You’re just starting out, so seniors who were in your place a few years ago will guide you.':A.who==='exp'?'You run a business or you’re a consultant, so you fit with our industry experts.':A.yrs==='0'?'You have worked less than a year. You start at Rank 4 and move up after your first full year.':(A.yrs==='1'||A.yrs==='3')?'You have worked 1 to 4 years.':A.yrs==='5'?'You have worked 5 or more years.':'You have worked 10 or more years.';
const above={1:'other Rank 1 experts',2:'a Rank 1 expert',3:'a Rank 2 senior',4:'a Rank 3 senior'};
const firstOf=(g,k)=>({mentor:k===1?'Join a meeting with other Rank 1 experts.':'Ask to connect with '+above[k]+' who guides juniors.',ref:k===1?'Share job openings from your company with members.':'Look at the job openings and ask '+above[k]+' to refer you.',cert:k<=2?'Start or join a PMP, SAP or ERP study group.':'Join a PMP, SAP or ERP study group.',earn:k===4?'You can start earning at Rank 3. For now, get guidance so you’re ready.':k===1?'Give a paid talk to members.':'Teach a weekend class or give paid 1-to-1 guidance to Rank '+(k+1)+'.',hire:'Share your job openings and meet checked Rank 2 and Rank 3 members.'})[g];
const ask=()=>{const st=steps(),i=hist.length,key=st[i];if(!key)return result();const q=Q[key];
  $('quiz').innerHTML='<div class="pop"><div class="qtop"><span>'+(i===st.length-1?'Last question':'Question '+(i+1))+'</span><span class="dots">'+st.map((_,j)=>'<i'+(j<=i?' class="on"':'')+'></i>').join('')+'</span></div>'+'<p class="q">'+q.q+'</p><div class="opts'+(i===0?' hint':'')+'">'+q.o.map(o=>'<button type="button" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+'</div>'+(i?'<button type="button" class="lnk" id="qBack" style="margin-top:12px">← Back</button>':'')+'</div>'};
const mark=()=>{};
const result=()=>{const k=levelOf(),l=LV[k];pickedSt=l.st;mark(k);quizRank=k;quizRankSet(k);pickWho(k);if(window.tecWhyPick)window.tecWhyPick(k);
  $('quiz').innerHTML='<div class="pop res"><p style="font-weight:700"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#sparkle"/></svg> This is your rank</p><span class="lvb" style="background:'+l.c+'">'+l.n+' · '+l.d+'</span><p>'+whyOf(k)+(k===1?' Our team verifies every Rank 1 application.':'')+'</p><div class="two"><div style="background:rgba(124,58,237,.14);border:1px solid rgba(167,139,250,.3)"><h3>'+l.lh+'</h3><ul>'+l.learn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div><div style="background:rgba(6,182,212,.10);border:1px solid rgba(34,211,238,.28)"><h3>How you can earn</h3><ul>'+l.earn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div></div><p class="first"><b>Your first step:</b> '+firstOf(A.goal,k)+'</p><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center"><a class="btn b" href="login.html?explorer=1&rank='+k+'" id="goApply">Join free as '+l.n+' →</a><button type="button" class="lnk" id="qAgain">Start again</button></div></div>'};
$('quiz').addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.v){const key=steps()[hist.length];A[key]=b.dataset.v;hist.push(key);if(key==='who'){delete A.yrs;delete A.hire}if(key==='yrs')delete A.hire;ask();return}
  if(b.id==='qBack'){delete A[hist.pop()];mark(0);ask();return}
  if(b.id==='qAgain'){A={};hist=[];mark(0);ask();return}
  if(b.id==='goApply'){quizRankSet(quizRank);pickWho(quizRank)}});
ask();


/* reveal + counter */
if('IntersectionObserver' in window&&!RM){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.remove('pre');io.unobserve(en.target)}}),{threshold:.15});
 document.querySelectorAll('.rv').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('pre');io.observe(e)}});
 /* safety net: never leave a section hidden */
 setTimeout(()=>document.querySelectorAll('.rv.pre').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.5)e.classList.remove('pre')}),4000)}
const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting||RM)return;co.unobserve(en.target);const e=en.target,to=+e.dataset.to,suf=e.dataset.suf||'',t0=performance.now();const st=t=>{const p=Math.min(1,(t-t0)/900);e.textContent=Math.round(to/2+to/2*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+suf;if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.5});
document.querySelectorAll('.cnt').forEach(e=>co.observe(e));

/* faq filter */
if(innerWidth<900){const f=document.getElementById('fq1');if(f)f.open=false}
document.getElementById('fchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;document.querySelectorAll('#fchips button').forEach(x=>x.setAttribute('aria-pressed',x===b));let first=null;document.querySelectorAll('#fqlist .fq').forEach(f=>{const on=c==='*'||f.dataset.c===c;f.hidden=!on;if(on&&!first)first=f;if(!on)f.open=false});if(first&&!document.querySelector('#fqlist .fq[open]:not([hidden])'))first.open=true});
/* application: name, WhatsApp and LinkedIn now; email, experience and goals come in setup after we verify you */
let quizRank=0;
/* rank from the quiz is remembered; prices are shown only on the Plans page */
const pickWho=()=>{};

/* a friend's referral link (?ref=CODE) is kept and used at billing */
{const r=incomingRef();if(r){const e=$('refOn');e.hidden=false;e.textContent='Friend’s code '+r+' saved. You get '+rupee(CLUB.REF_DISCOUNT)+' off when you pick a paid plan.'}}
/* CSS animations run only in sections on screen */
if('IntersectionObserver' in window){const so=new IntersectionObserver(es=>es.forEach(en=>en.target.classList.toggle('off',!en.isIntersecting)));document.querySelectorAll('section,.hero').forEach(x=>so.observe(x))}
}
/* on phones, keep the WhatsApp button off the hero picture until the visitor scrolls past it */
document.addEventListener('DOMContentLoaded',()=>{const wa=document.getElementById('wa'),hero=document.querySelector('.hero');const away=()=>wa.classList.toggle('away',hero.getBoundingClientRect().bottom>innerHeight*0.35);away();addEventListener('scroll',away,{passive:true})});
/* ---------- 3. pictures ---------- */
(function(){
'use strict';
const T=window.TECF;if(!T)return;
const face=T.face,GREY=T.GREY_DEF,RC=T.RC;let AHN=0;
const RN={1:'Experts',2:'Seniors',3:'Working engineers',4:'Students'};
const TINT={1:'#FFE3DB',2:'#FFF0C7',3:'#EAE4FF',4:'#D2F3E5'};
const INK='#16181F';
let bi=0;const bob=s=>'<g class="fb" style="animation-delay:'+(-((bi++)%7)*.6).toFixed(1)+'s">'+s+'</g>';

/* ---------- hero: the four-rank network (right) and the lonely engineer (left) ---------- */
function clubNet(W,Hc){
 Hc=Hc||340;const wide=W>=470,lw=wide?Math.min(130,W*.2):(W>=300?56:48),n4=wide?6:5;
 const R=Math.max(14,Math.min(44,(Hc-30)/9.4,(W-lw-12)/(n4*2.3))),f=R/25;
 const top=R+14,gap=(Hc-2*(R+14))/3,ys={1:top,2:top+gap,3:top+gap*2,4:top+gap*3},H=Hc;
 const x0=lw+R+6,x1=W-R-8,counts=wide?{1:3,2:4,3:5,4:6}:{1:2,2:3,3:4,4:5};
 const pos={};
 [1,2,3,4].forEach(k=>{const n=counts[k],full=counts[4],shrink=(full-n)/full*(x1-x0)/2*.9;pos[k]=[];
  for(let i=0;i<n;i++)pos[k].push([x0+shrink+(n===1?(x1-x0)/2-shrink:i*((x1-x0)-2*shrink)/(n-1)),ys[k]])});
 let L='';
 [[1,2],[2,3],[3,4]].forEach(([u,d])=>pos[d].forEach(p=>{pos[u].map(q=>[q,Math.hypot(q[0]-p[0],q[1]-p[1])]).sort((a,b)=>a[1]-b[1]).slice(0,2).forEach(([q])=>L+='<line class="lnk0" x1="'+q[0]+'" y1="'+q[1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>')}));
 const yi=Math.floor(counts[3]/2),you=pos[3][yi];
 const near=(k,n)=>pos[k].map(q=>[q,Math.abs(q[0]-you[0])]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(a=>a[0]);
 const hw=Math.max(3.5,R/6);let Hl='';
 const hl=(q,col)=>'<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+you[0]+'" y2="'+you[1]+'" stroke="'+col+'" stroke-width="'+hw+'" stroke-linecap="round"/><line class="flow" x1="'+q[0]+'" y1="'+q[1]+'" x2="'+you[0]+'" y2="'+you[1]+'" stroke="#fff" stroke-width="'+(hw*.55).toFixed(1)+'" stroke-linecap="round"/>';
 near(2,2).concat(near(1,1)).forEach(q=>Hl+=hl(q,'#FFC233'));
 near(4,3).forEach(q=>Hl+=hl(q,'#35C78E'));
 let N='',c=0;
 [1,2,3,4].forEach(k=>pos[k].forEach((p,i)=>{if(k===3&&i===yi)return;N+=bob(face(p[0],p[1],R,k,c++))}));
 const yr=R*1.38,tw=Math.max(40,52*f);
 N+='<circle class="ring" cx="'+you[0]+'" cy="'+you[1]+'" r="'+(yr+6)+'" fill="#fff" opacity=".5"/><circle class="ring r2" cx="'+you[0]+'" cy="'+you[1]+'" r="'+(yr+6)+'" fill="#fff" opacity=".5"/><circle cx="'+you[0]+'" cy="'+you[1]+'" r="'+(yr+9)+'" fill="#fff" opacity=".22"/>'+bob(face(you[0],you[1],yr,3,0))
  +'<rect x="'+(you[0]-tw/2)+'" y="'+(you[1]+yr-6)+'" width="'+tw+'" height="'+(22*Math.max(.9,f))+'" rx="12" fill="#FFC233" stroke="'+INK+'" stroke-width="2"/><text x="'+you[0]+'" y="'+(you[1]+yr+9*Math.max(.9,f)+4)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="'+(13*Math.max(.9,f))+'" fill="'+INK+'">You</text>';
 let Tx='';
 [1,2,3,4].forEach(k=>{const y=ys[k];
  if(lw>=100)Tx+='<text x="6" y="'+(y-1)+'" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="'+Math.min(17,Math.max(14,15*f))+'" fill="#fff">Rank '+k+'</text><text x="6" y="'+(y+16)+'" font-family="system-ui,sans-serif" font-size="'+Math.min(13,Math.max(12,12.5*f))+'" fill="#fff" opacity=".85">'+RN[k]+'</text>';
  else Tx+='<text x="2" y="'+(y+4)+'" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="12.5" fill="#fff">Rank '+k+'</text>'});
 return {h:H,svg:'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="A network of four ranks of engineers. Each member is linked to seniors above and juniors below.">'+L+Hl+N+Tx+'</svg>'};
}
function alone(W,Hc){
 Hc=Hc||260;const R=Math.max(26,Math.min(Hc*.17,W*.13,64)),cx=W/2,cy=Hc/2,spx=W*.38,spy=Hc*.36,qr=Math.max(12,R*.36);
 let a='',i=0;
 [[-.62,-.9],[0,-1],[.62,-.9],[-1,.05],[1,.05],[-.62,.95],[.62,.95]].forEach(([dx,dy])=>{const x=cx+dx*spx,y=cy+dy*spy;
  a+='<line class="out" x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#B9BCC6" stroke-width="2.5"/><g class="qb" style="animation-delay:'+(-(i++)*.45).toFixed(2)+'s"><circle cx="'+x+'" cy="'+y+'" r="'+qr+'" fill="#F3F3F3" stroke="#B9BCC6" stroke-width="2.5"/><text x="'+x+'" y="'+(y+qr*.36)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="'+(qr*1.05)+'" fill="#9A9DA8">?</text></g>'});
 return '<svg viewBox="0 0 '+W+' '+Hc+'" width="'+W+'" height="'+Hc+'" role="img" aria-label="One engineer on their own, with no one to ask.">'+GREY+a+'<g class="sway">'+face(cx,cy,R,3,0,{grey:true,sad:true})+'</g></svg>';
}
function drawHero(){
 const an=$('heroAlone'),nt=$('heroNet');if(!an||!nt)return;
 const r=e=>{const b=e.getBoundingClientRect();return[Math.round(b.width),Math.round(b.height)]};
 const [wa,ha]=r(an),[wn,hn]=r(nt);
 if(wa>60&&ha>40&&(wa!==an._w||ha!==an._h)){an._w=wa;an._h=ha;an.innerHTML=alone(wa,ha)}
 if(wn>120&&hn>90&&(wn!==nt._w||hn!==nt._h)){nt._w=wn;nt._h=hn;bi=0;nt.innerHTML=clubNet(wn,hn).svg}
}

/* ---------- why join: one card per rank. Left = the pain, right = who in the network helps ---------- */
const WHY={
 4:{name:'Students',who:'College engineers',fi:2,help:[2,3,2,3],
  pains:["Don't know which path to take","Never seen real work life","CV lost in a big pile","Need pocket money, no skill to sell"],
  sols:["Seniors guide you","Learn from people already working","Get a job referral","Earn while you learn"]},
 3:{name:'Working engineers',who:'Early and mid career',fi:1,help:[2,2,1,4],
  pains:["Stuck in one job","Skills getting old","No senior to ask","Want extra income, no idea how"],
  sols:["Get job alerts","Upskill with seminars and seniors","Ask Rank 2 and Rank 1 members","Teach juniors and earn"]},
 2:{name:'Seniors',who:'Experienced professionals',fi:0,help:[1,3,4,2],
  pains:["Career plateau","Hard to find honest engineers","No time or place to mentor","Network stays inside one company"],
  sols:["Talk to Rank 1 experts","Meet engineers we know","Mentor in your own time","Meet people across companies"]},
 1:{name:'Experts',who:'Retired or very senior',fi:3,help:[4,2,3,4],
  pains:["Knowledge, but no one to pass it to","Feel cut off after work life","Experience not seen outside office","Want to stay useful and earn"],
  sols:["Guide the next generation","Stay connected with engineers","Be known as an expert","Teach and earn"]}
};
const W=326,H=456;
function pain(k){const w=WHY[k],C=[163,222],R=40,cw=156,ch=64,bp=[[6,40],[164,40],[6,382],[164,382]];let sv=GREY;
 bp.forEach(([x,y])=>{const cc=[x+cw/2,y+ch/2],d=Math.hypot(cc[0]-C[0],cc[1]-C[1]),u=[(cc[0]-C[0])/d,(cc[1]-C[1])/d];
  const sx=C[0]+u[0]*(R+10),sy=C[1]+u[1]*(R+10),ex=cc[0]-u[0]*Math.min(cw/2/Math.abs(u[0]||1e-6),ch/2/Math.abs(u[1]||1e-6));
  const ey=cc[1]-u[1]*Math.min(cw/2/Math.abs(u[0]||1e-6),ch/2/Math.abs(u[1]||1e-6));
  [[.34,4],[.5,6],[.66,8]].forEach(([t,r])=>{sv+='<circle cx="'+(sx+(ex-sx)*t).toFixed(1)+'" cy="'+(sy+(ey-sy)*t).toFixed(1)+'" r="'+r+'" fill="#F7F7F7" stroke="#A9ACB6" stroke-width="2"/>'})});
 [[40,150],[290,160],[44,300],[286,296],[163,136],[163,318]].forEach(([x,y])=>sv+='<circle cx="'+x+'" cy="'+y+'" r="13" fill="#F7F7F7" stroke="#C3C6CE" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#B0B3BC">?</text>');
 sv+=face(C[0],C[1],R,k,w.fi,{grey:true,sad:true});
 let h='<em class="tg">The pain</em><svg width="'+W+'" height="'+H+'" aria-hidden="true">'+sv+'</svg>';
 bp.forEach(([x,y],j)=>h+='<div class="bub" style="left:'+x+'px;top:'+y+'px;width:'+cw+'px;height:'+ch+'px">'+w.pains[j]+'</div>');
 return h}
function help(k){const w=WHY[k],C=[163,222],R=40,hx=[84,242],hy=[66,346];
 let rv='<circle cx="'+C[0]+'" cy="'+C[1]+'" r="'+(R+14)+'" fill="#fff" opacity=".55"/>',lab='';
 for(let j=0;j<4;j++){const x=hx[j%2],top=j<2,y=top?hy[0]:hy[1],sy=top?y+78:y-30,ang=Math.atan2(C[1]-sy,C[0]-x),ex=C[0]-Math.cos(ang)*(R+10),ey=C[1]-Math.sin(ang)*(R+10);
  rv+='<line x1="'+x+'" y1="'+sy+'" x2="'+ex.toFixed(1)+'" y2="'+ey.toFixed(1)+'" stroke="'+INK+'" stroke-width="3.5" stroke-linecap="round" marker-end="url(#ah'+(AHN+1)+')"/>';
  lab+='<div class="lab" style="left:'+(x-76)+'px;top:'+(y+40)+'px;width:152px">'+w.sols[j]+'</div>'}
 for(let j=0;j<4;j++){const x=hx[j%2],y=j<2?hy[0]:hy[1],hr=w.help[j];
  rv+=bob(face(x,y,27,hr,(k+j*2)%6))+'<rect x="'+(x-22)+'" y="'+(y+19)+'" width="44" height="18" rx="9" fill="'+RC[hr]+'" stroke="'+INK+'" stroke-width="2"/><text x="'+x+'" y="'+(y+32)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="'+INK+'">Rank '+hr+'</text>'}
 rv+=bob(face(C[0],C[1],R+2,k,w.fi))+'<rect x="'+(C[0]-26)+'" y="'+(C[1]+R-6)+'" width="52" height="22" rx="11" fill="#fff" stroke="'+INK+'" stroke-width="2"/><text x="'+C[0]+'" y="'+(C[1]+R+10)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="12" fill="'+INK+'">You</text>';
 return '<em class="tg">In the network</em><svg width="'+W+'" height="'+H+'" aria-hidden="true"><defs><marker id="ah'+(++AHN)+'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+INK+'"/></marker></defs>'+rv+'</svg>'+lab}
function whyCard(k){const w=WHY[k];
 return '<article class="wc" style="--rc:'+RC[k]+';--tint:'+TINT[k]+'" aria-label="Rank '+k+': '+w.name+'"><div class="wh"><b>Rank '+k+'</b><span>'+w.name+' <i>·</i> '+w.who+'</span></div>'
  +'<div class="wb"><div class="hf hfp"><div class="fitin">'+pain(k)+'</div></div><div class="wd"></div><div class="hf hfh"><div class="fitin">'+help(k)+'</div></div></div></article>'}
function fit(){const ph=innerWidth<700,maxH=Math.max(260,innerHeight-(ph?430:440));
 document.querySelectorAll('.whyN .hf').forEach(h=>{const w=h.clientWidth;if(!w)return;const s=Math.max(.5,Math.min(1.12,w/W,maxH/H)),f=h.firstChild;
 f.style.transform='scale('+s+')';f.style.left=Math.max(0,(w-W*s)/2)+'px';h.style.height=Math.round(H*s)+'px'})}
let wk=4;
function whyTabs(){const t=$('wtabs');if(!t)return;
 t.innerHTML=[4,3,2,1].map(k=>'<button type="button" role="tab" data-k="'+k+'" aria-selected="'+(k===wk)+'" style="--rc:'+RC[k]+'"><b>Rank '+k+'</b><span>'+({4:'Students',3:'Working',2:'Seniors',1:'Experts'})[k]+'</span></button>').join('');
 document.querySelectorAll('.whyN .wc').forEach((c,i)=>c.classList.toggle('on',[4,3,2,1][i]===wk));
 /* the staircase is the rank picker too: the chosen step is marked (on phones only the chosen step shows) */
 document.querySelectorAll('#stairs .step').forEach(c=>{const k=+c.className.match(/\bs([1-4])\b/)[1],on=k===wk;c.classList.toggle('on',on);c.setAttribute('role','tab');c.setAttribute('aria-selected',on);c.tabIndex=on?0:-1;c.dataset.k=k});
 const jn=$('whyJoin');if(jn)jn.hidden=false}
function whyEvents(){const t=$('wtabs');if(!t)return;
 /* the ranks change by themselves every 2 seconds, until someone taps a rank button */
 let auto=true,vis=false;const sec=document.getElementById('why'),order=[4,3,2,1];
 const stop=()=>{auto=false};
 /* the rank quiz (just above) picks the same rank here */
 window.tecWhyPick=k=>{if(!(k>=1&&k<=4))return;stop();wk=k;whyTabs();fit()};
 if('IntersectionObserver' in window&&sec)new IntersectionObserver(es=>es.forEach(en=>{vis=en.isIntersecting})).observe(sec);else vis=true;
 setInterval(()=>{if(!auto||!vis||document.hidden)return;wk=order[(order.indexOf(wk)+1)%4];whyTabs();fit()},2000);
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;stop();wk=+b.dataset.k;whyTabs();fit()});
 const st=$('stairs');if(st){st.addEventListener('click',e=>{const c=e.target.closest('.step');if(!c)return;stop();wk=+c.dataset.k;whyTabs();fit()});
  st.addEventListener('keydown',e=>{const c=e.target.closest('.step');if(!c)return;const o=[4,3,2,1],i=o.indexOf(+c.dataset.k);
   if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();wk=+c.dataset.k;whyTabs();fit()}
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stop();wk=o[(i+(e.key==='ArrowRight'?1:3))%4];whyTabs();fit();st.querySelector('.s'+wk).focus()}})}
 const g=$('wtog');if(g)g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('wgrid').dataset.half=b.dataset.h;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fit()})}

/* ---------- seminar card: a few member faces ---------- */
function semFaces(){const e=$('semFaces');if(!e)return;
 e.innerHTML='<svg width="140" height="36" viewBox="0 0 140 36" aria-hidden="true">'+GREY+face(18,18,16,4,2)+face(52,18,16,3,1)+face(86,18,16,2,0)+face(120,18,16,1,3)+'</svg>'}

function init(){
 const g=$('wgrid');if(g)g.innerHTML=[4,3,2,1].map(whyCard).join('');
 whyTabs();whyEvents();semFaces();drawHero();fit();
 let t;const re=()=>{clearTimeout(t);t=setTimeout(()=>{drawHero();fit()},80)};
 if('ResizeObserver' in window){const ro=new ResizeObserver(re);['heroAlone','heroNet'].forEach(id=>{const e=$(id);if(e)ro.observe(e)});const wg=$('wgrid');if(wg)ro.observe(wg)}
 addEventListener('resize',re);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{drawHero();fit()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* ---------- 4. moving rows (examples) ---------- */
(function(){
const RC=RANK_COL;
const av=(rank,i)=>{const T=window.TECF;return T?'<svg class="av2" viewBox="0 0 72 72" aria-hidden="true">'+T.face(36,36,34,rank,i)+'</svg>':''};
const rk=k=>'<span class="rkp" style="background:'+RC[k]+'">Rank '+k+'</span>';
/* D26: visitors see what a card leads to ("Join free to …"); logged-in members go straight to the matching dashboard page */
const LI=!!loginGet();
const act=(visitor,member)=>'<span class="act">'+(LI?member:visitor)+'</span>';
const card=(inner,why,go)=>'<button type="button" class="mc" data-lock="'+esc(why)+'" data-go="'+esc(go||'onboarding.html#home')+'">'+inner+'</button>';

const members=SAMPLE.home.members;
const stories=SAMPLE.home.stories;
const day=s=>{const d=new Date(s+'T00:00:00');return{n:d.getDate(),m:d.toLocaleString('en-US',{month:'short'})}};
const events=SAMPLE.home.events;
const jobs=SAMPLE.jobs.slice(0,8);
const earn=[['Teach a paid class','Rank 3, 2 and 1 · Mentor plan','A weekend SQL or Excel class for juniors. The money goes to your club wallet.','rupee'],['Give paid 1-to-1 sessions','Rank 3, 2 and 1 · Member plan','Guide one junior at a time, at a time that suits you.','handshake'],['Speak at a seminar','Rank 3, 2 and 1 · Mentor plan','Mentors get speaker slots at club seminars.','mic'],['Refer a friend','Free for everyone','Your friend gets ₹100 off. You get ₹200 in your club wallet.','users'],['Share a job opening','Every member','Post a vacancy from your company and refer the people you trust.','briefcase']];

/* Our partners (sample names; the logos are drawn here, not taken from any company):
   recruitment agencies (rounded square), training institutes (circle), companies (hexagon) */
const partners=SAMPLE.home.partners;
const plogo=(name,kind,col)=>{const ini=name.split(' ').slice(0,2).map(w=>w[0]).join('');
 const shape=kind==='a'?'<rect x="2" y="2" width="52" height="52" rx="14"/>':kind==='t'?'<circle cx="28" cy="28" r="26"/>':'<path d="M28 2l22.5 13v26L28 54 5.5 41V15z"/>';
 return '<svg class="plg" viewBox="0 0 56 56" aria-hidden="true"><g fill="'+col+'">'+shape+'</g><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5">'+shape.replace('/>',' transform="translate(28 28) scale(.78) translate(-28 -28)"/>')+'</g><text x="28" y="34" text-anchor="middle" font-family="Space Grotesk,system-ui,sans-serif" font-weight="700" font-size="18" fill="#fff">'+ini+'</text></svg>'};
const pcard=p=>'<div class="mc pcd">'+plogo(p[0],p[2],p[3])+'<b class="nm">'+esc(p[0])+'</b><span class="ptag t-'+p[2]+'">'+esc(p[1])+'</span></div>';

const rows=[
 ['rMem','users','CLUB MEMBERS','Engineers one rank above you',members.map((m,i)=>card(av(m[0],i)+'<b class="nm">'+esc(m[1])+'</b><span class="sb">'+esc(m[2])+'</span><span class="sb rs2">'+esc(m[3])+'</span>'+rk(m[0])+act('Join free to connect','Ask to connect'),'Join free to see who is in the club. Connecting with members one rank above you comes with the Member plan.','network.html')),'t-mem'],
 ['rSto','chat','MEMBER STORIES','What members say',stories.map((s,i)=>card('<span class="qm" aria-hidden="true">“</span><span class="qt">'+esc(s[0])+'</span><span class="by">'+av(s[1],i+3)+'<span><b>Member, Rank '+s[1]+'</b><span class="sb">'+esc(s[2])+'</span></span></span>','Join free to read more member stories.','onboarding.html#home')),'t-sto'],
 ['rSem','calendar','UPCOMING SEMINARS','Talks and meetups coming up',events.map(e=>{const d=day(e.d);return card('<span class="rdt"><b>'+d.n+'</b><span>'+d.m+'</span></span><b class="nm">'+esc(e.t)+'</b><span class="sb">'+esc(e.place)+'</span><span class="sb rs2">'+esc(e.who)+'</span>'+act('Join free to save a seat','Save my seat'),'Join free to save your seat. Online seminars are free; rank meetups are for members.','onboarding.html#events')}),'t-sem'],
 ['rJob','briefcase','LATEST JOBS','Fresh openings from members',jobs.map(j=>card('<b class="nm">'+esc(j.title)+'</b><span class="sb">'+esc(j.company)+' · '+esc(j.loc)+'</span><span class="cl">'+j.ranks.map(rk).join('')+(j.ref?'<span class="rkp ref">Referral</span>':'')+'</span><span class="sb rs2">'+(j.sal?'₹'+esc(j.sal)+(/month/.test(j.sal)?'':' LPA'):esc(j.type))+' · '+esc(j.type)+'</span>'+act('Join free to see the job','See the job'),'Join free to see the full job and apply. The job portal is free.','jobs.html')),'t-job'],
 ['rEar','rupee','EARNING OPPORTUNITIES','Ways members earn in the club',earn.map(x=>card('<span class="eic" aria-hidden="true"><svg class="i"><use href="assets/icons.svg#'+x[3]+'"/></svg></span><b class="nm">'+esc(x[0])+'</b><span class="sb">'+esc(x[1])+'</span><span class="sb rs2">'+esc(x[2])+'</span>'+act('Join free to start','How it works'),'Join free to start. Teaching, 1-to-1s and speaker slots come with the Mentor plan, for Rank 1 to 3.','onboarding.html#earn')),'t-ear'],
 ['rPar','handshake','OUR PARTNERS','Recruitment agencies, training institutes and companies',partners.map(pcard),'t-par']
];

const HOST={rMem:'rowsA',rSto:'rowsA',rSem:'rowsB',rJob:'rowsB',rEar:'rowsC',rPar:'rowsC'};
rows.forEach(r=>{const host=$(HOST[r[0]]);if(host)host.insertAdjacentHTML('beforeend','<div class="mrow '+r[5]+'"><div class="mr-h"><span class="mr-pill"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+r[1]+'"/></svg>'+r[2]+'</span><span class="mr-t">'+r[3]+'</span><button type="button" class="mr-all" data-lock="Join free to see everything in this list." data-go="onboarding.html#home">See all <svg class="i" aria-hidden="true"><use href="assets/icons.svg#arrow"/></svg></button></div>'
 +'<div class="mr-v" id="'+r[0]+'" tabindex="-1"><div class="mr-tr">'+r[4].join('')+'</div></div></div>')});
/* repeat the moving row (Club members) once so it loops without a gap; the other rows stand still and need no copy; the copy is hidden from screen readers and the tab key */
document.querySelectorAll('.t-mem .mr-tr,.t-par .mr-tr').forEach(t=>{const c=t.cloneNode(true);c.querySelectorAll('button').forEach(b=>{b.tabIndex=-1});c.setAttribute('aria-hidden','true');c.classList.add('dup');
 /* the copy gets its own ids (face clip paths), so no id appears twice on the page */
 let h=c.innerHTML;c.querySelectorAll('[id]').forEach(x=>{const id=x.id;h=h.split('id="'+id+'"').join('id="'+id+'c"').split('url(#'+id+')').join('url(#'+id+'c)').split('url(&quot;#'+id+'&quot;)').join('url(#'+id+'c)')});c.innerHTML=h;t.parentNode.appendChild(c);
 t.parentNode.style.setProperty('--n',t.children.length)});

/* rows that stand still: line them up with the page margin, and give mouse users ‹ › buttons to move through them */
document.querySelectorAll('.t-sto,.t-sem,.t-job,.t-ear').forEach(row=>{const v=row.querySelector('.mr-v'),h=row.querySelector('.mr-h');if(!v||!h)return;
 const ic='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#arrow"/></svg>';
 h.insertAdjacentHTML('beforeend','<span class="mr-arw"><button type="button" class="prev" aria-label="Scroll back">'+ic+'</button><button type="button" class="next" aria-label="Scroll forward">'+ic+'</button></span>');
 const [pb,nb]=h.querySelectorAll('.mr-arw button');
 const upd=()=>{pb.disabled=v.scrollLeft<4;nb.disabled=v.scrollLeft+v.clientWidth>=v.scrollWidth-4};
 const go=d=>v.scrollBy({left:d*Math.max(260,v.clientWidth*.8),behavior:'smooth'});
 pb.addEventListener('click',()=>go(-1));nb.addEventListener('click',()=>go(1));v.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});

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
 dlg.querySelector('.lkic').hidden=true;/* joining is free, so no lock */
 try{dlg.showModal()}catch(err){dlg.setAttribute('open','')}});
/* touch a moving row to hold it still while you read; it starts again a few seconds after you let go */
document.querySelectorAll('.mr-v').forEach(v=>{let t;v.addEventListener('touchstart',()=>{clearTimeout(t);v.classList.add('hold')},{passive:true});
 v.addEventListener('touchend',()=>{clearTimeout(t);t=setTimeout(()=>v.classList.remove('hold'),3000)},{passive:true})});
$('lockX').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
/* pause the moving parts while they are off screen, to save battery on phones */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)));
 document.querySelectorAll('section').forEach(s=>io.observe(s))}
})();
