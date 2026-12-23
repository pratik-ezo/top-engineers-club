/* profile.html page script: the member's profile in 4 steps, 25% each
   (1 Basic details, 2 Fill from LinkedIn, 3 Job preferences, 4 Your rank).
   Saved in this browser as tec-profile-<account>, in the same shape the dashboard reads:
   {name,last,role,years,rank,photo,profile:{headline,about,experience,education,skills,location,linkedinUrl},prefs:{role,locations,ctc,expected,email,whatsapp,resume}}
   Completion rules live in site.js (profileSections), so every page counts the same way. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2800)};
const q=new URLSearchParams(location.search),isMe=!!q.get('me'),rk=+q.get('rank');
const ACCT=isMe||!(rk>=1&&rk<=4)?'me':String(rk),PKEY='tec-profile-'+ACCT;
const load=()=>{try{return JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){return{}}};
let pf=load();pf.profile=pf.profile||{};pf.prefs=pf.prefs||{};
const ex=ACCT==='me'?(exGet()||{}):{};
const store=()=>{try{localStorage.setItem(PKEY,JSON.stringify(pf));if(window.tecMenuRefresh)window.tecMenuRefresh();return true}catch(e){toast('Could not save: this browser’s storage is full. Try a smaller photo.');return false}};
const P=()=>pf.profile,PR=()=>pf.prefs;
const loc=()=>{P().location=P().location||{};P().location.parsed=P().location.parsed||{};return P().location.parsed};
const yr=new Date().getFullYear();
const RANKS={1:['Rank 1','Industry experts, 10+ years'],2:['Rank 2','Seniors, 5 to 9 years'],3:['Rank 3','Working engineers, 1 to 4 years'],4:['Rank 4','Students, freshers, interns']};
const suggest=y=>y===''||y==null||isNaN(+y)?0:+y>=10?1:+y>=5?2:+y>=1?3:4;

/* ---------- fill the forms from what we have ---------- */
const fill=()=>{const L=loc();
  $('fFirst').value=pf.name||ex.first||'';$('fLast').value=pf.last||ex.last||'';$('fGen').value=pf.gender||'';$('fHead').value=P().headline||'';
  $('fCity').value=L.city||'';$('fPin').value=L.postalCode||'';$('fMail').value=PR().email||ex.email||'';$('fPh').value=PR().whatsapp||ex.phone||'';
  $('fYrs').value=pf.years??'';$('fAbout').value=P().about||'';$('fLi').value=P().linkedinUrl||'';
  $('fRole').value=PR().role||'';$('fLocs').value=PR().locations||'';$('fCtc').value=PR().ctc||'';$('fExp').value=PR().expected||'';
  drawPhoto();drawWork();drawEdu();drawSkills();drawCv();drawRanks()};

/* ---------- progress: ring, 4 segments and each section's status ---------- */
const drawProg=()=>{const S=profileSections(ACCT),pct=S.filter(s=>s.done).length*25;
  $('ringT').textContent=pct+'%';$('ringArc').setAttribute('stroke-dasharray',(264*pct/100)+' 264');$('ringArc').style.opacity=pct?1:0;
  $('progH').textContent=pct===100?'Profile complete. Well done!':'Profile '+pct+'% complete';
  $('segs').innerHTML=S.map((s,i)=>'<li class="'+(s.done?'on':'')+'"><a href="#s-'+s.key+'"><i></i>'+(i+1)+'. '+esc(s.title)+(s.done?' ✓':'')+'</a></li>').join('');
  S.forEach(s=>{const d=$('s-'+s.key);d.classList.toggle('done',s.done);const st=d.querySelector('.st');
    st.textContent=s.done?'Done ✓':s.missing.length+' to add';st.title=s.done?'':'Still to add: '+s.missing.join(', ')});
  return S};
const openFirst=()=>{const S=drawProg(),h=location.hash.replace('#','');const target=h&&$(h)?h:(S.find(s=>!s.done)?'s-'+S.find(s=>!s.done).key:'');
  if(target){$(target).open=true}};

/* ---------- 1. basic details ---------- */
const drawPhoto=()=>{const pv=$('pv'),n=($('fFirst').value||pf.name||'E')[0].toUpperCase();
  if(pf.photo){pv.style.backgroundImage='url("'+pf.photo+'")';pv.textContent=''}else{pv.style.backgroundImage='';pv.textContent=n}
  $('phDel').hidden=!pf.photo};
$('phFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';$('e-photo').textContent='';if(!f)return;
  if(!/^image\/(png|jpeg|webp)$/.test(f.type)){$('e-photo').textContent='Please choose a JPG or PNG photo.';return}
  const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const s=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=320;
    c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,320,320);URL.revokeObjectURL(u);pf.photo=c.toDataURL('image/jpeg',.82);
    if(store()){drawPhoto();drawProg();toast('Photo saved.')}};
  img.onerror=()=>{$('e-photo').textContent='We couldn’t open that photo.';URL.revokeObjectURL(u)};img.src=u});
$('phDel').addEventListener('click',()=>{delete pf.photo;store();drawPhoto();drawProg();toast('Photo removed.')});

/* ---------- 2. work & education ---------- */
const drawWork=()=>{const W=P().experience||[];
  $('workL').innerHTML=W.map((w,i)=>'<div class="it"><div><b>'+esc(w.position)+'</b><span>'+esc(w.companyName)+' · '+esc((w.startDate||{}).year||'')+' to '+esc(w.endDate&&w.endDate.year?w.endDate.year:'now')+'</span></div><button type="button" class="x" data-rmw="'+i+'" aria-label="Remove '+esc(w.position)+'">×</button></div>').join('');
  $('workOpt').textContent=+$('fYrs').value===0&&$('fYrs').value!==''?'(not needed for students)':''};
const drawEdu=()=>{const E=P().education||[];
  $('eduL').innerHTML=E.map((e,i)=>'<div class="it"><div><b>'+esc([e.degree,e.fieldOfStudy].filter(Boolean).join(', '))+'</b><span>'+esc(e.schoolName)+(e.endDate&&e.endDate.year?' · '+esc(e.endDate.year):'')+'</span></div><button type="button" class="x" data-rme="'+i+'" aria-label="Remove '+esc(e.degree)+'">×</button></div>').join('')};
$('fYrs').addEventListener('input',()=>{drawWork();drawRanks()});
$('wAdd').addEventListener('click',()=>{const r=$('wRole').value.trim(),c=$('wCo').value.trim(),f=$('wFrom').value.trim(),t=$('wTo').value.trim();$('e-work').textContent='';
  if(!r||!c){$('e-work').textContent='Add the job title and company.';(r?$('wCo'):$('wRole')).focus();return}
  if(!/^(19|20)\d\d$/.test(f)||+f>yr){$('e-work').textContent='Add the year you started, like 2022.';$('wFrom').focus();return}
  if(t&&(!/^(19|20)\d\d$/.test(t)||+t<+f||+t>yr)){$('e-work').textContent='The end year looks wrong. Leave it empty if you still work there.';$('wTo').focus();return}
  P().experience=(P().experience||[]).concat([{position:r,companyName:c,startDate:{year:+f},endDate:t?{year:+t}:null}]);
  ['wRole','wCo','wFrom','wTo'].forEach(k=>$(k).value='');store();drawWork();drawProg();$('wRole').focus()});
$('eAdd').addEventListener('click',()=>{const d=$('eDeg').value.trim(),fl=$('eField').value.trim(),s=$('eSch').value.trim(),y=$('eYr').value.trim();$('e-edu').textContent='';
  if(!d||!s){$('e-edu').textContent='Add the degree and college.';(d?$('eSch'):$('eDeg')).focus();return}
  if(y&&!/^(19|20)\d\d$/.test(y)){$('e-edu').textContent='Add the year as 4 digits, like 2026.';$('eYr').focus();return}
  P().education=(P().education||[]).concat([{degree:d,fieldOfStudy:fl,schoolName:s,endDate:y?{year:+y}:null}]);
  ['eDeg','eField','eSch','eYr'].forEach(k=>$(k).value='');store();drawEdu();drawProg();$('eDeg').focus()});
document.addEventListener('click',e=>{const w=e.target.closest('[data-rmw]'),d=e.target.closest('[data-rme]'),s=e.target.closest('[data-rms]');
  if(w){P().experience.splice(+w.dataset.rmw,1);store();drawWork();drawProg()}
  if(d){P().education.splice(+d.dataset.rme,1);store();drawEdu();drawProg()}
  if(s){P().skills.splice(+s.dataset.rms,1);store();drawSkills();drawProg()}});

/* ---------- 3. skills & resume ---------- */
const drawSkills=()=>{const S=P().skills||[];$('skC').innerHTML=S.map((s,i)=>'<span class="chip">'+esc(s.name)+'<button type="button" data-rms="'+i+'" aria-label="Remove '+esc(s.name)+'">×</button></span>').join('')||'<span class="hint">No skills yet.</span>'};
const addSkill=()=>{const v=$('skIn').value.trim();$('e-sk').textContent='';if(!v)return;
  if((P().skills||[]).some(s=>s.name.toLowerCase()===v.toLowerCase())){$('e-sk').textContent='You already added that skill.';return}
  P().skills=(P().skills||[]).concat([{name:v}]);$('skIn').value='';store();drawSkills();drawProg();$('skIn').focus()};
$('skAdd').addEventListener('click',addSkill);
$('skIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addSkill()}});
const drawCv=()=>{const cv=PR().resume;$('cvName').textContent=cv?cv.name+' · '+Math.max(1,Math.round(cv.size/1024))+' KB':'PDF or Word, up to 5 MB';$('cvDel').hidden=!cv};
$('cvFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';$('e-cv').textContent='';if(!f)return;
  if(!/\.(pdf|docx?)$/i.test(f.name)){$('e-cv').textContent='Please choose a PDF or Word file.';return}
  if(f.size>5*1024*1024){$('e-cv').textContent='That file is over 5 MB.';return}
  PR().resume={name:f.name,size:f.size,at:new Date().toISOString().slice(0,10)};store();drawCv();drawProg();toast('Resume added.')});
$('cvDel').addEventListener('click',()=>{delete PR().resume;store();drawCv();drawProg()});

/* ---------- 4. preferences & rank ---------- */
const drawRanks=()=>{const y=$('fYrs').value,sg=suggest(y),cur=+pf.rank||0;
  $('rkHint').textContent=sg?'Based on '+(+y)+' year'+(+y===1?'':'s')+' of full-time work, we suggest Rank '+sg+'. We check it on LinkedIn.':'Pick the rank that fits you. Add your years of work in section 2 to get a suggestion.';
  $('rkOpts').innerHTML=[4,3,2,1].map(k=>'<label><input type="radio" name="rk" value="'+k+'"'+((cur||sg)===k?' checked':'')+'><span><b>'+RANKS[k][0]+(k===sg?' · suggested':'')+'</b><span>'+RANKS[k][1]+'</span></span></label>').join('')};

/* ---------- saving a section ---------- */
const bad=(id,msg)=>{const f=$(id).closest('.f');f.classList.add('bad');const e=f.querySelector('.err');if(e)e.textContent=msg;return $(id)};
const clear=form=>form.querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const e=f.querySelector('.err');if(e&&!e.id)e.textContent=''});
document.querySelectorAll('[data-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();clear(form);const k=form.dataset.form,B=[];
  if(k==='basic'){const pin=$('fPin').value.trim(),mail=$('fMail').value.trim().toLowerCase(),ph=$('fPh').value.replace(/[\s()+-]/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
    if($('fFirst').value.trim().length<2)B.push(bad('fFirst','Add your first name'));
    if(!$('fLast').value.trim())B.push(bad('fLast','Add your last name'));
    if(!$('fGen').value)B.push(bad('fGen','Choose your gender (or Prefer not to say)'));
    if($('fHead').value.trim().length<3)B.push(bad('fHead','Add a headline, like Final-year civil engineering student'));
    if(pin&&!/^\d{6}$/.test(pin))B.push(bad('fPin','Pincode has 6 digits'));
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail))B.push(bad('fMail',mail?'Check the email, like name@gmail.com':'Add your email'));
    if(!/^[6-9]\d{9}$/.test(ph))B.push(bad('fPh',ph?'Enter a 10-digit mobile number':'Add your phone number'));
    if(B.length){B[0].focus();return}
    pf.name=$('fFirst').value.trim();pf.last=$('fLast').value.trim();pf.gender=$('fGen').value;P().headline=$('fHead').value.trim();pf.role=P().headline;
    const L=loc();L.city=$('fCity').value.trim();L.postalCode=pin;PR().email=mail;PR().whatsapp=ph;
    if(ACCT==='me'){const e2=exGet()||{};Object.assign(e2,{first:pf.name||e2.first,last:pf.last||e2.last,name:[pf.name,pf.last].filter(Boolean).join(' ')||e2.name,email:mail||e2.email,phone:ph||e2.phone});exSave(e2)}}
  if(k==='work'){const y=$('fYrs').value.trim(),li=$('fLi').value.trim();
    if(y!==''&&(!/^\d{1,2}$/.test(y)||+y>50))B.push(bad('fYrs','Enter whole years, like 3'));
    if(li&&!/linkedin\.com\/in\/[\w-]+/i.test(li))B.push(bad('fLi','Paste your profile link, like https://www.linkedin.com/in/your-name'));
    if(B.length){B[0].focus();return}
    if(y==='')delete pf.years;else pf.years=+y;
    P().about=$('fAbout').value.trim();P().linkedinUrl=li?(/^http/i.test(li)?li:'https://'+li):''}
  if(k==='prefs'){const n=v=>v===''||/^\d+(\.\d+)?$/.test(v);const ctc=$('fCtc').value.trim(),xp=$('fExp').value.trim();
    if($('fRole').value.trim().length<2)B.push(bad('fRole','Add the job role you want, like Design Engineer'));
    if($('fLocs').value.trim().length<2)B.push(bad('fLocs','Add where you want to work, like Thane'));
    if(!ctc)B.push(bad('fCtc','Add your current salary, like 4.5 (0 if you are a student)'));else if(!n(ctc))B.push(bad('fCtc','Use a number, like 4.5'));if(!xp)B.push(bad('fExp','Add the salary you want, like 6'));else if(!n(xp))B.push(bad('fExp','Use a number, like 6'));if(B.length){B[0].focus();return}
    PR().role=$('fRole').value.trim();PR().locations=$('fLocs').value.trim();PR().ctc=ctc;PR().expected=xp}
  if(k==='rank'){const ch=document.querySelector('[name=rk]:checked');if(!ch){$('e-rk').textContent='Pick the rank that fits you.';return}$('e-rk').textContent='';
    pf.rank=+ch.value;if(ACCT==='me')try{localStorage.setItem('tec-rank',ch.value)}catch(x){}}
  if(!store())return;
  const S=drawProg(),me=S.find(s=>s.key===k);drawPhoto();
  if(me.done){toast(me.title+' saved ✓');$('s-'+k).open=false;const nx=S.find(s=>!s.done);if(nx){$('s-'+nx.key).open=true;$('s-'+nx.key).scrollIntoView({behavior:'smooth',block:'start'})}}
  else toast('Saved. Still to add: '+me.missing.join(', ')+'.')}));
$('fFirst').addEventListener('input',drawPhoto);

/* ---------- fill from LinkedIn (demo: uses sample profiles) ---------- */
$('liF').addEventListener('submit',async e=>{e.preventDefault();const v=$('liIn').value.trim();$('liErr').textContent='';
  if(!/linkedin\.com\/in\/[\w-]+/i.test(v)){$('liErr').textContent='Paste your profile link. It looks like https://www.linkedin.com/in/your-name';$('liIn').focus();return}
  let S={};try{S=await (await fetch('assets/sample-profiles.json')).json()}catch(x){$('liErr').textContent='We couldn’t read LinkedIn right now. Please fill the boxes below yourself.';const f=[...document.querySelectorAll('[data-form=work] input,[data-form=work] textarea')].find(i=>!i.value&&i.type!=='file');if(f)f.focus();return}
  const want=+pf.rank||(ACCT==='me'?myRank():+ACCT)||4,src=Object.values(S).find(s=>v.toLowerCase().includes(String(s.publicIdentifier).toLowerCase()))||S[want]||S[4];
  P().headline=P().headline||src.headline;P().about=src.about||P().about;
  P().experience=(src.experience||[]).map(x=>({position:x.position,companyName:x.companyName,startDate:{year:(x.startDate||{}).year},endDate:x.endDate&&x.endDate.year?{year:x.endDate.year}:null}));
  P().education=(src.education||[]).map(x=>({degree:x.degree,fieldOfStudy:x.fieldOfStudy,schoolName:x.schoolName,endDate:x.endDate&&x.endDate.year?{year:x.endDate.year}:null}));
  P().skills=(src.skills||[]).map(x=>({name:x.name}));P().linkedinUrl=/^http/i.test(v)?v:'https://'+v;
  const L=loc(),sl=(src.location||{}).parsed||{};if(!L.city&&sl.city)L.city=sl.city;
  if(pf.years==null){const first=Math.min(...(P().experience.map(x=>x.startDate.year).filter(Boolean)),yr);pf.years=Math.max(0,yr-first)}
  if(!store())return;fill();drawProg();toast('Filled from LinkedIn. Check each section, then save.');
  $('s-work').open=true;$('liErr').textContent='';
  const gap=profileSections(ACCT).find(s=>s.key==='work').missing;if(gap.length)$('liErr').textContent='Filled what LinkedIn has. Please add: '+gap.join(', ')+'.'});

fill();openFirst();
}
