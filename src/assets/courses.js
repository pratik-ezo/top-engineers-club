/* Courses (courses.html): Udemy courses for each engineering branch, from assets/courses-data.js.
   Opens on the member's own branch (set in the profile). Members pay Udemy, not the club, so there is no wallet
   or certificate here. Opening a course is remembered in LEARN.opened: it fills My courses and ticks the task on Home. */
{
/* key: [name, short name, icon, colour, the option in the profile] */
const BR={cse:['Computer Engineering','Computer','laptop','#DCE6FF','Computer Engineering / CSE'],ai:['AI, data science and ML','AI and data','bot','#EAE4FF','AI, Data Science, ML & Allied IT'],it:['Information Technology','IT','database','#D2F3E5','Information Technology (IT)'],
 extc:['Electronics and telecom','EXTC','phone','#FFE3DB','Electronics & Telecom (EXTC) / Electronics'],mech:['Mechanical Engineering','Mechanical','gear','#FFE9B8','Mechanical Engineering'],civil:['Civil Engineering','Civil','home','#E9E2D3','Civil Engineering'],
 eic:['Electrical, instrumentation and chemical','Electrical, chemical','zap','#FFE0EE','Electrical / Instrumentation / Chemical']},KEYS=Object.keys(BR);
const idOf=u=>(u.match(/\/course\/([^/?]+)/)||[0,u])[1];
const ALL=COURSES.map(c=>({b:c[0],url:c[1],id:idOf(c[1]),t:c[2],d:c[3],by:c[4],rate:c[5],n:c[6],lv:c[7],h:c[8],fee:c[9],ch:c[10],names:c[11],find:(c[2]+' '+c[3]+' '+c[4]+' '+c[11].join(' ')+' '+BR[c[0]].join(' ')).toLowerCase()}));
const mine=PROFILE.branch,own=KEYS.find(k=>BR[k][4]===mine),opened=c=>LEARN.opened.includes(c.id);
let F=PQ.get('branch') in BR?PQ.get('branch'):own||'all',q='';
const hit=c=>q.split(/\s+/).every(w=>c.find.includes(w)),in_=(c,f)=>f==='all'||(f==='mine'?opened(c):c.b===f);
const card=c=>{const b=BR[c.b],more=c.ch-c.names.length;
  return '<article class="box course" style="--c:'+b[3]+'"><div class="co-h">'+ic(b[2])+'<span>'+b[1]+'</span>'+(opened(c)?'<em>'+ic('check')+'Opened</em>':'')+'</div><div class="cb"><h3>'+esc(c.t)+'</h3><p class="co-r"><b>'+ic('star')+c.rate+'</b> '+c.n.toLocaleString('en-IN')+' ratings</p><p>'+esc(c.d)+'</p>'
   +'<p class="co-m">'+c.h+' hours of video, '+(c.lv==='Beginner'?'for beginners':'for all levels')+'<br>By '+esc(c.by)+'</p>'
   +'<details><summary>'+c.ch+(c.ch===1?' chapter':' chapters')+ic('plus')+'</summary><ul>'+c.names.map(x=>'<li>'+esc(x)+'</li>').join('')+(more>0?'<li>and '+more+' more</li>':'')+'</ul></details>'
   +'<div class="co-f"><p class="fee"><b>'+(c.fee?rupee(c.fee):'Free')+'</b></p><a class="btn y" target="_blank" rel="noopener" aria-label="Buy Now: '+esc(c.t)+' (opens Udemy in a new tab)" data-open="'+esc(c.id)+'" href="'+esc(c.url)+'">Buy Now '+ic('ext')+'</a></div></div></article>'};
const grid=l=>'<div class="grid">'+l.map(card).join('')+'</div>',cnt=n=>n+(n===1?' course':' courses');
const draw=()=>{const my=ALL.filter(opened).length;if(F==='mine'&&!my)F='all';
  $('seg').innerHTML=(own?[own]:[]).concat('all',KEYS.filter(k=>k!==own),my?'mine':[]).map(k=>'<button type="button" class="chip" data-f="'+k+'" aria-pressed="'+(k===F)+'">'+(k==='all'?'All branches':k==='mine'?'My courses '+my:BR[k][1])+'</button>').join('');
  const l=ALL.filter(c=>in_(c,F)&&hit(c)),other=q&&!l.length&&F!=='all'?ALL.filter(hit):[],where=F==='all'?'':F==='mine'?' in My courses':' in '+BR[F][0];
  $('cCount').textContent=q?(l.length?cnt(l.length)+' for “'+q+'”'+where:other.length?'Nothing for “'+q+'”'+where+'. '+cnt(other.length)+' in other branches:':'No course matches “'+q+'”.'):F==='all'?'Top 10 for each branch':F==='mine'?'Courses you opened':'Top 10 for '+BR[F][0];
  /* all branches, no search: three from each, so nobody has to scroll past 70 cards */
  $('all').innerHTML=F==='all'&&!q?KEYS.map(k=>'<section class="co-g"><div class="sh"><h2>'+BR[k][0]+'</h2><button type="button" class="lnk" data-f="'+k+'" aria-label="See all 10 for '+BR[k][0]+'">See all 10</button></div>'+grid(ALL.filter(c=>c.b===k).slice(0,3))+'</section>').join('')
   :l.length||other.length?grid(l.length?l:other):'<div class="box empty"><b>Try another word</b><p>Search by skill, software or teacher, for example AutoCAD, Python or PLC.</p><button type="button" class="btn b" data-clear>Clear search</button></div>';
  $('cSet').hidden=!!own};
const go=()=>{q=$('cQ').value.trim().toLowerCase().replace(/\s+/g,' ');draw()};
$('cForm').addEventListener('submit',e=>{e.preventDefault();go();$('cQ').blur();$('cCount').scrollIntoView({block:'start'})});
$('cQ').addEventListener('input',go);
document.addEventListener('click',e=>{const a=e.target.closest('[data-open],[data-f],[data-clear]');if(!a)return;const d=a.dataset;
  if(d.f){F=d.f;draw();const on=$('seg').querySelector('[aria-pressed=true]');$('seg').scrollTo({left:on.offsetLeft-20});if(!a.closest('#seg')){scrollTo(0,0);on.focus({preventScroll:true})}else on.focus({preventScroll:true})}
  else if('clear' in d){$('cQ').value='';go();$('cQ').focus()}
  else if(!LEARN.opened.includes(d.open)){LEARN.opened.push(d.open);saveLearn();setTimeout(draw,300)}});
$('cSet').href='profile.html'+QS;$('cOn').textContent=dateF(COURSES_ON);
draw();
}
