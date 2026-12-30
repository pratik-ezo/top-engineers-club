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
/* ---------- prices and rules ----------
   Plans, rewards and withdrawals are in rupees. GROUP, REFER, FIND, CONNECT and CONNECT_SAME are in TEC coins.
   ONE is both: a 1-to-1 costs 499 TEC coins or ₹499. Members get 1 TEC coin for every ₹1 they pay for their plan. */
const CLUB={FEE:1999,MENTOR:3999,ONE:499/* one 1-to-1. The member who gives it keeps all of it: the club takes no share */,GROUP:299/* TEC coins used once, when a member joins their rank's WhatsApp group */,REFER:399/* TEC coins used once, when a member asks for their first referral */,FIND:249/* TEC coins used each time a member asks the club team to find more jobs for them */,CONNECT:99/* TEC coins used each time someone accepts a member's connect request; sending is free */,CONNECT_SAME:49/* the same, when that person has the member's own rank */,REF_REWARD:200,REF_DISCOUNT:100,WITHDRAW_MIN:500,MIN_AGE:18/* youngest age to join */};
const PLANS={member:{name:'Member',base:CLUB.FEE},mentor:{name:'Mentor',base:CLUB.MENTOR}};
/* coupon for free members, on their Home and the Plans page: OFF rupees off the Member plan,
   for DAYS days from the first time each member sees it */
const COUPON={CODE:'MEMBER500',OFF:500,DAYS:7};
/* courses are on Udemy: the list and prices are in assets/courses-data.js */
