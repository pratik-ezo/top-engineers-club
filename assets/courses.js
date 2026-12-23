/* courses.html page script */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs=new URLSearchParams(location.search);
const isMe=!!qs.get('me');let r=+qs.get('rank');if(!(r>=1&&r<=4))r=3;
const ACCT=isMe?'me':String(r);
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const okD=document.getElementById('okD');
const done=(t,m,list)=>{document.getElementById('okT').textContent=t;document.getElementById('okM').textContent=m;document.getElementById('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');try{okD.showModal()}catch(e){okD.setAttribute('open','')}document.getElementById('okX').focus()};
document.getElementById('okX').addEventListener('click',()=>okD.close());
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)};


const pf=get('tec-profile-'+ACCT)||{};
const NAME=pf.name?[pf.name,pf.last].filter(Boolean).join(' '):({1:'Rajesh Kulkarni',2:'Anita Patil',3:'Priya Shah',4:'Rohan More'}[r]);
const MID=memberId(ACCT);
const LKEY='tec-learn-'+ACCT;
let L=get(LKEY)||(isMe?{completed:[],claimed:[],bought:[],sessions:[],rsvp:false}:{completed:['excel','sql'],claimed:['excel'],bought:[],sessions:[],rsvp:false});
['completed','claimed','bought'].forEach(k=>{if(!Array.isArray(L[k]))L[k]=[]});
const save=()=>put(LKEY,L);

const FREE=[
 {id:'excel',t:'Excel for engineers',ic:'chart',min:45,d:'Formulas, tables and charts for everyday engineering work: BOQs, test logs and reports.'},
 {id:'sql',t:'SQL basics',ic:'database',min:50,d:'SELECT, WHERE, JOIN and GROUP BY on real plant and sales data.'},
 {id:'powerbi',t:'Power BI dashboards',ic:'trend',min:55,d:'Connect data, build visuals and share a dashboard your manager will use.'},
 {id:'ai',t:'AI tools for engineers',ic:'bot',min:40,d:'Use AI assistants for reports, code and research, and check their answers.'},
 {id:'pm',t:'Project management basics',ic:'folder',min:50,d:'Scope, schedule, risks and stakeholders, the way PMP teaches it.'}];
const ADV=[
 {id:'excel-adv',of:'excel',t:'Advanced Excel: Power Query and macros',min:90,d:'Clean messy data automatically and record macros that save hours each week.'},
 {id:'sql-adv',of:'sql',t:'Advanced SQL: window functions and speed',min:95,d:'Running totals, rankings, CTEs and making slow queries fast.'},
 {id:'powerbi-adv',of:'powerbi',t:'Power BI advanced: DAX and data models',min:100,d:'Star schemas, DAX measures and time intelligence for real reports.'},
 {id:'ai-adv',of:'ai',t:'AI automation: prompts and workflows',min:85,d:'Build repeatable AI workflows for documents, data and email.'},
 {id:'pm-adv',of:'pm',t:'PMP exam preparation',min:120,d:'Exam structure, practice questions and a 6-week study plan.'}];
const ALL=[...FREE,...ADV.map(a=>({...a,ic:FREE.find(f=>f.id===a.of).ic,adv:true}))];
const byId=id=>ALL.find(c=>c.id===id);
/* members unlock any 5 of the 10 paid courses free; courses already finished count as unlocked */
const FREE_N=5;
if(!Array.isArray(L.unlocked))L.unlocked=[...new Set([...L.completed,...L.claimed])].filter(id=>byId(id)).slice(0,FREE_N);
const left=()=>Math.max(0,FREE_N-L.unlocked.length);

/* free members: courses are a member benefit, so every course button opens the "Upgrade to Member" popup (data-member) */
const LOCKED=isMe&&isFree();
const lockI='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg>';
if(LOCKED){$('cIntro').textContent='Members unlock any 5 of these courses free, each worth ₹500, with a certificate when they finish.';$('fP').textContent='Upgrade to Member to pick your 5 courses and earn your certificates.';const pg=document.querySelector('.prog');if(pg)pg.hidden=true}
const card=c=>{const owned=L.unlocked.includes(c.id)||L.bought.includes(c.id),done=L.completed.includes(c.id),claimed=L.claimed.includes(c.id);
  const status=LOCKED?'<span class="chip new">Members only</span>':!owned?'<span class="chip new">Locked · '+(left()?'free unlock':'₹500')+'</span>':done?(claimed?'<span class="chip done">✓ Certificate claimed</span>':'<span class="chip claim">✓ Done · claim certificate</span>'):L.bought.includes(c.id)?'<span class="chip own">Bought</span>':'<span class="chip own">Unlocked · not started</span>';
  let acts;
  if(LOCKED)acts='<button type="button" class="btn b" data-member>'+lockI+' Unlock with Member</button>';
  else if(!owned)acts=left()?'<button type="button" class="btn b" data-unlock="'+c.id+'">'+lockI+' Unlock free · '+left()+' left</button>':'<button type="button" class="btn b" data-buy="'+c.id+'">Buy course · ₹500</button>';
  else acts='<button type="button" class="btn '+(done?'':'b')+'" data-watch="'+c.id+'"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#play"/></svg> '+(done?'Watch again':'Watch')+'</button>'+(done?'<button type="button" class="btn '+(claimed?'':'b')+'" data-cert="'+c.id+'"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#cert"/></svg> '+(claimed?'View certificate':'Claim certificate')+'</button>':'');
  return '<article class="box course"><div class="thumb'+(c.adv?' adv':'')+'"><span class="lvl">'+(c.adv?'Advanced':'Beginner')+'</span><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+c.ic+'"/></svg><span class="dur">'+c.min+' min</span>'+(owned&&!LOCKED?'':'<span class="lock" aria-hidden="true"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg></span>')+'</div>'
   +'<div class="cb">'+status+'<h3>'+esc(c.t)+'</h3><p>'+esc(c.d)+'</p>'+(c.adv?'<p style="font-size:14px">Next level of: <b>'+esc(byId(c.of).t)+'</b></p>':'')+'<div class="acts">'+acts+'</div></div></article>'};
/* top trending courses (example order), shown first in one row */
const TREND=['ai','sql','powerbi-adv','pm-adv'];
let F='all';
const draw=()=>{$('trend').innerHTML=TREND.map(byId).map(card).join('');$('all').innerHTML=ALL.filter(c=>F==='all'||(F==='adv')===!!c.adv).map(card).join('');
  const n=Math.min(FREE_N,L.unlocked.length);$('pCount').textContent=n+' of '+FREE_N;requestAnimationFrame(()=>{$('pFill').style.width=n*20+'%'})};
draw();
document.querySelectorAll('#seg button').forEach(b=>b.addEventListener('click',()=>{F=b.dataset.f;document.querySelectorAll('#seg button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));draw()}));

const show=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
let cur=null;
document.addEventListener('click',e=>{const u=e.target.closest('[data-unlock]');
  if(u&&left()>0){const uc=byId(u.dataset.unlock);if(!L.unlocked.includes(uc.id))L.unlocked.push(uc.id);save();draw();
    done('Course unlocked','“'+uc.t+'” is yours to keep, free with your membership.',['It’s open now. Watch it any time',left()?'You have '+left()+' free unlock'+(left()===1?'':'s')+' left':'You have used all 5 free unlocks. Other courses are ₹500 each','Finish it to claim your certificate']);return}
  const w=e.target.closest('[data-watch]'),b=e.target.closest('[data-buy]'),c=e.target.closest('[data-cert]');
  if(w){cur=byId(w.dataset.watch);$('vT').textContent=cur.t;$('vD').textContent=cur.d+' · '+cur.min+' minutes.';const done=L.completed.includes(cur.id);$('vDone').hidden=done;show($('vid'))}
  if(b){cur=byId(b.dataset.buy);$('buyS').innerHTML='<b>'+esc(cur.t)+'</b>'+(cur.adv?', the advanced version of '+esc(byId(cur.of).t):'')+'. Includes a certificate.';
    const bal=walletBalance(wallet(ACCT)),can=bal>=500;$('pmW').disabled=!can;$('pmWs').textContent='Balance '+rupee(bal)+(can?'':' · not enough for this course');$(can?'pmW':'pmU').checked=true;show($('buy'))}
  if(c){cur=byId(c.dataset.cert);openCert(cur)}});
$('vDone').addEventListener('click',()=>{if(!L.completed.includes(cur.id))L.completed.push(cur.id);save();$('vid').close();draw();toast('Course completed! You can claim your certificate now.')});
/* pay from the wallet (plan credit or earnings), or through the payment gateway */
$('buyOk').addEventListener('click',async()=>{const viaW=$('pmW').checked;if(viaW&&walletBalance(wallet(ACCT))<500)return;const c=cur;
  if(viaW)walletAdd(ACCT,'out',500,'Bought: '+c.t);
  else{$('buy').close();const ok=await payGateway(500,'Course: '+c.t);if(!ok){toast('Payment not completed. The course is still locked.');return}}
  if(!L.bought.includes(c.id))L.bought.push(c.id);save();if($('buy').open)$('buy').close();draw();
  try{noteAdd('cap','Course unlocked: '+c.t,viaW?'₹500 paid from your wallet.':'₹500 paid.','courses.html'+location.search,ACCT==='me'?'me':ACCT);if(window.tecNotesRefresh)window.tecNotesRefresh()}catch(e){}
  done('Course unlocked','“'+c.t+'” is yours to keep.',['It’s open now in your courses',viaW?'₹500 was paid from your wallet. Balance now '+rupee(walletBalance(wallet(ACCT))):'Paid by UPI, card or net banking','Finish it to claim your certificate'])});
const certNo=id=>'TEC-'+(MID||'MEMBER').slice(0,5)+'-'+id.replace(/[^a-z]/g,'').slice(0,4).toUpperCase();
const openCert=c=>{let fresh=false;if(!L.claimed.includes(c.id)){L.claimed.push(c.id);L['claimedAt_'+c.id]=new Date().toISOString();save();draw();fresh=true}
  $('cOk').hidden=!fresh;
  $('cName').textContent=NAME;$('cCourse').textContent=c.t;
  $('cDate').textContent=new Date(L['claimedAt_'+c.id]||Date.now()).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  $('cMid').textContent=MID||'—';$('cNo').textContent=certNo(c.id);show($('certDlg'))};
['vid','buy','certDlg'].forEach(id=>{const d=$(id);d.addEventListener('click',e=>{if(e.target===d)d.close()})});
$('vX').addEventListener('click',()=>$('vid').close());$('vClose').addEventListener('click',()=>$('vid').close());
$('buyX').addEventListener('click',()=>$('buy').close());
$('cX').addEventListener('click',()=>$('certDlg').close());$('cClose').addEventListener('click',()=>$('certDlg').close());
$('cPrint').addEventListener('click',()=>window.print());
}
