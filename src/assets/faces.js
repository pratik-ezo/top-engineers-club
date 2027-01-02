/* People in the pictures. Two kinds, and they are never mixed:
   TECF.face: a real photo, only where nobody is named ("the community"). Free photos from Pexels, see PHOTO-CREDITS.md.
   TECF.init: a circle with initials, wherever there is a name, a quote or a profile. A stock photo must never stand in for a named
   member: Pexels doesn't allow it to look like these people support the club. Members' own photos go here later.
   Both draw inside an svg: x,y centre, r radius, rank 1 to 4 (the level). */
(function(){const RC={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const PH={1:['e1','e2'],2:['s1','s2','s3'],3:['p1','p2','p3','p4'],4:['f1','f2','f3','f4','f5']},INK='#16181F';
let n=0;
const url=(rank,i)=>'assets/people/'+(i==='you'?'you':PH[rank][(i||0)%PH[rank].length])+'.jpg';
/* nobody in particular: a plain grey person */
const blank=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#E4E2EC"/><circle cx="'+x+'" cy="'+(y-r*.2)+'" r="'+r*.3+'" fill="#8A84A3"/><path d="M'+(x-r*.52)+' '+(y+r*.6)+'a'+r*.52+' '+r*.46+' 0 0 1 '+r*1.04+' 0z" fill="#8A84A3"/>';
const face=(x,y,r,rank,i,o)=>{if(o&&o.grey)return blank(x,y,r);const id='ph'+(n++),w=Math.max(1.6,r*.07);
  return '<clipPath id="'+id+'"><circle cx="'+x+'" cy="'+y+'" r="'+(r-w/2)+'"/></clipPath><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#E4E2EC"/><image href="'+url(rank,i)+'" x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+')"/><circle cx="'+x+'" cy="'+y+'" r="'+(r-w/2)+'" fill="none" stroke="'+RC[rank]+'" stroke-width="'+w+'"/>'};
const initials=name=>String(name||'').trim().split(/\s+/).map(s=>s[0]||'').join('').slice(0,2).toUpperCase().replace(/[^\p{L}]/gu,'');
const init=(x,y,r,rank,name)=>{const t=initials(name);if(!t)return blank(x,y,r);
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#DCD6F3"/><text x="'+x+'" y="'+(y+r*.27)+'" text-anchor="middle" font-family="Instrument Sans,system-ui,sans-serif" font-weight="600" font-size="'+r*.76+'" fill="'+INK+'">'+t+'</text>'};
window.TECF={face,init,RC}})();
