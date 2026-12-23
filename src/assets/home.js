/* Home page (index.html): the network picture, what each rank misses by staying out, the rank quiz,
   and a look inside the club. Examples come from assets/sample/data.js, faces from faces.js. */
{
const F=TECF.face,LI=!!loginGet(),JOIN='login.html?explorer=1',q$=(s,r)=>[...(r||document).querySelectorAll(s)];
const rpill=k=>'<span class="rk" style="--rc:'+RANK_COL[k]+'">Rank '+k+'</span>',face=(k,i,o)=>'<svg viewBox="0 0 72 72" aria-hidden="true">'+F(36,36,34,k,i,o)+'</svg>';

/* ---------- hero: four ranks, help flowing to "You" ---------- */
{const X={1:[215,385],2:[165,300,435],3:[130,240,350,460],4:[110,205,300,395,490]},Y={1:44,2:134,3:228,4:322},you=[350,228];let L='',N='',c=0;
 [[1,2],[2,3],[3,4]].forEach(([u,d])=>X[d].forEach(x=>X[u].slice().sort((a,b)=>Math.abs(a-x)-Math.abs(b-x)).slice(0,2).forEach(z=>L+='<path d="M'+z+' '+Y[u]+'L'+x+' '+Y[d]+'"/>')));
 [[300,2],[435,2],[385,1],[300,4],[395,4]].forEach(([x,k])=>L+='<path class="hot" d="M'+x+' '+Y[k]+'L'+you+'"/>');
 [1,2,3,4].forEach(k=>{N+='<text x="0" y="'+(Y[k]-1)+'"><tspan class="b">Rank '+k+'</tspan><tspan x="0" dy="17">'+['','Experts','Seniors','Working','Students'][k]+'</tspan></text>';X[k].forEach(x=>{if(k!==3||x!==350)N+=F(x,Y[k],30,k,c++)})});
 $('net').innerHTML='<svg viewBox="0 0 530 362" role="img" aria-label="Four ranks of engineers. Each one is linked to seniors above and juniors below."><g class="ln">'+L+'</g>'+N+'<circle cx="350" cy="228" r="46" fill="#FFC233"/>'+F(350,228,40,3,0)+'<rect x="322" y="258" width="56" height="25" rx="13" fill="#16181F"/><text x="350" y="275" text-anchor="middle" fill="#fff" class="b">You</text></svg>'}

/* ---------- why join: what staying out costs, and what joining free changes ---------- */
const WHY={
 4:['Students and freshers',2,[['Openings get filled before you even hear about them.','See jobs members share for Rank 4, with alerts.'],['Your CV sits in a pile with a hundred that look the same.','Apply to openings posted by engineers who work there.'],['You learn what interviewers wanted after you fail.','Ask seniors first, in free online Q&As.'],['You find out which path suits you years too late.','Hear from people already doing the job, on the club channel.']],'career guidance, interview practice and CV checks from Rank 3','starts at Rank 3, after your first job'],
 3:['1 to 4 years of work',1,[['The better job goes to someone who knew someone.','See openings shared by members, many with a referral.'],['You find out what the role pays after you have signed.','See the pay on jobs shared for Rank 3.'],['Your skills get old while you are busy delivering.','Free online seminars on what companies ask for now.'],['There is no one at work you can ask honestly.','Ask Rank 2 seniors how they made the move.']],'job referrals and certification help from Rank 2','paid 1-to-1s, and classes for Rank 4'],
 2:['5 or more years of work',0,[['You are senior at work, and unknown outside it.','Stand at your rank in a club of engineers.'],['Leadership jobs are filled before they are posted.','See senior openings from members first.'],['You hire from the CVs of strangers.','Share your opening with the whole club, free.'],['What you know earns nothing after 6 pm.','Invite engineers with your code and get paid when they upgrade.']],'how to lead teams, from Rank 1 experts','paid 1-to-1s, certification classes and workshops'],
 1:['Experts and consultants',3,[['Your hardest lessons retire with you.','Answer the engineers who need them, in club Q&As.'],['The calls stop when the job title does.','Stay close to working engineers on the club channel.'],['Good engineers are out there. You never meet them.','Share a role and reach every rank, free.'],['Younger teams repeat mistakes you could have stopped.','Meet the people who will run the next plant.']],'who is worth hiring, across every rank','paid talks, courses and consulting work']};
let wk=quizRankGet()||4;
const drawWhy=()=>{const w=WHY[wk];
 $('ranks').innerHTML=[4,3,2,1].map(k=>'<button type="button" role="tab" id="wt'+k+'" aria-controls="wp" aria-selected="'+(k===wk)+'" tabindex="'+(k===wk?0:-1)+'" data-k="'+k+'" style="--rc:'+RANK_COL[k]+'"><b>Rank '+k+'</b><span>'+WHY[k][0]+'</span></button>').join('');
 $('wp').setAttribute('aria-labelledby','wt'+wk);
 $('wp').innerHTML='<div class="loss-h"><div class="lone"><svg viewBox="0 0 72 72" aria-hidden="true">'+(TECF.GREY_DEF||'')+F(36,36,34,wk,w[1],{grey:true,sad:true})+'</svg><b>If you stay out</b></div><div class="lone in2">'+face(wk,w[1])+'<b>If you join free today</b></div></div>'
  +'<ul class="loss">'+w[2].map(x=>'<li><p class="no">'+esc(x[0])+'</p><p class="yes">'+esc(x[1])+'</p></li>').join('')+'</ul>'
  +'<p class="later"><b>What you learn:</b> '+w[3]+'.<br><b>How you earn:</b> '+w[4]+'.</p>'};
drawWhy();
const pickWhy=(k,focus)=>{wk=k;drawWhy();if(focus)$('wt'+k).focus()};
$('ranks').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)pickWhy(+b.dataset.k,true)});
$('ranks').addEventListener('keydown',e=>{const s={ArrowRight:-1,ArrowLeft:1}[e.key];if(s)pickWhy((wk-1+s+4)%4+1,true)});

/* ---------- 5-second quiz ---------- */
const Q={who:['Where are you right now?',[['study','cap','I’m studying engineering'],['fresh','rocket','I just finished college, or I’m an intern'],['work','briefcase','I have a full-time engineering job'],['exp','trophy','I run a business or I’m a consultant']]],
 yrs:['How many years have you worked?',[['0','seed','Less than 1 year'],['1','trend','1 to 4 years'],['5','compass','5 to 9 years'],['10','mountain','10 years or more']]],
 goal:['Last one! What do you need most?',[['mentor','handshake','A senior to guide me'],['ref','target','A referral for a better job'],['cert','cert','Help with a certification'],['earn','rupee','To earn by teaching what I know'],['hire','search','Good engineers to hire']]]};
let A={},hist=[];const steps=()=>A.who==='work'?['who','yrs','goal']:['who','goal'];
const rankOf=()=>A.who==='exp'?1:A.who!=='work'||A.yrs==='0'?4:A.yrs==='1'?3:2;
const whyOf=()=>({study:'You’re still studying, so seniors a few years ahead will guide you.',fresh:'You’re just starting out, so people who were in your place a few years ago will guide you.',exp:'You run a business or consult, so you fit with our industry experts. Our team verifies every Rank 1 member.'})[A.who]||({0:'You start at Rank 4 and move up after your first full year.',1:'You have worked 1 to 4 years.',5:'You have worked 5 or more years.',10:'You have worked 10 or more years.'})[A.yrs];
const firstOf=k=>{const up=k===1?'another Rank 1 expert':'a Rank '+(k-1)+' senior';return{mentor:'connect with '+up+'.',ref:k===1?'share an opening from your company.':'look at the jobs for your rank, then ask '+up+' to refer you.',cert:'save a seat in the next certification study group.',earn:k===4?'get guidance now, so you’re ready to earn at Rank 3.':'open yourself to paid 1-to-1s with Rank '+(k+1)+'.',hire:'share your opening. Every rank sees it.'}[A.goal]};
const drawQuiz=()=>{const st=steps(),i=hist.length,k=st[i];
 if(k){$('quiz').innerHTML='<div class="qtop"><span>Question '+(i+1)+(i===st.length-1&&i?' of '+st.length:'')+'</span>'+(i?'<button type="button" class="lnk" data-back>Back</button>':'')+'</div><h3>'+Q[k][0]+'</h3><div class="opts">'+Q[k][1].map(o=>'<button type="button" data-v="'+o[0]+'">'+ic(o[1])+o[2]+'</button>').join('')+'</div>';return}
 const r=rankOf();quizRankSet(r);pickWhy(r);
 $('quiz').innerHTML='<div class="res" style="--rc:'+RANK_COL[r]+'">'+face(r,WHY[r][1])+'<div><p>This is your rank</p><h3>Rank '+r+'</h3><p>'+WHY[r][0]+'</p></div></div><p>'+whyOf()+'</p><p><b>Your first step:</b> '+firstOf(r)+'</p><div class="acts"><a class="btn b big" href="'+(LI?'onboarding.html':JOIN+'&rank='+r)+'">'+(LI?'Go to my dashboard':'Join free as Rank '+r)+'</a><button type="button" class="lnk" data-again>Start again</button></div>'};
$('quiz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.v){const k=steps()[hist.length];A[k]=b.dataset.v;hist.push(k)}else if('back' in b.dataset)delete A[hist.pop()];else{A={};hist=[]}
 drawQuiz();const n=$('quiz').querySelector('.opts button,.res + p + p + .acts a');if(n)n.focus({preventScroll:true})});
drawQuiz();

/* ---------- inside the club: one list at a time (examples) ---------- */
const day=s=>{const d=new Date(s+'T12:00');return '<span class="dt"><b>'+d.getDate()+'</b>'+d.toLocaleDateString('en-IN',{month:'short'})+'</span>'};
const IN={
 mem:['Members','Engineers above, beside and below you','Join free to see who’s inside','network.html',SAMPLE.people.filter((p,i)=>i%2===0).map(p=>'<span class="av">'+face(p[2],p[9])+'</span><b>'+p[1].split(' ')[0]+'</b><p>'+p[3]+'</p><small>'+p[4]+' · '+p[6]+'</small>'+rpill(p[2]))],
 sto:['Stories','What changes once you know people','Join free and start yours','onboarding.html',SAMPLE.stories.map(s=>'<q>'+s[0]+'</q><small>A Rank '+s[1]+' member, '+s[2]+'</small>')],
 sem:['Seminars','Talks and Q&As coming up','Join free to save a seat','onboarding.html#events',SAMPLE.events.map(e=>day(e.d)+'<b>'+e.t+'</b><p>'+e.place+'</p><small>'+(e.open?'Free for everyone':'For members')+'</small>')],
 job:['Jobs','Fresh openings from members','Join free to see and apply','jobs.html',SAMPLE.jobs.slice(0,8).map(j=>'<b>'+j.title+'</b><p>'+j.company+' · '+j.loc+'</p><small>'+j.type+(j.ref?' · Referral available':'')+'</small><span>'+j.ranks.map(rpill).join(' ')+'</span>')],
 ear:['Earn','How members earn in the club','Join free and get your code','earn.html',[['users','Refer friends','Free for everyone. Get paid when a friend joins a paid plan.'],['briefcase','Share a job','Post an opening from your company. If they pay for referrals, that’s yours.'],['handshake','Give 1-to-1s','Rank 1 to 3, with the Member plan. An hour of your experience.'],['cap','Teach a course','Rank 1 to 3, with the Mentor plan. You set the fee.']].map(x=>'<span class="oi">'+ic(x[0])+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p>')]};
let tab='mem';
const drawIn=()=>{const x=IN[tab],go=LI?x[3]:JOIN;$('inTabs').innerHTML=Object.keys(IN).map(k=>'<button type="button" class="chip'+(k===tab?' on':'')+'" aria-pressed="'+(k===tab)+'" data-t="'+k+'">'+IN[k][0]+'</button>').join('');
 $('inside').innerHTML='<h3>'+x[1]+'</h3><div class="cards" tabindex="0" role="group" aria-label="'+x[0]+' (examples)">'+x[4].map(c=>'<article class="box">'+c+'</article>').join('')+'</div><a class="btn b" href="'+go+'">'+(LI?'Open '+x[0].toLowerCase():x[2])+'</a>'};
$('inTabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;drawIn();$('inTabs').querySelector('.on').focus({preventScroll:true})}});drawIn();

/* ---------- partners: one slow row, right to left ---------- */
{const P=SAMPLE.partners.map(([n,k,c])=>{const s=k[0]==='R'?'<rect x="2" y="2" width="52" height="52" rx="14"/>':k[0]==='T'?'<circle cx="28" cy="28" r="26"/>':'<path d="M28 2l22.5 13v26L28 54 5.5 41V15z"/>';
  return '<li><svg viewBox="0 0 56 56" aria-hidden="true"><g fill="'+c+'">'+s+'</g><text x="28" y="35" text-anchor="middle">'+n.split(' ').slice(0,2).map(w=>w[0]).join('')+'</text></svg><span><b>'+n+'</b><small>'+k+'</small></span></li>'}).join('');
 $('part').innerHTML='<ul>'+P+'</ul><ul aria-hidden="true">'+P+'</ul>'}

/* logged-in members go to their dashboard; a friend's code is kept until they pick a paid plan */
if(LI)q$('[data-join]').forEach(a=>{a.href='onboarding.html';a.textContent='Go to my dashboard'});
if(incomingRef()){$('refOn').hidden=false;$('refOn').textContent='Friend’s code '+incomingRef()+' saved. You get '+rupee(CLUB.REF_DISCOUNT)+' off if you pick a paid plan later.'}
}
