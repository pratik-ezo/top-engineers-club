/* Earn (earn.html): the wallet on top, then the ways to earn: refer friends (everyone), give 1-to-1s
   (Member plan, Rank 1 to 3; managed on 1-to-1 meetup) and teach a course (Mentor plan).
   Wallet rules are in club.js. Courses offered: tec-teach-<acct>. */
{
const r=RANK,yr=TODAY.slice(0,4),down=r===1?2:Math.min(4,r+1),FEE=CLUB.ONE;
const KIND={ref:['users','Referrals','#FF6B4A'],one:['handshake','1-to-1s','#FFC233'],teach:['cap','Teaching','#B9A8FF'],plan:['coin','TEC coins','#FFF0C9'],other:['rupee','Other','#D5CEE8']};
const earnedBy=k=>sum(wallet().tx,t=>t.dir==='in'&&kindOf(t)===k);

/* ---------- wallet ---------- */
let wf='',wAll=false;
const drawWallet=()=>{const x=wallet().tx;
  const c=walletCoins(),e=walletEarned(),made=sum(x,t=>t.dir==='in'&&/ref|one|teach/.test(kindOf(t))&&t.date.startsWith(yr));
  $('wBal').innerHTML='<div class="wal-c"><img src="assets/badges/coin.svg" alt="" width="64" height="67"><div><span>TEC coins</span><b>'+coinN(c+e)+'</b><small>'+(c?coinN(c)+' from your plan, '+coinN(e)+' earned. ':'')+(MENTOR?'You can withdraw the coins you earn: 1 coin = ₹1.':'Withdrawing the coins you earn to UPI comes with the Mentor plan'+(r>3?', which opens at Rank 3.':'.'))+'</small></div></div>';
  $('wSplit').textContent=made?'You earned '+coins(made)+' in '+yr+' by helping others.':'';$('wSplit').hidden=!made;
  const tx=x.map((t,i)=>[t,i]).sort((a,b)=>b[0].date.localeCompare(a[0].date)||b[1]-a[1]).map(o=>o[0]).filter(t=>!wf||t.dir===wf);
  $('wTx').innerHTML=(wAll?tx:tx.slice(0,4)).map(t=>{const k=KIND[kindOf(t)],o=t.dir==='out';return '<li><span class="ic" style="--c:'+(o?'#E6E1F1':k[2])+'">'+ic(o?(/UPI/.test(t.label)?'arrow':/1-to-1/.test(t.label)?'handshake':/^Connected with /.test(t.label)?'network':/WhatsApp/.test(t.label)?'chat':/referral|job search/i.test(t.label)?'briefcase':'cap'):k[0])+'</span><div class="tx"><b>'+esc(t.kind==='plan'?t.label.replace(/^(\w+) plan credit.*/,'TEC coins with your $1 plan'):t.label)+'</b><small>'+(t.kind==='plan'?coinUse+' · ':'')+dateF(t.date)+(t.status==='pending'?' · on its way':'')+'</small></div><b class="'+(o?'out':'in')+'">'+(o?'−':'+')+coinH(t.amt)+'</b></li>'}).join('')||'<li class="empty">Nothing here yet.</li>';
  $('wMore').hidden=tx.length<=4;$('wMore').textContent=wAll?'Show less':'See all '+tx.length};
document.querySelectorAll('[data-wf]').forEach(b=>b.addEventListener('click',()=>{wf=b.dataset.wf;document.querySelectorAll('[data-wf]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});drawWallet()}));
$('wMore').addEventListener('click',()=>{wAll=!wAll;drawWallet()});
/* withdraw to UPI: Mentor plan only, and only the coins they earned, at ₹1 each. Coins from the plan stay.
   On other plans the button shows a lock and opens the upgrade popup (member.js). Real site: the server must check the plan too */
if(!MENTOR){$('wOut').setAttribute('data-mentor','');$('wOut').innerHTML=ic('lock')+' Withdraw to UPI'}
$('wOut').addEventListener('click',()=>{const can=walletEarned(),ok=can>=CLUB.WITHDRAW_MIN;
  $('wAvail').textContent=ok?'You can withdraw up to '+rupee(can)+', for the coins you earned (1 coin = ₹1). Coins from your plan stay in your wallet.':'You have '+coins(can)+' that you earned. You can withdraw once you have '+coinN(CLUB.WITHDRAW_MIN)+', at ₹1 each. Coins from your plan can’t be withdrawn.';
  $('wF').reset();$('wAmt').value=ok?can:'';['e-wUpi','e-wAmt'].forEach(i=>$(i).textContent='');openD($('wD'))});
$('wF').addEventListener('submit',e=>{e.preventDefault();if(!MENTOR)return;const upi=$('wUpi').value.trim(),amt=+$('wAmt').value.replace(/\D/g,''),can=walletEarned();
  const e1=/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi)?'':'Enter a UPI ID like yourname@okbank',e2=amt<CLUB.WITHDRAW_MIN?'The smallest withdrawal is '+rupee(CLUB.WITHDRAW_MIN):amt>can?'You can withdraw up to '+rupee(can):'';
  $('e-wUpi').textContent=e1;$('e-wAmt').textContent=e2;if(e1||e2)return;
  walletAdd('out',amt,'Withdrawn to UPI '+upi,{status:'pending'});$('wD').close();drawAll();noteAdd('arrow',rupee(amt)+' on its way to your UPI','It reaches '+upi+' within 2 working days.','earn.html'+QS+'#wallet');
  done('Withdrawal requested',rupee(amt)+' is on its way to '+upi+'.',['It reaches your UPI within 2 working days','You can follow it in Recent activity on this page','Demo website: no money moves'])});

/* ---------- ways to earn ---------- */
const drawSummary=()=>{const ks=['ref','one','teach'],v=ks.map(earnedBy),tot=v.reduce((a,b)=>a+b,0);
  $('eoSum').innerHTML='<p>'+(tot?'You’ve earned <b>'+coinT(coins(tot))+'</b> in the club so far.':'You haven’t earned yet. Here is where most members start.')+'</p>'+(tot?'<div class="eo-bar" aria-hidden="true">'+ks.map((k,i)=>v[i]?'<i style="flex:'+v[i]+';background:'+KIND[k][2]+'"></i>':'').join('')+'</div><div class="eo-key">'+ks.map((k,i)=>'<span><i style="background:'+KIND[k][2]+'"></i>'+KIND[k][1]+' <b>'+coinH(v[i])+'</b></span>').join('')+'</div>':'')};

/* refer friends (everyone) */
const link=new URL('index.html?ref='+refCode,location.href).href;
$('rCode').textContent=refCode;$('rLink').textContent=link;
$('rWa').href='https://wa.me/?text='+encodeURIComponent('Join me in Top Engineers Club: engineers helping each other grow. Joining is free. Use my code '+refCode+' to get '+rupee(CLUB.REF_DISCOUNT)+' off a paid plan: '+link);
/* sharing from here also ticks "Invite a friend" on a free member's Home */
if(FREE)$('rWa').addEventListener('click',()=>{const k='tec-tasks-free-'+ACCT;save(k,Object.assign(load(k,{}),{invite:true}))});
document.querySelectorAll('[data-cp]').forEach(b=>b.addEventListener('click',async()=>{const o=b.textContent;try{await navigator.clipboard.writeText($(b.dataset.cp).textContent);b.textContent='Copied ✓'}catch(e){b.textContent='Select it'}setTimeout(()=>b.textContent=o,1500)}));
const drawRef=()=>{const fr=wallet().friends.slice().sort((a,b)=>b.date.localeCompare(a.date)),j=fr.filter(f=>f.status==='joined').length;
  $('rList').innerHTML=fr.length?'<div class="nums"><div><b>'+fr.length+'</b><span>invited</span></div><div><b>'+j+'</b><span>joined</span></div><div><b>'+coinH(earnedBy('ref'))+'</b><span>earned</span></div></div><ul class="list">'+fr.map(f=>'<li><span class="ic">'+esc(f.name.split(' ').map(x=>x[0]).join('').slice(0,2))+'</span><div class="tx"><b>'+esc(f.name)+'</b><small>Invited '+dateF(f.date)+'</small></div>'+(f.status==='joined'?'<b class="in">+'+coinH(CLUB.REF_REWARD)+'</b>':'<small>Not joined yet</small>')+'</li>').join('')+'</ul>':'<p class="hint">Friends you invite show here.</p>'};

/* give 1-to-1s: the switch, requests and sessions are on 1-to-1 meetup */
const G=load('tec-give-'+ACCT,{open:!isMe,up:[]}),lockBox=(t,m,b)=>'<div class="eo-lock">'+ic('lock')+'<div><b>'+t+'</b><p>'+m+'</p>'+b+'</div></div>';
const drawGive=()=>{$('oneB').innerHTML=r>3?lockBox('Unlocks at Rank 3','After 1 year of full-time work you move to Rank 3 and can give paid 1-to-1s. For now, learn from someone above you.','<a class="btn" href="meetup.html'+QS+'#mentors">Find a mentor</a>')
  :'<div class="nums"><div><b>'+(G.open&&!FREE?'On':'Off')+'</b><span>open to 1-to-1s</span></div><div><b>'+(G.up||[]).length+'</b><span>coming up</span></div><div><b>'+coinH(earnedBy('one'))+'</b><span>earned</span></div></div>'
   +(FREE?btn('','','Unlock with Member','lock'):'<a class="btn b" href="meetup.html'+QS+'#mentees">Manage on 1-to-1 meetup '+ic('arrow')+'</a>')};

/* teach a course (Mentor plan) */
const T=load('tec-teach-'+ACCT)||(isMe?[]:SAMPLE.teach[r]);
const drawTeach=()=>{$('teachB').innerHTML=!MENTOR?lockBox('Teaching comes with the Mentor plan',r<=3?'Our team approves Mentors first, then you can offer courses to members.':'The Mentor plan is for Rank 1, 2 and 3. After 1 year of full-time work you move to Rank 3 and can apply.',r<=3?'<button type="button" class="btn" data-mentor>See the Mentor plan</button>':'')
  :'<ol class="steps"><li>Offer a course: title, format and fee</li><li>The club team checks it within 2 working days</li><li>Members join, and you get paid</li></ol><button type="button" class="btn b" id="cNew">'+ic('plus')+' Offer a course</button>'
   +(T.length?'<h4>Your courses</h4><ul class="list">'+T.map(c=>'<li><span class="ic" style="--c:#B9A8FF">'+ic(c.fmt==='Live class'?'cap':'play')+'</span><div class="tx"><b>'+esc(c.t)+'</b><small>'+esc(c.fmt)+(c.date?' · '+dateF(c.date):'')+' · '+rupee(c.fee)+' a student · Rank '+esc(c.for||down)+'</small><small>'+(c.status==='review'?'In review: we reply within 2 working days':c.seats+(c.cap?' of '+c.cap:'')+' students joined · you’ve earned '+coinT(coins(c.seats*c.fee)))+'</small></div></li>').join('')+'</ul>':'')};
$('teachB').addEventListener('click',e=>{if(!e.target.closest('#cNew'))return;$('cF').reset();$('cDtW').hidden=false;['cT','cDt','cFee'].forEach(i=>$('e-'+i).textContent='');$('cFor').value=down;$('cDt').min=TODAY;openD($('cD'))});
$('cFmt').addEventListener('change',e=>{$('cDtW').hidden=e.target.value!=='Live class'});
$('cF').addEventListener('submit',e=>{e.preventDefault();const t=$('cT').value.trim(),fmt=$('cFmt').value,live=fmt==='Live class',dt=$('cDt').value,fee=$('cFee').value,E={cT:t.length<4?'Add a short title, like “SQL for beginners”':'',cDt:live&&!dt?'Pick the date of the first class':live&&dt<TODAY?'Pick a date in the future':'',cFee:fee===''||+fee<0?'Enter a fee (0 if free)':''};
  Object.keys(E).forEach(i=>$('e-'+i).textContent=E[i]);if(Object.values(E).some(Boolean))return;
  T.unshift({t,fmt,date:live?dt:'',fee:+fee,seats:0,cap:+$('cCap').value||0,for:$('cFor').value,status:'review'});save('tec-teach-'+ACCT,T);$('cD').close();drawTeach();
  noteAdd('cap','Course sent for review: '+t,'We check it and reply within 2 working days.','earn.html'+QS+'#teach');
  done('Course sent for review','“'+t+'” goes to the club team first.',['You can follow it under Your courses on this page','We reply on WhatsApp within 2 working days','You get '+coins(+fee)+' in your wallet for each student'])});

const drawAll=()=>{drawWallet();drawSummary();drawRef();drawGive();drawTeach()};
drawAll();
if(location.hash){const el=$(location.hash.slice(1));if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),60)}
}
