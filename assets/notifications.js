/* notifications.html: the list kept by noteAdd/notesGet (site.js). Opening one marks it read and goes to it. */
{
const $=id=>document.getElementById(id);
const qs=(()=>{const q=new URLSearchParams(location.search),r=+q.get('rank');return r>=1&&r<=4&&!q.get('me')?'?rank='+r:'?me=1'})();
$('ntSet').href='settings.html'+qs;
let f='all';
const ago=t=>{const s=(Date.now()-t)/1e3;return s<60?'Just now':s<3600?Math.floor(s/60)+' min ago':s<86400?Math.floor(s/3600)+' h ago':new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
const dayOf=t=>{const d=new Date(t),n=new Date();const a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=new Date(n.getFullYear(),n.getMonth(),n.getDate());const k=(b-a)/864e5;return k===0?'Today':k===1?'Yesterday':'Earlier'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const draw=()=>{const all=notesGet(),u=all.filter(x=>!x.read).length,list=all.filter(x=>f==='all'||!x.read).sort((a,b)=>b.at-a.at);
  $('ntU').textContent=u?'('+u+')':'';$('ntAll').disabled=!u;
  $('ntS').textContent=u?u+' unread':'You’re all caught up.';
  let last='';$('ntList').innerHTML=list.length?list.map(x=>{const d=dayOf(x.at),h=d!==last?'<li class="nt-day">'+d+'</li>':'';last=d;
    return h+'<li><a class="nt-it'+(x.read?' read':'')+'" href="'+esc(x.href||'#')+'" data-id="'+x.id+'"><span class="ic" aria-hidden="true"><svg class="i"><use href="assets/icons.svg#'+esc(x.ic||'bell')+'"/></svg></span><span class="tx"><b>'+esc(x.t)+'</b><span class="m">'+esc(x.m)+'</span><span class="t">'+ago(x.at)+'</span></span><span class="dot" aria-label="'+(x.read?'':'Unread')+'"></span></a></li>'}).join('')
   :'<li class="nt-empty">'+(f==='unread'?'No unread notifications.':'No notifications yet.')+'</li>';
  if(window.tecNotesRefresh)window.tecNotesRefresh()};
$('ntList').addEventListener('click',e=>{const a=e.target.closest('[data-id]');if(!a)return;const n=notesGet(),x=n.find(y=>y.id===a.dataset.id);if(x&&!x.read){x.read=true;notesSave(n)}
  if(a.getAttribute('href')==='#'){e.preventDefault();draw()}});
$('ntAll').addEventListener('click',()=>{const n=notesGet();n.forEach(x=>x.read=true);notesSave(n);draw()});
document.querySelectorAll('.nt-tab').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;document.querySelectorAll('.nt-tab').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});draw()}));
draw();
}
