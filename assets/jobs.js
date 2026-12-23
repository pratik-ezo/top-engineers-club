const REF_LOCK=(()=>{try{return typeof isFree==='function'&&isFree()}catch(e){return false}})(),LOCK_I='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg>';
/* jobs.html page script */
{
/* support WhatsApp number (country code + number, digits only) */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const okD=document.getElementById('okD');
const done=(t,m,list)=>{document.getElementById('okT').textContent=t;document.getElementById('okM').textContent=m;document.getElementById('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');try{okD.showModal()}catch(e){okD.setAttribute('open','')}document.getElementById('okX').focus()};
document.getElementById('okX').addEventListener('click',()=>okD.close());
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2800)};
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};

const qs=new URLSearchParams(location.search);
const isMe=!!qs.get('me');let r=+qs.get('rank');
const pf=get('tec-profile-'+(isMe?'me':r))||{};
if(isMe&&pf.rank)r=pf.rank;
/* rank 0: we don't know the member's rank yet, so show jobs for every rank */
let noRank=false;if(isMe&&!pf.rank){const mr=myRank();if(mr)r=mr;else{r=4;noRank=true}}
if(!(r>=1&&r<=4))r=3;
const ACCT=isMe?'me':String(r);
const ME=pf.name?[pf.name,pf.last].filter(Boolean).join(' '):({1:'Rajesh Kulkarni',2:'Anita Patil',3:'Priya Shah',4:'Rohan More'}[r]);




const SAMPLE=TEC_SAMPLE_JOBS;
const shared=()=>get('tec-jobs')||[];
const all=()=>shared().concat(SAMPLE);
const AKEY='tec-applied-'+ACCT;let applied=get(AKEY)||[];

/* filters: default to the member's rank */
let fr=noRank?'':String(r);
$('fRank').insertAdjacentHTML('beforeend',[['','All ranks'],['1','Rank 1'],['2','Rank 2'],['3','Rank 3'],['4','Rank 4']].map(x=>'<button type="button" data-r="'+x[0]+'" aria-pressed="'+(x[0]===fr)+'">'+x[1]+(!noRank&&x[0]===String(r)?' (you)':'')+'</button>').join(''));
const locs=()=>[...new Set(all().map(j=>j.loc))].sort();
const fillLocs=()=>{const v=$('fLoc').value;$('fLoc').innerHTML='<option value="">All locations</option>'+locs().map(l=>'<option>'+esc(l)+'</option>').join('');$('fLoc').value=v};
fillLocs();
const since=iso=>{const d=Math.round((Date.now()-new Date(iso))/864e5);return d<=0?'Today':d===1?'1 Day Ago':d+' Days Ago'};
/* experience shown for the ranks a job is for */
const EXP={4:[0,1],3:[1,4],2:[5,9],1:[10,null]};
const expOf=rs=>{const lo=Math.min(...rs.map(k=>EXP[k][0])),his=rs.map(k=>EXP[k][1]);return his.includes(null)?lo+'+ Yrs':lo+'-'+Math.max(...his)+' Yrs'};
const salOf=s=>{if(!s)return 'Not disclosed';const n=String(s).match(/[\d.]+/g)||[];if(/month/i.test(s))return '₹'+Math.round(+n[0]*100000).toLocaleString('en-IN')+' a month';return '₹'+n.join('-')+' Lacs PA'};
const salMax=s=>{const n=(String(s||'').match(/[\d.]+/g)||[]).map(Number);if(!n.length)return null;return /month/i.test(s)?n[0]*12:Math.max(...n)};
const LGC=['#E3EBFF','#FFE3DB','#DDF6EA','#F1ECFF','#FFF1CC'];
/* saved, hidden and preferences, kept per member in this browser */
/* preferences start from My profile (Job preferences). Edits here last only for this visit (this browser tab) and never change the profile.
   The old saved key tec-jobprefs-<account> is no longer read. */
const SKEY='tec-jobs-saved-'+ACCT,HKEY='tec-jobs-hidden-'+ACCT,TKEY='tec-jobprefs-tmp-'+ACCT;
const fromProfile=()=>{const p=pf.prefs||{},sp=s=>String(s||'').split(/\s*(?:,|\/|;|\band\b)\s*/i).map(x=>x.trim()).filter(Boolean);
  const ex=parseFloat(p.expected);return{roles:sp(p.role),locs:sp(p.locations),sal:ex>0?String(Math.round(ex*100000)):''}};
let tmpPrefs=null;try{tmpPrefs=JSON.parse(sessionStorage.getItem(TKEY))}catch(e){}
let saved=get(SKEY)||[],hidden=get(HKEY)||[],prefs=tmpPrefs||fromProfile();let tab='all',editing='';
const lc=s=>String(s||'').toLowerCase();
const matches=j=>{const hasAny=prefs.roles.length||prefs.locs.length||prefs.sal;if(!hasAny)return false;
  const rOk=!prefs.roles.length||prefs.roles.some(x=>lc(j.title).includes(lc(x))||lc(x).split(/\s+/).some(w=>w.length>3&&lc(j.title).includes(w)));
  const lOk=!prefs.locs.length||prefs.locs.some(x=>lc(j.loc).includes(lc(x).replace(/\s*\(.*\)/,''))||lc(x).includes(lc(j.loc)));
  const sm=salMax(j.sal),sOk=!prefs.sal||sm===null||sm*100000>=+prefs.sal;return rOk&&lOk&&sOk};
const draw=()=>{const q=$('q').value.trim().toLowerCase(),t=$('fType').value,l=$('fLoc').value,ref=$('fRef').checked;
  {const n=(t?1:0)+(l?1:0)+(ref?1:0)+(fr?1:0);$('fN').textContent=n?String(n):'';$('fTog').setAttribute('aria-label','Filters, '+n+' on')}
  const base=all().filter(j=>(!fr||j.ranks.includes(+fr))&&(!t||j.type===t)&&(!l||j.loc===l)&&(!ref||j.ref)&&(!q||[j.title,j.company,j.desc,j.loc].join(' ').toLowerCase().includes(q)))
   .sort((a,b)=>new Date(b.at)-new Date(a.at));
  const vis=base.filter(j=>!hidden.includes(j.id));
  const L=tab==='saved'?vis.filter(j=>saved.includes(j.id)):tab==='match'?vis.filter(matches):tab==='hidden'?base.filter(j=>hidden.includes(j.id)):vis;
  $('nMatch').textContent=vis.filter(matches).length||'';$('nSaved').textContent=saved.length||'';$('nHidden').textContent=hidden.length||'';$('tabHidden').hidden=!hidden.length&&tab!=='hidden';
  const what=tab==='saved'?'saved job':tab==='match'?'matching job':tab==='hidden'?'hidden job':'job';
  $('count').textContent=L.length+' '+what+(L.length===1?'':'s')+(fr?' for Rank '+fr:' for all ranks')+(L.length?'':tab==='match'&&!(prefs.roles.length||prefs.locs.length||prefs.sal)?'. Add your preferences to see matching jobs.':'. Try another filter.');
  $('list').innerHTML=L.map((j,ix)=>{const mine=j.acct===ACCT&&!j.id.startsWith('s'),ap=applied.includes(j.id),fresh=(Date.now()-new Date(j.at))<2*864e5,sv=saved.includes(j.id),hd=hidden.includes(j.id);
    const ini=j.company.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase(),bg=LGC[(j.company.length+ix)%LGC.length];
    const I=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
    const att=j.file?'<p class="att2">'+I('file')+' '+esc(j.file.name)+(j.file.thumb?' · <button type="button" data-img="'+j.id+'">View image</button>':'')+'</p>':'';
    /* referrals (Ask for referral, Apply via a member) are for Member and Mentor plans; free members get the upgrade popup */
    const act=mine?'':ap?'<button type="button" class="btn done jbtn" disabled>Applied ✓</button>':(j.link?'<button type="button" class="btn b jbtn" data-apply="'+j.id+'">Apply ↗</button>':(REF_LOCK?'<button type="button" class="btn b jbtn" data-member>'+LOCK_I+' Apply via '+esc(j.by.split(' ')[0])+'</button>':'<button type="button" class="btn b jbtn" data-refer="'+j.id+'">Apply via '+esc(j.by.split(' ')[0])+'</button>'))+(j.ref&&j.link?(REF_LOCK?'<button type="button" class="btn jbtn" data-member>'+LOCK_I+' Ask for referral</button>':'<button type="button" class="btn jbtn" data-refer="'+j.id+'">Ask for referral</button>'):'');
    return '<article class="jc'+(mine?' mine':'')+'">'+(tab!=='match'&&matches(j)?'<span class="match">Matches your preferences</span>':'')
     +'<div class="jh"><div><h3>'+esc(j.title)+'</h3><p class="jco">'+esc(j.company)+' · shared by <b>'+esc(j.by)+'</b><span class="rd" style="background:'+COL[j.byRank]+'"></span>Rank '+j.byRank+(mine?' · <b>you</b>':'')+'</p></div><span class="lg" style="background:'+bg+'" aria-hidden="true">'+esc(ini)+'</span></div>'
     +'<ul class="jm"><li>'+I('briefcase')+expOf(j.ranks)+'</li><li>'+I('rupee')+esc(salOf(j.sal))+'</li><li>'+I('pin')+esc(j.loc)+'</li></ul>'
     +(j.desc?'<p class="jd">'+I('file')+'<span>'+esc(j.desc)+'</span></p>':'')
     +'<p class="jt"><span>'+esc(j.type)+'</span>'+j.ranks.map(k=>'<span>Rank '+k+'</span>').join('')+(j.ref?'<span class="ref">Referral available</span>':'')+'</p>'+att
     +'<div class="jf"><span class="ago">'+since(j.at)+(fresh?'<span class="new">New</span>':'')+'</span>'
     +'<button type="button" class="lnk3" data-hide="'+j.id+'">'+I('eyeoff')+(hd?'Unhide':'Hide')+'</button>'
     +'<button type="button" class="lnk3" data-save="'+j.id+'" aria-pressed="'+sv+'">'+I('bookmark')+(sv?'Saved':'Save')+'</button>'
     +(mine?'<button type="button" class="lnk3" data-del="'+j.id+'">Remove</button>':'')+act+'</div></article>'}).join('')||'<p class="empty box">'+(tab==='saved'?'No saved jobs yet. Tap Save on a job to keep it here.':tab==='match'?'No matching jobs yet. Change your preferences on the right.':'No jobs match these filters yet.')+'</p>'};
/* preferences panel */
const SUG={roles:()=>[...new Set(all().map(j=>j.title))].slice(0,6),locs:()=>locs()};
const drawPrefs=()=>{const chip=(k,v)=>'<span class="pchip">'+esc(k==='sal'?'₹'+(+v).toLocaleString('en-IN'):v)+(editing===k?'<button type="button" class="x" data-rm="'+k+'" data-v="'+esc(v)+'" aria-label="Remove '+esc(v)+'">×</button>':'')+'</span>';
  [['roles','pRoles','Add a job role, like Data Analyst'],['locs','pLocs','Add a city, like Thane'],['sal','pSal','Yearly salary in ₹, like 600000']].forEach(([k,id,ph])=>{
    const vals=k==='sal'?(prefs.sal?[prefs.sal]:[]):prefs[k];
    let h=vals.map(v=>chip(k,v)).join('')||(editing===k?'':'<p class="pempty">Not added yet. Tap the pencil to add.</p>');
    if(editing===k){h+='<form class="padd" data-add="'+k+'"><input '+(k==='sal'?'inputmode="numeric" ':'')+'placeholder="'+ph+'" aria-label="'+ph+'"><button type="submit">'+(k==='sal'?'Set':'Add')+'</button></form>';
      if(k!=='sal'){const s=SUG[k]().filter(x=>!prefs[k].some(y=>lc(y)===lc(x))).slice(0,5);if(s.length)h+='<div class="psug">'+s.map(x=>'<button type="button" data-sug="'+k+'" data-v="'+esc(x)+'">+ '+esc(x)+'</button>').join('')+'</div>'}}
    $(id).innerHTML=h});
  document.querySelectorAll('.prefs .pen').forEach(b=>b.setAttribute('aria-pressed',b.dataset.edit===editing))};
const savePrefs=()=>{try{sessionStorage.setItem(TKEY,JSON.stringify(prefs))}catch(e){}drawPrefs();draw()};
$('prefs').addEventListener('click',e=>{const pen=e.target.closest('[data-edit]'),rm=e.target.closest('[data-rm]'),sg=e.target.closest('[data-sug]');
  if(pen){editing=editing===pen.dataset.edit?'':pen.dataset.edit;drawPrefs();const i=$('prefs').querySelector('.padd input');if(i)i.focus()}
  if(rm){const k=rm.dataset.rm;if(k==='sal')prefs.sal='';else prefs[k]=prefs[k].filter(x=>x!==rm.dataset.v);savePrefs()}
  if(sg){prefs[sg.dataset.sug].push(sg.dataset.v);savePrefs()}});
$('prefs').addEventListener('submit',e=>{const f=e.target.closest('[data-add]');if(!f)return;e.preventDefault();const k=f.dataset.add,v=f.querySelector('input').value.trim();if(!v)return;
  if(k==='sal'){const n=+v.replace(/[^\d]/g,'');if(!n){toast('Type the yearly salary in rupees, like 600000.');return}prefs.sal=String(n)}
  else if(!prefs[k].some(x=>lc(x)===lc(v)))prefs[k].push(v);
  savePrefs();const i=$('prefs').querySelector('.padd input');if(i)i.focus()});
drawPrefs();
$('pTog').addEventListener('click',()=>{const o=$('prefs').classList.toggle('open');$('pTog').setAttribute('aria-expanded',o);$('pTogT').textContent=o?'Hide preferences':'Show preferences'});
/* tabs */
document.querySelector('.jtabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;
  document.querySelectorAll('.jtabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));draw()});
draw();
$('fRank').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;fr=b.dataset.r;$('fRank').querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
['q','fType','fLoc','fRef'].forEach(id=>$(id).addEventListener('input',draw));
const mark=id=>{if(!applied.includes(id)){applied.push(id);put(AKEY,applied)}};
$('list').addEventListener('click',e=>{const hb=e.target.closest('[data-hide]'),sb=e.target.closest('[data-save]');
  if(hb){const id=hb.dataset.hide;if(hidden.includes(id)){hidden=hidden.filter(x=>x!==id);toast('Job is back in your list.')}else{hidden.push(id);toast('Job hidden. Find it under Hidden.')}put(HKEY,hidden);draw();return}
  if(sb){const id=sb.dataset.save;if(saved.includes(id)){saved=saved.filter(x=>x!==id);toast('Removed from saved jobs.')}else{saved.push(id);toast('Saved. Find it under Saved.')}put(SKEY,saved);draw();return}
  const a=e.target.closest('[data-apply]'),rf=e.target.closest('[data-refer]'),im=e.target.closest('[data-img]'),dl=e.target.closest('[data-del]');
  const job=id=>all().find(j=>j.id===id);
  
  /* applying or asking for a referral needs a 100% profile */
  if((a||rf)&&typeof profilePct==='function'&&profilePct(ACCT)<100){const p=profilePct(ACCT);$('cpPct').textContent=p+'%';$('cpBar').style.width=p+'%';$('cpGo').href='profile.html'+(isMe?'?me=1':'?rank='+r);try{$('cpD').showModal()}catch(x){$('cpD').setAttribute('open','')}return}
  if(a){const j=job(a.dataset.apply);window.open(j.link,'_blank','noopener');mark(j.id);draw();toast('Opened the job page. We’ve marked it as applied.')}
  if(rf){const j=job(rf.dataset.refer);mark(j.id);draw();toast((j.link?'Referral request':'Your application')+' sent to '+j.by+' (sample: nothing is sent).')}
  if(im){const j=job(im.dataset.img);$('iImg').src=j.file.thumb;try{$('imgD').showModal()}catch(x){$('imgD').setAttribute('open','')}}
  if(dl){put('tec-jobs',shared().filter(j=>j.id!==dl.dataset.del));fillLocs();draw();toast('Job removed.')}});
$('cpX').addEventListener('click',()=>$('cpD').close());$('cpD').addEventListener('click',e=>{if(e.target===$('cpD'))$('cpD').close()});
$('iX').addEventListener('click',()=>$('imgD').close());$('imgD').addEventListener('click',e=>{if(e.target===$('imgD'))$('imgD').close()});

/* share a job */
const S=$('share');let file=null;
const openShare=()=>{$('sf').reset();file=null;drawFile();$('sf').querySelectorAll('.f.bad').forEach(f=>{f.classList.remove('bad');const er=f.querySelector('.err');if(er)er.textContent=''});
  const def=r===4?[4]:[Math.min(4,r+1)];$('jR').querySelectorAll('input').forEach(i=>i.checked=def.includes(+i.value));
  try{S.showModal()}catch(e){S.setAttribute('open','')}};
$('shareBtn').addEventListener('click',openShare);
$('sX').addEventListener('click',()=>S.close());S.addEventListener('click',e=>{if(e.target===S)S.close()});
const drawFile=()=>{$('jFn').hidden=!file;$('jFdel').hidden=!file;if(file)$('jFn').textContent=+file.name+' · '+(file.size<1048576?Math.max(1,Math.round(file.size/1024))+' KB':(file.size/1048576).toFixed(1)+' MB')};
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
  const ranks=[...$('jR').querySelectorAll('input:checked')].map(i=>+i.value);if(!ranks.length)B.push(bad($('jR'),'Pick at least one rank'));
  const link=$('jLink').value.trim();if(link&&!/^https?:\/\/\S+\.\S+/.test(link))B.push(bad($('jLink'),'Paste a full link starting with https://'));
  if(!link&&!file)B.push(bad($('jLink'),'Add an apply link, or an image or document below'));
  const sal=$('jSal').value.trim();if(sal&&!/^[\d.\s]+(to|-|–)?[\d.\s]*$/i.test(sal))B.push(bad($('jSal'),'Use numbers, like 6 to 9'));
  if(B.length){const f=B[0];(f.focus?f:f.querySelector('input')).focus();return}
  const job={id:'u'+Date.now().toString(36),title:$('jT').value.trim(),company:$('jC').value.trim(),loc:$('jL').value.trim(),ranks:ranks.sort(),type:$('jType').value,sal:sal.replace(/-|–/,' to '),ref:$('jRef').checked,
    by:ME,byRank:r,acct:ACCT,at:new Date().toISOString(),link,file,desc:$('jD').value.trim()};
  if(!put('tec-jobs',[job].concat(shared()))){if(job.file&&job.file.thumb){delete job.file.thumb;put('tec-jobs',[job].concat(shared()))}}
  S.close();fillLocs();if(fr&&!ranks.includes(+fr)){fr='';$('fRank').querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.r===''))}
  draw();window.scrollTo({top:$('count').offsetTop-90,behavior:'smooth'});done('Job shared','“'+job.title+'” is now on the board for '+job.ranks.map(k=>'Rank '+k).join(', ')+'.',['Members see it in Jobs for you'].concat(job.ref?['They can ask you for a referral']:[]).concat(['You can remove it any time']))});
if(qs.get('share'))openShare();
}

{const t=document.getElementById('fTog');t.addEventListener('click',()=>{const o=document.getElementById('filters').classList.toggle('open');t.setAttribute('aria-expanded',o)})}
