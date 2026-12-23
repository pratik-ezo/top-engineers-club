/* Courses (courses.html): every course has its own price (assets/sample/data.js). Members pay with their
   wallet (plan credit or earnings) or through the payment gateway, keep the course, and claim a certificate. */
{
const L=LEARN,ALL=SAMPLE.courses.map(c=>({id:c[0],t:c[1],ic:c[2],min:c[3],fee:c[4],d:c[5],of:c[6]})),byId=id=>ALL.find(c=>c.id===id);
const own=id=>['bought','unlocked','completed','claimed'].some(k=>L[k].includes(id));
const NAME=MY.full||'Member',MID=memberId(ACCT)||'MEMBER';
let F=FREE?'all':ALL.some(c=>own(c.id))?'mine':'all',cur=null;
const card=c=>{const o=own(c.id)&&!FREE,dn=o&&L.completed.includes(c.id),cl=L.claimed.includes(c.id);
  return '<article class="box course"><div class="thumb'+(c.of?' adv':'')+'">'+ic(c.ic)+'<span>'+(c.of?'Advanced':'Beginner')+'</span><span>'+c.min+' min</span></div><div class="cb"><h3>'+esc(c.t)+'</h3><p>'+esc(c.d)+'</p>'
   +'<p class="fee">'+(o?'<b class="in">'+ic('checkc')+(dn?' Finished':' Yours')+'</b>':'<b>'+rupee(c.fee)+'</b>'+(c.of?' <small>after '+esc(byId(c.of).t)+'</small>':''))+'</p>'
   +'<div class="acts">'+(!o?btn(FREE?'':'y','data-buy="'+c.id+'"',FREE?'Unlock with Member':'Get this course','plus'):'<button type="button" class="btn'+(dn?'':' b')+'" data-watch="'+c.id+'">'+ic('play')+(dn?' Watch again':' Watch')+'</button>'+(dn?'<button type="button" class="btn'+(cl?'':' b')+'" data-cert="'+c.id+'">'+ic('cert')+(cl?' Certificate':' Claim certificate')+'</button>':''))+'</div></div></article>'};
const TABS={all:['All',()=>true],mine:['My courses',c=>own(c.id)&&!FREE],top:['Trending',c=>SAMPLE.trending.includes(c.id)],beg:['Beginner',c=>!c.of],adv:['Advanced',c=>c.of]};
const draw=()=>{$('seg').innerHTML=Object.keys(TABS).filter(k=>k!=='mine'||F==='mine'||ALL.some(TABS.mine[1])).map(k=>'<button type="button" class="chip'+(k===F?' on':'')+'" data-f="'+k+'" aria-pressed="'+(k===F)+'">'+TABS[k][0]+' '+ALL.filter(TABS[k][1]).length+'</button>').join('');
  $('all').innerHTML=ALL.filter(TABS[F][1]).map(card).join('')||'<div class="box empty"><b>No courses yet</b><p>Pick one that helps you move up a rank.</p><button type="button" class="btn b" data-f="all">See all courses</button></div>';
  $('cWal').hidden=FREE;$('cWal').innerHTML=ic('rupee')+'<span><small>Wallet balance</small><b>'+rupee(walletBalance())+'</b></span><small>'+rupee(walletCredit())+' of it is plan credit</small>'};
$('cIntro').textContent=FREE?'Paid members spend their plan credit here. Every course ends with a certificate.':'Spend your plan credit on any course. Prices vary by course, and each one ends with a certificate.';
draw();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.f){F=d.f;return draw()}
  if(d.watch){cur=byId(d.watch);$('vT').textContent=cur.t;$('vD').textContent=cur.d+' '+cur.min+' minutes.';$('vDone').hidden=L.completed.includes(cur.id);openD($('vid'))}
  if(d.buy){cur=byId(d.buy);$('buyB').innerHTML='<h2 id="buyT">'+esc(cur.t)+'</h2><p class="mute">'+esc(cur.d)+' Yours to keep, with a certificate.</p>'+payOptions(cur.fee)+'<button type="button" class="btn y" id="buyOk">Pay '+rupee(cur.fee)+'</button>';openD($('buy'))}
  if(d.cert)cert(byId(d.cert));
  if(b.id==='buyOk')buy();
  if(b.id==='vDone'){L.completed.push(cur.id);saveLearn();$('vid').close();F='mine';draw();toast('Finished! Your certificate is ready to claim.')}
  if(b.id==='cPrint')print()});
const buy=async()=>{const c=cur,by=await takePayment($('buy'),c.fee,'Course: '+c.t);if(!by)return toast('Payment not completed. The course is not added.');
  L.bought.push(c.id);saveLearn();F='mine';draw();noteAdd('cap','Course added: '+c.t,rupee(c.fee)+(by==='wallet'?' paid from your wallet.':' paid.'),'courses.html'+QS);
  done('Course added','“'+c.t+'” is yours to keep.',['Find it under My courses on this page',by==='wallet'?rupee(c.fee)+' was paid from your wallet. Balance now '+rupee(walletBalance()):rupee(c.fee)+' was paid','Finish it to claim your certificate'])};
const cert=c=>{const fresh=!L.claimed.includes(c.id);if(fresh){L.claimed.push(c.id);L['claimedAt_'+c.id]=new Date().toISOString();saveLearn();draw()}
  $('cOk').hidden=!fresh;$('cName').textContent=NAME;$('cCourse').textContent=c.t;$('cDate').textContent=dateF(L['claimedAt_'+c.id]||new Date());$('cMid').textContent=MID;$('cNo').textContent='TEC-'+MID.slice(0,5)+'-'+c.id.replace(/[^a-z]/g,'').slice(0,4).toUpperCase();openD($('certDlg'))};
}
