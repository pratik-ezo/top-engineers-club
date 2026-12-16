/* Top Engineers Club: sample jobs shared by the jobs page and the dashboard (made up). */
var ago=d=>{const t=new Date();t.setDate(t.getDate()-d);return t.toISOString()};
var TEC_SAMPLE_JOBS=[
 {id:'s1',title:'Graduate Engineer Trainee',company:'Sample Auto Parts',loc:'Thane',ranks:[4],type:'Full-time',sal:'3 to 4',ref:true,by:'Mahesh Iyer',byRank:1,at:ago(1),link:'https://example.com/careers/get',desc:'B.E. Mechanical, 2026 or 2027 pass-outs. Shop-floor rotation for 12 months.'},
 {id:'s2',title:'Data Analyst Intern',company:'Sample IT Services',loc:'Pune',ranks:[4],type:'Internship',sal:'0.3 a month',ref:true,by:'Anita Patil',byRank:2,at:ago(2),link:'https://example.com/careers/da-intern',desc:'6-month internship. Excel and basic SQL. Can convert to full-time.'},
 {id:'s3',title:'Junior Site Engineer',company:'Sample Builders',loc:'Mumbai',ranks:[4,3],type:'Full-time',sal:'3.5 to 5',ref:false,by:'Kunal Thakur',byRank:3,at:ago(4),file:{name:'site-engineer-jd.pdf',type:'application/pdf',size:182000},desc:'Civil engineers for a residential project in Mulund. Walk-in on Saturdays.'},
 {id:'s4',title:'Senior Data Analyst',company:'Sample Fintech',loc:'Mumbai',ranks:[3],type:'Full-time',sal:'9 to 13',ref:true,by:'Nikhil Jain',byRank:2,at:ago(1),link:'https://example.com/careers/sda',desc:'2 to 4 years with SQL and Power BI. Hybrid, 3 days in office.'},
 {id:'s5',title:'SAP MM Associate',company:'Sample Consulting',loc:'Navi Mumbai',ranks:[3],type:'Full-time',sal:'7 to 10',ref:true,by:'Sunita Menon',byRank:1,at:ago(6),link:'https://example.com/careers/sapmm',desc:'Procurement background preferred. SAP certification is a plus.'},
 {id:'s6',title:'QA Automation Engineer',company:'Sample Software',loc:'Remote',ranks:[3],type:'Contract',sal:'8 to 11',ref:false,by:'Heena Mistry',byRank:3,at:ago(9),link:'https://example.com/careers/qa',desc:'12-month contract. Selenium or Playwright.'},
 {id:'s7',title:'Delivery Manager',company:'Sample IT Services',loc:'Mumbai',ranks:[2],type:'Full-time',sal:'28 to 36',ref:true,by:'Mahesh Iyer',byRank:1,at:ago(3),link:'https://example.com/careers/dm',desc:'8+ years, PMP preferred. Banking clients.'},
 {id:'s8',title:'Plant Production Manager',company:'Sample Chemicals Ltd',loc:'Thane',ranks:[2],type:'Full-time',sal:'22 to 30',ref:true,by:'Mahesh Iyer',byRank:1,at:ago(5),link:'https://example.com/careers/ppm',desc:'Chemical engineers with 8 to 12 years in continuous process plants.'},
 {id:'s9',title:'ERP Programme Lead',company:'Sample Engineering Works',loc:'Pune',ranks:[2,1],type:'Full-time',sal:'35 to 45',ref:false,by:'Vikram Desai',byRank:2,at:ago(12),link:'https://example.com/careers/erp',desc:'Lead a 3-plant SAP S/4HANA rollout.'},
 {id:'s10',title:'Independent Lean Consultant',company:'Sample Manufacturing Group',loc:'Mumbai',ranks:[1],type:'Contract',sal:'',ref:false,by:'Sunita Menon',byRank:1,at:ago(7),link:'https://example.com/careers/lean',desc:'6-month engagement to set up lean practices in 2 plants.'},
 {id:'s11',title:'Power BI Developer',company:'Sample Retail Analytics',loc:'Remote',ranks:[3,2],type:'Full-time',sal:'10 to 16',ref:true,by:'Pooja Shetty',byRank:3,at:ago(2),link:'https://example.com/careers/pbi',desc:'DAX and data modelling. 3+ years.'},
 {id:'s12',title:'Design Engineer (CAD)',company:'Sample Auto Parts',loc:'Thane',ranks:[4,3],type:'Full-time',sal:'4 to 6',ref:true,by:'Yash Pawar',byRank:4,at:ago(3),link:'https://example.com/careers/cad',desc:'AutoCAD and SolidWorks. Freshers with good projects welcome.'}];

/* Jobs for one rank: shared in this browser (by other accounts) plus samples, newest first */
function tecJobsFor(rank,acct){var s=[];try{s=JSON.parse(localStorage.getItem('tec-jobs'))||[]}catch(e){}
  return s.filter(function(j){return j.acct!==acct}).concat(TEC_SAMPLE_JOBS).filter(function(j){return j.ranks.indexOf(rank)>-1})
   .sort(function(a,b){return new Date(b.at)-new Date(a.at)})}
