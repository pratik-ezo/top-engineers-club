/* Home page: moving rows (members, stories, seminars, jobs, earning). All people, jobs and quotes are examples. */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RC={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const av=(rank,i)=>{const T=window.TECF;return T?'<svg class="av2" viewBox="0 0 72 72" aria-hidden="true">'+T.face(36,36,34,rank,i)+'</svg>':''};
const rk=k=>'<span class="rkp" style="background:'+RC[k]+'">Rank '+k+'</span>';
/* D26: visitors see what a card leads to ("Join free to …"); logged-in members go straight to the matching dashboard page */
const LI=(()=>{try{return typeof loginGet==='function'&&!!loginGet()}catch(e){return false}})();
const act=(visitor,member)=>'<span class="act">'+(LI?member:visitor)+'</span>';
const card=(inner,why,go)=>'<button type="button" class="mc" data-lock="'+esc(why)+'" data-go="'+esc(go||'onboarding.html#home')+'">'+inner+'</button>';

const members=[[1,'Rajesh','Plant operations head','Manufacturing · 22 yrs'],[2,'Anita','Project manager, PMP','IT services · 9 yrs'],[3,'Priya','Data analyst','E-commerce · 3 yrs'],[1,'Suresh','SAP consultant','Independent · 18 yrs'],[2,'Nikhil','Senior data engineer','Fintech · 7 yrs'],[3,'Kunal','Site engineer','Construction · 2 yrs'],[2,'Vandana','ERP lead','Manufacturing · 11 yrs'],[3,'Heena','QA engineer','Software · 4 yrs']];
const stories=[['I asked a senior one rank above me three questions about my first job. He answered all of them and then referred me.',4,'Thane'],['Teaching a weekend SQL class paid for my club fee for the next three years.',3,'Mulund'],['I knew every person in the room was real. That changed the kind of help I got.',2,'Navi Mumbai'],['My first interview went better because a Rank 2 member had already practised it with me.',4,'Dombivli'],['I now speak at the club seminar. Students ask me the same questions I once asked.',1,'Kalyan']];
const day=s=>{const d=new Date(s+'T00:00:00');return{n:d.getDate(),m:d.toLocaleString('en-US',{month:'short'})}};
const events=(window.TEC_EVENTS||[]).slice().sort((a,b)=>a.d<b.d?-1:1);
const jobs=(window.TEC_SAMPLE_JOBS||[]).slice(0,8);
const earn=[['Teach a paid class','Rank 3, 2 and 1 · Mentor plan','A weekend SQL or Excel class for juniors. The money goes to your club wallet.','rupee'],['Give paid 1-to-1 sessions','Rank 3, 2 and 1 · Mentor plan','Guide one junior at a time, at a time that suits you.','handshake'],['Speak at a seminar','Rank 3, 2 and 1 · Mentor plan','Mentors get speaker slots at club seminars.','mic'],['Refer a friend','Every paid member','Your friend gets ₹100 off. You get ₹200 in your club wallet.','users'],['Share a job opening','Every member','Post a vacancy from your company and refer the people you trust.','briefcase']];

/* Our partners (sample names; the logos are drawn here, not taken from any company):
   recruitment agencies (rounded square), training institutes (circle), companies (hexagon) */
const partners=[['BrightPath Recruiters','Recruitment agency','a','#7C3AED'],['SkillNest Academy','Training institute','t','#06B6D4'],['Vertex Plant Systems','Company','c','#F59E0B'],
 ['HireBridge Staffing','Recruitment agency','a','#EC4899'],['CADPro Training Centre','Training institute','t','#10B981'],['Meridian Infra Projects','Company','c','#3B82F6'],
 ['Northline Talent Partners','Recruitment agency','a','#8B5CF6'],['DataWise Institute','Training institute','t','#14B8A6'],['Orbitron Automation','Company','c','#F97316'],
 ['Sahyog Placements','Recruitment agency','a','#E11D48'],['Udaan Tech Classes','Training institute','t','#0EA5E9'],['Kalpa Software Labs','Company','c','#22C55E']];
const plogo=(name,kind,col)=>{const ini=name.split(' ').slice(0,2).map(w=>w[0]).join('');
 const shape=kind==='a'?'<rect x="2" y="2" width="52" height="52" rx="14"/>':kind==='t'?'<circle cx="28" cy="28" r="26"/>':'<path d="M28 2l22.5 13v26L28 54 5.5 41V15z"/>';
 return '<svg class="plg" viewBox="0 0 56 56" aria-hidden="true"><g fill="'+col+'">'+shape+'</g><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5">'+shape.replace('/>',' transform="translate(28 28) scale(.78) translate(-28 -28)"/>')+'</g><text x="28" y="34" text-anchor="middle" font-family="Space Grotesk,system-ui,sans-serif" font-weight="700" font-size="18" fill="#fff">'+ini+'</text></svg>'};
const pcard=p=>'<div class="mc pcd">'+plogo(p[0],p[2],p[3])+'<b class="nm">'+esc(p[0])+'</b><span class="ptag t-'+p[2]+'">'+esc(p[1])+'</span></div>';

const rows=[
 ['rMem','users','CLUB MEMBERS','Engineers one rank above you',members.map((m,i)=>card(av(m[0],i)+'<b class="nm">'+esc(m[1])+'</b><span class="sb">'+esc(m[2])+'</span><span class="sb rs2">'+esc(m[3])+'</span>'+rk(m[0])+act('Join free to connect','Ask to connect'),'Join free to see who is in the club. Connecting with members one rank above you comes with the Member plan.','onboarding.html#network')),'t-mem'],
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
