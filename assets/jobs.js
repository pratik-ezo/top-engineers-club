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
if(isMe&&pf.rank)r=pf.rank;if(!(r>=1&&r<=4))r=3;
const ACCT=isMe?'me':String(r);
const ME=pf.name?[pf.name,pf.last].filter(Boolean).join(' '):({1:'Rajesh Kulkarni',2:'Anita Patil',3:'Priya Shah',4:'Rohan More'}[r]);




const SAMPLE=TEC_SAMPLE_JOBS;
const shared=()=>get('tec-jobs')||[];
const all=()=>shared().concat(SAMPLE);
const AKEY='tec-applied-'+ACCT;let applied=get(AKEY)||[];

/* filters: default to the member's rank */
let fr=String(r);
$('fRank').insertAdjacentHTML('beforeend',[['','All ranks'],['1','Rank 1'],['2','Rank 2'],['3','Rank 3'],['4','Rank 4']].map(x=>'<button type="button" data-r="'+x[0]+'" aria-pressed="'+(x[0]===fr)+'">'+x[1]+(x[0]===String(r)?' (you)':'')+'</button>').join(''));
const locs=()=>[...new Set(all().map(j=>j.loc))].sort();
const fillLocs=()=>{const v=$('fLoc').value;$('fLoc').innerHTML='<option value="">All locations</option>'+locs().map(l=>'<option>'+esc(l)+'</option>').join('');$('fLoc').value=v};
fillLocs();
const since=iso=>{const d=Math.round((Date.now()-new Date(iso))/864e5);return d<=0?'today':d===1?'yesterday':d+' days ago'};
const draw=()=>{const q=$('q').value.trim().toLowerCase(),t=$('fType').value,l=$('fLoc').value,ref=$('fRef').checked;
  {const n=(t?1:0)+(l?1:0)+(ref?1:0)+(fr?1:0);$('fN').textContent=n?String(n):'';$('fTog').setAttribute('aria-label','Filters, '+n+' on')}
  const L=all().filter(j=>(!fr||j.ranks.includes(+fr))&&(!t||j.type===t)&&(!l||j.loc===l)&&(!ref||j.ref)&&(!q||[j.title,j.company,j.desc,j.loc].join(' ').toLowerCase().includes(q)))
   .sort((a,b)=>new Date(b.at)-new Date(a.at));
  $('count').textContent=L.length+' job'+(L.length===1?'':'s')+(fr?' for Rank '+fr:' for all ranks')+(L.length?'':'. Try another filter.');
  $('list').innerHTML=L.map(j=>{const mine=j.acct===ACCT&&!j.id.startsWith('s'),ap=applied.includes(j.id),fresh=(Date.now()-new Date(j.at))<2*864e5;
    const ini=j.company.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const att=j.file?'<div class="att">'+(j.file.thumb?'<img src="'+esc(j.file.thumb)+'" alt="Job post image" data-img="'+j.id+'">':'<span style="font-size:26px;color:var(--blue)"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#file"/></svg></span>')+'<div><b>'+esc(j.file.name)+'</b><br>'+(j.file.thumb?'<button type="button" data-img="'+j.id+'">View image</button>':'<span style="color:var(--mute)">Document attached'+(j.id.startsWith('s')?' (sample)':'')+'</span>')+'</div></div>':'';
    const act=mine?'<span class="by">Members can apply or ask you for a referral.</span>':ap?'<button type="button" class="btn done" disabled>Applied ✓</button>':(j.link?'<button type="button" class="btn b" data-apply="'+j.id+'">Apply ↗</button>':'<button type="button" class="btn b" data-refer="'+j.id+'">Apply via '+esc(j.by.split(' ')[0])+'</button>')+(j.ref&&j.link?'<button type="button" class="btn" data-refer="'+j.id+'">Ask for referral</button>':'');
    return '<article class="box job"><div class="top"><span class="logo2">'+esc(ini)+'</span><div style="flex:1"><h3>'+esc(j.title)+'</h3><p class="co">'+esc(j.company)+' · '+esc(j.loc)+'</p></div>'+(fresh?'<span class="chip new">New</span>':'')+'</div>'
     +'<div class="cl">'+j.ranks.map(k=>'<span class="chip" style="background:'+COL[k]+'">Rank '+k+'</span>').join('')+'<span class="chip">'+esc(j.type)+'</span>'+(j.sal?'<span class="chip">₹'+esc(j.sal)+' LPA</span>':'')+(j.ref?'<span class="chip" style="background:var(--blue-soft)"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#handshake"/></svg> Referral</span>':'')+'</div>'
     +(j.desc?'<p class="desc">'+esc(j.desc)+'</p>':'')+att
     +'<p class="by">Shared by '+esc(j.by)+' · Rank '+j.byRank+' · '+since(j.at)+(mine?' · <b>shared by you</b>':'')+'</p>'
     +'<div class="acts">'+act+(mine?'<button type="button" class="del" data-del="'+j.id+'">Remove</button>':'')+'</div></article>'}).join('')||'<p class="empty box">No jobs match these filters yet.</p>'};
draw();
$('fRank').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;fr=b.dataset.r;$('fRank').querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
['q','fType','fLoc','fRef'].forEach(id=>$(id).addEventListener('input',draw));
const mark=id=>{if(!applied.includes(id)){applied.push(id);put(AKEY,applied)}};
$('list').addEventListener('click',e=>{const a=e.target.closest('[data-apply]'),rf=e.target.closest('[data-refer]'),im=e.target.closest('[data-img]'),dl=e.target.closest('[data-del]');
  const job=id=>all().find(j=>j.id===id);
  if(a){const j=job(a.dataset.apply);window.open(j.link,'_blank','noopener');mark(j.id);draw();toast('Opened the job page. We’ve marked it as applied.')}
  if(rf){const j=job(rf.dataset.refer);mark(j.id);draw();toast((j.link?'Referral request':'Your application')+' sent to '+j.by+' (sample: nothing is sent).')}
  if(im){const j=job(im.dataset.img);$('iImg').src=j.file.thumb;try{$('imgD').showModal()}catch(x){$('imgD').setAttribute('open','')}}
  if(dl){put('tec-jobs',shared().filter(j=>j.id!==dl.dataset.del));fillLocs();draw();toast('Job removed.')}});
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
