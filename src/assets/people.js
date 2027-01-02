/* Members and 1-to-1s, shared by Grow network (network.html), 1-to-1 meetup (meetup.html) and Home (tasks.js):
   the people list, their photos and free hours, connections, and one booking flow for both pages.
   Saved per account: connections and booked hours tec-net-<acct>, booked 1-to-1s tec-learn-<acct>.sessions. */
const r=RANK,FEE=CLUB.ONE;
const PEOPLE=SAMPLE.people.map(p=>{const h=[...p[0]+p[1]].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),[id,name,rank,role,org,yrs,city,sk,why,fi,open,ask,branch]=p;
  return{id,name,rank,role,org,yrs,city,why,fi,ask,branch:branch||'',open:!!open,skills:sk.split(','),h,first:name.split(' ')[0],ind:org==='Engineering college'?'Student':org,li:'',/* a real member's LinkedIn link comes from their profile */
   mid:shortId('sample-person-'+id),
   conns:{1:140,2:60,3:24,4:8}[rank]+h%40,given:open?{1:30,2:12,3:4}[rank]+h%9:0,common:h%5}})
 /* the sample member you are viewing as is not shown to themselves */
 .filter(p=>isMe||p.name!==MY.full);
/* from the member's own engineering branch (My profile). People from it come first in every list */
const MYBRANCH=PROFILE.branch&&PROFILE.branch!=='Others'?PROFILE.branch:'',sameBranch=p=>!!MYBRANCH&&p.branch===MYBRANCH;
/* who this member can guide: the levels below. Freshers on the Mentor plan guide other Freshers */
const canGuide=p=>p.rank>r||r===4&&MENTOR&&p.rank===4;
const byId=id=>PEOPLE.find(p=>p.id===id);
const photo=(p,size,dot)=>'<span class="ph" style="--rc:'+RANK_COL[p.rank]+';--s:'+size+'px"><svg viewBox="0 0 100 100" aria-hidden="true">'+TECF.init(50,50,50,p.rank,p.name)+'</svg>'+(dot?'<i title="Free this week"></i>':'')+'</span>';
/* “Fintech” inside a sentence is “fintech”, but “IT services” stays */
const lowF=s=>s.replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase());

/* ---------- saved connections ----------
   sent: {id:{t,note}} · conn: {id:time} · inc: {id:'yes'|'no'} your answers · taken: {id:[hours booked]} */
const DAY=864e5,NET=(()=>{let n=load('tec-net-'+ACCT);if(!n){n={};
  /* sample previews start with a few connections and requests */
  if(!isMe){n.conn={};n.sent={};PEOPLE.filter(p=>Math.abs(p.rank-r)<=1).slice(0,4).forEach((p,i)=>n.conn[p.id]=Date.now()-(i+2)*7*DAY);
   PEOPLE.filter(p=>p.rank<r&&!n.conn[p.id]).slice(0,2).forEach((p,i)=>n.sent[p.id]={t:Date.now()-(i*3+1)*DAY,note:i?'':'Hi '+p.first+', I would value your advice on growing in '+lowF(p.org)+'.'})}}
  ['sent','conn','inc','taken'].forEach(k=>n[k]=n[k]||{});return n})();
const saveNet=()=>save('tec-net-'+ACCT,NET);

/* ---------- free hours: three a mentor, counted from today ---------- */
const SLOT_T=['7:00 pm','11:00 am','6:30 pm','8:00 pm','10:30 am','5:00 pm'];
const allSlots=p=>{const h=[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0);return [0,1,2].map(i=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+1+((h+i*3)%3)+i*2);return{d,iso:isoOf(d),time:SLOT_T[(h+i)%6],i}})};
const slots=p=>p.open?allSlots(p).filter(s=>!(NET.taken[p.id]||[]).includes(s.iso)):[];
const soon=p=>{const s=slots(p)[0];return !!s&&s.d-Date.now()<7*DAY};
const MEET_LINK={href:'meetup.html'+QS+'#mentors',label:'See it on 1-to-1 meetup'};

/* ---------- requests that get accepted ----------
   Demo: sample members accept a new request (ask:true)
   after ACCEPT_MS. Real site: the server does this when the member taps Accept. */
const connNote=FREE?'See who you’re connected with on the Member plan.':'You can now see each other’s LinkedIn.';
const ACCEPT_MS=2e4;let afterConn=()=>{};
const settleSent=()=>{const ids=Object.keys(NET.sent).filter(id=>NET.sent[id].ask&&Date.now()-NET.sent[id].t>=ACCEPT_MS&&byId(id));if(!ids.length)return;
  ids.forEach(id=>{const p=byId(id);delete NET.sent[id];NET.conn[id]=Date.now();
    noteAdd('checkc',p.name+' accepted your request',connNote,'network.html'+QS+'#connections')});
  saveNet();afterConn();
  toast((ids.length>1?ids.length+' people':byId(ids[0]).first)+' accepted your request.',{href:'network.html'+QS+'#connections',label:'See connections'})};
settleSent();setInterval(settleSent,3000);

/* ---------- book a 1-to-1 ---------- */
document.body.insertAdjacentHTML('beforeend','<dialog id="nbD" aria-labelledby="nbT"><form class="dlg" id="nbF" novalidate></form></dialog>');
let bookFor=null,afterBook=()=>{};
const openBooking=id=>{const p=bookFor=byId(id),s=slots(p);if(!s.length)return toast(p.first+' has no free hours left. New ones open every week.');
  $('nbF').innerHTML='<button type="button" class="x" data-close aria-label="Close">×</button><div class="who">'+photo(p,56)+'<div><b>'+esc(p.name)+'</b> '+rpill(p.rank)+'<span>'+esc(p.role)+' · '+esc(p.org)+'</span></div></div><h2 id="nbT">Book a 1-to-1</h2>'
   +'<fieldset class="pick three"><legend>Pick a time (1 hour)</legend>'+s.map((x,i)=>'<label><input type="radio" name="slot" value="'+i+'"'+(i?'':' checked')+'><span><small>'+dayF(x.d)+'</small><b>'+x.time+'</b></span></label>').join('')+'</fieldset>'
   +'<fieldset class="pick two"><legend>How do you want to meet?</legend>'+['Video call','In person'].map((m,i)=>'<label><input type="radio" name="mode" value="'+m+'"'+(i?'':' checked')+'><span><b>'+m+'</b>'+(i?'<small>'+esc(p.city)+'</small>':'<small>Link on WhatsApp</small>')+'</span></label>').join('')+'</fieldset>'
   +'<div><label for="nbTopic">What do you want to talk about?</label><textarea id="nbTopic" rows="3" maxlength="300" placeholder="For example: moving from site work into planning"></textarea><p class="err" id="nbE" role="status"></p></div>'
   +payOptions(FEE)+'<button class="btn y" type="submit">Pay and request</button>';
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());openD($('nbD'))};
$('nbF').addEventListener('submit',async e=>{e.preventDefault();const p=bookFor,f=e.target,topic=$('nbTopic').value.trim();
  if(topic.length<3){$('nbE').textContent='Add a short topic, so '+p.first+' can prepare';$('nbTopic').focus();return}
  const s=slots(p)[+f.elements.slot.value],mode=f.elements.mode.value,cost=partT(payParts(FEE)),by=await takePayment($('nbD'),FEE,'1-to-1 with '+p.name);
  if(!by)return toast('Payment not completed. Your 1-to-1 was not booked.');
  LEARN.sessions.push({who:p.name,pid:p.id,date:s.iso,time:s.time,mode,topic,done:false,paid:true,by,fee:FEE});saveLearn();
  (NET.taken[p.id]=NET.taken[p.id]||[]).push(s.iso);saveNet();afterBook();
  noteAdd('calendar','1-to-1 requested with '+p.name,dayF(s.d)+', '+s.time+' · '+mode+' · '+(by==='wallet'?cost:rupee(FEE))+' paid','meetup.html'+QS+'#mentors');
  done('1-to-1 requested',p.name+', '+dayF(s.d)+' at '+s.time+'.',[p.first+' confirms the time with you on WhatsApp','We remind you one day before',by==='wallet'?'You paid '+cost+'. You have '+coins(walletBalance())+' left':rupee(FEE)+' was paid. If '+p.first+' can’t make it, it goes to your wallet'],PAGE==='meetup'?null:MEET_LINK)});
/* a 1-to-1 can be cancelled, with the coins back, until it starts */
const passed=x=>{const m=/(\d+):(\d+)\s*(am|pm)/i.exec(x.time||''),d=new Date(asDate(x.date));d.setHours(m?+m[1]%12+(/pm/i.test(m[3])?12:0):23,m?+m[2]:59,0,0);return Date.now()>=d.getTime()};
const cancelBooking=i=>{if(!LEARN.sessions[i])return;if(passed(LEARN.sessions[i]))return toast('This 1-to-1 has already started, so it can’t be cancelled.');const x=LEARN.sessions.splice(i,1)[0];const fee=x.fee||500;/* booked before the price was saved with it: ₹500 then */saveLearn();if(NET.taken[x.pid]){NET.taken[x.pid]=NET.taken[x.pid].filter(v=>v!==x.date);saveNet()}
  if(x.paid)walletAdd('in',fee,'Refund: 1-to-1 with '+x.who,{kind:x.by==='gateway'?'back':'refund'});
  toast('1-to-1 with '+x.who.split(' ')[0]+' cancelled.'+(x.paid?' '+coins(fee)+' are back in your wallet.':''),x.paid?{href:'earn.html'+QS+'#wallet',label:'See wallet'}:null)};
