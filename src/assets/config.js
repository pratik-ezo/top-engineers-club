/* ==================== CHANGE BEFORE LAUNCH ====================
   Everything that is still a placeholder lives here (and in assets/sample/). Nothing else needs editing.
   An empty '' means "not ready yet": the site then hides the link or says it opens at launch,
   so visitors never land on a wrong or made-up page. */
const SITE={
 /* the club's WhatsApp number: country code + number, digits only */
 WHATSAPP:'917666555854',
 /* invite links */
 WHATSAPP_CHANNEL:'',
 WHATSAPP_GROUP:{1:'',2:'',3:'',4:''},
 /* "Rate us on Google Maps" task: SAMPLE link, a Google Maps search. Put the club's own review link here */
 GOOGLE_REVIEW:'https://www.google.com/maps/search/?api=1&query=Nanda%27s+Engineering+Classes+Mulund+West',
 /* the club's own pages, for example 'https://www.instagram.com/your-page/' */
 SOCIAL:{instagram:'',linkedin:'',youtube:'',facebook:'',x:''}
};
/* ---------- prices and rules, in rupees ---------- */
const CLUB={FEE:1999,MENTOR:3999,ONE:500,REF_REWARD:200,REF_DISCOUNT:100,WITHDRAW_MIN:500};
const PLANS={member:{name:'Member',base:CLUB.FEE},mentor:{name:'Mentor',base:CLUB.MENTOR}};
/* coupon for free members, on their Home and the Plans page: OFF rupees off the Member plan,
   for DAYS days from the first time each member sees it */
const COUPON={CODE:'MEMBER500',OFF:500,DAYS:7};
/* courses are on Udemy: the list and prices are in assets/courses-data.js */
