/* Top Engineers Club: example events shown on the home page and the Explorer page (made up).
   open:true  = an open talk, free for Explorers too.   open:false = members only. */
var TEC_EVENTS=[
 {id:'e1',d:'2027-01-16',t:'Rank meetups',place:'Mulund West · 11 am',who:'Your rank group: stories, questions and introductions',ranks:[1,2,3,4],seats:40,left:12,open:false,txt:'Each rank meets in its own group.'},
 {id:'e2',d:'2027-01-24',t:'Ask an expert: how to become a manager',place:'Online · 7 pm',who:'A Rank 1 plant operations head',ranks:[2,3],seats:100,left:38,open:true,txt:'Online talk by a Rank 1 expert, for Ranks 2 and 3.'},
 {id:'e3',d:'2027-01-30',t:'Interview practice evening',place:'Thane West · 5 pm',who:'Rank 2 and Rank 3 members',ranks:[2,3,4],seats:30,left:9,open:false,txt:'Rank 2 and 3 members take practice interviews for students and freshers.'},
 {id:'e4',d:'2027-02-06',t:'PMP study group kickoff',place:'Online · 8 pm',who:'A Rank 2 project manager with PMP',ranks:[2,3],seats:60,left:21,open:true,txt:'Online, for Ranks 2 and 3. Seniors share how they cleared it.'},
 {id:'e5',d:'2027-02-07',t:'Campus to first job: Q&A',place:'Mulund West · 11 am',who:'Rank 2 and Rank 3 seniors',ranks:[4],seats:50,left:27,open:true,txt:'Open Q&A for students and freshers on landing a first job.'}];
var TEC_PAST=[
 {d:'Nov 2026',t:'Hiring in manufacturing: a Rank 1 talk'},
 {d:'Oct 2026',t:'SQL for beginners: a live class by a Rank 3 member'},
 {d:'Sep 2026',t:'Resume clinic: students and freshers'}];
var tecDay=s=>{const d=new Date(s+'T00:00:00');return{n:d.getDate(),m:d.toLocaleString('en-US',{month:'short'})}};

/* One free online seminar a month for Explorers (free members) and members. Topics are examples. */
var TEC_SEMINARS=[['Jan','Hiring engineers in 2027: what companies want'],['Feb','Your first 90 days in a job'],['Mar','SQL and Excel: the skills that open doors'],['Apr','How to get a referral'],['May','Project management basics'],['Jun','Moving from engineering to management'],['Jul','Using AI tools at work'],['Aug','Interview practice: live'],['Sep','Certifications worth doing'],['Oct','Building a profile that gets noticed'],['Nov','Freelancing and consulting'],['Dec','Planning your next year']];
var TEC_SEMINAR_NOTE='Example topics. The real list is shared when the club opens.';
