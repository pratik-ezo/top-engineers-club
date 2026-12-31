/* ==================== SAMPLE DATA ====================
   Every made-up person, job, seminar, partner and wallet on the site is in this file.
   At launch these lists come from the server instead; nothing else on the site holds sample content
   (except sample-profiles.json in this folder, used by "Fill from LinkedIn"). */
const SAMPLE=(()=>{
const daysAgo=d=>new Date(Date.now()-d*864e5).toISOString();
return{
/* members: id, name, rank, role, field, years, city, skills, why connect, face (odd = woman), open to 1-to-1s, what they would like help with, engineering branch (as in the profile) */
people:[
 ['rk','Rajesh Kulkarni',1,'Plant operations head','Manufacturing',22,'Mulund','Plant operations,Leadership,Hiring','Has hired 200+ engineers for plant roles',0,1,'','Mechanical Engineering'],
 ['sm','Sunil Mehta',1,'SAP consultant','Independent',18,'Thane','SAP,ERP,Consulting','Moved from plant work into consulting',2,1,'','Mechanical Engineering'],
 ['vk','Vandana Kapoor',1,'Plant director','Chemicals',25,'Navi Mumbai','Process safety,Process design,Hiring','Mentors women engineers in plants',3,1,'','Electrical / Instrumentation / Chemical'],
 ['ap','Anita Patil',2,'Project manager, PMP','IT services',9,'Thane','PMP,Delivery,Job referrals','Can refer you at IT services companies',1,1,'Moving into a delivery head role','Information Technology (IT)'],
 ['nj','Neha Joshi',2,'Senior data engineer','Fintech',7,'Mulund','Data engineering,SQL,Interviews','Runs mock interviews for data roles',5,1,'Hiring and growing a data team','AI, Data Science, ML & Allied IT'],
 ['vd','Vinod Desai',2,'ERP lead','Manufacturing',11,'Dombivli','ERP,SAP MM,Certification','Helps with SAP certification',4,1,'Moving from ERP lead to consulting','Mechanical Engineering'],
 ['si','Suresh Iyer',2,'Design manager','Automotive',12,'Kalyan','CAD,Product design,Team lead','Hires design engineers every year',0,0,'Building a design team','Mechanical Engineering'],
 ['ps','Priya Shah',3,'Data analyst','E-commerce',3,'Mulund','SQL,Power BI,Excel','Switched from mechanical to data',1,1,'Preparing for a senior analyst interview','Mechanical Engineering'],
 ['kt','Kunal Thakur',3,'Site engineer','Construction',2,'Thane','Site planning,AutoCAD,Billing','Knows site jobs around Thane',2,1,'Moving from site work into planning','Civil Engineering'],
 ['hm','Harsh Mehta',3,'QA engineer','Software',4,'Navi Mumbai','Testing,Selenium,Interview practice','Helps freshers crack QA interviews',4,1,'Growing from QA into a test lead role','Electronics & Telecom (EXTC) / Electronics'],
 ['kn','Kavya Nair',3,'Junior design engineer','Automotive',1,'Kalyan','SolidWorks,GD&T','Got her first job through a referral',3,0,'Getting better at GD&T and design reviews','Mechanical Engineering'],
 ['rm','Rohan More',4,'Final-year mechanical student','Engineering college',0,'Mulund','CAD,Internships','Looking for a design internship',0,0,'A mock interview for a design internship','Mechanical Engineering'],
 ['sn','Sneha Naik',4,'Final-year computer engineering','Engineering college',0,'Thane','Python,SQL','Preparing for data analyst roles',1,0,'SQL basics and a data analyst CV','Computer Engineering / CSE'],
 ['ar','Aditya Rao',4,'Third-year civil engineering','Engineering college',0,'Dombivli','AutoCAD,Surveying','Wants site experience this summer',2,0,'Finding site work for the summer','Civil Engineering'],
 ['pw','Pooja Sawant',4,'Final-year electrical engineering','Engineering college',0,'Navi Mumbai','PLC,Automation','Looking for automation jobs',5,0,'Breaking into automation jobs','Electrical / Instrumentation / Chemical']],
/* 1-to-1 requests waiting for a member of each rank */
asks:{1:['ap','nj'],2:['ps','kt'],3:['rm','sn']},

/* seminars. open: free for everyone; the rest are for members */
events:[
 {id:'e0',d:'2027-01-23',t:'Expert panel: hiring engineers in 2027',place:'Online · 7 pm',who:'Experts who hire',ranks:[1]},
 {id:'e1',d:'2027-01-24',t:'Ask an expert: becoming a manager',place:'Online · 7 pm',who:'A plant operations head (Expert)',ranks:[2,3],open:true},
 {id:'e2',d:'2027-01-30',t:'Interview practice evening',place:'Thane West · 5 pm',who:'Seniors and Professionals',ranks:[2,3,4]},
 {id:'e3',d:'2027-02-06',t:'PMP study group kickoff',place:'Online · 8 pm',who:'A project manager with PMP (Senior)',ranks:[2,3],open:true},
 {id:'e4',d:'2027-02-06',t:'Roundtable: passing on what you know',place:'Online · 6 pm',who:'Experts',ranks:[1],open:true},
 {id:'e5',d:'2027-02-07',t:'Campus to first job: Q&A',place:'Mulund West · 11 am',who:'Seniors and Professionals',ranks:[4],open:true}],

/* speaker slots mentors can ask for (Seminars, Mentor plan). aud: the rank who will listen */
talks:[
 {id:'k1',d:'2027-02-13',t:'Online seminar for students',place:'Online · 7 pm',aud:4},
 {id:'k2',d:'2027-02-20',t:'Evening talk for working engineers',place:'Thane West · 5 pm',aud:3},
 {id:'k3',d:'2027-03-06',t:'Campus Q&A',place:'Mulund West · 11 am',aud:4},
 {id:'k4',d:'2027-03-13',t:'Roundtable for team leads',place:'Online · 6 pm',aud:2},
 {id:'k5',d:'2027-03-20',t:'Expert panel',place:'Online · 7 pm',aud:1}],

/* jobs. link:'sample' is an example with no real page behind it. exp: years asked for [from, to], when they differ from the ranks' own years.
   no: the job ID people see; numbers are never used again (club.js) */
jobs:[
 {id:'s1',no:'JB0001',title:'Graduate Engineer Trainee',company:'Auto parts company',loc:'Thane',ranks:[4],type:'Full-time',sal:'3 to 4',ref:true,by:'Mahesh Iyer',byRank:1,at:daysAgo(1),link:'sample',desc:'B.E. Mechanical, 2026 or 2027 pass-outs. Shop-floor rotation for 12 months.'},
 {id:'s2',no:'JB0002',title:'Data Analyst Intern',company:'IT services company',loc:'Pune',ranks:[4],type:'Internship',sal:'0.3 a month',ref:true,by:'Anita Patil',byRank:2,at:daysAgo(2),link:'sample',desc:'6-month internship. Excel and basic SQL. Can convert to full-time.'},
 {id:'s3',no:'JB0003',title:'Junior Site Engineer',company:'Construction company',loc:'Mumbai',ranks:[4,3],type:'Full-time',sal:'3.5 to 5',ref:false,by:'Kunal Thakur',byRank:3,at:daysAgo(4),file:{name:'site-engineer-jd.pdf',type:'application/pdf',size:182000},desc:'Civil engineers for a residential project in Mulund. Walk-in on Saturdays.'},
 {id:'s4',no:'JB0004',title:'Senior Data Analyst',exp:[2,4],company:'Fintech company',loc:'Mumbai',ranks:[3],type:'Full-time',sal:'9 to 13',ref:true,by:'Nikhil Jain',byRank:2,at:daysAgo(1),link:'sample',desc:'2 to 4 years with SQL and Power BI. Hybrid, 3 days in office.'},
 {id:'s5',no:'JB0005',title:'SAP MM Associate',company:'Consulting firm',loc:'Navi Mumbai',ranks:[3],type:'Full-time',sal:'7 to 10',ref:true,by:'Sunita Menon',byRank:1,at:daysAgo(6),link:'sample',desc:'Procurement background preferred. SAP certification is a plus.'},
 {id:'s6',no:'JB0006',title:'QA Automation Engineer',company:'Software company',loc:'Remote',ranks:[3],type:'Contract',sal:'8 to 11',ref:false,by:'Heena Mistry',byRank:3,at:daysAgo(9),link:'sample',desc:'12-month contract. Selenium or Playwright.'},
 {id:'s7',no:'JB0007',title:'Delivery Manager',exp:[8],company:'IT services company',loc:'Mumbai',ranks:[2],type:'Full-time',sal:'28 to 36',ref:true,by:'Mahesh Iyer',byRank:1,at:daysAgo(3),link:'sample',desc:'8+ years, PMP preferred. Banking clients.'},
 {id:'s8',no:'JB0008',title:'Plant Production Manager',exp:[8,12],company:'Chemicals company',loc:'Thane',ranks:[2],type:'Full-time',sal:'22 to 30',ref:true,by:'Mahesh Iyer',byRank:1,at:daysAgo(5),link:'sample',desc:'Chemical engineers with 8 to 12 years in continuous process plants.'},
 {id:'s9',no:'JB0009',title:'ERP Programme Lead',company:'Engineering works',loc:'Pune',ranks:[2,1],type:'Full-time',sal:'35 to 45',ref:false,by:'Vikram Desai',byRank:2,at:daysAgo(12),link:'sample',desc:'Lead a 3-plant SAP S/4HANA rollout.'},
 {id:'s10',no:'JB0010',title:'Independent Lean Consultant',company:'Manufacturing group',loc:'Mumbai',ranks:[1],type:'Contract',sal:'',ref:false,by:'Sunita Menon',byRank:1,at:daysAgo(7),link:'sample',desc:'6-month engagement to set up lean practices in 2 plants.'},
 {id:'s11',no:'JB0011',title:'Power BI Developer',exp:[3],company:'Retail analytics firm',loc:'Remote',ranks:[3,2],type:'Full-time',sal:'10 to 16',ref:true,by:'Pooja Shetty',byRank:3,at:daysAgo(2),link:'sample',desc:'DAX and data modelling. 3+ years.'},
 {id:'s12',no:'JB0012',title:'Design Engineer (CAD)',company:'Auto parts company',loc:'Thane',ranks:[4,3],type:'Full-time',sal:'4 to 6',ref:true,by:'Yash Pawar',byRank:4,at:daysAgo(3),link:'sample',desc:'AutoCAD and SolidWorks. Freshers with good projects welcome.'}],

/* the longer details of each sample job, by job id: role, department, role category, industry, education, key skills,
   job highlights, key responsibilities, knowledge requirements */
jobInfo:{
 s1:['Graduate Trainee','Production and maintenance','Trainee','Auto components','B.E. or B.Tech in Mechanical','Shop floor,Quality tools,AutoCAD,Excel',['12-month rotation across the plant','Open to 2026 and 2027 pass-outs'],['Rotate through production, quality and maintenance','Record daily output and downtime','Help with small improvement projects'],['Manufacturing processes','Reading engineering drawings','Basic quality tools, like 5S and Pareto charts']],
 s2:['Data Analyst','Data and analytics','Business intelligence','IT services','B.E., B.Tech or B.Sc','Excel,SQL,Data cleaning',['6-month internship','Can convert to a full-time role'],['Clean and check data in Excel','Write simple SQL queries for weekly reports','Update dashboards for the project team'],['Excel formulas and pivot tables','Basic SQL joins and filters','Simple statistics']],
 s3:['Site Engineer','Site execution','Construction engineering','Construction','B.E. or Diploma in Civil','Site supervision,AutoCAD,Billing,Surveying',['Residential project in Mulund','Walk-in on Saturdays'],['Supervise daily site work and labour','Check work against the drawings','Prepare measurement sheets for billing'],['Reading structural drawings','Concrete and steel quality checks','Site safety rules']],
 s4:['Data Analyst','Data and analytics','Business intelligence','Fintech','B.E., B.Tech or MCA','SQL,Power BI,Excel,Dashboards',['Hybrid, 3 days in office','Works directly with the product team'],['Build and maintain Power BI dashboards','Write SQL to answer product and risk questions','Present findings to business teams each month'],['Advanced SQL, including window functions','Data modelling for reports','Payments or lending data is a plus']],
 s5:['SAP Consultant','ERP consulting','Functional consulting','Consulting','B.E., B.Tech or MBA','SAP MM,Procurement,Inventory,Documentation',['Procurement background preferred','SAP certification is a plus'],['Set up purchasing and inventory in SAP MM','Gather needs from client teams','Test changes and train users'],['Procure-to-pay process','SAP MM master data','Writing clear process documents']],
 s6:['Automation Tester','Quality assurance','Testing','Software','B.E., B.Tech or MCA','Selenium,Playwright,Test cases,API testing',['12-month contract','Fully remote'],['Write and maintain automated tests','Run regression tests before each release','Report bugs and follow them to a fix'],['Selenium or Playwright','One language, like Java or Python','API testing and Git basics']],
 s7:['Delivery Manager','Project delivery','Project and programme management','IT services','B.E., B.Tech or MBA','Delivery,PMP,Client management,Budgeting',['Banking clients','PMP preferred, not required'],['Own delivery for several client projects','Manage budgets, risks and timelines','Lead project managers and report to clients'],['Agile and waterfall delivery','Contracts and project margins','Banking technology is a plus']],
 s8:['Production Manager','Production','Plant operations','Chemicals','B.E. or B.Tech in Chemical','Process safety,Production planning,Team lead,Lean',['8 to 12 years in continuous process plants','Leads the full shift team'],['Meet daily production and quality targets','Lead shift engineers and operators','Run safety reviews and root cause checks'],['Continuous process operations','Process safety and HAZOP','Production planning and costing']],
 s9:['Programme Lead','ERP and IT','Project and programme management','Engineering works','B.E., B.Tech or MBA','SAP S/4HANA,Programme management,Change management',['3-plant SAP S/4HANA rollout','Works with the plant heads'],['Plan and lead the rollout across 3 plants','Manage vendors and internal teams','Report progress and risks to leadership'],['SAP S/4HANA projects from start to finish','Manufacturing and finance processes','Training and change management']],
 s10:['Lean Consultant','Operations','Business consulting','Manufacturing','B.E. or B.Tech','Lean,Kaizen,Six Sigma,Training',['6-month engagement','2 plants'],['Study current processes in both plants','Set up lean practices with the plant teams','Train supervisors to carry it on'],['Value stream mapping','Six Sigma tools','Coaching shop-floor teams']],
 s11:['BI Developer','Data and analytics','Business intelligence','Retail analytics','B.E., B.Tech or MCA','Power BI,DAX,Data modelling,SQL',['Fully remote','Open to Professionals and Seniors'],['Build Power BI reports for retail clients','Design data models and DAX measures','Make slow reports faster'],['DAX and Power Query','Star schema data models','SQL for data preparation']],
 s12:['Design Engineer','Product design','Engineering design','Auto components','B.E. or Diploma in Mechanical','AutoCAD,SolidWorks,GD&T,Product design',['Freshers with good projects welcome','Works on real vehicle parts'],['Make 3D models and 2D drawings','Update designs after review','Support the shop floor with drawings'],['AutoCAD and SolidWorks','GD&T basics','Sheet metal or casting design is a plus']]},

/* home page rows. members: the same people as in the list above; the last number is their face */
home:{
members:[[1,'Rajesh','Plant operations head','Manufacturing · 22 yrs',0],[2,'Anita','Project manager, PMP','IT services · 9 yrs',1],[3,'Priya','Data analyst','E-commerce · 3 yrs',1],[1,'Sunil','SAP consultant','Independent · 18 yrs',2],[2,'Neha','Senior data engineer','Fintech · 7 yrs',5],[3,'Kunal','Site engineer','Construction · 2 yrs',2],[2,'Vinod','ERP lead','Manufacturing · 11 yrs',4],[3,'Harsh','QA engineer','Software · 4 yrs',4]],
stories:[['I asked a senior one level above me three questions about my first job. He answered all of them and then referred me.',4,'Thane'],['Teaching a weekend SQL class paid for my club fee for the next three years.',3,'Mulund'],['I knew every person in the room was real. That changed the kind of help I got.',2,'Navi Mumbai'],['My first interview went better because a Senior had already practised it with me.',4,'Dombivli'],['I now speak at the club seminar. Students ask me the same questions I once asked.',1,'Kalyan']],
partners:[['BrightPath Recruiters','Recruitment agency','a','#7C3AED'],['SkillNest Academy','Training institute','t','#06B6D4'],['Vertex Plant Systems','Company','c','#F59E0B'],
 ['HireBridge Staffing','Recruitment agency','a','#EC4899'],['CADPro Training Centre','Training institute','t','#10B981'],['Meridian Infra Projects','Company','c','#3B82F6'],
 ['Northline Talent Partners','Recruitment agency','a','#8B5CF6'],['DataWise Institute','Training institute','t','#14B8A6'],['Orbitron Automation','Company','c','#F97316'],
 ['Sahyog Placements','Recruitment agency','a','#E11D48'],['Udaan Tech Classes','Training institute','t','#0EA5E9'],['Kalpa Software Labs','Company','c','#22C55E']],
events:[{id:'e1',d:'2027-01-16',t:'Level meetups',place:'Mulund West · 6 pm',who:'Your level group: stories, questions and introductions',ranks:[1,2,3,4],seats:40,left:12,open:false,txt:'Each level meets in its own group.'},
 {id:'e2',d:'2027-01-24',t:'Ask an expert: how to become a manager',place:'Online · 7 pm',who:'A plant operations head (Expert)',ranks:[2,3],seats:100,left:38,open:true,txt:'Online talk by an Expert, for Seniors and Professionals.'},
 {id:'e3',d:'2027-01-30',t:'Interview practice evening',place:'Thane West · 5 pm',who:'Seniors and Professionals',ranks:[2,3,4],seats:30,left:9,open:false,txt:'Seniors and Professionals take practice interviews for students and freshers.'},
 {id:'e4',d:'2027-02-06',t:'PMP study group kickoff',place:'Online · 8 pm',who:'A project manager with PMP (Senior)',ranks:[2,3],seats:60,left:21,open:true,txt:'Online, for Seniors and Professionals. Learn how they cleared it.'},
 {id:'e5',d:'2027-02-07',t:'Campus to first job: Q&A',place:'Mulund West · 11 am',who:'Seniors and Professionals',ranks:[4],seats:50,left:27,open:true,txt:'Open Q&A for students and freshers on landing a first job.'}]},

/* more sample members for the team login (login.html), besides the four in club.js (TEAM_SAMPLE).
   Every full name on the site belongs to one person only, so check this file before adding one.
   login number, plan, rank, first name, last name, what the button says, branch (as in the profile), years of work */
team:[
 ['9000000111','member',4,'Ishaan','Kale','third-year civil student','Civil Engineering',0],
 ['9000000112','member',3,'Divya','Menezes','electronics engineer, 2 years','Electronics & Telecom (EXTC) / Electronics',2],
 ['9000000113','member',2,'Farhan','Shaikh','maintenance manager, 8 years','Mechanical Engineering',8],
 ['9000000114','member',1,'Leela','Krishnan','power plant consultant','Electrical / Instrumentation / Chemical',24],
 ['9000000121','mentor',3,'Tanvi','Gokhale','software engineer, 4 years','Computer Engineering / CSE',4],
 ['9000000122','mentor',2,'Girish','Bhosale','structural engineer, 9 years','Civil Engineering',9],
 ['9000000123','mentor',2,'Zoya','Qureshi','machine learning lead, 7 years','AI, Data Science, ML & Allied IT',7],
 ['9000000124','mentor',1,'Usha','Pillai','automation expert','Electrical / Instrumentation / Chemical',26],
 ['9000000131','free',4,'Siddhi','Kadam','final-year IT student','Information Technology (IT)',0],
 ['9000000132','free',3,'Manoj','Chavan','production engineer, 2 years','Mechanical Engineering',2],
 ['9000000133','free',2,'Shreya','Bhat','telecom project lead, 6 years','Electronics & Telecom (EXTC) / Electronics',6],
 ['9000000134','free',1,'Prakash','Deshmukh','plant safety consultant','Electrical / Instrumentation / Chemical',28]],

/* the team's sample members (login.html?team=1): wallets, invited friends and courses they teach */
wallets:{
 1:{tx:[['2026-10-05','in',6000,'Paid talk: Hiring in manufacturing'],['2026-10-28','out',8000,'Withdrawn to UPI'],['2026-11-09','in',200,'Referral reward: Suresh Nair joined'],['2026-12-06','in',6000,'Paid talk: From engineer to plant head']],
    friends:[['Suresh Nair','2026-11-02','joined'],['Meena Joshi','2026-12-10','applied']]},
 2:{tx:[['2026-09-14','in',4800,'PMP prep class: 4 students'],['2026-10-12','in',4800,'PMP prep class: 4 students'],['2026-10-20','in',200,'Referral reward: Rahul Desai joined'],['2026-11-01','out',6000,'Withdrawn to UPI'],['2026-11-18','in',1500,'Paid 1-to-1 session: Priya Shah'],['2026-12-02','in',200,'Referral reward: Neha Kulkarni joined']],
    friends:[['Rahul Desai','2026-10-15','joined'],['Neha Kulkarni','2026-11-28','joined'],['Amit Shinde','2026-12-12','applied']]},
 3:{tx:[['2026-10-25','in',200,'Referral reward: Karan Mehta joined'],['2026-11-15','out',500,'Paid 1-to-1: Nikhil Rao'],['2026-12-07','in',2400,'SQL class: 4 students']],
    friends:[['Karan Mehta','2026-10-21','joined'],['Sneha Patil','2026-12-09','applied']]},
 4:{tx:[['2026-11-30','in',200,'Referral reward: Om Gawde joined']],
    friends:[['Om Gawde','2026-11-25','joined'],['Riya Sawant','2026-12-11','applied'],['Aditya More','2026-12-14','applied']]}},
teach:{1:[{t:'Masterclass: leading a plant team',fmt:'Live class',date:'2027-01-10',fee:1200,seats:12,cap:20,status:'listed'}],
 2:[{t:'PMP prep: weekend batch',fmt:'Live class',date:'2027-01-11',fee:1200,seats:8,cap:15,status:'listed'}],
 3:[{t:'SQL for beginners',fmt:'Live class',date:'2027-01-18',fee:600,seats:5,cap:20,status:'listed'}],4:[]}
};
})();
