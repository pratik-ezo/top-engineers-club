/* Settings (settings.html): the profile card, notifications and WhatsApp messages (tec-settings-<you>), help and log out. */
{
const P=prefsGet(),pct=profilePct(),phone=phone10((exGet()||{}).phone||loginGet()||'');
$('setWho').href='profile.html'+QS;
$('setWho').innerHTML='<span class="ini" style="--rc:'+RANK_COL[KNOWN_RANK]+';--p:'+pct+'"><i>'+(MY.photo?'<img src="'+MY.photo+'" alt="">':esc((MY.first[0]||'E').toUpperCase()))+'</i></span><span class="tx"><b>'+esc(MY.full||'Your profile')+'</b><small>'+(pct<100?pct+'% complete. Finish it to apply for jobs.':'Profile complete')+'</small></span>'+ic('arrow');
const state=()=>{const can='Notification' in window;
  $('sNot').textContent=!P.notify?'Off':!can?'On. This browser can’t show alerts, so we’ll use WhatsApp.':Notification.permission==='denied'?'On, but this browser blocks alerts. Allow them in your browser settings.':Notification.permission==='granted'?'On':'On. Your browser will ask once before showing alerts.';
  $('sWa').textContent=!P.wa?'Off':'On'+(phoneOk(phone)?' · sent to '+phonePretty(phone):'')};
$('swNot').checked=P.notify;$('swWa').checked=P.wa;state();
$('swNot').addEventListener('change',async e=>{P.notify=e.target.checked;prefsSet(P);toast(P.notify?'Notifications on':'Notifications off');
  if(P.notify&&'Notification' in window&&Notification.permission==='default')try{await Notification.requestPermission()}catch(x){}state()});
$('swWa').addEventListener('change',e=>{P.wa=e.target.checked;prefsSet(P);state();toast(P.wa?'WhatsApp messages on':'WhatsApp messages off')});
$('msOut').addEventListener('click',()=>{if(isMe)signOut();location.href='login.html'});
}
