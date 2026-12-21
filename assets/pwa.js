// PWA helper: registers the service worker and shows an "Install app" button.
(function(){
  // sw.js sits next to the pages, so find its folder from this script's own address (works at a domain root and in a subfolder)
  var base=document.currentScript?document.currentScript.src.replace(/assets\/pwa\.js.*$/,''):'';
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register(base+'sw.js').catch(function(){});
    });
  }
  var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone)return;
  var KEY='tec-install-dismissed';
  var dismissed=function(){try{return Date.now()-(+localStorage.getItem(KEY)||0)<7*864e5}catch(e){return false}};
  var dismiss=function(){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}};
  var css=document.createElement('style');
  css.textContent='.pwa-i{position:fixed;left:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:6px;background:#16181F;color:#fff;border-radius:999px;padding:6px 6px 6px 16px;box-shadow:0 6px 20px rgba(0,0,0,.25);font:700 14px system-ui,sans-serif;max-width:calc(100vw - 110px)}.pwa-i button{border:0;cursor:pointer;font:inherit}.pwa-i .go{background:#FFC233;color:#16181F;border-radius:999px;padding:9px 16px;min-height:40px}.pwa-i .x{background:none;color:#fff;width:36px;height:36px;font-size:18px}.pwa-i span{line-height:1.25}';
  var show=function(text,onGo,goLabel){
    if(dismissed()||document.getElementById('pwaI'))return;
    document.head.appendChild(css);
    var b=document.createElement('div');b.className='pwa-i';b.id='pwaI';b.setAttribute('role','status');
    b.innerHTML='<span></span>'+(onGo?'<button type="button" class="go"></button>':'')+'<button type="button" class="x" aria-label="Hide">×</button>';
    b.querySelector('span').textContent=text;
    if(onGo){var g=b.querySelector('.go');g.textContent=goLabel;g.addEventListener('click',function(){onGo();b.remove()})}
    b.querySelector('.x').addEventListener('click',function(){dismiss();b.remove()});
    document.body.appendChild(b);
  };
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    show('Get the app on your phone',function(){deferred.prompt();deferred.userChoice.finally(function(){deferred=null})},'Install');
  });
  window.addEventListener('appinstalled',function(){var b=document.getElementById('pwaI');if(b)b.remove()});
  // iPhone Safari has no install event: show the manual steps once
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  var safari=/safari/i.test(navigator.userAgent)&&!/crios|fxios|edgios/i.test(navigator.userAgent);
  if(ios&&safari)window.addEventListener('load',function(){setTimeout(function(){show('To install: tap Share, then Add to Home Screen')},2500)});
  // Safari on Mac (Sonoma or newer) also has no install event: File menu, Add to Dock
  var mac=/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints<2;
  if(mac&&safari&&'standalone' in navigator)window.addEventListener('load',function(){setTimeout(function(){show('To install: in Safari choose File, then Add to Dock')},2500)});
})();
