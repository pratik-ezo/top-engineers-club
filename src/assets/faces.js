/* People in the pictures. Two kinds, and they are never mixed:
   TECF.face: a real photo, only where nobody is named ("the community"). Free photos from Pexels, see PHOTO-CREDITS.md.
   TECF.init: a circle with initials, wherever there is a name or a profile. (Member stories on the home page use photos, each card marked Example.) A stock photo must never stand in for a named
   member: Pexels doesn't allow it to look like these people support the club. Members' own photos go here later.
   TECF.draw: the old drawn faces (below). No page uses them now.
   All draw inside an svg: x,y centre, r radius, rank 1 to 4 (the level). */
(function(){const RC={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const PH={1:['e1','e2'],2:['s1','s2','s3'],3:['p1','p2','p3','p4'],4:['f1','f2','f3','f4','f5']},INK='#16181F';
let n=0;
const url=(rank,i)=>'assets/people/'+(i==='you'||i==='alone'?i:PH[rank][(i||0)%PH[rank].length])+'.jpg';
/* nobody in particular: a plain grey person */
const blank=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#E4E2EC"/><circle cx="'+x+'" cy="'+(y-r*.2)+'" r="'+r*.3+'" fill="#8A84A3"/><path d="M'+(x-r*.52)+' '+(y+r*.6)+'a'+r*.52+' '+r*.46+' 0 0 1 '+r*1.04+' 0z" fill="#8A84A3"/>';
const face=(x,y,r,rank,i,o)=>{if(o&&o.grey)return blank(x,y,r);const id='ph'+(n++),w=Math.max(1.6,r*.07);
  return '<clipPath id="'+id+'"><circle cx="'+x+'" cy="'+y+'" r="'+(r-w/2)+'"/></clipPath><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#E4E2EC"/><image href="'+url(rank,i)+'" x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+')"/><circle cx="'+x+'" cy="'+y+'" r="'+(r-w/2)+'" fill="none" stroke="'+(i==='alone'?'#9A90C4':RC[rank])+'" stroke-width="'+w+'"/>'};
const initials=name=>String(name||'').trim().split(/\s+/).map(s=>s[0]||'').join('').slice(0,2).toUpperCase().replace(/[^\p{L}]/gu,'');
const init=(x,y,r,rank,name)=>{const t=initials(name);if(!t)return blank(x,y,r);
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#DCD6F3"/><text x="'+x+'" y="'+(y+r*.27)+'" text-anchor="middle" font-family="Instrument Sans,system-ui,sans-serif" font-weight="600" font-size="'+r*.76+'" fill="'+INK+'">'+t+'</text>'};
window.TECF={face,init,RC}})();
/* ---------- TECF.draw: the old drawn faces. "Why join" used them before its flat graphics (home.js) ----------
   Member faces by rank (illustrated). Rank 4 student, Rank 3 working engineer, Rank 2 experienced professional, Rank 1 retired expert. */
(function(){const RC={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
/* Illustrated member faces, drawn in a 100x100 box (circle radius 50) and scaled.
   Rank 4: young college student (hoodie, earphones / ponytail)
   Rank 3: working engineer (shirt, ID lanyard)
   Rank 2: experienced professional (blazer, tie, glasses, grey temples)
   Rank 1: retired expert (white hair, glasses, moustache / white bun, shawl) */
const SKINS=['#C68642','#A0663A','#8D5524','#D9A066','#B07848','#9C6B43'];
const INK='#16181F';
let FID=0;
function face(x,y,r,rank,i,opt){opt=opt||{};i=i||0;const id='f'+(FID++);
 const sk=SKINS[i%SKINS.length],fem=i%2===1,bg=opt.bg||RC[rank],grey=opt.grey;
 const hairDark=['#1E1A17','#2B211B','#151311'][i%3];
 let back='',body='',head='',top='',acc='';
 const eyes=`<circle cx="-7" cy="-5" r="2.3" fill="${INK}"/><circle cx="7" cy="-5" r="2.3" fill="${INK}"/>`;
 const smile=opt.sad?`<path d="M-6 9 Q0 6 6 9" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:`<path d="M-6.5 6 Q0 12 6.5 6" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const neck=`<rect x="-7" y="8" width="14" height="18" fill="${sk}"/><rect x="-7" y="8" width="14" height="6" fill="#000" opacity=".12"/>`;
 const headShape=`<ellipse cx="0" cy="-4" rx="18" ry="21" fill="${sk}"/><circle cx="-18" cy="-3" r="4" fill="${sk}"/><circle cx="18" cy="-3" r="4" fill="${sk}"/>`;
 const glasses=`<g fill="none" stroke="${INK}" stroke-width="1.8"><circle cx="-7.5" cy="-5" r="5.5"/><circle cx="7.5" cy="-5" r="5.5"/><path d="M-2 -5h4M-13 -6l-5 -2M13 -6l5 -2"/></g>`;
 if(rank===4){
   if(fem){back=`<path d="M-21 -6 Q-24 -30 0 -29 Q24 -30 21 -6 L22 24 Q12 30 0 28 Q-12 30 -22 24Z" fill="${hairDark}"/>`;
     top=`<path d="M-19 -8 Q-19 -27 0 -26 Q19 -27 19 -8 Q12 -20 -2 -18 Q-12 -17 -19 -8Z" fill="${hairDark}"/>`;
     body=`<path d="M-42 60 Q-42 27 0 25 Q42 27 42 60Z" fill="#F0E6D2"/><path d="M-42 60 Q-42 27 -14 25 L-8 60Z" fill="#E86A92"/><path d="M42 60 Q42 27 14 25 L8 60Z" fill="#E86A92"/>`;}
   else{top=`<path d="M-19 -6 Q-22 -31 -2 -30 Q12 -34 20 -22 Q22 -14 19 -6 Q16 -18 4 -19 Q-4 -15 -10 -18 Q-16 -15 -19 -6Z" fill="${hairDark}"/>`;
     body=`<path d="M-42 60 Q-42 26 0 24 Q42 26 42 60Z" fill="#3B4A7A"/><path d="M-15 24 Q0 36 15 24" stroke="#2A365C" stroke-width="5" fill="none"/><path d="M-5 30v12M5 30v12" stroke="#fff" stroke-width="1.6"/>`;
     acc=`<path d="M-21 -2 q-3 10 3 16" stroke="#fff" stroke-width="2" fill="none"/><circle cx="-20" cy="-1" r="2.5" fill="#fff"/>`;}
 }else if(rank===3){
   if(fem){back=`<path d="M-21 -8 Q-23 -30 0 -29 Q23 -30 21 -8 L21 12 Q10 16 0 14 Q-10 16 -21 12Z" fill="${hairDark}"/>`;
     top=`<path d="M-19 -6 Q-17 -27 0 -26 Q17 -27 19 -6 Q14 -16 4 -21 Q-6 -14 -19 -6Z" fill="${hairDark}"/>`;}
   else top=`<path d="M-19 -7 Q-20 -29 0 -28 Q20 -29 19 -7 Q17 -18 6 -20 Q-6 -21 -14 -17 Q-18 -13 -19 -7Z" fill="${hairDark}"/>`;
   body=`<path d="M-42 60 Q-42 26 0 24 Q42 26 42 60Z" fill="${fem?'#FFFFFF':'#DCE6FA'}"/><path d="M-9 23 L0 32 L9 23 L5 21 L0 27 L-5 21Z" fill="#fff" stroke="#9AA5C0" stroke-width="1.2"/>
     <path d="M-10 26 L-3 46 M10 26 L3 46" stroke="#2457D6" stroke-width="2.4"/><rect x="-6" y="44" width="12" height="12" rx="2" fill="#fff" stroke="#2457D6" stroke-width="1.6"/><rect x="-3" y="47" width="6" height="2" fill="#2457D6"/>`;
 }else if(rank===2){
   if(fem){back=`<circle cx="0" cy="-27" r="9" fill="${hairDark}"/>`;top=`<path d="M-19 -5 Q-20 -28 0 -27 Q20 -28 19 -5 Q14 -20 0 -20 Q-14 -20 -19 -5Z" fill="${hairDark}"/><path d="M-19 -5 q-1 -6 1 -10" stroke="#9A9A9A" stroke-width="2.5" fill="none"/>`;}
   else top=`<path d="M-19 -7 Q-20 -28 0 -28 Q20 -28 19 -7 Q16 -19 0 -20 Q-16 -19 -19 -7Z" fill="${hairDark}"/><path d="M-19 -7 q-1 -5 1 -9 M19 -7 q1 -5 -1 -9" stroke="#A8A8A8" stroke-width="3" fill="none"/>`;
   body=`<path d="M-42 60 Q-42 26 0 24 Q42 26 42 60Z" fill="#363B48"/><path d="M-10 24 L0 46 L10 24Z" fill="#fff"/>`+(fem?`<path d="M-10 24 L0 40 L10 24" stroke="#C9A227" stroke-width="2" fill="none"/>`:`<path d="M-3 27 L3 27 L4 44 L0 49 L-4 44Z" fill="#C0392B"/>`)+`<path d="M-10 24 L-16 30 L-6 50Z M10 24 L16 30 L6 50Z" fill="#2A2E38"/>`;
   acc=glasses;
 }else{
   if(fem){back=`<circle cx="0" cy="-26" r="10" fill="#E8E8E8" stroke="#BDBDBD" stroke-width="1"/>`;top=`<path d="M-19 -4 Q-21 -28 0 -27 Q21 -28 19 -4 Q15 -19 0 -19 Q-15 -19 -19 -4Z" fill="#ECECEC"/>`;
     body=`<path d="M-42 60 Q-42 26 0 24 Q42 26 42 60Z" fill="#8E2E4C"/><path d="M-42 60 Q-30 30 12 25 L42 46 L42 60Z" fill="#B8456A"/><circle cx="0" cy="-9" r="1.6" fill="#C0392B"/>`;}
   else{top=`<path d="M-19 -4 Q-21 -15 -16 -19 Q-18 -9 -17 -2Z M19 -4 Q21 -15 16 -19 Q18 -9 17 -2Z" fill="#EDEDED"/><path d="M-10 -22 q10 -5 20 0" stroke="#000" stroke-opacity=".1" stroke-width="1.5" fill="none"/>`;
     body=`<path d="M-42 60 Q-42 26 0 24 Q42 26 42 60Z" fill="#E9DCC3"/><path d="M-42 60 Q-42 26 -12 24 L-4 60Z M42 60 Q42 26 12 24 L4 60Z" fill="#7A5C3E"/>`;
     acc=`<path d="M-9 3 Q-4 0 0 2 Q4 0 9 3 Q4 6 0 4 Q-4 6 -9 3Z" fill="#EDEDED"/>`;}
   acc+=glasses+`<path d="M-12 -15 q3 -1.5 6 0 M6 -15 q3 -1.5 6 0" stroke="${INK}" stroke-opacity=".35" stroke-width="1.2" fill="none"/>`;
 }
 const sw=Math.max(1.8,r*.085),k=r/43;
 const filt=grey?` filter="url(#gs)"`:'';
 return `<g${filt}><circle cx="${x}" cy="${y}" r="${r}" fill="${grey?'#E7E7E7':bg}" stroke="${INK}" stroke-width="${sw}"/>
 <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r-sw/2}"/></clipPath>
 <g clip-path="url(#${id})"><g transform="translate(${x},${y+r*.1}) scale(${k})">${back}${body}${neck}${headShape}${top}${eyes}${smile}${acc}</g></g></g>`}
/* the grey filter is defined once for the whole page; drawings use it with filter="url(#gs)" */
try{const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="gs"><feColorMatrix type="saturate" values="0.05"/></filter></svg>';document.body.prepend(d.firstChild)}catch(e){}
window.TECF.draw=face;})();
