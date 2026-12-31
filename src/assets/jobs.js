/* Jobs (jobs.html): search, filters, saved, applied, asked-for-referral and hidden jobs, preferences for matching, and Share a job.
   Below a 100% profile the page opens with a popup to complete it, and applying or asking for a referral is blocked; referrals are for Member and Mentor plans. */
{
/* a job belongs to the member who shared it, not to the phone: owner is their member ID. Jobs from before that go by name */
const OWNER=memberId(ACCT),isMine=j=>j.owner?j.owner===OWNER:j.acct===ACCT&&j.by===(MY.full||'A member');
const get=k=>load(k),put=save,COL=RANK_COL;
const pf=PROFILE,r=RANK,noRank=!KNOWN_RANK,ME=MY.full||'A member',qs=PQ;
/* the sample jobs with their longer details (SAMPLE.jobInfo). Jobs shared by members carry the same fields, all optional */
const SJ=SAMPLE.jobs.map(j=>{const [role,dept,cat,ind,edu,sk,hl,resp,know]=SAMPLE.jobInfo[j.id];return Object.assign({role,dept,cat,ind,edu,skills:sk.split(','),hl,resp,know},j)});
const shared=sharedJobs,all=()=>shared().concat(SJ);
/* jobs whose "More details" are open, so they stay open when the list is drawn again */
const openJ=new Set();
const AKEY='tec-applied-'+ACCT;let applied=get(AKEY)||[];
/* jobs where the member asked for a referral. Before this list existed, those were kept with the applied jobs */
const RKEY='tec-refasked-'+ACCT;let asked=get(RKEY)||[];

/* filters. There is no rank filter: Matching keeps to the member's own rank, every other tab covers all ranks */
const locs=()=>[...new Set(all().map(j=>j.loc))].sort();
/* the boxes take several entries with commas: any entry in a box may match, and every filled box must match */
const MORE=[['fSkill','skills'],['fInd','ind'],['fDept','dept'],['fRole','role'],['fCat','cat'],['fEdu','edu']];/* under "More filters": box, field of the job */
const FI=['q','fDes','fExp','fLoc','fPost','fType'].concat(MORE.map(m=>m[0]));
const parts=id=>$(id).value.split(',').map(x=>x.trim()).filter(Boolean),low=id=>parts(id).map(x=>x.toLowerCase());
/* years of work for each rank, up to but not including the second number */
const YRS={4:[0,1],3:[1,5],2:[5,10],1:[10,Infinity]};
/* "1 to 4", "5-9", "10+", "3", "fresher" → [from, to]; null when it isn't about years */
const years=t=>{if(/fresh/.test(t))return[0,.5];const n=(t.match(/\d+(\.\d+)?/g)||[]).map(Number);if(!n.length)return null;
  if(n.length>1)return[Math.min(n[0],n[1]),Math.max(n[0],n[1])];return /\+|more|above|over/.test(t)?[n[0],Infinity]:/less|under|below|up ?to/.test(t)?[0,n[0]-.01]:[n[0],n[0]]};
/* "less than 2 weeks", "3 days", "today" → a test on the job's age in days */
const postedIn=t=>{if(/today/.test(t))return a=>a<1;const m=t.match(/(\d+)?\s*(hour|hr|day|week|month)/);if(!m)return null;
  const d=(m[1]?+m[1]:1)*{hour:1/24,hr:1/24,day:1,week:7,month:30}[m[2]];return /more|older|over/.test(t)?a=>a>=d:a=>a<=d};
const flat=s=>String(s).toLowerCase().replace(/[^a-z]/g,'');
const inTitle=(j,t)=>{const s=j.title.toLowerCase().replace(/\bqa\b/g,'qa quality assurance');return t.split(/\s+/).every(w=>s.includes(w))||String(j.desc||'').toLowerCase().includes(t)};
/* “Mumbai” is not “Navi Mumbai”: a place matches from its first letter */
const inPlace=(j,t)=>j.loc.toLowerCase().split(/\s*[,\/]\s*/).some(p=>p.startsWith(t)||t.startsWith(p+' '));
const textOf=j=>[j.no,j.title,j.company,j.desc,j.loc,j.role,j.dept,j.cat,j.ind,j.edu,j.skills,j.hl,j.resp,j.know].join(' ').toLowerCase();
/* every typed word must start a word of the field, so “BE” finds “B.E.” */
const plain=s=>String(s).toLowerCase().replace(/\./g,'').replace(/[^a-z0-9+#]+/g,' ').trim();
const hasWords=(v,t)=>{const s=' '+plain([].concat(v||[]).join(' '));return plain(t).split(' ').every(w=>s.includes(' '+w))};
const moreTxt=()=>{const n=['fDes','fPost','fType'].concat(MORE.map(m=>m[0])).filter(id=>parts(id).length).length;$('fMoreT').textContent=$('fMoreB').hidden?'More filters'+(n?' ('+n+')':''):'Fewer filters'};
/* the part of a job card that opens with "More details" */
const details=j=>{const list=(t,l)=>l&&l.length?'<div><h4>'+t+'</h4><ul>'+l.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'';
  return '<details class="jmore" data-more="'+esc(j.id)+'"'+(openJ.has(j.id)?' open':'')+'><summary>'+ic('plus')+'<span class="mr">More details</span><span class="ls">Fewer details</span><span class="sr"> about '+esc(j.title)+'</span></summary><div class="jbody">'
   +list('Job highlights',j.hl)+list('Key responsibilities',j.resp)+list('Knowledge requirements',j.know)
   +'<dl class="jfacts">'+[['Designation',j.title],['Role',j.role],['Role category',j.cat],['Department',j.dept],['Industry',j.ind],['Education',j.edu],['Experience',expOf(j)]].filter(x=>x[1]).map(x=>'<div><dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd></div>').join('')+'</dl></div></details>'};
const since=iso=>{const d=Math.round((Date.now()-new Date(iso))/864e5);return d<=0?'Today':d===1?'1 day ago':d+' days ago'};
/* experience shown for the ranks a job is for */
const EXP={4:[0,1],3:[1,4],2:[5,9],1:[10,null]};
const expOf=j=>{if(j.exp)return j.exp.length>1?j.exp.join('-')+' years':j.exp[0]+'+ years';const rs=j.ranks,lo=Math.min(...rs.map(k=>EXP[k][0])),his=rs.map(k=>EXP[k][1]);return his.includes(null)?lo+'+ years':lo+'-'+Math.max(...his)+' years'};
const salOf=s=>{if(!s)return 'Not disclosed';const n=String(s).match(/[\d.]+/g)||[];if(/month/i.test(s))return '₹'+Math.round(+n[0]*100000).toLocaleString('en-IN')+' a month';return '₹'+n.join('-')+' lakh a year'};
const salMax=s=>{const n=(String(s||'').match(/[\d.]+/g)||[]).map(Number);if(!n.length)return null;return /month/i.test(s)?n[0]*12:Math.max(...n)};
const LGC=['#E3EBFF','#FFE3DB','#DDF6EA','#F1ECFF','#FFF1CC'];
/* saved and hidden jobs are kept per member in this browser. Preferences for matching come from My profile (Job preferences) and are edited there.
   The old keys tec-jobprefs-<account> and tec-jobprefs-tmp-<account> are no longer read. */
const SKEY='tec-jobs-saved-'+ACCT,HKEY='tec-jobs-hidden-'+ACCT;
const fromProfile=()=>{const p=pf.prefs||{},sp=s=>String(s||'').split(/\s*(?:,|\/|;|\band\b)\s*/i).map(x=>x.trim()).filter(Boolean);
  const ex=parseFloat(p.expected);return{roles:sp(p.role),locs:sp(p.locations),sal:ex>0?String(Math.round(ex*100000)):''}};
let saved=get(SKEY)||[],hidden=get(HKEY)||[],tab='match';const prefs=fromProfile();
const lc=s=>String(s||'').toLowerCase();
/* Matching shows the member's own rank, unless they typed years of experience: those choose the ranks instead */
const ownRank=()=>!noRank&&!low('fExp').some(years);
const matches=j=>{const hasAny=prefs.roles.length||prefs.locs.length||prefs.sal;if(!hasAny||ownRank()&&!j.ranks.includes(r))return false;
  const rOk=!prefs.roles.length||prefs.roles.some(x=>lc(j.title).includes(lc(x))||lc(x).split(/\s+/).some(w=>w.length>3&&lc(j.title).includes(w)));
  const lOk=!prefs.locs.length||prefs.locs.some(x=>lc(j.loc).includes(lc(x).replace(/\s*\(.*\)/,''))||lc(x).includes(lc(j.loc)));
  const sm=salMax(j.sal),sOk=!prefs.sal||sm===null||sm*100000>=+prefs.sal;return rOk&&lOk&&sOk};
/* quick picks: the most common places, job type and skills among the jobs for the member's rank. A tap fills the same boxes as typing */
let qkSig='';
const drawQuick=()=>{const js=all().filter(j=>noRank||j.ranks.includes(r)),top=(l,n)=>{const c=new Map();l.map(x=>String(x).trim()).filter(Boolean).forEach(x=>c.set(x,(c.get(x)||0)+1));return[...c.keys()].sort((a,b)=>c.get(b)-c.get(a)).slice(0,n)};
  const l=(js.some(j=>Date.now()-new Date(j.at)<7*864e5)?[['fPost','Less than 1 week','New this week','clock']]:[])
   .concat(top(js.flatMap(j=>j.loc.split(/[,\/]/)),2).map(x=>['fLoc',x,x,'pin']),top(js.map(j=>j.type).filter(x=>x!=='Full-time'),1).map(x=>['fType',x,x,'briefcase']),top(js.flatMap(j=>j.skills||[]),4).map(x=>['q',x,x,'']));
  const sig=JSON.stringify(l);if(sig!==qkSig){qkSig=sig;$('qk').innerHTML=l.map(x=>'<button type="button" class="chip" data-qk="'+x[0]+'" data-v="'+esc(x[1])+'">'+(x[3]?ic(x[3]):'')+esc(x[2])+'</button>').join('')}
  $('qk').querySelectorAll('[data-qk]').forEach(b=>b.setAttribute('aria-pressed',low(b.dataset.qk).includes(b.dataset.v.toLowerCase())))};
/* the chosen filters, above the list: a tap takes one off */
const drawOn=()=>{const l=FI.flatMap(id=>parts(id).map((x,i)=>[id,i,x])).concat($('fRef').checked?[['fRef',0,'With referral']]:[]);$('fOn').hidden=!l.length;
  $('fOnL').innerHTML=l.map(x=>'<button type="button" class="chip fx" data-off="'+x[0]+'" data-i="'+x[1]+'" aria-label="Remove '+esc(x[2])+'">'+esc(x[2])+ic('x')+'</button>').join('')};
const toJobs=()=>{document.querySelector('.jtabs').scrollIntoView({block:'start'})};
const draw=()=>{const q=low('q'),ds=low('fDes'),ex=low('fExp').map(years).filter(Boolean),l=low('fLoc'),po=low('fPost').map(postedIn).filter(Boolean),t=low('fType'),ref=$('fRef').checked,mo=MORE.map(m=>[low(m[0]),m[1]]);moreTxt();
  const any=(v,f)=>!v.length||v.some(f);drawQuick();drawOn();$('fRst').disabled=$('fOn').hidden;
  const base=all().filter(j=>(!ref||j.ref)&&any(q,x=>textOf(j).includes(x))&&any(ds,x=>inTitle(j,x))&&any(ex,x=>j.exp?x[0]<=(j.exp[1]||99)&&x[1]>=j.exp[0]:j.ranks.some(k=>x[0]<YRS[k][1]&&x[1]>=YRS[k][0]))
   &&any(l,x=>inPlace(j,x))&&any(po,f=>f((Date.now()-new Date(j.at))/864e5))&&any(t,x=>flat(j.type).startsWith(flat(x)))&&mo.every(([v,k])=>any(v,x=>hasWords(j[k],x))))
   .sort((a,b)=>new Date(b.at)-new Date(a.at));
  const vis=base.filter(j=>!hidden.includes(j.id));
  const L=tab==='saved'?vis.filter(j=>saved.includes(j.id)):tab==='match'?vis.filter(matches):tab==='applied'?base.filter(j=>applied.includes(j.id)):tab==='asked'?base.filter(j=>asked.includes(j.id)):tab==='hidden'?base.filter(j=>hidden.includes(j.id)):vis;
  const nM=vis.filter(matches).length;$('nMatch').textContent=nM||'';
  $('nSaved').textContent=saved.length||'';/* jobs can no longer be saved: the tab shows only while a member still has saved ones */$('tabSaved').hidden=!saved.length&&tab!=='saved';$('nHidden').textContent=hidden.length||'';
  $('nApplied').textContent=base.filter(j=>applied.includes(j.id)).length||'';$('nAsked').textContent=base.filter(j=>asked.includes(j.id)).length||'';$('tabHidden').hidden=!hidden.length&&tab!=='hidden';
  const what=tab==='saved'?'saved job':tab==='match'?'matching job':tab==='applied'?'applied job':tab==='asked'?'referral request':tab==='hidden'?'hidden job':'job';
  /* on these two tabs: were there jobs that the filters are hiding? */
  const mineL=tab==='applied'?applied:tab==='asked'?asked:[],away=!L.length&&all().some(j=>mineL.includes(j.id));
  $('count').textContent=L.length+' '+what+(L.length===1?'':'s')+(tab==='match'&&ownRank()?' for '+levels(r):'')+(L.length||tab==='applied'||tab==='asked'?'':tab==='match'&&!(prefs.roles.length||prefs.locs.length||prefs.sal)?'. Add job preferences in My profile to see matching jobs.':'. Try another filter.');
  $('list').innerHTML=L.map((j,ix)=>{const mine=isMine(j)&&!j.id.startsWith('s'),ap=applied.includes(j.id),rq=asked.includes(j.id),fresh=(Date.now()-new Date(j.at))<2*864e5,hd=hidden.includes(j.id);
    const ini=j.company.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase(),bg=LGC[(j.company.length+ix)%LGC.length];
    const att=j.file?'<p class="att2">'+ic('file')+' '+esc(j.file.name)+(j.file.thumb?' · <button type="button" data-img="'+j.id+'">View image</button>':'')+'</p>':'';
    /* referrals (Ask for referral, Apply via a member) are for Member and Mentor plans; free members get the upgrade popup */
    const act=mine?'':(ap?'<span class="state ok">'+ic('checkc')+' Applied</span>':j.link?'<button type="button" class="btn b jbtn" data-apply="'+j.id+'">Apply ↗</button>':(FREE?'<button type="button" class="btn b jbtn" data-member>'+ic('lock')+' Apply via '+esc(j.by.split(' ')[0])+'</button>':'<button type="button" class="btn b jbtn" data-refer="'+j.id+'">Apply via '+esc(j.by.split(' ')[0])+'</button>'))+(rq?'<span class="state ok">'+ic('checkc')+' Referral asked</span>':j.ref&&j.link?(FREE?'<button type="button" class="btn jbtn" data-member>'+ic('lock')+' Ask for referral</button>':'<button type="button" class="btn jbtn" data-refer="'+j.id+'">Ask for referral'+'</button>'):'');
    return '<article class="box jc'+(mine?' mine':'')+'">'+(tab!=='match'&&matches(j)?'<span class="match">Matches your preferences</span>':'')
     +'<div class="jh"><div><p class="jid"><span class="sr">Job ID </span>'+esc(j.no)+'</p><h3>'+esc(j.title)+'</h3><p class="jco">'+esc(j.company)+' · shared by <b>'+esc(j.by)+'</b><span class="rd" style="background:'+COL[j.byRank]+'"></span>'+LEVEL[j.byRank]+(mine?' · <b>you</b>':'')+'</p></div><span class="lg" style="background:'+bg+'" aria-hidden="true">'+esc(ini)+'</span></div>'
     +'<ul class="jm"><li>'+ic('briefcase')+expOf(j)+'</li><li>'+ic('rupee')+esc(salOf(j.sal))+'</li><li>'+ic('pin')+esc(j.loc)+'</li></ul>'
     +(j.desc?'<p class="jd">'+ic('file')+'<span><b>Job description:</b> '+esc(j.desc)+'</span></p>':'')
     +(j.skills&&j.skills.length?'<ul class="tags" aria-label="Key skills">'+j.skills.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')
     +'<p class="jt"><span>'+esc(j.type)+'</span>'+j.ranks.map(k=>'<span>'+LEVEL[k]+'</span>').join('')+(j.ref?'<span class="ref">Referral available</span>':'')+'</p>'+att+details(j)
     +'<div class="jf"><span class="ago">'+since(j.at)+(fresh?'<span class="new">New</span>':'')+'</span>'
     /* jobs can no longer be hidden; ones hidden earlier can still be brought back from the Hidden tab */
     +(hd?'<button type="button" class="lnk3" data-hide="'+j.id+'">'+ic('eyeoff')+'Unhide</button>':'')
     +(tab==='saved'?'<button type="button" class="lnk3" data-save="'+j.id+'" aria-pressed="true">'+ic('bookmark')+'Saved</button>':'')
     +(mine?'<button type="button" class="lnk3" data-del="'+j.id+'">Remove</button>':'')+act+'</div></article>'}).join('')||'<p class="empty box">'+(away?'Your '+(tab==='asked'?'referral requests':'applied jobs')+' are outside these filters. Clear the filters to see them.':tab==='applied'?'No applied jobs yet. Tap Apply on a job and it shows here.':tab==='asked'?(FREE?'Asking for a referral comes with the Member plan.':'No referral requests yet. Tap Ask for referral on a job and it shows here.'):tab==='saved'?(saved.length?'Your saved jobs are outside these filters. Clear the filters to see them.':'No saved jobs left.'):tab==='match'?'No matching jobs yet. Update the job preferences in My profile to see more.':'No jobs match these filters yet.')+(tab==='match'&&vis.length?'<button type="button" class="btn b" data-fix="all">See all jobs ('+vis.length+')</button>':'')+(tab==='match'?' <a class="btn" href="profile.html'+QS+'#s-prefs">Edit preferences</a> ':'')+(away||tab==='all'||tab==='match'&&!vis.length?($('fOn').hidden?'':'<button type="button" class="btn b" data-fix="clear">Clear filters</button>'):'')+'</p>'};
/* tabs: the page opens on Matching, or on All jobs when nothing matches (see the end of this file) */
const setTab=t=>{tab=t;document.querySelectorAll('.jtabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',x.dataset.tab===t))};
document.querySelector('.jtabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;setTab(b.dataset.tab);
  draw();
  /* phones: the tabs slide, so bring the chosen one to the middle */
  const bar=e.currentTarget;bar.scrollTo({left:b.offsetLeft-bar.offsetLeft-(bar.clientWidth-b.offsetWidth)/2,behavior:'smooth'})});
draw();
$('fRef').addEventListener('input',draw);
$('qk').addEventListener('click',e=>{const b=e.target.closest('[data-qk]');if(!b)return;const id=b.dataset.qk,v=b.dataset.v,p=parts(id),i=low(id).indexOf(v.toLowerCase());i<0?p.push(v):p.splice(i,1);$(id).value=p.join(', ');changed(id)});
$('fOnL').addEventListener('click',e=>{const b=e.target.closest('[data-off]');if(!b)return;const id=b.dataset.off;
  if(id==='fRef'){$('fRef').checked=false;draw()}else{const p=parts(id);p.splice(+b.dataset.i,1);$(id).value=p.join(', ');changed(id)}
  ($('fOnL').querySelector('button')||$('fRef')).focus({preventScroll:true})});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',toJobs));
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-fix]');if(!b)return;if(b.dataset.fix==='clear')$('fClr').click();else if(b.dataset.fix==='all'){setTab('all');draw();document.querySelector('.jtabs [data-tab=all]').focus({preventScroll:true})}});
$('fMore').addEventListener('click',()=>{const b=$('fMoreB');b.hidden=!b.hidden;$('fMore').setAttribute('aria-expanded',!b.hidden);moreTxt()});
$('list').addEventListener('toggle',e=>{const id=e.target.dataset.more;if(id)e.target.open?openJ.add(id):openJ.delete(id)},true);
/* suggestions under each box: a tap adds one and a comma, ready for the next */
const HINTS={q:()=>['AutoCAD','SolidWorks','SQL','Power BI','Excel','SAP','Selenium','PMP','HVAC','PLC','Python','Lean'].filter(s=>all().some(j=>textOf(j).includes(s.toLowerCase()))),
 fDes:()=>[...new Set(all().map(j=>j.title))].filter(x=>!x.includes(',')),fExp:()=>['0 to 1','1 to 4','5 to 9','10+'],
 fLoc:()=>[...new Set(locs().flatMap(x=>x.split(',').map(y=>y.trim())).filter(Boolean))],
 fPost:()=>['Less than 3 days','Less than 1 week','Less than 2 weeks','Less than 4 weeks'],fType:()=>['Full-time','Internship','Contract','Part-time']};
MORE.forEach(([id,k])=>{HINTS[id]=()=>k==='edu'?['B.E.','B.Tech','Diploma','B.Sc','MCA','MBA'].filter(x=>all().some(j=>hasWords(j.edu,x))):[...new Set(all().flatMap(j=>j[k]||[]))].filter(x=>x&&!x.includes(',')).sort()});
/* the entry still being typed: the text after the last comma, unless it is already a full suggestion */
const typing=id=>{const s=$(id).value.split(',').pop().trim().toLowerCase();return HINTS[id]().some(x=>x.toLowerCase()===s)?'':s};
const suggest=id=>{const have=low(id),w=typing(id),l=HINTS[id]().filter(x=>!have.includes(x.toLowerCase())&&x.toLowerCase().includes(w)),el=$(id).parentNode.querySelector('.fsug');
  el.innerHTML=l.map(x=>'<button type="button" data-put="'+esc(x)+'">'+esc(x)+'</button>').join('');el.hidden=!l.length};
const READ={fExp:[years,'Use years, like 1 to 4'],fPost:[postedIn,'Use days or weeks, like less than 2 weeks']};
const changed=id=>{if(READ[id])$('e-'+id).textContent='';draw()};
FI.forEach(id=>{const i=$(id),box=i.parentNode,sg=box.querySelector('.fsug');
  i.addEventListener('focus',()=>suggest(id));
  i.addEventListener('click',()=>{if(sg.hidden)suggest(id)});
  i.addEventListener('input',()=>{suggest(id);changed(id)});
  box.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sg.hidden){e.preventDefault();i.focus();sg.hidden=true}else if(e.key==='Enter'&&e.target===i){e.preventDefault();i.blur();if(id==='q')toJobs()}});
  /* keep the cursor in the box while tapping suggestions */
  sg.addEventListener('mousedown',e=>e.preventDefault());
  sg.addEventListener('click',e=>{const b=e.target.closest('[data-put]');if(!b)return;const v=parts(id);if(typing(id))v.pop();v.push(b.dataset.put);i.value=v.join(', ')+', ';i.focus();suggest(id);changed(id)});
  box.addEventListener('focusout',e=>{if(box.contains(e.relatedTarget))return;sg.hidden=true;i.value=parts(id).join(', ');
    if(READ[id])$('e-'+id).textContent=low(id).every(READ[id][0])?'':READ[id][1]})});
$('fClr').addEventListener('click',()=>{FI.forEach(id=>{$(id).value='';if(READ[id])$('e-'+id).textContent=''});$('fRef').checked=false;draw();$('fRef').focus({preventScroll:true})});
/* Reset filters, in the search box: clears every filter */
$('fRst').addEventListener('click',()=>{$('fClr').click()});
const mark=id=>{if(!applied.includes(id)){applied.push(id);put(AKEY,applied)}};
$('list').addEventListener('click',e=>{const hb=e.target.closest('[data-hide]'),sb=e.target.closest('[data-save]');
  if(hb){const id=hb.dataset.hide;hidden=hidden.filter(x=>x!==id);toast('Job is back in your list.');put(HKEY,hidden);draw();return}
  if(sb){const id=sb.dataset.save;saved=saved.filter(x=>x!==id);toast('Removed from saved jobs.');put(SKEY,saved);draw();return}
  const a=e.target.closest('[data-apply]'),rf=e.target.closest('[data-refer]'),im=e.target.closest('[data-img]'),dl=e.target.closest('[data-del]');
  const job=id=>all().find(j=>j.id===id);
  
  if((a||rf)&&profilePct()<100)return tecAskProfile('Employers and referrers see it, so finish it before you apply or ask for a referral.');
  if(a){const j=job(a.dataset.apply);if(j.link!=='sample')window.open(j.link,'_blank','noopener');mark(j.id);draw();toast(j.link==='sample'?'This is an example job, so no company page opens. Find it under Applied.':'Opened the job page. Find it under Applied.')}
  if(rf){const j=job(rf.dataset.refer);if(!j.link)mark(j.id);else if(!asked.includes(j.id)){asked.push(j.id);put(RKEY,asked)}LEARN.refs=(LEARN.refs||0)+1;saveLearn();draw();toast((j.link?'Referral request':'Your application')+' sent to '+j.by+'. They reply on WhatsApp.');noteAdd('handshake',(j.link?'Referral asked: ':'Applied: ')+j.title+' ('+j.no+')','Sent to '+j.by+'. They reply on WhatsApp.','jobs.html'+QS)}
  if(im){const j=job(im.dataset.img);$('iImg').src=j.file.thumb;openD($('imgD'))}
  if(dl){put('tec-jobs',shared().filter(j=>j.id!==dl.dataset.del||!isMine(j)));draw();toast('Job removed.')}});

/* share a job */
const S=$('share');let file=null;
const openShare=()=>{$('sf').reset();file=null;drawFile();$('sf').querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''});
  const def=r===4?[4]:[Math.min(4,r+1)];$('jR').querySelectorAll('input').forEach(i=>i.checked=def.includes(+i.value));
  $('sMore').open=false;openD(S)};
$('shareBtn').addEventListener('click',openShare);
const drawFile=()=>{$('jFn').hidden=!file;$('jFdel').hidden=!file;if(file)$('jFn').textContent=file.name+' · '+(file.size<1048576?Math.max(1,Math.round(file.size/1024))+' KB':(file.size/1048576).toFixed(1)+' MB')};
$('jFile').addEventListener('change',e=>{const f=e.target.files[0];$('e-jFile').textContent='';e.target.value='';if(!f)return;
  const isImg=/^image\/(png|jpeg|webp)$/.test(f.type),isDoc=/\.(pdf|docx?)$/i.test(f.name);
  if(!isImg&&!isDoc){$('e-jFile').textContent='Please choose a JPG, PNG, PDF or Word file.';return}
  if(f.size>5*1024*1024){$('e-jFile').textContent='That file is over 5 MB.';return}
  if(isDoc){file={name:f.name,type:f.type,size:f.size};drawFile();return}
  const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);file={name:f.name,type:'image/jpeg',size:f.size,thumb:c.toDataURL('image/jpeg',.78)};URL.revokeObjectURL(u);drawFile()};
  img.onerror=()=>{$('e-jFile').textContent='We couldn’t open that image.';URL.revokeObjectURL(u)};img.src=u});
$('jFdel').addEventListener('click',()=>{file=null;drawFile()});
const bad=(el,msg)=>{const f=el.closest('.f');f.classList.add('bad');const er=f.querySelector('.err');if(er)er.textContent=msg;return el};
$('sf').addEventListener('input',e=>{const f=e.target.closest('.f');if(f){f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''}});
$('sf').addEventListener('submit',e=>{e.preventDefault();
  $('sf').querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''});
  const B=[];['jT','jC','jL'].forEach(id=>{if($(id).value.trim().length<2)B.push(bad($(id),'Please fill this in'))});
  const ranks=[...$('jR').querySelectorAll('input:checked')].map(i=>+i.value);if(!ranks.length)B.push(bad($('jR'),'Pick at least one level'));
  const link=$('jLink').value.trim();if(link&&!/^https?:\/\/\S+\.\S+/.test(link))B.push(bad($('jLink'),'Paste a full link starting with https://'));
  if(!link&&!file)B.push(bad($('jLink'),'Add an apply link, or an image or document below'));
  const sal=$('jSal').value.trim();if(sal&&!/^[\d.\s]+(to|-|–)?[\d.\s]*$/i.test(sal))B.push(bad($('jSal'),'Use numbers, like 6 to 9'));
  if(B.length){const f=B[0];(f.focus?f:f.querySelector('input')).focus();return}
  const val=id=>$(id).value.trim(),lines=id=>val(id).split('\n').map(x=>x.replace(/^[\s•*-]+/,'').trim()).filter(Boolean);
  const job={id:'u'+Date.now().toString(36),no:newJobNo(),title:$('jT').value.trim(),company:$('jC').value.trim(),loc:$('jL').value.trim(),ranks:ranks.sort(),type:$('jType').value,sal:sal.replace(/-|–/,' to '),ref:$('jRef').checked,
    by:ME,byRank:r,acct:ACCT,owner:OWNER,at:new Date().toISOString(),link,file,desc:val('jD'),
    skills:val('jSkill').split(',').map(x=>x.trim()).filter(Boolean),ind:val('jInd'),dept:val('jDept'),role:val('jRole'),cat:val('jCat'),edu:val('jEdu'),hl:lines('jHl'),resp:lines('jResp'),know:lines('jKnow')};
  if(!put('tec-jobs',[job].concat(shared()))){if(job.file&&job.file.thumb){delete job.file.thumb;put('tec-jobs',[job].concat(shared()))}}
  S.close();setTab('all');
  draw();window.scrollTo({top:$('count').offsetTop-90,behavior:'smooth'});done('Job shared','“'+job.title+'” is now on the board for '+job.ranks.map(levels).join(', ')+'.',['Job ID: '+job.no,'Members see it in Jobs for you'].concat(job.ref?['They can ask you for a referral']:[]).concat(['You can remove it any time']))});
/* "Use 249 coins to find more jobs for you": asks first, uses the coins, then rests for 7 days while the team searches.
   Free members get the upgrade popup (data-member). Saved in tec-jobfind-<acct>: the time they asked.
   Real site: the server must tell the club team about each request. */
const FKEY='tec-jobfind-'+ACCT,finding=()=>{const t=+load(FKEY,0);return t&&Date.now()-t<7*864e5?t:0};
const drawFind=()=>{const b=$('findBtn'),on=finding(),fee=findFee();b.className='btn fj'+(on?'':' y');b.toggleAttribute('data-member',FREE);
  b.innerHTML=on?ic('clock')+'<span>Finding more jobs for you</span>':(fee?'<img src="assets/badges/coin.svg" alt="" width="26" height="27">':ic('search'))+'<span>'+(fee?'Use '+coinN(fee)+' coins to find more jobs for you':'Find more jobs for you')+'</span>'+(FREE?ic('lock'):'')};
$('findBtn').addEventListener('click',()=>{const t=finding();if(t)return toast('You asked '+ago(t)+'. The club team sends what it finds on WhatsApp.');
  if(profilePct()<100)return tecAskProfile('We search by your profile and job preferences, so finish it first.');
  const p=pf.prefs||{},fee=findFee(),bal=walletBalance(),ok=bal>=fee;
  $('fjP').innerHTML=[['Role',p.role],['Location',p.locations],['Level',noRank?'':LEVEL[r]]].filter(x=>x[1]).map(x=>'<div><dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd></div>').join('');
  $('fjEd').href='profile.html'+QS+'#s-prefs';$('fjE').href='earn.html'+QS;
  $('fjC').hidden=!fee;$('fjC').innerHTML=ok?'This uses '+coinT(coins(fee))+'. You have '+coinN(bal)+'.':'You need '+coinT(coins(fee))+' and you have '+coinN(bal)+'.';
  $('fjGo').hidden=!ok;$('fjE').hidden=ok;$('fjGo').innerHTML=fee?'<span>Use '+coinH(fee)+' and find jobs</span>':'Find jobs for me';openD($('fjD'))});
/* a tap on the "Click here" hand counts as a tap on the button */
$('findTap').addEventListener('click',()=>$('findBtn').click());
$('fjGo').addEventListener('click',()=>{const fee=findFee();if(finding()||walletBalance()<fee)return;
  if(fee)walletAdd('out',fee,'Job search by the club team');save(FKEY,Date.now());$('fjD').close();drawFind();draw();
  noteAdd('briefcase','Finding more jobs for you','The club team replies on WhatsApp within 2 working days.'+(fee?' '+coins(fee)+' used.':''),'jobs.html'+QS);
  done('We’re on it','The club team is looking for more jobs for you.',['We reply on WhatsApp within 2 working days'].concat(fee?[coins(fee)+' used. You have '+coins(walletBalance())+' left']:[]))});
drawFind();
if(qs.get('share'))openShare();
/* from the tasks on Home: only jobs that come with a referral */
if(qs.get('refer')){$('fRef').checked=true;draw()}
/* no matching jobs, or no preferences yet: open on All jobs instead of an empty list */
if(!$('nMatch').textContent){setTab('all');draw()}
/* profile not at 100% yet: the page still opens, with the "Complete your profile" popup over it (not on top of Share a job) */
if(profilePct()<100&&!S.open)tecAskProfile('Finish it to apply for jobs and ask for referrals.');
}


