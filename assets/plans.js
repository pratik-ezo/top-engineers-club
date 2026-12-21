/* plans.html page script */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let login='';try{login=JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){}
const paid=!!login&&hasPaid('me');
const ST=(()=>{try{return JSON.parse(localStorage.getItem('tec-onboard'))||{}}catch(e){return{}}})();
const qp=new URLSearchParams(location.search);
let rank=quizRankGet(),plan=(pickGet()||{}).plan||'member',ref=(pickGet()||{}).ref||'';
if(qp.get('plan')&&PLANS[qp.get('plan')])plan=qp.get('plan');
if(!ref&&incomingRef())ref=incomingRef();
if(plan==='mentor'&&rank&&!mentorOk(rank))plan='member';
const save=()=>pickSet({plan,rank,ref});
const R=n=>rupee(n);
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const li=(n,t)=>'<li>'+ic(n)+'<span>'+t+'</span></li>';
/* plans: fixed yearly prices; every button goes to the free join page */
$('goDash').href=login?'onboarding.html#home':'login.html';$('goDash').textContent=login?'Go to dashboard':'Log in';
const drawPlans=()=>{const cur=paid?(ST.plan||'member'):'free';
  const card=(name,tag,pr,btn,feat,rec)=>'<article class="pc'+(rec?' rec':'')+'"><div class="pn"><h2>'+name+'</h2>'+(rec?'<span class="rb">Recommended</span>':'')+'</div><p class="pt">'+tag+'</p>'+btn+pr+'<ul>'+feat+'</ul></article>';
  const price=(n,pl)=>{let r=pl?myRank():0;if(pl==='mentor'&&r&&!mentorOk(r))r=0;const p=pl?planPrice(pl,r,0):null;
    return p&&p.rank?'<p class="pr"><b>'+R(p.total)+'</b> <small>/ year</small> <s>'+R(p.base)+'</s><small style="flex-basis:100%">Your Rank '+r+' price'+(login?'':', after you join free')+'</small></p>':'<p class="pr"><b>'+R(n)+'</b> <small>/ year</small></p>'};
  /* logged in: ask the team for the rank discount on WhatsApp (payment is not on the site yet) */
const waAsk=p=>'https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent('Hi, I would like the '+(p==='mentor'?'Mentor':'Member')+' plan with my rank discount.');
const go=(p,cls,label)=>'<a class="btn '+cls+'" href="'+(login?waAsk(p):'login.html?explorer=1')+'"'+(login?' target="_blank" rel="noopener"':'')+' data-plan="'+p+'">'+(login?label:'Join free first')+'</a>'
   +'<p class="how">'+(login?'Opens WhatsApp. Our team confirms your price and sends a payment link.':'Joining is free. Then ask for your rank discount on WhatsApp.')+'</p>';
  $('plans').innerHTML=
   card('Free','Try the club',price(0),
     paid?'<span class="btn cur">Included</span>':login?'<a class="btn cur" href="onboarding.html">Your current plan</a>':'<a class="btn dark" href="login.html?explorer=1" data-plan="free">Join free</a>',
     li('briefcase','Job portal and alerts')+li('mic','Free online seminar')+li('chat','WhatsApp channel')+li('target','Find your rank')+li('sparkle','AI career tools when they launch'))
  +card('Member','A senior to guide you',price(PLANS.member.base,'member'),
     paid?'<span class="btn cur">'+(cur==='member'?'Your plan':'Included')+'</span>':go('member','blue','Ask for a discount'),
     '<li class="h">Everything in Free, plus</li>'+li('users','Your rank’s WhatsApp group')+li('pin','4 meetups a year')+li('handshake','Introductions and job referrals')+li('compass','Unlock any 2 1-to-1 sessions with mentors')+li('cert','Unlock any 5 paid courses, with certificates')+li('rupee','Referral code and club wallet'),true)
  +card('Mentor','Teach and earn',price(PLANS.mentor.base,'mentor'),
     paid?'<span class="btn cur">'+(cur==='mentor'?'Your plan':'Member can upgrade below')+'</span>':go('mentor','dark','Ask for a discount'),
     '<li class="h">Everything in Member, plus</li>'+li('medal','Mentor badge and mentor list')+li('rupee','Teach paid classes and 1-to-1 sessions')+li('mic','Speaker slots at seminars')+li('star','Priority introductions'))};
$('plans').addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(!b)return;plan=b.dataset.plan==='free'?'member':b.dataset.plan;save()});
/* billing view for people who have paid */
const drawMine=()=>{const m=$('mine');m.hidden=!paid;if(!paid)return;
  const pl=ST.plan||'member',amt=ST.paidAmt||planPrice('member',ST.rank||rank,0).total,on=ST.paidOn||'',until=on?new Date(new Date(on).setFullYear(new Date(on).getFullYear()+1)).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'one year after you paid';
  const rk=ST.rank||rank,canUp=pl==='member'&&mentorOk(rk),req=(()=>{try{return JSON.parse(localStorage.getItem('tec-plan-req'))}catch(e){return null}})();
  m.innerHTML='<h2 id="mineH" style="margin:0 0 10px;font-size:26px">Your plan: '+PLANS[pl].name+'</h2>'
   +'<div class="ln"><span>Paid</span><b>'+R(amt)+'</b></div><div class="ln"><span>Receipt</span><b>TEC-'+esc(memberId('me'))+'</b></div><div class="ln"><span>Valid until</span><b>'+esc(until)+'</b></div>'
   +(canUp?'<p style="margin-top:14px">Want to teach and earn? Upgrade to <b>Mentor</b> for '+R(CLUB.MENTOR-CLUB.FEE)+' more, after our team approves you.</p><p style="margin-top:12px">'+(req?'<b>Request sent.</b> We’ll send the payment link on WhatsApp.':'<button type="button" class="btn y" id="upReq">Apply to be a Mentor</button>')+'</p>':'')
   +'<p class="note">Payment question? <a href="https://wa.me/'+SUPPORT_WA+'" style="color:var(--blue);font-weight:700">WhatsApp us</a>.</p>';
  const u=$('upReq');if(u)u.addEventListener('click',()=>{try{localStorage.setItem('tec-plan-req',JSON.stringify({plan:'mentor',on:new Date().toISOString().slice(0,10)}))}catch(e){}drawMine()})};
const drawAll=()=>{drawPlans();drawMine()};
drawAll();
}
