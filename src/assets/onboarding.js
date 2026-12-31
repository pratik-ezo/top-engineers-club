/* Dashboard (onboarding.html): Home. Seminars, Jobs, Grow network, Earn and Courses have their own pages; old links to
   them here are sent on. What Home shows is drawn by tasks.js, which uses HUB (made in seminars.js). */
{
const OLD={'#events':'seminars.html','#jobs':'jobs.html','#learn':'network.html','#network':'network.html','#earn':'earn.html','#wallet':'earn.html'};
const r=KNOWN_RANK,next=HUB.next,d=x=>asDate(x).toLocaleDateString('en-IN',{day:'numeric',month:'short'});

/* ---------- Home ---------- */
const hr=new Date().getHours();
$('hubH').textContent=(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening')+(MY.first?', '+MY.first:'');
$('hubSub').innerHTML=rpill(r)+' '+(FREE?'Free plan':MENTOR?'Mentor plan':'Member plan')+(r?'':' · <a href="index.html#find">Find your level</a>');
/* the paid year is over: say so, and that nothing is lost */
if(ENDED)document.querySelector('.hubtop').insertAdjacentHTML('afterend','<section class="nw-ban" id="planEnd" aria-label="Your plan has ended"><div><b>Your '+PLANS[ENDED].name+' plan ended on '+dateF(planEnds('me'))+'</b><small>You’re on the Free plan now. Your profile, connections and coins are saved.</small></div><a class="btn y" href="'+renewLink()+'" target="_blank" rel="noopener">Renew</a></section>');
/* paid plans: a gold badge in the right corner, a star medal for Member and a crown for Mentor */
if(!FREE){const nm=MENTOR?'Mentor':'Member';document.querySelector('.hubtop').insertAdjacentHTML('beforeend','<span class="hubbd" role="img" aria-label="'+nm+' badge"><img src="assets/badges/'+nm.toLowerCase()+'.svg" alt="" width="84" height="84"></span>')}
/* what Member and Mentor add, shown to free members: icon, colour, title, text */
const rank=r?levels(r):'your level',nJobs=SAMPLE.jobs.concat(load('tec-jobs',[])).filter(j=>!r||j.ranks.includes(r)).length;
const MEM=[['handshake','#FFE9B8','1-to-1 meetup','An hour with someone who has done the job you want. '+coins(CLUB.ONE)+' each.','member','Find a mentor','meetup.html'+QS],
 ['network','#EAE4FF','See your connections','Sending requests is free. See who you’re connected with, and their LinkedIn.','member','Meet members','network.html'+QS],
 ['pin','#FFE3DB','Level meetups','4 a year with engineers at your level.'+(next?' Next: '+d(next.d)+' · '+next.place:''),'member','See meetups','seminars.html'+QS+'#meet'],
 ['chat','#D2F3E5','Level WhatsApp group','The private group of '+rank+' for jobs, referrals and help.','member','Open group','grp']];
const MEN=[['cap','#FFE9B8','Teach a course','Run paid classes and courses. Earnings go to your wallet.','mentor','Offer a course','earn.html'+QS+'#teach'],
 ['mic','#EAE4FF','Speaker slots','Speak at club seminars and meetups.','mentor','See seminars','seminars.html'+QS+'#speak'],
 ['star','#D2F3E5','Priority introductions','Get introduced first to companies and senior engineers.','mentor','Meet members','network.html'+QS],
 ['rupee','#FFE3DB','Withdraw to UPI','Take out the TEC coins you earn.','mentor','Open my wallet','earn.html'+QS+'#wallet']];

Object.assign(HUB,{jobs:nJobs,mem:MEM,men:MEN});

const show=()=>{const old=OLD[location.hash];if(old)return location.replace(old+QS+(location.hash==='#wallet'?'#wallet':''));HUB.refresh();scrollTo(0,0)};
addEventListener('hashchange',show);show();
}
