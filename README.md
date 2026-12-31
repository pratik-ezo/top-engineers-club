# Top Engineers Club website

An initiative by Nanda's Engineering Classes. Live at https://pratik-ezo.github.io/top-engineers-club/

A static demo: every login, wallet and booking is kept in the visitor's own browser. No server, no real payments.

## Changing the site

1. Edit the readable files in **`src/`**. Never edit the html files or `assets/` in the main folder.
2. `npm install` (once), then `npm run build`. This writes small files to the main folder, which GitHub Pages shows.
3. Commit both. `npm start` shows `src/` at http://localhost:8080 while you work.

## Before launch: change these

Everything still made up is in two places:

- **`src/assets/config.js`**: WhatsApp number, channel and group links, social pages, prices, coupon, referral
  amounts and the 1-to-1 fee. An empty link shows "opens when the club launches" instead of a wrong page.
- **`src/assets/sample/`**: example members, jobs, seminars, partners, stories and wallets.

Confirm with Nanda's Engineering Classes:

- "20 years of Nanda's Engineering Classes" and "2,000+ former students" on the home page
- the open items under "To confirm before launch" on the legal page

## Rules of the club, as built

| | Free | Member | Mentor (Rank 1 to 3) |
|---|---|---|---|
| Jobs, free seminars, WhatsApp channel, Udemy course list, referral code | yes | yes | yes |
| Connect, job referrals, 1-to-1s, rank group, 4 meetups | | yes | yes |
| Give paid 1-to-1s (Rank 1 to 3) | | yes | yes |
| Teach courses, speaker slots, priority introductions | | | yes |

- **Age:** members must be 18 or older (`MIN_AGE` in `config.js`; also in `login.html`, `legal.html` and the FAQ).
- **Wallet:** a paid member's plan price goes in as plan credit. It can't be withdrawn. Member credit pays for
  1-to-1s, connections, the rank WhatsApp group and the first job referral (prices in `CLUB`, `config.js`). Mentor credit is
  only for 1-to-1s; the rest uses none. The member who gives a 1-to-1 keeps the full price.
  Money earned (referrals, 1-to-1s, teaching) can be spent or withdrawn. Spending uses credit first, and a cancelled
  booking paid from credit goes back to credit.
- **Courses:** links to Udemy, top 10 for each branch (`assets/courses-data.js`). Members pay Udemy. To change the list or add affiliate links,
  edit the Excel file and run `python3 tools/courses.py list.xlsx`. **1-to-1s:** one price for all (`CLUB.ONE`), paid from the wallet or the payment page.
- **Ranks:** 4 students and freshers, 3 one to four years, 2 five years or more, 1 experts and consultants.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: with and without a network, the ranks with the pain and the help side by side, 5-second quiz, free benefits, moving rows, FAQs |
| `login.html` | Log in; `?explorer=1` joins free; `?team=1` is the club team's preview (passcode: ask the team) |
| `plans.html`, `legal.html` | Plans and billing; privacy, terms and conduct (draft) |
| `onboarding.html` | Dashboard. Home shows tasks and a bill, then picks once all are done: 9 tasks on the Member plan, 9 on the Mentor plan with what they earned and their mentor tools, 7 free ones on the Free plan with the Member coupon (`COUPON` in `config.js`). See `src/assets/tasks.js`; introductions are in `mentor.js` |
| `seminars.html` | Seminars: 4 level meetups a year, upcoming seminars, saved seats (`seminars.js`), and speaker slots for mentors (`mentor.js`) |
| `network.html` | Grow network: members, connections, requests |
| `meetup.html` | 1-to-1 meetup: book mentors, guide mentees, finished sessions |
| `earn.html` | Wallet, referrals, 1-to-1 earnings, teaching |
| `jobs.html`, `courses.html`, `notifications.html`, `profile.html`, `settings.html` | As named |

## Files in `src/assets/`

- Deep violet and gold everywhere: `site.css` every page except the home page; `member.css` members' pages; `home.css` home page (doesn’t load `site.css`)
- `site.js` small script every page loads; `club.js` accounts, wallet, payments, notifications; `member.js` menu and popups
- `people.js` members and booking, shared by Grow network and 1-to-1 meetup; `faces.js` the illustrated faces; `badges/` the Member medal and Mentor crown (Noto Emoji by Google, Apache License 2.0)
- one script for each page, named after it

## For the real site

- A server must take over logins, passwords, member pages, wallets, referrals and payouts. The checks here are only for the demo.
- `payGateway` in `club.js` is where the payment gateway goes.
- "Fill from LinkedIn" uses sample profiles. `api/linkedin-proxy.worker.js` is a ready Cloudflare Worker that keeps the
  Apify token secret (steps are at the top of that file); `profile.js` needs its address.
- Installable as an app (PWA): `manifest.webmanifest`, `sw.js`, `assets/pwa.js`. The build updates the saved version by itself.
