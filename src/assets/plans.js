/* Plans (plans.html): three plans, and for paid members their current plan. Prices are in config.js. */
{
const li=!!loginGet(),paid=li&&hasPaid('me'),ST=planOf('me'),cur=paid?ST.plan||'member':'free',it=l=>l.map(x=>'<li>'+ic(x[0])+'<span>'+x[1]+'</span></li>').join('');
const want=p=>li&&p==='member'&&couponOn()?'<p class="hint">With code <b>'+COUPON.CODE+'</b> you pay '+rupee(CLUB.FEE-COUPON.OFF)+' until '+dayF(new Date(couponEnds()))+'.</p><a class="btn b" href="'+couponLink()+'" target="_blank" rel="noopener">Buy now</a>'
  :li?'<a class="btn'+(p==='member'?' b':'')+'" href="'+(ENDED===p?renewLink():waLink('Hi, I would like the '+PLANS[p].name+' plan.'+whoAmI()))+'" target="_blank" rel="noopener">'+(ENDED===p?'Renew':'Buy now')+'</a>'
  :'<a class="btn'+(p==='member'?' b':'')+'" href="login.html?explorer=1&plan='+p+'">Buy now</a>';
/* a Member moving to Mentor: asks the club team on WhatsApp, with the ID and rank they need to approve it */
const upgrade=t=>{const r=myRank();return '<a class="btn b" href="'+waLink('Hi, I am on the Member plan and would like to upgrade to Mentor. My member ID: '+memberId('me')+(r?'. My level: '+LEVEL[r]:''))+'" target="_blank" rel="noopener">'+t+'</a>'};
const mine=t=>'<span class="btn cur">'+t+'</span>';
const card=(cls,name,tag,price,act,head,list)=>'<article class="box pc '+cls+'"><h2>'+name+'</h2><p class="pt">'+tag+'</p><p class="pr"><b>'+rupee(price)+'</b> a year</p>'+act+(head?'<p class="h">'+head+'</p>':'')+'<ul>'+it(list)+'</ul></article>';
$('plans').innerHTML=card('free','Free','Try the club',0,paid?mine('Included'):li?mine('Your current plan'):'<a class="btn" href="login.html?explorer=1">Join free</a>','',[['network','Send connection requests'],['briefcase','Job portal and alerts'],['mic','Free online seminars'],['chat','WhatsApp channel'],['cap','Popular courses for your branch'],['target','Your level'],['sparkle','AI career tools (coming soon)']])
 +card('rec','Member','A senior to guide you',CLUB.FEE,paid?mine(cur==='member'?'Your plan':'Included'):want('member'),'Everything in Free, plus',[['coin','<b>'+coins(li?memberCoins():CLUB.FEE)+'</b> to use inside the club'],['network','See your connections and their LinkedIn'],['handshake','Book 1-to-1s with mentors'],['briefcase','Introductions and job referrals'],['chat','Your level’s WhatsApp group'],['pin','4 meetups a year'],['trend','Give 1-to-1s and earn TEC coins']])
 +card('men','Mentor','Teach and earn',CLUB.MENTOR,paid?(cur==='mentor'?mine('Your plan'):upgrade('Upgrade to Mentor')):want('mentor'),'Everything in Member, plus',[['coin','<b>'+coins(CLUB.MENTOR)+'</b>'],['cap','Teach paid classes and courses'],['rupee','Withdraw the coins you earn to UPI'],['mic','Speaker slots at seminars'],['star','Priority introductions'],['cert','Yearly certificate showing how many engineers you guided']]);
/* billing, for people who have paid */
const drawMine=()=>{const until=planEnds('me')?dateF(planEnds('me')):'one year after you paid';
  $('mine').hidden=false;$('mine').innerHTML='<h2>Your plan: '+PLANS[cur].name+'</h2><dl><div><dt>Paid</dt><dd>'+rupee(ST.paidAmt||PLANS[cur].base)+'</dd></div><div><dt>Receipt</dt><dd>TEC-'+esc(memberId('me'))+'</dd></div><div><dt>Valid until</dt><dd>'+esc(until)+'</dd></div></dl>'
   +(cur==='member'?'<p>Want to teach and earn? Move to <b>Mentor</b> for '+rupee(CLUB.MENTOR-CLUB.FEE)+' more, after our team approves you. You get '+coins(CLUB.MENTOR-CLUB.FEE)+' more too.</p>'+upgrade('Apply to be a Mentor'):'')
   +'<p class="hint">Payment question? <a href="'+waLink('Hi, I have a question about my payment.')+'" target="_blank" rel="noopener">Chat with us on WhatsApp</a>.</p>';};
/* the paid year is over */
const drawEnded=()=>{$('mine').hidden=false;$('mine').innerHTML='<h2>Your '+PLANS[ENDED].name+' plan ended on '+dateF(planEnds('me'))+'</h2><p>You’re on the Free plan now. Your profile, connections and coins are saved, and they open again when you renew.</p><a class="btn b" href="'+renewLink()+'" target="_blank" rel="noopener">Renew '+PLANS[ENDED].name+'</a>'};
if(paid)drawMine();else if(li&&ENDED)drawEnded();
/* they tapped Buy now before joining: bring them back to that plan (login.js and the welcome popup send them here) */
const buy=li?wantPlan.get():'';if(li)wantPlan.set('');
if(buy&&buy!==cur&&cur!=='mentor'){const c=document.querySelector('.pc.'+(buy==='mentor'?'men':'rec'));c.classList.add('want');
  c.querySelector('.pt').insertAdjacentHTML('beforebegin','<p class="wantm">'+ic('checkc')+' You picked this plan. Tap the button to finish.</p>');setTimeout(()=>c.scrollIntoView({block:'center',inline:'center'}),60)}
}
