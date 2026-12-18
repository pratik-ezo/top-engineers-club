/* setup.html page script */
{
/* ------------------------------------------------------------
   LinkedIn profile API
   The page sends {url} to PROFILE_API and expects one profile in
   the output format of the Apify actor
   harvestapi/linkedin-profile-scraper (array or object).
   Keep the Apify token on a server, never in this page:
   see api/linkedin-proxy.worker.js in this repository.
   While PROFILE_API is empty, the page uses sample data.
------------------------------------------------------------- */
const PROFILE_API='';

const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const WHO={1:'Industry experts, consultants',2:'5+ years of experience',3:'1 to 4 years of experience',4:'Students, freshers, interns'};
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const qs=new URLSearchParams(location.search);
const demoRank=+qs.get('rank');
const isDemo=demoRank>=1&&demoRank<=4;
const DEMO_NAMES={1:'Rajesh',2:'Anita',3:'Priya',4:'Rohan'};

/* demo LinkedIn answers live in assets/sample-profiles.json and load only when a member submits a link */

/* ---------- form definition (field keys follow the API) ---------- */
const TYPES=['Full-time','Part-time','Internship','Contract','Freelance','Self-employed','Apprenticeship'];
const PLACES=['','On-site','Hybrid','Remote'];
const LEVELS=['','Native or bilingual proficiency','Full professional proficiency','Professional working proficiency','Limited working proficiency','Elementary proficiency'];
/* [key, label, kind, required, wide, options]; kinds: text url month textarea select check list */
const SECT={
 experience:{label:'Job',fields:[['position','Job title','text',1],['companyName','Company','text',1],['employmentType','Job type','select',1,0,TYPES],['workplaceType','Where you work','select',0,0,PLACES],['startDate','Started','month',1],['endDate','Ended','month'],['current','I work here now','check'],['location','Location','text'],['description','What you did','textarea',0,1],['skills','Skills used (separate with commas)','list',0,1]]},
 education:{label:'Education',fields:[['schoolName','College or school','text',1,1],['degree','Degree','text',1],['fieldOfStudy','Field of study','text'],['startDate','Started','month'],['endDate','Finished (or expected)','month']]},
 certifications:{label:'Certification',fields:[['title','Certification','text',1],['issuedBy','Issued by','text'],['issuedAt','Issued on','text']]},
 languages:{label:'Language',fields:[['name','Language','text',1],['proficiency','How well','select',0,0,LEVELS]]},
 projects:{label:'Project',fields:[['title','Project name','text',1],['duration','When','text'],['description','About the project','textarea',0,1]]},
 honorsAndAwards:{label:'Award',fields:[['title','Award','text',1],['issuedBy','Given by','text'],['issuedAt','When','text'],['description','About the award','textarea',0,1]]},
 courses:{label:'Course',fields:[['title','Course','text',1],['associatedWith','Where','text']]},
 publications:{label:'Publication',fields:[['title','Title','text',1,1],['publishedAt','Published in / on','text'],['link','Link','url']]},
 volunteering:{label:'Volunteering',fields:[['role','Role','text',1],['organizationName','Organisation','text'],['duration','When','text'],['cause','Cause','text']]},
 patents:{label:'Patent',fields:[['title','Patent title','text',1,1],['number','Patent number','text'],['issuedAt','Issued on','text']]}
};
const BASICS=[['firstName','First name','text',1],['lastName','Last name','text',1],['headline','Headline','text',1,1],['about','About you','textarea',0,1],
 ['city','City','text',1],['state','State','text'],['pincode','Pincode','pin',1],['country','Country','text',1],['linkedinUrl','LinkedIn profile','url'],
 ['openToWork','Open to new jobs','check'],['hiring','I’m hiring','check']];

/* ---------- state ---------- */
const KEY=isDemo?'tec-onboard-'+demoRank:'tec-onboard',PKEY='tec-profile-'+(isDemo?demoRank:'me');
const st=store.get(KEY)||{};
if(isDemo){st.paid=true;if(!st.rank)st.rank=demoRank}
const save=()=>store.set(KEY,st);
/* member ID: 9 letters and numbers, made once at first log in.
   Letters and numbers that look alike (0/O, 1/I) are left out. On the real site the
   server should make the ID and check it isn't already used. */
const MID=memberId(isDemo?demoRank:'me');
let view=0,filled=false;
let raw={},rows={},skills=[],rank=4,years=0;

/* ---------- helpers ---------- */
const toMonth=d=>d&&d.year?d.year+'-'+String(Math.max(0,MONTHS.indexOf(d.month||'Jan'))+1).padStart(2,'0'):'';
const fromMonth=v=>{if(!v)return null;const[y,m]=v.split('-').map(Number);return{month:MONTHS[m-1],year:y,text:MONTHS[m-1]+' '+y}};
const isPresent=d=>/present/i.test((d&&d.text)||'');
const counts=e=>['Full-time','Contract','Self-employed'].includes(e.employmentType);
/* total full-time work in years; overlapping jobs counted once */
const workYears=list=>{const iv=list.filter(e=>counts(e)&&e.startDate).map(e=>{const s=new Date(e.startDate+'-01');const en=e.current||!e.endDate?new Date():new Date(e.endDate+'-01');return[+s,Math.max(+s,Math.min(+en,Date.now()))]}).sort((a,b)=>a[0]-b[0]);
  let tot=0,cs=null,ce=null;iv.forEach(([s,e])=>{if(cs===null){cs=s;ce=e}else if(s<=ce){ce=Math.max(ce,e)}else{tot+=ce-cs;cs=s;ce=e}});if(cs!==null)tot+=ce-cs;return tot/(365.25*864e5)};
const rankFor=y=>isDemo&&demoRank===1?1:y<1?4:y<5?3:2;

/* ---------- rendering ---------- */
const fieldHtml=(sec,i,f,val)=>{const[k,l,kind,req,wide,opts]=f;const id=sec+'-'+i+'-'+k;const r=req?' <span class="req" aria-hidden="true">*</span>':'';
  if(kind==='check')return '<div class="f'+(wide?' w':'')+'"><label class="chk"><input type="checkbox" id="'+id+'" data-k="'+k+'"'+(val?' checked':'')+'>'+l+'</label></div>';
  let input;const rq=req?' aria-required="true"':'';
  if(kind==='textarea')input='<textarea id="'+id+'" data-k="'+k+'"'+rq+'>'+esc(val)+'</textarea>';
  else if(kind==='select'){const v=val||'';input='<select id="'+id+'" data-k="'+k+'"'+rq+'>'+(v&&!opts.includes(v)?'<option selected>'+esc(v)+'</option>':'')+opts.map(o=>'<option value="'+esc(o)+'"'+(o===v?' selected':'')+'>'+(o||'Choose…')+'</option>').join('')+'</select>'}
  else if(kind==='pin')input='<input id="'+id+'" data-k="'+k+'"'+rq+' type="text" inputmode="numeric" autocomplete="postal-code" maxlength="10" placeholder="6 digits, e.g. 400080" value="'+esc(val)+'">';
  else input='<input id="'+id+'" data-k="'+k+'"'+rq+' type="'+(kind==='month'?'month':kind==='url'?'url':'text')+'" value="'+esc(kind==='list'?(val||[]).join(', '):val)+'">';
  return '<div class="f'+(wide?' w':'')+'"><label for="'+id+'">'+l+r+'</label>'+input+'<p class="err"></p></div>'};
const rowHtml=(sec,i,v)=>{const S=SECT[sec];const tag=sec==='experience'?'<span class="counted"></span>':'';
  return '<div class="row" data-sec="'+sec+'" data-i="'+i+'"><div class="rh"><b>'+S.label+' '+(i+1)+tag+'</b><button type="button" class="rm" data-rm="'+sec+'">Remove</button></div><div class="fgrid">'+S.fields.map(f=>fieldHtml(sec,i,f,v[f[0]])).join('')+'</div></div>'};
const drawSection=sec=>{const L=document.querySelector('[data-list="'+sec+'"]');L.innerHTML=rows[sec].map((v,i)=>rowHtml(sec,i,v)).join('')||'<p class="yrs">Nothing added yet.</p>';
  document.querySelector('[data-c="'+sec+'"]').textContent=rows[sec].length;
  if(sec==='experience')rows.experience.forEach((v,i)=>{const e=$('experience-'+i+'-endDate');if(e)e.disabled=!!v.current})};
const drawSkills=()=>{$('skillChips').innerHTML=skills.map((s,i)=>'<span>'+esc(s.name)+(s.endorsements?' <small>· '+esc(String(s.endorsements).replace(/ endorsements?/,''))+' <svg class="i" aria-hidden="true"><use href="assets/icons.svg#thumb"/></svg></small>':'')+'<button type="button" data-rs="'+i+'" aria-label="Remove '+esc(s.name)+'">×</button></span>').join('')||'<p class="yrs">No skills yet. Add a few below.</p>';
  document.querySelector('[data-c="skills"]').textContent=skills.length};
const readRow=el=>{const o={};el.querySelectorAll('[data-k]').forEach(x=>{const k=x.dataset.k;o[k]=x.type==='checkbox'?x.checked:k==='skills'?x.value.split(',').map(s=>s.trim()).filter(Boolean):x.value.trim()});return o};
const sync=sec=>{rows[sec]=[...document.querySelectorAll('[data-list="'+sec+'"] .row')].map(readRow)};
const updRank=()=>{sync('experience');years=workYears(rows.experience);rank=rankFor(years);
  const rk=$('pRank');rk.style.background=COL[rank];rk.querySelector('b').textContent='Rank '+rank;rk.querySelectorAll('small')[1].textContent=WHO[rank];
  $('pYrs').textContent=years>0?years.toFixed(1)+' yrs full-time':'No full-time work yet';
  document.querySelectorAll('[data-list="experience"] .row').forEach((r,i)=>{const t=r.querySelector('.counted');const c=counts(rows.experience[i]);t.className='counted '+(c?'y':'n');t.textContent=c?'counts for rank':'not counted'})};
const updHead=()=>{const fn=$('b-0-firstName').value.trim(),ln=$('b-0-lastName').value.trim();$('pName').textContent=(fn+' '+ln).trim()||'Your name';
  $('pHead').textContent=$('b-0-headline').value.trim()||'Your headline';
  if(!raw.photo)$('pPhoto').textContent=((fn[0]||'?')+(ln[0]||'')).toUpperCase()};

/* map an API profile to the form */
const fill=(p,url,mode)=>{
  raw=p||{};const L=p.location||{},pr=L.parsed||{};
  const parts=(L.linkedinText||'').split(',').map(s=>s.trim()).filter(Boolean);
  $('basics').innerHTML=BASICS.map(f=>fieldHtml('b',0,f,{firstName:p.firstName,lastName:p.lastName,headline:p.headline,about:p.about,
    city:pr.city||parts[0]||'',state:pr.state||(parts.length>2?parts[1]:''),pincode:pr.postalCode||pr.zip||'',country:pr.country||(parts.length>1?parts[parts.length-1]:''),
    linkedinUrl:p.linkedinUrl||(url?(/^http/.test(url)?url:'https://'+url):''),openToWork:!!p.openToWork,hiring:!!p.hiring}[f[0]])).join('');
  rows.experience=(p.experience||[]).map(e=>({position:e.position||'',companyName:e.companyName||'',employmentType:e.employmentType||'',workplaceType:e.workplaceType||'',startDate:toMonth(e.startDate),endDate:isPresent(e.endDate)?'':toMonth(e.endDate),current:isPresent(e.endDate),location:e.location||'',description:e.description||'',skills:e.skills||[]}));
  rows.education=(p.education||[]).map(e=>({schoolName:e.schoolName||'',degree:e.degree||'',fieldOfStudy:e.fieldOfStudy||'',startDate:toMonth(e.startDate),endDate:toMonth(e.endDate)}));
  ['certifications','languages','projects','honorsAndAwards','courses','publications','volunteering','patents'].forEach(k=>rows[k]=(p[k]||[]).map(x=>({...x})));
  if(!rows.experience.length&&(mode==='manual'||mode==='error'))rows.experience=[{employmentType:'Full-time'}];
  if(!rows.education.length)rows.education=[{}];
  Object.keys(SECT).forEach(drawSection);
  document.querySelectorAll('details.grp').forEach(d=>{const c=d.querySelector('.cnt');if(c&&!['experience','education','skills'].includes(c.dataset.c))d.open=rows[c.dataset.c].length>0});
  skills=(p.skills||[]).map(s=>({name:s.name,endorsements:s.endorsements||''}));drawSkills();
  $('topSkills').value=p.topSkills||'';
  $('pPhoto').innerHTML='';if(p.photo){const im=new Image();im.alt='';im.onerror=()=>{raw.photo='';updHead()};im.src=p.photo;$('pPhoto').appendChild(im)}
  const stats=[];if(p.connectionsCount)stats.push((p.connectionsCount>=500?'500+':p.connectionsCount)+' connections');if(p.followerCount)stats.push(p.followerCount.toLocaleString('en-IN')+' followers');
  if(p.verified)stats.push('✓ Verified');if(p.premium)stats.push('Premium');if(p.registeredAt)stats.push('On LinkedIn since '+new Date(p.registeredAt).getFullYear());
  $('pStats').innerHTML=stats.map(s=>'<span>'+esc(s)+'</span>').join('');
  let banner;
  if(mode==='error')banner='<div class="banner warn"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#alert"/></svg> <span>Something went wrong. We couldn’t read your LinkedIn profile (it may be private, or the link may be wrong). Please fill in your details below yourself.</span></div>';
  else if(mode==='manual')banner='<div class="banner info"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#edit"/></svg> <span>Fill in your details below. Fields marked <span class="req">*</span> are needed.</span></div>';
  else if(mode==='edit')banner='<div class="banner info"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#edit"/></svg> <span>These are your saved details. Change anything you like, then approve again.</span></div>';
  else{const miss=[['firstName','first name'],['lastName','last name'],['headline','headline']].filter(([k])=>!p[k]).map(x=>x[1]);
    if(!pr.city&&!L.linkedinText)miss.push('location');if(!(p.experience||[]).length)miss.push('work experience');if(!(p.education||[]).length)miss.push('education');
    banner=miss.length?'<div class="banner warn"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#alert"/></svg> <span>Some details were missing on LinkedIn ('+miss.join(', ')+'). Please fill them in below.</span></div>':'<div class="banner info"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#checkc"/></svg> <span>We filled this in from your LinkedIn. Check everything and fix anything that’s wrong.</span></div>'}
  $('banner').innerHTML=banner;
  updHead();updRank();
  $('ok').checked=false;$('e-ok').textContent='';
  $('demoNote').textContent=PROFILE_API?'Your rank is a suggestion from your years of full-time work. Our team checks it before your welcome call.'
   :mode==='edit'?'Sample website: your details are saved only in this browser.':mode==='api'?'Sample website: these are sample details, not read from the link you entered. Tip: a link ending in /in/error shows what happens when a profile can’t be read.'+(rank===1?' Rank 1 is given by our team to industry experts and consultants.':'')
   :'Sample website: nothing you enter here is sent anywhere.';
  const R=$('res');R.style.display='block';R.classList.remove('pop');void R.offsetWidth;R.classList.add('pop');filled=true;
  if(mode!=='edit')R.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};

const mark=(el,msg)=>{const f=el.closest('.f');f.classList.add('bad');const er=f.querySelector('.err');if(er)er.textContent=msg;return el};
/* ---------- step 2: photo and rank ---------- */
let saved=null,counted=[],photo='';
const fmtM=v=>{const d=fromMonth(v);return d?d.text:''};
const liPhoto=()=>raw.linkedinPhoto||(raw.photo&&!/^data:/.test(raw.photo)?raw.photo:'');
const drawPhoto=()=>{const p=$('ppPrev');p.classList.toggle('has',!!photo);p.innerHTML=photo?'<img alt="Your photo" src="'+photo+'">':'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#user"/></svg>';
  $('ppDel').hidden=!photo;$('ppLi').hidden=!liPhoto()||photo===liPhoto()};
const drawStep2=()=>{if(!saved){saved=store.get('tec-profile-'+(isDemo?demoRank:'me'))||{rank:st.rank,years:0}}
  if(!counted.length&&saved.profile)counted=(saved.profile.experience||[]).filter(x=>counts(x)&&x.startDate).map(x=>x.position+' · '+x.companyName+' ('+x.startDate.text+' – '+(x.endDate&&x.endDate.text==='Present'?'now':(x.endDate&&x.endDate.text)||'')+')');
  if(!photo&&saved.photo)photo=saved.photo;
  const r=st.rank,y=saved.years||0;
  const B=$('rkBig');B.style.background=COL[r];B.querySelector('b').textContent='Rank '+r;B.querySelector('span').textContent=WHO[r];
  $('rkWhy').textContent=r===1&&isDemo?'You’re an industry expert, so our team placed you in Rank 1.':y>0?'You have '+y.toFixed(1)+' years of full-time work, from these jobs:':'You don’t have full-time work yet, so you start in Rank 4. You move up after a year of full-time work.';
  $('rkJobs').innerHTML=counted.map(j=>'<li>'+esc(j)+'</li>').join('');
  $('clRank').innerHTML='<option value="">Choose…</option>'+[1,2,3,4].filter(k=>k!==r).map(k=>'<option value="'+k+'">Rank '+k+' · '+WHO[k]+'</option>').join('');
  drawPhoto();drawPrefs()};
let cv=null;
const drawCv=()=>{$('pfCvName').hidden=!cv;$('pfCvDel').hidden=!cv;if(cv)$('pfCvName').textContent=cv.name+' · '+(cv.size<1048576?Math.max(1,Math.round(cv.size/1024))+' KB':(cv.size/1048576).toFixed(1)+' MB')};
const CODES=[['+91','🇮🇳 India'],['+971','🇦🇪 UAE'],['+966','🇸🇦 Saudi Arabia'],['+974','🇶🇦 Qatar'],['+968','🇴🇲 Oman'],['+965','🇰🇼 Kuwait'],['+973','🇧🇭 Bahrain'],['+1','🇺🇸 USA / Canada'],['+44','🇬🇧 UK'],['+61','🇦🇺 Australia'],['+65','🇸🇬 Singapore'],['+49','🇩🇪 Germany'],['+64','🇳🇿 New Zealand']];
$('pfCc').innerHTML=CODES.map(c=>'<option value="'+c[0]+'">'+c[1].split(' ')[0]+' '+c[0]+'</option>').join('');$('pfCc').value='+91';
const drawPrefs=()=>{const p=saved.prefs||{};const login=store.get('tec-login-id')||'';
  $('pfLoc').value=p.locations||saved.profile&&saved.profile.location&&saved.profile.location.parsed&&saved.profile.location.parsed.city||'';
  $('pfRole').value=p.role||'';$('pfCtc').value=p.currentCtcLpa??'';$('pfExp').value=p.expectedCtcLpa??'';
  $('pfYrs').value=p.totalYears??(+(saved.years||0)).toFixed(1);
  $('pfYrsHint').textContent='Full-time work from your profile: '+(saved.years?(+saved.years).toFixed(1)+' years':'none yet')+'. Your rank uses full-time work only.';
  $('pfMail').value=p.email||((exGet()||{}).email)||(/@/.test(login)?login:'');
  let wa=p.whatsapp||(/@/.test(login)?'':String(login));wa=wa.replace(/[\s-]/g,'');let cc='+91';
  const hit=CODES.map(c=>c[0]).sort((a,b)=>b.length-a.length).find(c=>wa.startsWith(c));if(hit){cc=hit;wa=wa.slice(hit.length)}else wa=wa.replace(/^0(?=\d{10}$)/,'');
  $('pfCc').value=cc;$('pfWa').value=wa;
  cv=p.resume||null;drawCv()};
$('pfCv').addEventListener('change',e=>{const f=e.target.files[0];$('e-cv').textContent='';const box=$('e-cv').closest('.f');box.classList.remove('bad');if(!f)return;
  if(!/\.(pdf|docx?)$/i.test(f.name)){$('e-cv').textContent='Please choose a PDF or Word file.';box.classList.add('bad');return}
  if(f.size>5*1024*1024){$('e-cv').textContent='That file is over 5 MB. Please choose a smaller one.';box.classList.add('bad');return}
  cv={name:f.name,size:f.size,type:f.type||'',addedAt:new Date().toISOString()};drawCv();e.target.value=''});
$('pfCvDel').addEventListener('click',()=>{cv=null;drawCv()});
$('prefs').addEventListener('input',e=>{const f=e.target.closest('.f');if(f&&f.classList.contains('bad')){f.classList.remove('bad');f.querySelector('.err').textContent=''}
  if(!$('prefs').querySelector('.f.bad')&&photo)$('e-rk').textContent=''});
const num=v=>v.replace(/,/g,'').trim();
const checkPrefs=()=>{const P=$('prefs');P.querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''});
  const bad=[];const need=(id,msg)=>{if(!$(id).value.trim())bad.push(mark($(id),msg||'Please fill this in'))};
  need('pfLoc');need('pfRole');need('pfExp');need('pfYrs');need('pfMail');need('pfWa');
  const money=id=>{const v=num($(id).value);if(v&&!(/^\d{1,3}(\.\d{1,2})?$/.test(v)&&+v<=500))bad.push(mark($(id),'Enter lakhs a year as a number, like 6.5'))};money('pfCtc');money('pfExp');
  const y=num($('pfYrs').value);if(y&&!(/^\d{1,2}(\.\d)?$/.test(y)&&+y<=60))bad.push(mark($('pfYrs'),'Enter years as a number, like 3.5'));
  const m=$('pfMail').value.trim();if(m&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m))bad.push(mark($('pfMail'),'Enter a valid email'));
  const cc=$('pfCc').value,w=$('pfWa').value.replace(/[\s()-]/g,'').replace(cc==='+91'?/^(\+?91|0)(?=\d{10}$)/:/^0+/,'');
  if($('pfWa').value.trim()&&(cc==='+91'?!/^[6-9]\d{9}$/.test(w):!/^\d{6,14}$/.test(w)))bad.push(mark($('pfWa'),cc==='+91'?'Enter a 10-digit mobile number':'Enter the number without the country code'));
  return{bad,prefs:{locations:$('pfLoc').value.trim(),role:$('pfRole').value.trim(),currentCtcLpa:num($('pfCtc').value)===''?null:+num($('pfCtc').value),expectedCtcLpa:+num($('pfExp').value),totalYears:+y,email:m,whatsapp:cc+w,resume:cv}}};
$('ppFile').addEventListener('change',e=>{const f=e.target.files[0];$('e-photo').textContent='';if(!f)return;
  if(!/^image\/(png|jpeg|webp)$/.test(f.type)){$('e-photo').textContent='Please choose a JPG or PNG photo.';return}
  if(f.size>5*1024*1024){$('e-photo').textContent='That photo is over 5 MB. Please choose a smaller one.';return}
  const img=new Image();const url=URL.createObjectURL(f);
  img.onload=()=>{const S=360,c=document.createElement('canvas');c.width=c.height=S;const k=Math.min(img.width,img.height);
    c.getContext('2d').drawImage(img,(img.width-k)/2,(img.height-k)/2,k,k,0,0,S,S);photo=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(url);drawPhoto()};
  img.onerror=()=>{$('e-photo').textContent='We couldn’t open that photo. Try another one.';URL.revokeObjectURL(url)};img.src=url;e.target.value=''});
$('ppLi').addEventListener('click',()=>{photo=liPhoto();$('e-photo').textContent='';drawPhoto()});
$('ppDel').addEventListener('click',()=>{photo='';drawPhoto()});
const finish2=claim=>{const{bad,prefs}=checkPrefs();
  if(!photo){$('e-photo').textContent='Add your photo first.'}
  if(!photo||bad.length){const t=!photo?$('ppPrev'):bad[0];t.scrollIntoView({block:'center'});if(t.focus)t.focus({preventScroll:true});
    $('e-rk').textContent=(!photo?'Add your photo. ':'')+(bad.length?bad.length+(bad.length>1?' career preference fields need':' career preference field needs')+' attention (marked in red).':'');return false}
  $('e-rk').textContent='';
  saved.photo=photo;saved.prefs=prefs;if(saved.profile)saved.profile.photo=photo;
  if(claim){saved.claim=claim;st.claim=claim}else{delete saved.claim;delete st.claim}
  store.set(PKEY,saved);st.rankDone=true;save();
  /* editing from the dashboard: once the profile is 100% complete, go back to the dashboard home */
  if(qs.has('step')&&profilePct(isDemo?String(demoRank):'me')===100){location.href=dashFor(isDemo?String(demoRank):'me');return true}
  go(3);return true};
$('rkOk').addEventListener('click',()=>{$('e-rk').textContent='';finish2(null)});
$('rkNo').addEventListener('click',()=>{$('claim').hidden=false;$('rkActs').hidden=true;$('clRank').focus()});
$('clCancel').addEventListener('click',()=>{$('claim').hidden=true;$('rkActs').hidden=false});
$('claim').addEventListener('submit',e=>{e.preventDefault();
  $('claim').querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');f.querySelector('.err').textContent=''});
  const bad=[];if(!$('clRank').value)bad.push(mark($('clRank'),'Choose a rank'));
  if($('clWhy').value.trim().length<15)bad.push(mark($('clWhy'),'Tell us a little more (a sentence or two)'));
  const pr=$('clProof').value.trim();if(pr&&!/^https?:\/\/\S+\.\S+/.test(pr))bad.push(mark($('clProof'),'Paste a full link starting with https://'));
  if(bad.length){bad[0].focus();return}
  finish2({rank:+$('clRank').value,reason:$('clWhy').value.trim(),proof:pr,at:new Date().toISOString(),status:'under review'})});
$('claim').addEventListener('input',e=>{const f=e.target.closest('.f');if(f){f.classList.remove('bad');f.querySelector('.err').textContent=''}});
$('backEdit').addEventListener('click',()=>go(1));

/* ---------- stepper ---------- */
const can=k=>k===0||(k===1&&st.paid)||(k===2&&st.approved)||(k===3&&st.rankDone);
const payCalc=()=>{if(!st.ref){const pk=pickGet();if(pk&&pk.ref&&validRef(pk.ref)&&pk.ref!==refCode(isDemo?String(demoRank):'me')){st.ref=pk.ref;save()}}
  const pk=pickGet()||{};let plan=pk.plan||'member';const rk=isDemo?demoRank:(quizRankGet()||0);if(plan==='mentor'&&!mentorOk(rk))plan='member';return{plan,rk,pp:planPrice(plan,rk,st.ref?1:0)}};
const first=()=>!st.paid?0:!st.approved?1:!st.rankDone?2:3;
const go=k=>{if(!can(k))return;view=k;draw();const c=$('c'+k);c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
const draw=()=>{
  const s0=$('s0'),s1=$('s1'),s2=$('s2'),s3=$('s3');[s0,s1,s2,s3].forEach((x,k)=>{x.className='st';x.disabled=!can(k);x.removeAttribute('aria-current')});
  [[s0,'1'],[s1,'2'],[s2,'3']].forEach(([x,n])=>x.querySelector('.n').textContent=n);$('s1t').textContent='From your LinkedIn';$('s2t').textContent='Check your rank';
  s0.classList.add(st.paid?'ok':'now');if(st.paid){s0.querySelector('.n').textContent='✓';$('s0t').textContent='Paid'}
  if(st.paid){s1.classList.add(st.approved?'ok':'now');if(st.approved){s1.querySelector('.n').textContent='✓';$('s1t').textContent='Approved'}}
  if(st.approved){s2.classList.add(st.rankDone?'ok':'now');if(st.rankDone){s2.querySelector('.n').textContent='✓';$('s2t').textContent=st.claim?'Claim sent':'Approved'}}
  if(st.rankDone)s3.classList.add(view===3?'ok':'now');
  const H=$('s'+view);H.classList.add('here');H.setAttribute('aria-current','step');if(!H.classList.contains('ok'))H.classList.add('now');
  $('c0body').innerHTML=st.paid
   ?'<div class="paid"><span class="tick">✓</span><div><p><b>Payment done</b></p><p class="mute" style="font-size:14px">'+rupee(st.paidAmt||planPrice('member',isDemo?demoRank:0,0).total)+' paid'+(st.ref?' (referral code '+esc(st.ref)+')':'')+' · '+PLANS[st.plan||'member'].name+' plan for 1 year · receipt TEC-'+MID+(isDemo?' · sample member':'')+'</p></div><button type="button" class="btn b sm" data-go="'+first()+'" style="margin-left:auto">'+(first()===3?'Back to finish →':'Continue to step '+(first()+1)+' →')+'</button></div>'
   :(()=>{const c=payCalc(),pp=c.pp,pl=PLANS[c.plan].name;
     const row=(x,y,g)=>'<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1.5px solid #E3DCCD"><span>'+x+'</span><b'+(g?' style="color:#0E8A55"':'')+'>'+y+'</b></div>';
     return '<p class="mute">Pay for your yearly plan to unlock your profile and dashboard.</p><div style="margin-top:14px;border:2.5px solid #16181F;border-radius:16px;padding:14px 16px;background:#fff"><p style="font-weight:700;margin-bottom:6px">'+pl+' plan · 1 year <a href="plans.html" style="font-weight:400;font-size:14px;color:var(--blue)">Change plan</a></p>'
       +row('Plan price',rupee(pp.base))+(c.rk?row('Rank '+c.rk+' discount','−'+rupee(pp.rank),1):row('Rank discount','<a href="plans.html" style="color:var(--blue)">Pick your rank</a>'))+(st.ref?row('Friend’s code','−'+rupee(pp.ref),1):'')
       +'<p class="amt" style="margin:10px 0">'+rupee(pp.total)+' <span style="font:600 16px var(--f)">today</span></p><button type="button" class="btn b" id="payBtn">Pay '+rupee(pp.total)+' →</button>'+(c.plan==='mentor'?'<p class="mute" style="font-size:14px;margin-top:8px">Our team approves your mentor badge after you pay.</p>':'')+'<p class="mute" style="font-size:14px;margin-top:8px">We confirm your rank from LinkedIn in the next step. If it is different, we refund or collect the difference.</p></div>'
     +'<div class="refbox">'+(st.ref?'<p><b>Referral code '+esc(st.ref)+' applied.</b> You save '+rupee(CLUB.REF_DISCOUNT)+' and your friend gets '+rupee(CLUB.REF_REWARD)+' in their wallet. <button type="button" class="lnk" id="refRm">Remove</button></p>'
       :'<label for="refIn">Have a friend’s referral code? <span class="opt">(optional)</span></label><div class="refrow"><input id="refIn" maxlength="9" autocomplete="off" placeholder="For example TEC4K7P2Q" value="'+esc(incomingRef())+'"><button type="button" class="btn sm" id="refApply">Apply</button></div><p class="err" id="refErr"></p>')+'</div>'})();
  [0,1,2,3].forEach(k=>$('c'+k).style.display=view===k?'block':'none');
  if(view===1&&st.approved&&!filled){const sv=store.get(PKEY);if(sv&&sv.profile){saved=sv;fill(JSON.parse(JSON.stringify(sv.profile)),'','edit')}}
  if(view===2){saved=saved||store.get(PKEY);drawStep2()}
  drawMe();
  if(st.rankDone)drawLi();
  if(st.rankDone){$('dS').textContent=st.claim?'Your claim for Rank '+st.claim.rank+' is with our team. We’ll message you within 2 working days. Until then you’re in Rank '+st.rank+' · '+WHO[st.rank]+'.':'Your profile and rank are approved. You’re in Rank '+st.rank+' · '+WHO[st.rank]+'.';
    $('toDash').href='onboarding.html?rank='+st.rank+(isDemo?'':'&me=1')}
};
/* ---------- last step: LinkedIn volunteer experience ---------- */
const ROLE={1:'Industry Expert & Mentor (Rank 1)',2:'Senior Mentor (Rank 2)',3:'Mentor (Rank 3)',4:'Member (Rank 4)'};
const DOES={
 1:['Guide senior engineers (Rank 2) on leadership and career growth','Run masterclasses and talks for club members','Help verified engineers find the right roles'],
 2:['Learn from industry experts (Rank 1) on leadership and management','Mentor and train engineers with 1 to 4 years of experience (Rank 3)','Share job openings and referrals with members'],
 3:['Learn from senior engineers (Rank 2) through guidance and referrals','Teach skill sessions and give 1-to-1 guidance to students and freshers (Rank 4)','Prepare for certifications with study groups'],
 4:['Get career guidance from working engineers (Rank 3)','Practise interviews and get CV feedback from members','Join meetups and learning sessions with engineers across Mumbai and Thane']};
const liText=()=>{const sv=saved||store.get(PKEY)||{};const r=st.rank||4;const now=new Date();
  const area=(sv.prefs&&sv.prefs.role)||(sv.profile&&sv.profile.headline||'').split('|')[0].trim();
  const desc='Member of Top Engineers Club, a verified community of engineers started by Nanda’s Engineering Classes (Mumbai). Members learn from engineers one rank above them and help those one rank below.\n\nAs a '+ROLE[r]+', I:\n'+DOES[r].map(x=>'• '+x).join('\n')+(area?'\n\nFocus: '+area+'.':'');
  return[['Organization','Top Engineers Club'],['Role',ROLE[r]],['Cause','Education'],['Currently volunteering','Yes, tick the box'],['Start date',MONTHS[now.getMonth()]+' '+now.getFullYear()],['Description',desc]]};
const drawLi=()=>{const t=liText();
  $('cps').innerHTML=t.map((x,i)=>'<div class="cp"><div class="tx"><p class="k">'+x[0]+'</p><p class="v'+(x[0]==='Description'?' long':'')+'">'+esc(x[1])+'</p></div>'+(i===3?'':'<button type="button" data-cp="'+i+'" aria-label="Copy '+x[0]+'">Copy</button>')+'</div>').join('');
  const sv=saved||store.get(PKEY)||{};const u=sv.profile&&sv.profile.linkedinUrl;$('liOpen').href=u&&/linkedin\.com\/in\//.test(u)?(/^http/.test(u)?u:'https://'+u):'https://www.linkedin.com/in/me/';};
const copy=async(txt,btn)=>{let ok=false;try{await navigator.clipboard.writeText(txt);ok=true}catch(e){
  const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy')}catch(x){}ta.remove()}
  if(btn){const o=btn.textContent;btn.textContent=ok?'Copied ✓':'Select it';btn.classList.toggle('ok',ok);setTimeout(()=>{btn.textContent=o;btn.classList.remove('ok')},1800)}
  if(!ok)$('liMsg').textContent='Your browser blocked copying. Press and hold the text to select and copy it.'};
$('cps').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b)copy(liText()[+b.dataset.cp][1],b)});
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;
  document.querySelectorAll('.tabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));
  document.querySelectorAll('.hsteps').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab)});
if(/iPhone|Android/i.test(navigator.userAgent)===false){document.querySelector('[data-tab="web"]').click()}

/* header avatar menu: edit details any time */
const drawMe=()=>{const sv=saved||store.get(PKEY)||{};const pic=photo||sv.photo;const nm=sv.name||(isDemo?DEMO_NAMES[demoRank]:'');
  $('avImg').innerHTML=pic?'<img alt="" src="'+esc(pic)+'">':esc(nm?(nm[0]+((sv.last||'')[0]||'')).toUpperCase():'');if(!pic&&!nm)$('avImg').innerHTML='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#user"/></svg>';
  $('avBtn').style.background=COL[st.rank||4];
  $('avWho').innerHTML='<b>'+esc(nm?nm+' '+(sv.last||''):'My account')+'</b>'+'ID '+MID+(st.rank&&st.approved?' · Rank '+st.rank:'')+'<br>Edit your details any time';
  $('avMenu').querySelectorAll('[data-go]').forEach(b=>b.disabled=!can(+b.dataset.go));
  const d=$('mDash');d.hidden=!st.rankDone;d.href='onboarding.html?rank='+st.rank+(isDemo?'':'&me=1')};
const menu=$('avMenu'),mb=$('avBtn');
const setMenu=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',o)};
mb.addEventListener('click',e=>{e.stopPropagation();setMenu(menu.hidden)});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#avMenu'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}});
$('mOut').addEventListener('click',()=>{if(!isDemo)signOut();location.href='login.html'});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&!g.disabled){setMenu(false);go(+g.dataset.go)}});

$('mid').textContent=MID;
$('midCopy').addEventListener('click',e=>copy(MID,e.currentTarget));
if(isDemo)$('hello').textContent='Hi '+DEMO_NAMES[demoRank]+', let’s set up your membership';
/* profile completion: the same 11 checks as the dashboard */



const ACCT0=isDemo?String(demoRank):'me';
/* a fully set-up member with a 100% profile goes straight to the dashboard, unless they opened a step to edit it */
if(!qs.has('step')&&setupDone(ACCT0)&&profilePct(ACCT0)===100){location.replace(dashFor(ACCT0))}
{const want=+qs.get('step');view=qs.has('step')&&can(want)?want:first();if(qs.has('step')){$('hello').textContent='Your details';$('helloTag').textContent='Your profile'}}
if(st.approved)saved=store.get(PKEY);
draw();

/* step 0 */
const pay=$('pay');
document.addEventListener('click',e=>{const id=e.target.id;
  if(id==='payBtn'){$('payT').textContent='Pay '+rupee(payCalc().pp.total);try{pay.showModal()}catch(x){pay.setAttribute('open','')}}
  if(id==='refApply'){const c=$('refIn').value.trim().toUpperCase();
    if(!validRef(c)){$('refErr').textContent='A referral code looks like TEC followed by 6 letters and numbers.';return}
    if(c===refCode(isDemo?String(demoRank):'me')){$('refErr').textContent='That’s your own code. Ask your friend for theirs.';return}
    st.ref=c;save();draw()}
  if(id==='refRm'){delete st.ref;const pk=pickGet();if(pk&&pk.ref){pk.ref='';pickSet(pk)}save();draw()}});
$('payX').addEventListener('click',()=>pay.close());
$('payOk').addEventListener('click',()=>{const c=payCalc();st.paid=true;st.plan=c.plan;st.paidAmt=c.pp.total;st.paidRank=c.rk;st.paidOn=new Date().toISOString().slice(0,10);save();pay.close();go(1);$('li').focus()});

/* step 1: fetch */
const LI=/^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]{2,100}\/?(\?.*)?$/i;
const fetchProfile=async url=>{
  if(PROFILE_API){const r=await fetch(PROFILE_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url})});
    if(!r.ok)throw new Error('api '+r.status);const j=await r.json();const p=Array.isArray(j)?j[0]:j;if(!p||(!p.firstName&&!p.publicIdentifier))throw new Error('empty');return p}
  await new Promise(r=>setTimeout(r,2400));
  if(/\/in\/(error|fail)/i.test(url))throw new Error('sample error');
  const res=await fetch('assets/sample-profiles.json');if(!res.ok)throw new Error('sample data '+res.status);return (await res.json())[isDemo?demoRank:3]};
const steps=[...$('load').children];
const runLoad=()=>{steps.forEach(s=>s.className='');let i=0;steps[0].classList.add('on');
  return setInterval(()=>{if(i<steps.length){steps[i].classList.add('done');i++;if(steps[i])steps[i].classList.add('on')}},800)};
$('lf').addEventListener('submit',async e=>{e.preventDefault();$('e-li').textContent='';
  const v=$('li').value.trim();
  if(!LI.test(v)){$('e-li').textContent='Paste a LinkedIn profile link, like https://www.linkedin.com/in/your-name';$('li').focus();return}
  $('go').disabled=true;$('li').readOnly=true;$('res').style.display='none';$('load').style.display='block';const t=runLoad();
  let p=null;try{p=await fetchProfile(v)}catch(err){p=null}
  clearInterval(t);steps.forEach(s=>s.className='on done');await new Promise(r=>setTimeout(r,300));$('load').style.display='none';
  $('go').disabled=false;$('li').readOnly=false;
  fill(p||{},v,p?'api':'error')});
$('manual').addEventListener('click',()=>{$('e-li').textContent='';fill({},'','manual')});
$('again').addEventListener('click',()=>{$('res').style.display='none';$('li').value='';window.scrollTo({top:$('c1').offsetTop-90});$('li').focus()});

/* step 1: editing */
const R=$('res');
R.addEventListener('input',e=>{const t=e.target;
  if(t.closest('[data-list="experience"]'))updRank();
  if(/^b-0-(firstName|lastName|headline)$/.test(t.id))updHead();
  const f=t.closest('.f');if(f&&f.classList.contains('bad')){f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''}});
R.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.k==='current'){const end=t.closest('.row').querySelector('[data-k="endDate"]');end.disabled=t.checked;if(t.checked)end.value='';updRank()}
  if(t.dataset.k==='employmentType'&&t.closest('[data-list="experience"]'))updRank()});
R.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),rm=e.target.closest('[data-rm]'),rs=e.target.closest('[data-rs]');
  if(a){const s=a.dataset.add;sync(s);rows[s].push(s==='experience'?{employmentType:'Full-time'}:{});drawSection(s);if(s==='experience')updRank();
    const last=document.querySelector('[data-list="'+s+'"] .row:last-child');if(last)last.querySelector('input,textarea').focus()}
  if(rm){const s=rm.dataset.rm;sync(s);rows[s].splice(+rm.closest('.row').dataset.i,1);drawSection(s);if(s==='experience')updRank()}
  if(rs){skills.splice(+rs.dataset.rs,1);drawSkills()}});
const addSkill=()=>{const v=$('newSkill').value.trim();if(!v)return;if(!skills.some(s=>s.name.toLowerCase()===v.toLowerCase()))skills.push({name:v,endorsements:''});$('newSkill').value='';drawSkills();$('newSkill').focus()};
$('addSkill').addEventListener('click',addSkill);
$('newSkill').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addSkill()}});

/* step 1: approve */
R.addEventListener('submit',e=>{e.preventDefault();
  R.querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''});
  const bad=[];
  BASICS.filter(f=>f[3]).forEach(f=>{const el=$('b-0-'+f[0]);if(!el.value.trim())bad.push(mark(el,'Please fill this in'))});
  const li=$('b-0-linkedinUrl');if(li.value.trim()&&!LI.test(li.value.trim()))bad.push(mark(li,'Use a linkedin.com/in/ link'));
  const pin=$('b-0-pincode'),pv=pin.value.replace(/\s/g,'');
  if(pv&&(/india/i.test($('b-0-country').value)||!$('b-0-country').value.trim())&&!/^[1-9][0-9]{5}$/.test(pv))bad.push(mark(pin,'Enter a 6-digit pincode'));
  else if(pv&&!/^[A-Za-z0-9-]{3,10}$/.test(pv))bad.push(mark(pin,'Check the pincode'));
  Object.keys(SECT).forEach(s=>{sync(s);document.querySelectorAll('[data-list="'+s+'"] .row').forEach(row=>{
    SECT[s].fields.filter(f=>f[3]).forEach(f=>{const el=row.querySelector('[data-k="'+f[0]+'"]');if(el&&!el.value.trim())bad.push(mark(el,'Please fill this in'))});
    if(s==='experience'){const sd=row.querySelector('[data-k="startDate"]'),ed=row.querySelector('[data-k="endDate"]'),cur=row.querySelector('[data-k="current"]');
      if(sd.value&&new Date(sd.value+'-01')>new Date())bad.push(mark(sd,'Can’t be in the future'));
      if(sd.value&&!cur.checked&&!ed.value)bad.push(mark(ed,'Add an end date, or tick “I work here now”'));
      if(ed.value&&sd.value&&ed.value<sd.value)bad.push(mark(ed,'Ends before it starts'))}})});
  const noEdu=!rows.education.length;
  if(bad.length||noEdu){const first=bad[0];if(first){first.closest('details').open=true;first.scrollIntoView({block:'center'});first.focus({preventScroll:true})}
    $('e-ok').textContent=(bad.length?bad.length+(bad.length>1?' fields need':' field needs')+' your attention (marked in red). ':'')+(noEdu?'Add at least one education entry.':'');return}
  if(!$('ok').checked){$('e-ok').textContent='Tick the box to confirm your details.';$('ok').focus();return}
  updRank();
  const b=k=>$('b-0-'+k).value.trim();
  /* the approved profile, in the same shape as the API output, plus the club's own fields */
  const profile={linkedinPhoto:liPhoto(),...['id','publicIdentifier','photo','premium','influencer','verified','registeredAt','connectionsCount','followerCount'].reduce((o,k)=>(raw[k]!==undefined&&(o[k]=raw[k]),o),{}),
    linkedinUrl:b('linkedinUrl'),firstName:b('firstName'),lastName:b('lastName'),headline:b('headline'),about:b('about'),
    openToWork:$('b-0-openToWork').checked,hiring:$('b-0-hiring').checked,
    location:{linkedinText:[b('city'),b('state'),b('country')].filter(Boolean).join(', '),parsed:{city:b('city'),state:b('state'),postalCode:b('pincode').replace(/\s/g,''),country:b('country')}},
    topSkills:$('topSkills').value.trim(),
    experience:rows.experience.map(x=>({position:x.position,companyName:x.companyName,employmentType:x.employmentType,workplaceType:x.workplaceType||null,location:x.location,description:x.description,skills:x.skills,startDate:fromMonth(x.startDate),endDate:x.current?{text:'Present'}:fromMonth(x.endDate)})),
    education:rows.education.map(x=>({schoolName:x.schoolName,degree:x.degree,fieldOfStudy:x.fieldOfStudy||null,startDate:fromMonth(x.startDate),endDate:fromMonth(x.endDate)})),
    skills:skills.map(s=>s.endorsements?{name:s.name,endorsements:s.endorsements}:{name:s.name}),
    certifications:rows.certifications,languages:rows.languages,projects:rows.projects,honorsAndAwards:rows.honorsAndAwards,courses:rows.courses,publications:rows.publications,volunteering:rows.volunteering,patents:rows.patents,
    club:{memberId:MID,rank,yearsFullTime:+years.toFixed(1),approvedAt:new Date().toISOString(),source:raw.firstName?'linkedin':'manual'}};
  const cur=rows.experience.find(x=>x.current)||rows.experience[0]||{};
  const old=saved||store.get(PKEY)||{};
  saved={...old,name:profile.firstName,last:profile.lastName,role:[cur.position,cur.companyName].filter(Boolean).join(' · '),years:+years.toFixed(1),rank,profile};
  if(old.photo)profile.photo=old.photo;
  store.set(PKEY,saved);
  counted=rows.experience.filter(x=>counts(x)&&x.startDate).map(x=>x.position+' · '+x.companyName+' ('+fmtM(x.startDate)+' – '+(x.current?'now':fmtM(x.endDate))+')');
  if(st.rankDone&&st.rank!==rank){st.rankDone=false;delete st.claim;delete saved.claim;store.set(PKEY,saved)}
  st.approved=true;st.rank=rank;save();
  go(2)});
$('ok').addEventListener('change',()=>{$('e-ok').textContent=''});
/* the LinkedIn link they connected right after login: fill it in so they only tap Submit */
{const l=liGet();if(l&&l.url&&!$('li').value){$('li').value=l.url;const h=document.createElement('p');h.className='hint';h.textContent='✓ This is the LinkedIn you connected when you logged in. Tap Submit, or paste a different link.';$('li').closest('form').appendChild(h)}}
}
