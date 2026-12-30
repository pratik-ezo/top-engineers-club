/* Notifications (notifications.html): the list kept by noteAdd (club.js). Opening one marks it read and goes to it. */
{
let f='all';$('ntSet').href='settings.html'+QS;
const dayOf=t=>{const k=Math.round((new Date(TODAY)-new Date(isoOf(new Date(t))))/864e5);return k<=0?'Today':k===1?'Yesterday':'Earlier'};
const draw=()=>{const all=notesGet(),u=all.filter(x=>!x.read).length;let last='';
  $('ntS').textContent=u?u+' unread':'You’re all caught up.';$('ntAll').disabled=!u;$('ntU').textContent=u||'';
  $('ntList').innerHTML=all.filter(x=>f==='all'||!x.read).sort((a,b)=>b.at-a.at).map(x=>{const d=dayOf(x.at),h=d!==last?'<li class="day">'+d+'</li>':'';last=d;
    return h+'<li><a class="'+(x.read?'read':'')+'" href="'+esc(x.href||'#')+'" data-id="'+x.id+'"><span class="ic">'+ic(esc(x.ic||'bell'))+'</span><span class="tx"><b>'+coinT(esc(x.t))+'</b><small>'+coinT(esc(x.m))+'</small><small>'+ago(x.at)+'</small></span>'+(x.read?'':'<i aria-label="Unread"></i>')+'</a></li>'}).join('')||'<li class="empty">'+(f==='all'?'No notifications yet.':'No unread notifications.')+'</li>';
  tecNotesRefresh()};
$('ntList').addEventListener('click',e=>{const a=e.target.closest('[data-id]');if(!a)return;const n=notesGet(),x=n.find(y=>y.id===a.dataset.id);if(x){x.read=true;notesSave(n)}draw()});
$('ntAll').addEventListener('click',()=>{const n=notesGet();n.forEach(x=>x.read=true);notesSave(n);draw()});
document.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;document.querySelectorAll('[data-f]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});draw()}));
draw();
}
