/* Plans (plans.html): three plans, and for paid members their current plan. Prices are in config.js. */
{
const li=!!loginGet(),paid=li&&hasPaid('me'),ST=planOf('me'),cur=paid?ST.plan||'member':'free',it=l=>l.map(x=>'<li>'+ic(x[0])+'<span>'+x[1]+'</span></li>').join('');
const want=p=>li&&p==='member'&&couponOn()?'<p class="hint">With code <b>'+COUPON.CODE+'</b> you pay '+rupee(CLUB.FEE-COUPON.OFF)+' until '+dayF(new Date(couponEnds()))+'.</p><a class="btn b" href="'+couponLink()+'" target="_blank" rel="noopener">Buy now</a>'
  :li?'<a class="btn'+(p==='member'?' b':'')+'" href="'+waLink('Hi, I would like the '+PLANS[p].name+' plan.')+'" target="_blank" rel="noopener">Buy now</a>'
  :'<a class="btn'+(p==='member'?' b':'')+'" href="login.html?explorer=1">'+'Buy now</a>';
/* a Member moving to Mentor: asks the club team on WhatsApp, with the ID and rank they need to approve it */
const upgrade=()=>{const r=myRank();return '<a class="btn b" href="'+waLink('Hi, I am on the Member plan and would like to upgrade to Mentor. My member ID: '+memberId('me')+(r?'. My rank: '+r:''))+'" target="_blank" rel="noopener">Upgrade to Mentor</a>'};
const mine=t=>'<span class="btn cur">'+t+'</span>';
const card=(cls,name,tag,price,act,head,list)=>'<article class="box pc '+cls+'"><h2>'+name+'</h2><p class="pt">'+tag+'</p><p class="pr"><b>'+rupee(price)+'</b> a year</p>'+act+(head?'<p class="h">'+head+'</p>':'')+'<ul>'+it(list)+'</ul></article>';
$('plans').innerHTML=card('free','Free','Try the club',0,paid?mine('Included'):li?mine('Your current plan'):'<a class="btn" href="login.html?explorer=1">Join free</a>','',[['briefcase','Job portal and alerts'],['mic','Free online seminars'],['chat','WhatsApp channel'],['cap','Popular Udemy courses for your branch'],['target','Your rank, from a 5-second quiz'],['users','Referral code: '+rupee(CLUB.REF_REWARD)+' for each friend who joins a paid plan'],['sparkle','AI career tools (coming soon)']])
 +card('rec','Member','A senior to guide you',CLUB.FEE,paid?mine(cur==='member'?'Your plan':'Included'):want('member'),'Everything in Free, plus',[['coin','<b>'+coins(li?memberCoins():CLUB.FEE)+'</b> to use inside the club'],['network','Connect with any club member. Each one who accepts uses '+coinH(CLUB.CONNECT_SAME)+' at your own rank, '+coinH(CLUB.CONNECT)+' at others'],['handshake','Book 1-to-1s with mentors'],['briefcase','Introductions and job referrals, the first for '+coinH(CLUB.REFER)],['chat','Your rank’s WhatsApp group, for '+coinH(CLUB.GROUP)],['pin','4 meetups a year'],['trend','Give 1-to-1s and keep the full '+rupee(CLUB.ONE)+' (Rank 1, 2 and 3)']])
 +card('men','Mentor','Teach and earn',CLUB.MENTOR,paid?(cur==='mentor'?mine('Your plan'):upgrade()):want('mentor'),'Everything in Member, plus',[['cap','Teach paid classes and courses'],['mic','Speaker slots at seminars'],['star','Priority introductions'],['coin','<b>'+coins(CLUB.MENTOR)+'</b>, all for 1-to-1s: connections, job referrals and your group use none'],['checkc','For Rank 1, 2 and 3, after our team approves you']]);
/* billing, for people who have paid */
const drawMine=()=>{const on=ST.paidOn,until=on?dateF(new Date(new Date(on).setFullYear(new Date(on).getFullYear()+1))):'one year after you paid',req=load('tec-plan-req');
  $('mine').hidden=false;$('mine').innerHTML='<h2>Your plan: '+PLANS[cur].name+'</h2><dl><div><dt>Paid</dt><dd>'+rupee(ST.paidAmt||PLANS[cur].base)+'</dd></div><div><dt>Receipt</dt><dd>TEC-'+esc(memberId('me'))+'</dd></div><div><dt>Valid until</dt><dd>'+esc(until)+'</dd></div></dl>'
   +(cur==='member'&&mentorOk(myRank())?'<p>Want to teach and earn? Upgrade to <b>Mentor</b> for '+rupee(CLUB.MENTOR-CLUB.FEE)+' more, after our team approves you.</p>'+(req?'<p><b>Request sent.</b> We’ll send the payment link on WhatsApp.</p>':'<button type="button" class="btn b" id="upReq">Apply to be a Mentor</button>'):'')
   +'<p class="hint">Payment question? <a href="'+waLink('Hi, I have a question about my payment.')+'" target="_blank" rel="noopener">Chat with us on WhatsApp</a>.</p>';
  if($('upReq'))$('upReq').addEventListener('click',()=>{save('tec-plan-req',{plan:'mentor',on:TODAY});drawMine()})};
if(paid)drawMine();
}
