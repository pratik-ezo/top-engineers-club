/* Grow network (network.html): your numbers, search with filters and recommended members.
   Tapping a number opens that list (#connections, #requested, #received). Tapping a member opens their profile;
   their LinkedIn shows only once you are connected both ways. People and booking come from people.js.
   Free members send as many requests as they like, and see Requested and Received. The Connections list and LinkedIn
   come with the Member plan: #connections shows a locked card and the upgrade popup. Real site: the server must not send the list to free members */
{
const LI='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" stroke="none"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2"/></svg>';
const HERE='network.html'+QS;
const relTxt=p=>p.rank===r-1?'one above you':p.rank<r?'above you':p.rank===r?'same as you':'below you';
const shared=p=>[p.city===MY.city&&'Both from '+p.city,p.common&&p.common+' in common'].filter(Boolean).join(' · ')||p.ind+' · '+p.city;

/* requests to you: from your own rank and one rank below */
const INC=(()=>{const below=PEOPLE.filter(p=>p.rank===r+1).slice(0,1),same=PEOPLE.filter(p=>p.rank===r).slice(0,below.length?1:2);
  return [...same,...below].map((p,i)=>({p,t:Date.now()-[3,26][i]*36e5,msg:p.rank===r?'We are both '+levels(r)+(p.city===MY.city?' and from '+p.city:'')+'. Would be good to connect and share job leads.':'Hi! I am '+(p.yrs?'early in my career':'still studying')+' and want to grow in your field. Would love your tips.'}))})();
const pend=()=>INC.filter(o=>!NET.inc[o.p.id]&&!NET.conn[o.p.id]);
const asksMe=id=>pend().some(o=>o.p.id===id);

/* a button that is never locked, on any plan */
const openBtn=(c,d,t,icon)=>'<button type="button" class="btn '+c+'" '+d+'>'+ic(icon)+' '+t+'</button>';
const connBtn=p=>NET.conn[p.id]?'<span class="state ok">'+ic('checkc')+' Connected</span>':NET.sent[p.id]?'<button type="button" class="btn" data-unsend="'+p.id+'">'+ic('clock')+' Withdraw request</button>'
  :asksMe(p.id)?openBtn('b','data-acc="'+p.id+'"','Accept','check'):openBtn('','data-conn="'+p.id+'"','Connect','plus');
const canBook=p=>slots(p).length>0;
const bookBtn=(p,label)=>canBook(p)?btn('b','data-book="'+p.id+'"',label,'calendar'):'';

/* ---------- search and filters ---------- */
let q='';const F={by:'all',rank:new Set(),ind:new Set(),city:new Set(),branch:new Set(),open:new Set()};
/* engineering branches: the option in the profile, and the short name shown on the chips (same as on Courses) */
const BRANCH={'Computer Engineering / CSE':'Computer','AI, Data Science, ML & Allied IT':'AI and data','Information Technology (IT)':'IT','Electronics & Telecom (EXTC) / Electronics':'EXTC','Mechanical Engineering':'Mechanical','Civil Engineering':'Civil','Electrical / Instrumentation / Chemical':'Electrical, chemical'};
/* from the tasks on Home: ?see=up (above you), same (your rank) or down (one below) */
({up:[1,2,3,4].filter(k=>k<r),same:[r],down:[r+1]}[PQ.get('see')]||[]).forEach(k=>F.rank.add(k));
const BY={all:'All',name:'Name',id:'Member ID',company:'Company',skill:'Skill'};
const hay=p=>({name:p.name,id:p.mid,company:p.org+' '+p.ind+' '+p.role,skill:p.skills.join(' ')}[F.by]||[p.name,p.mid,p.role,p.org,p.ind,p.city,p.branch,LEVEL[p.rank],p.skills.join(' ')].join(' ')).toLowerCase();
const match=p=>(!q||hay(p).includes(q))&&(!F.rank.size||F.rank.has(p.rank))&&(!F.ind.size||F.ind.has(p.ind))&&(!F.city.size||F.city.has(p.city))&&(!F.branch.size||F.branch.has(p.branch))&&(!F.open.size||canBook(p));
/* your engineering branch first, then the nearest rank: one above, your own, the ranks above that, then below */
const ord=p=>p.rank===r-1?0:p.rank===r?1:p.rank<r?r-p.rank:9;
const recs=()=>PEOPLE.filter(match).sort((a,b)=>(!!NET.conn[a.id]-!!NET.conn[b.id])||(sameBranch(b)-sameBranch(a))||(ord(a)-ord(b))||(canBook(b)-canBook(a)));
const uniq=k=>[...new Set(PEOPLE.map(p=>p[k]))];
const nMem=n=>n+(n===1?' member':' members');

/* ---------- home ---------- */
const ring=(n,c,max)=>'<svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="31" cy="31" r="26"/>'+(n?'<circle cx="31" cy="31" r="26" stroke="'+c+'" stroke-linecap="round" stroke-dasharray="'+Math.max(Math.min(1,n/max)*163,10).toFixed(0)+' 163" transform="rotate(-90 31 31)"/>':'')+'<text x="31" y="38" text-anchor="middle">'+n+'</text></svg>';
const count=()=>({connections:Object.keys(NET.conn).length,requested:Object.keys(NET.sent).length,received:pend().length});
/* the first time the three numbers show, the rings fill and the numbers count up (.go in member.css). Later redraws stay still */
let shown=false;
const countUp=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;$('nwTiles').querySelectorAll('text').forEach((el,i)=>{const to=+el.textContent;if(!to)return;let t0=0;
  const step=t=>{t0=t0||t+i*180;const k=Math.min(1,Math.max(0,(t-t0)/1100));el.textContent=Math.round(to*(1-(1-k)*(1-k)));if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)})};
const drawTiles=()=>{const n=count();$('nwTiles').classList.toggle('go',!shown);$('nwTiles').innerHTML=[['connections','Connections','#5A35C8',20],['requested','Requested','#FFC233',10],['received','Received','#FF6B4A',4]]
   .map(([k,t,c,max])=>'<a class="box nw-tile" href="#'+k+'" data-go aria-label="'+t+': '+n[k]+'">'+ring(n[k],c,max)+'<span>'+t+'</span>'+(k==='received'&&n[k]?'<i></i>':'')+'</a>').join('');if(!shown){shown=true;countUp()}};
const state=p=>NET.conn[p.id]?'<em class="state ok">'+ic('checkc')+' Connected</em>':NET.sent[p.id]?'<em class="state">'+ic('clock')+' Request sent</em>':asksMe(p.id)?'<em class="state hot">Wants to connect with you</em>':canBook(p)&&soon(p)?'<em class="state ok">Free for a 1-to-1 this week</em>':'';
const card=p=>'<button type="button" class="box nw-card" style="--rc:'+RANK_COL[p.rank]+'" data-prof="'+p.id+'">'+photo(p,52)+'<span class="tx"><b>'+esc(p.name)+'</b><span>'+esc(p.role)+'</span><small>'+esc(p.ind)+' · '+esc(p.city)+'</small>'+'<span class="nw-tg">'+rpill(p.rank)+(sameBranch(p)?'<em class="nw-yb">Your branch</em>':'')+'</span>'+state(p)+'</span></button>';
const drawRecs=()=>{const ps=recs(),chips=[...(F.by!=='all'?[['by','',BY[F.by]+' only']]:[]),...[...F.rank].map(k=>['rank',k,LEVEL[k]]),...[...F.branch].map(v=>['branch',v,BRANCH[v]]),...[...F.ind].map(v=>['ind',v,v]),...[...F.city].map(v=>['city',v,v]),...(F.open.size?[['open','','Open to 1-to-1s']]:[])],n=chips.length;
  $('nwRecH').textContent=q||n?'Results':'Recommended for you';$('nwCount').textContent=nMem(ps.length);$('nwBr').hidden=!!(PROFILE.branch||q||n);
  $('nwRecs').innerHTML=ps.map(card).join('')||'<p class="empty">No one matches'+(q?' “'+esc(q)+'”':' these filters')+'. <button type="button" class="lnk" data-clear>Clear search and filters</button></p>';
  $('nwFn').hidden=!n;$('nwFn').textContent=n;$('nwAct').hidden=!n;
  $('nwAct').innerHTML=chips.map(c=>'<button type="button" class="chip on" data-rm="'+c[0]+'|'+esc(c[1])+'" aria-label="Remove filter '+esc(c[2])+'">'+esc(c[2])+' ×</button>').join('')+'<button type="button" class="lnk" data-clear>Clear all</button>'};

/* ---------- Connections · Requested · Received ---------- */
const empty=(t,m)=>'<div class="box empty"><b>'+t+'</b><p>'+m+'</p><button type="button" class="btn b" data-home>Find people to connect with</button></div>';
const head=(p,size,line)=>'<div class="who"><button type="button" class="phb" data-prof="'+p.id+'" aria-label="See '+esc(p.name)+'’s profile">'+photo(p,size)+'</button><div><button type="button" class="nm" data-prof="'+p.id+'">'+esc(p.name)+'</button>'+line+rpill(p.rank)+'</div></div>';
const SUB={
 connections:['Connections',()=>{if(FREE){const n=count().connections;return '<div class="box empty nw-lock">'+ic('lock')+'<b>'+(n?n+(n>1?' people are':' person is')+' connected with you':'No connections yet')+'</b><p>'+(n?'See who they are and open their LinkedIn with the Member plan.':'Keep sending requests, it’s free. The Member plan shows you who you’re connected with.')+'</p><a class="btn b" href="plans.html">See the Member plan</a><button type="button" class="btn" data-home>Send more requests</button></div>'}
  const cs=PEOPLE.filter(p=>NET.conn[p.id]).sort((a,b)=>NET.conn[b.id]-NET.conn[a.id]);
  if(!cs.length)return empty('No connections yet','Start with people one level above you. They have been where you want to go.');
  const ab=cs.filter(p=>p.rank<r),strip=(t,ps,k)=>!ps.length?'':'<section class="nw-strip"><div class="sh"><h2>'+t+' · '+ps.length+'</h2>'+(ps.length>4?'<button type="button" class="lnk" data-all="'+k+'" aria-expanded="false">See all</button>':'')+'</div><div class="nw-row" id="nwRow-'+k+'">'
    +ps.map(p=>'<button type="button" data-prof="'+p.id+'">'+photo(p,58,soon(p))+'<b>'+esc(p.first)+'</b><small>'+LEVEL[p.rank]+'</small></button>').join('')+'</div></section>';
  return (ab.length?'<div class="nw-ban"><div><b>Learn from '+ab.length+(ab.length>1?' people':' person')+' above you</b><small>'+(FREE?'1-to-1s come with Member':coinT(coins(FEE))+' or '+rupee(FEE)+' for a 1-to-1')+'</small></div>'+btn('y','data-bookany','Book a 1-to-1','calendar')+'</div>':'')
   +strip('Above you',ab,'ab')+strip('Same level',cs.filter(p=>p.rank===r),'sa')+strip('Below you',cs.filter(p=>p.rank>r),'be')+'<p class="hint">Tap someone to see their profile and LinkedIn.</p>'}],
 requested:['Requested',()=>{const ss=Object.keys(NET.sent).map(id=>[byId(id),NET.sent[id]]).filter(o=>o[0]).sort((a,b)=>b[1].t-a[1].t);
  if(!ss.length)return empty('No requests waiting','Requests you send show here until the other person replies.');
  return ss.map(([p,x])=>'<article class="box nw-rq" style="--rc:'+RANK_COL[p.rank]+'">'+head(p,46,'<small>Sent '+ago(x.t)+'</small>')+'<p class="note">'+(x.note?'<b>Your note</b> '+esc(x.note):'Sent without a note')+'</p><div class="acts"><button type="button" class="btn" data-unsend="'+p.id+'">Withdraw</button>'+bookBtn(p,'Book a 1-to-1')+'</div></article>').join('')+'<p class="hint">Requests expire after 14 days with no reply.'+' Demo: sample members accept new requests after about 20 seconds.</p>'}],
 received:['Received',()=>{const ps=pend();
  if(!ps.length)return empty('You’re all caught up','When someone asks to connect with you, it shows here and in your notifications.');
  return ps.map(({p,t,msg})=>'<article class="box nw-rq" style="--rc:'+RANK_COL[p.rank]+'">'+head(p,50,'<span>'+esc(p.role)+'</span><small>'+ago(t)+'</small>')+'<p class="note">'+esc(msg)+'</p><p class="hint">'+ic('users')+' '+esc(shared(p))+'</p><div class="acts"><button type="button" class="btn" data-dec="'+p.id+'">Ignore</button>'+openBtn('b','data-acc="'+p.id+'"','Accept','check')+'</div></article>').join('')+'<p class="hint">If you ignore a request, the sender is not told.</p>'}]};
let fromHome=false,lastV='';
const draw=()=>{const v=location.hash.slice(1),s=SUB[v];$('nwHome').hidden=!!s;$('nwSub').hidden=!s;
  if(s){$('nwSubT').innerHTML=s[0]+' <span>'+count()[v]+'</span>';$('nwSubB').innerHTML=s[1]()}else{drawTiles();drawRecs()}
  document.title=(s?s[0]+' · ':'')+'Grow network · Top Engineers Club';
  /* free plan: the upgrade popup comes each time they open Connections */
  if(FREE&&v==='connections'&&lastV!==v)setTimeout(()=>tecAskUpgrade('network'),250);lastV=v};
const home=()=>{if(fromHome)history.back();else{history.replaceState(null,'',location.pathname+location.search);draw()}};
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});afterBook=draw;
/* someone accepted while this page is open: refresh the lists, and their profile if it is showing */
afterConn=()=>{draw();const b=$('npD').open&&$('npB').querySelector('[data-unsend]');if(b)openProf(b.dataset.unsend)};

/* ---------- profile ---------- */
const openProf=id=>{const p=byId(id),s=slots(p),c=!!NET.conn[p.id],li=t=>LI+'<span><b>LinkedIn profile</b><small>'+t+'</small></span>';
  $('npB').innerHTML='<div class="nw-hero" style="--rc:'+RANK_COL[p.rank]+'">'+photo(p,88)+'<div><h2 id="npT">'+esc(p.name)+'</h2><p>'+esc(p.role)+'</p><span class="rk" style="--rc:'+RANK_COL[p.rank]+'">'+LEVEL[p.rank]+' · '+relTxt(p)+'</span></div></div>'
   +'<p class="hint">'+ic('pin')+' '+esc(p.city)+' · '+(BRANCH[p.branch]?BRANCH[p.branch]+' branch · ':'')+esc(p.ind)+(p.yrs?' · '+p.yrs+(p.yrs>1?' years':' year'):'')+' · <button type="button" class="lnk" data-copy="'+p.mid+'" aria-label="Copy member ID '+p.mid+'">ID '+p.mid+' '+ic('clip')+'</button></p>'
   +'<div class="nums"><div><b>'+p.conns+'</b><span>connections</span></div><div><b>'+p.given+'</b><span>1-to-1s given</span></div><div><b>'+p.common+'</b><span>in common</span></div></div>'
   +'<div><h3>About</h3><p>'+(p.yrs?p.yrs+(p.yrs>1?' years':' year')+' in '+esc(lowF(p.org))+'. ':'Studying at an engineering college. ')+esc(p.why)+'.</p><ul class="tags">'+p.skills.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>'
   +(s.length?'<p class="nw-in">'+ic('clock')+'<span><b>Open to 1-to-1s</b><small>Next free: '+s.map(x=>dayF(x.d)+', '+x.time).join(' · ')+'</small></span></p>':'')
   +(FREE&&c?'<button type="button" class="nw-in" data-member>'+ic('lock')+'<span><b>LinkedIn profile</b><small>You’re connected. See it with the Member plan</small></span></button>':!c?'<p class="nw-in off">'+ic('lock')+'<span><b>LinkedIn profile</b><small>'+(FREE?'Comes with the Member plan, once you’re connected':'Shows once '+(NET.sent[p.id]?p.first+' accepts your request':'you’re both connected'))+'</small></span></p>':p.li?'<a class="nw-in" href="'+esc(p.li)+'" target="_blank" rel="noopener">'+li('Opens in a new tab')+ic('ext')+'</a>':'<button type="button" class="nw-in" data-soon="'+esc(p.first)+'’s LinkedIn">'+li('You’re connected, so you can see it')+ic('ext')+'</button>')
   +'<div class="acts">'+connBtn(p)+bookBtn(p,'Book a 1-to-1')+'</div>';if(!$('npD').open)openD($('npD'))};

/* ---------- connect, with an optional note ---------- */
let connFor=null;
$('ncF').addEventListener('submit',e=>{e.preventDefault();const p=connFor;NET.sent[p.id]={t:Date.now(),note:$('ncNote').value.trim(),ask:true};saveNet();$('ncD').close();draw();
  toast('Request sent to '+p.first+'.',{href:'#requested',label:'See requests'});noteAdd('users','Request sent to '+p.name,'We’ll tell you when they accept.',HERE+'#requested')});

/* ---------- filter sheet ---------- */
const group=(t,k,list,label)=>'<fieldset><legend>'+t+'</legend><div class="chips">'+(k==='by'?list:['',...list]).map(v=>{const on=k==='by'?F.by===v:v===''?!F[k].size:F[k].has(v);return '<button type="button" class="chip'+(on?' on':'')+'" aria-pressed="'+on+'" data-fk="'+k+'" data-fv="'+esc(v)+'">'+(v===''?'All':label(v))+'</button>'}).join('')+'</div></fieldset>';
const drawSheet=()=>{$('nfB').innerHTML=group('Search by','by',Object.keys(BY),v=>BY[v])+group('Level','rank',[1,2,3,4],k=>LEVEL[k]+(k===r?' · you':k===r-1?' · above you':''))+group('Engineering branch','branch',Object.keys(BRANCH),v=>BRANCH[v]+(v===PROFILE.branch?' · you':''))+group('Industry','ind',uniq('ind'),esc)+group('City','city',uniq('city'),esc)
   +group('1-to-1s','open',['1'],()=>'Open to 1-to-1s');$('nfGo').textContent='Show '+nMem(PEOPLE.filter(match).length)};
$('nwFb').addEventListener('click',()=>{drawSheet();openD($('nfD'))});
const clearAll=()=>{q='';$('nwQ').value='';F.by='all';['rank','branch','ind','city','open'].forEach(k=>F[k].clear());drawSheet();drawRecs()};
$('nwQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawRecs()});

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{if(e.target.closest('[data-go]')){fromHome=true;return}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.prof)return openProf(d.prof);
  if(d.book)return openBooking(d.book);
  if(d.copy){try{navigator.clipboard.writeText(d.copy)}catch(x){}return toast('Member ID '+d.copy+' copied.')}
  if('home' in d)return home();
  if('clear' in d)return clearAll();
  if(d.fk){const v=d.fk==='rank'?+d.fv:d.fv;if(d.fk==='by')F.by=v;else if(d.fv==='')F[d.fk].clear();else F[d.fk].has(v)?F[d.fk].delete(v):F[d.fk].add(v);drawSheet();return drawRecs()}
  if(d.rm){const [k,v]=d.rm.split('|');k==='by'?F.by='all':k==='open'?F.open.clear():F[k].delete(k==='rank'?+v:v);return drawRecs()}
  if(d.all){const on=$('nwRow-'+d.all).classList.toggle('all');b.textContent=on?'Show less':'See all';return b.setAttribute('aria-expanded',on)}
  if('bookany' in d){const p=PEOPLE.filter(x=>NET.conn[x.id]&&x.rank<r&&canBook(x)).sort((a,b)=>slots(a)[0].d-slots(b)[0].d)[0];return p?openBooking(p.id):toast('No one above you has a free hour right now. New ones open every week.')}
  const p=byId(d.conn||d.unsend||d.acc||d.dec);if(!p)return;
  if(d.conn){connFor=p;$('ncT').textContent='Send a request to '+p.first;$('ncWho').innerHTML=photo(p,52)+'<div><b>'+esc(p.name)+'</b> '+rpill(p.rank)+'<span>'+esc(p.role)+'</span></div>';$('ncNote').value='';$('npD').close();return openD($('ncD'))}
  if(d.unsend){delete NET.sent[p.id];toast('Request to '+p.first+' withdrawn.')}
  if(d.acc){NET.inc[p.id]='yes';NET.conn[p.id]=Date.now();toast('You and '+p.first+' are connected.',{href:'#connections',label:'See connections'});noteAdd('checkc','You’re connected with '+p.name,connNote+(FREE?'':' Say hello!'),HERE+'#connections')}
  if(d.dec){NET.inc[p.id]='no';toast('Request ignored. '+p.first+' isn’t told.')}
  saveNet();draw();if($('npD').open)openProf(p.id)});
draw();
}
