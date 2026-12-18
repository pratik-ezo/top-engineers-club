/* Home page script (index.html). Loaded with defer, after site.js and the data files. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* stick figures joining hands across the staircase */
const stairs=$('stairs'),sk=$('sticks');
const stairUp=()=>{const cs=[...stairs.querySelectorAll('.step')];cs.forEach(c=>c.style.minHeight=innerWidth<=900?'':'0px');if(innerWidth<=900)return;
  const H=Math.max(...cs.map(c=>c.offsetHeight)),d=Math.max(22,Math.min(44,innerHeight*.042));cs.forEach(c=>c.style.minHeight=H+'px')};
const drawSticks=()=>{stairUp();if(innerWidth<=900){sk.innerHTML='';return}
  const cards=[...stairs.querySelectorAll('.step')],cols=['#FFC233','#B9A8FF','#35C78E','#FF6B4A'];
  /* DOM order: s4,s3,s2,s1 -> colours green, lilac, yellow, coral */
  const cc=['#35C78E','#B9A8FF','#FFC233','#FF6B4A'];
  let out='';
  const fig=(x,fy,col,hand,free,lean)=>{const hx=x+lean,sh=[hx,fy-38];
    return '<g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none">'
     +'<line x1="'+x+'" y1="'+(fy-20)+'" x2="'+(x-10)+'" y2="'+fy+'"/><line x1="'+x+'" y1="'+(fy-20)+'" x2="'+(x+10)+'" y2="'+fy+'"/>'
     +'<line x1="'+x+'" y1="'+(fy-20)+'" x2="'+hx+'" y2="'+(fy-44)+'"/>'
     +'<polyline points="'+sh[0]+','+sh[1]+' '+((sh[0]+hand[0])/2)+','+((sh[1]+hand[1])/2+4)+' '+hand[0]+','+hand[1]+'"/>'
     +'<line x1="'+sh[0]+'" y1="'+sh[1]+'" x2="'+free[0]+'" y2="'+free[1]+'"/></g>'
     +'<circle cx="'+(hx+lean*.3)+'" cy="'+(fy-56)+'" r="11" fill="'+col+'" stroke="#fff" stroke-width="3.5"/>'};
  for(let i=0;i<cards.length-1;i++){const lo=cards[i],up=cards[i+1];
    const lx=lo.offsetLeft+lo.offsetWidth-46,ly=lo.offsetTop,ux=up.offsetLeft+46,uy=up.offsetTop;
    const m=[(lx+ux)/2,Math.min(ly,uy)+((Math.max(ly,uy)-Math.min(ly,uy))/2)-40];
    /* lower member reaches up, upper member leans down and gives a hand */
    out+=fig(lx,ly,cc[i],m,[lx-16,ly-62],3);
    out+=fig(ux,uy,cc[i+1],m,[ux+18,uy-16],-6);
    out+='<circle class="hand" cx="'+m[0]+'" cy="'+m[1]+'" r="6" fill="#fff"/>'
      +'<g class="spk" fill="#fff"><path d="M'+m[0]+' '+(m[1]-26)+'l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>';}
  sk.innerHTML=out;
  /* keep the figures clear of the intro text above them */
  stairs.style.removeProperty('margin-top');
  try{const hd=stairs.parentNode.querySelector('.head'),bb=sk.getBBox(),top=stairs.getBoundingClientRect().top+bb.y,gap=hd.getBoundingClientRect().bottom+14-top;
   if(gap>0)stairs.style.setProperty('margin-top',(parseFloat(getComputedStyle(stairs).marginTop)+gap)+'px','important')}catch(e){}};
drawSticks();addEventListener('resize',drawSticks);if(document.fonts)document.fonts.ready.then(drawSticks);

/* mobile menu */
const hdr=document.querySelector('header'),mb=$('menuBtn');
const setMenu=o=>{hdr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.innerHTML='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+(o?'x':'menu')+'"/></svg>';mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
mb.addEventListener('click',()=>setMenu(!hdr.classList.contains('open')));
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

/* quiz */
const LV={1:{n:'Rank 1',d:'Industry experts, consultants',c:'#FF6B4A',st:'exp',lh:'What you get',learn:['Verified engineers at every rank you can hire','Get known among senior engineers','Meet other industry experts'],earn:['Paid talks for members','Consulting work through the club','Hire good people at lower cost']},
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
const result=()=>{const k=levelOf(),l=LV[k];pickedSt=l.st;mark(k);quizRank=k;quizRankSet(k);pickWho(k);
  $('quiz').innerHTML='<div class="pop res"><p style="font-weight:700"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#sparkle"/></svg> This is your rank</p><span class="lvb" style="background:'+l.c+'">'+l.n+' · '+l.d+'</span><p>'+whyOf(k)+(k===1?' Our team verifies every Rank 1 application.':'')+'</p><div class="two"><div style="background:#EAF0FF"><h3>'+l.lh+'</h3><ul>'+l.learn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div><div style="background:#F3F0E8"><h3>How you can earn</h3><ul>'+l.earn.map(t=>'<li>'+t+'</li>').join('')+'</ul></div></div><p class="first"><b>Your first step:</b> '+firstOf(A.goal,k)+'</p><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center"><a class="btn b" href="login.html?explorer=1&rank='+k+'" id="goApply">Join free as '+l.n+' →</a><button type="button" class="lnk" id="qAgain">Start again</button></div></div>'};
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
