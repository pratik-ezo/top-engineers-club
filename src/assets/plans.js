/* Plans (plans.html): three plans, and for paid members their current plan. Prices are in config.js. */
{
const li=!!loginGet(),paid=li&&hasPaid('me'),ST=planOf('me'),cur=paid?ST.plan||'member':'free',it=l=>l.map(x=>'<li>'+ic(x[0])+'<span>'+x[1]+'</span></li>').join('');
$('goDash').hidden=!li;
const want=p=>li?'<a class="btn'+(p==='member'?' b':'')+'" href="'+waLink('Hi, I would like the '+PLANS[p].name+' plan with my rank discount.')+'" target="_blank" rel="noopener">Ask for a discount</a><p class="hint">Opens WhatsApp. Our team confirms your price and sends a payment link.</p>'
  :'<a class="btn'+(p==='member'?' b':'')+'" href="login.html?explorer=1">Join free first</a><p class="hint">Joining is free. Then ask for your rank discount on WhatsApp.</p>';
const mine=t=>'<span class="btn cur">'+t+'</span>';
const card=(cls,name,tag,price,act,head,list)=>'<article class="box pc '+cls+'"><h2>'+name+'</h2><p class="pt">'+tag+'</p><p class="pr"><b>'+rupee(price)+'</b> a year</p>'+act+(head?'<p class="h">'+head+'</p>':'')+'<ul>'+it(list)+'</ul></article>';
$('plans').innerHTML=card('free','Free','Try the club',0,paid?mine('Included'):li?mine('Your current plan'):'<a class="btn" href="login.html?explorer=1">Join free</a>','',[['briefcase','Job portal and alerts'],['mic','Free online seminars'],['chat','WhatsApp channel'],['target','Your rank, from a 5-second quiz'],['users','Referral code: '+rupee(CLUB.REF_REWARD)+' for each friend who joins a paid plan']])
 +card('rec','Member','A senior to guide you',CLUB.FEE,paid?mine(cur==='member'?'Your plan':'Included'):want('member'),'Everything in Free, plus',[['rupee','Your plan price back as wallet credit, for courses and 1-to-1s'],['network','Connect with any club member'],['handshake','Book 1-to-1s with mentors, '+rupee(CLUB.ONE)+' each'],['cert','Courses with certificates, each at its own price'],['briefcase','Introductions and job referrals'],['chat','Your rank’s WhatsApp group'],['pin','4 meetups a year'],['trend','Give paid 1-to-1s (Rank 1, 2 and 3)'],['sparkle','AI career tools when they launch']])
 +card('men','Mentor','Teach and earn',CLUB.MENTOR,paid?mine(cur==='mentor'?'Your plan':'Upgrade above'):want('mentor'),'Everything in Member, plus',[['cap','Teach paid classes and courses'],['mic','Speaker slots at seminars'],['star','Priority introductions'],['checkc','For Rank 1, 2 and 3, after our team approves you']]);
/* billing, for people who have paid */
const drawMine=()=>{const on=ST.paidOn,until=on?dateF(new Date(new Date(on).setFullYear(new Date(on).getFullYear()+1))):'one year after you paid',req=load('tec-plan-req');
  $('mine').hidden=false;$('mine').innerHTML='<h2>Your plan: '+PLANS[cur].name+'</h2><dl><div><dt>Paid</dt><dd>'+rupee(ST.paidAmt||planPrice(cur,myRank()))+'</dd></div><div><dt>Receipt</dt><dd>TEC-'+esc(memberId('me'))+'</dd></div><div><dt>Valid until</dt><dd>'+esc(until)+'</dd></div></dl>'
   +(cur==='member'&&mentorOk(myRank())?'<p>Want to teach and earn? Upgrade to <b>Mentor</b> for '+rupee(CLUB.MENTOR-CLUB.FEE)+' more, after our team approves you.</p>'+(req?'<p><b>Request sent.</b> We’ll send the payment link on WhatsApp.</p>':'<button type="button" class="btn b" id="upReq">Apply to be a Mentor</button>'):'')
   +'<p class="hint">Payment question? <a href="'+waLink('Hi, I have a question about my payment.')+'" target="_blank" rel="noopener">Chat with us on WhatsApp</a>.</p>';
  if($('upReq'))$('upReq').addEventListener('click',()=>{save('tec-plan-req',{plan:'mentor',on:TODAY});drawMine()})};
if(paid)drawMine();
}
