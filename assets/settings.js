/* settings.html: theme (this device), notifications and WhatsApp messages (saved in tec-settings-me). Needs site.js. */
{
const $=id=>document.getElementById(id);
const toast=t=>{const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)};
const sw=(id,on)=>$(id).setAttribute('aria-checked',on?'true':'false');
const isOn=id=>$(id).getAttribute('aria-checked')==='true';
let P=prefsGet();
const phone=(()=>{try{const p=(exGet()||{}).phone||loginGet()||'';const d=String(p).replace(/\D/g,'').slice(-10);return d.length===10?'+91 '+d.slice(0,5)+' '+d.slice(5):''}catch(e){return ''}})();
const notState=()=>{const s=$('sNot');if(!P.notify){s.textContent='Off. You will not get alerts in this browser.';return}
  if(!('Notification' in window)){s.textContent='On. This browser can’t show alerts, so we’ll use WhatsApp.';return}
  s.textContent=Notification.permission==='granted'?'On. Alerts are allowed in this browser.':Notification.permission==='denied'?'On, but this browser blocks alerts. Allow them in your browser settings.':'On. Your browser will ask once before showing alerts.'};
const waState=()=>{$('sWa').textContent=P.wa?'On'+(phone?' · sent to '+phone:''):'Off. You will still get messages about your account and payments.'};
/* draw */
sw('swTheme',themeGet()==='light');sw('swNot',P.notify);sw('swWa',P.wa);notState();waState();
/* theme */
$('swTheme').addEventListener('click',()=>{const t=isOn('swTheme')?'dark':'light';themeSet(t);sw('swTheme',t==='light');toast(t==='light'?'Light theme on':'Dark theme on')});
/* notifications: turning on asks the browser once */
$('swNot').addEventListener('click',()=>{P.notify=!isOn('swNot');sw('swNot',P.notify);prefsSet(P);notState();toast(P.notify?'Notifications on':'Notifications off');
  if(P.notify&&'Notification' in window&&Notification.permission==='default'){try{const r=Notification.requestPermission();if(r&&r.then)r.then(notState)}catch(e){}}});
/* WhatsApp messages */
$('swWa').addEventListener('click',()=>{P.wa=!isOn('swWa');sw('swWa',P.wa);prefsSet(P);waState();toast(P.wa?'WhatsApp messages on':'WhatsApp messages off')});
}
