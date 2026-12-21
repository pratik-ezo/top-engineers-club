# Top Engineers Club website

An initiative by Nanda's Engineering Classes. Live at https://pratik-ezo.github.io/top-engineers-club/

## Login, referrals and wallet (demo)

- **Login:** WhatsApp code first (demo code 123456), or Continue with Gmail (demo: asks for the Gmail address
  only; the live site will use Google's own sign-in). Email and password login was removed.
- **Stay logged in for 30 days:** each WhatsApp code is a paid WhatsApp message, so a login lasts 30 days on that
  device (`SESSION_DAYS` in assets/site.js). A new code is needed only after 30 days, after "Log out", or on a new
  device. Opening the login page while logged in shows "You're still logged in" instead of sending a code.
  Real site: a secure, httpOnly session cookie with Max-Age 30 days, set by the server.
- **Connect LinkedIn (step 2 of login):** right after the first login we ask for the LinkedIn profile link
  (skippable). It is saved per member, shown on the Explorer page (add or change it there), and filled in for
  setup step 2 so a paying member only taps Submit. "Sign In with LinkedIn" only shares name, email and photo,
  so the profile link is still needed to read work history.
- **Referral codes:** every member has a code (TEC + 6 letters and numbers) and an invite link `index.html?ref=CODE`.
- **Wallet:** earnings, referral rewards, course purchases and UPI withdrawals, with history.
- **Rules** are in one place, `CLUB` in `assets/site.js`: fee 1,000, friend's discount 100, referral reward 200,
  smallest withdrawal 500 (all in rupees).
- Everything is kept in the browser for now. When real members join, a small backend must take over logins,
  referral checks, wallet balances and payouts.

## Shared files (assets/)

- `site.css`: colour rules (one colour per rank), icon style, WhatsApp help button
- `site.js`: member ID, setup and profile progress helpers, WhatsApp help button (support number `SUPPORT_WA`)
- `icons.svg`: the icon set used on every page
- `faces.js`: the illustrated member faces by rank (Rank 4 student, Rank 3 working engineer, Rank 2 experienced professional, Rank 1 retired expert)
- `home.css`, `home.js`: the home page pictures: the before-and-after hero, the four "Why join" rank cards and the seminar faces. Example art only, no member data
- `jobs-data.js`: example jobs shared by the dashboard and the Jobs page
- `sample-profiles.json`: demo LinkedIn answers, loaded only when a member submits a link
- `og-image.png`: the preview picture WhatsApp and LinkedIn show for the site link

## Versions

**Version 2.0 (16 Dec 2026)**: member area added: log in, onboarding (payment, LinkedIn profile, photo,
career preferences and rank), member dashboard (learn, events, jobs, earn, Mentor badge), courses,
jobs board, admin panel and WhatsApp help button. Member ID at first login.

**Version 1.0 (15 Dec 2026)**: public website (`index.html`).

## Pages

| Page | What it does |
|---|---|
| `index.html` | Public website: ranks, 5-second quiz, benefits, members, events, FAQ, apply form |
| `login.html` | Member log in (sample). Pick a sample member to preview |
| `onboarding.html` | The one page for every member, free or paid: a left menu (Home, Learn, Events, Jobs, Earn, Wallet, Upgrade or My profile) with the dashboard inside. Buttons listed in `MEMBER_ONLY` (assets/site.js) show an "Upgrade for ₹1,000" popup to free members. | 
| `profile.html` | My profile in 4 sections, 25% each: basic details, work & education, skills & resume, preferences & rank. Optional "Fill from LinkedIn" at the top. No payment here. |
| `onboarding.html` | Member dashboard: photo with a LinkedIn-style rank ribbon (shows MENTOR and a medal once earned), profile completion %, Learn benefits (meetups, 1-to-1 sessions, courses), seniors, events, jobs, and Earn at the bottom: requests, classes and the Mentor badge (10 hours of recorded 1-to-1 mentoring, reviewed by a Rank 1 expert; Rank 1 members see the review queue) |
| `admin.html` | Admin panel for the club team (button below the login card): summary, members by rank, searchable members table, member details with rank change, rank claims to approve or reject, CSV download. On the real site it must sit behind an admin login |
| `courses.html` | Member courses: 5 courses free with membership (video, mark completed, claim a printable certificate) and 5 advanced paid versions (Buy course ₹500 unlocks them) |
| `jobs.html` | Jobs for you: openings shared by members, filtered to the member's rank by default, with search, type, location and referral filters; Apply or Ask for referral; Share a job with a link, image or document |

Each member gets a 9-character member ID (capital letters and numbers, no 0/O or 1/I) the first time they log in.
In this sample it's made in the browser; the real site should make it on the server and check it's not already used.

A floating WhatsApp button (with a "Need any help?" bubble) opens a chat with support. The number is `SUPPORT_WA` near the end of each page.

This is a sample version. Forms, payment and log in don't send or store anything on a server.
Sample members and their data are made up.

## Connecting the LinkedIn profile API

Step 1 of onboarding reads a member's public LinkedIn profile with the Apify actor
`harvestapi/linkedin-profile-scraper`. The Apify token must stay secret, so the page calls a
small proxy, not Apify directly:

1. Deploy `api/linkedin-proxy.worker.js` as a Cloudflare Worker (steps are at the top of the file).
2. Put the worker's URL in `PROFILE_API` near the top of the script in `profile.html` (the LinkedIn fill).

Until then, onboarding shows sample profile data. In the sample, a link ending in `/in/error` shows what
happens when a profile can't be read: the member is asked to fill in the form by hand.

The profile form covers the actor's fields: basics, about, location, open to work, hiring, LinkedIn stats,
experience, education, skills, certifications, languages, projects, honors and awards, courses,
publications, volunteering and patents. `moreProfiles` (other people) is not kept.

## Free Explorer tier

- **Join free:** `login.html?explorer=1` asks for a name and a WhatsApp number (demo code 123456) and opens `onboarding.html`.
- **Email or Google login without a phone number:** opens `onboarding.html`; the member-only buttons ask for an upgrade, and the number must be added and checked before a WhatsApp number is added and checked.
- **What Explorers get:** pick a rank, see event dates, register for open talks (`open:true` in `assets/events-data.js`), preview 3 jobs, join the AI tools waiting list. Meetups, applying for jobs, courses, referrals and the wallet are for paid members.
- **Becoming a member:** the member page links to `plans.html`. Anyone who has paid, or finished setup, skips the Explorer page.
- **Shared code:** `exGet`/`exSave`, `hasPaid`, `signOut`, `quizRankGet`/`quizRankSet` and `RANK_INFO` are in `assets/site.js`.

## Legal pages

`legal.html` has the privacy policy, terms of use and code of conduct (a draft for Nanda to confirm; it lists the open points).

## Plans and billing (`plans.html`)

- **Free** ₹0 (job portal with apply links, a free online seminar, WhatsApp channel, rank check). **Member** ₹2,000 a year. **Mentor** ₹4,000 a year, for Rank 3, 2 and 1 after approval.
- **Rank discount** (`RANK_DISC` in `assets/site.js`): Rank 4 ₹1,000, Rank 3 ₹750, Rank 2 ₹500, Rank 1 ₹250. A friend's referral code takes another ₹100 off. Prices come from `planPrice(plan, rank, ref)`.
- **Flow:** the visitor picks a rank and a plan on `plans.html` (saved as `tec-plan-pick`), joins free, then asks the team for the rank discount on WhatsApp (payment is not on the site yet). The plan, amount and date are saved with the member's setup (`st.plan`, `st.paidAmt`, `st.paidOn`).
- **Billing view:** paid members see their plan, amount, receipt and renewal date on `plans.html`, and can ask to upgrade Member to Mentor (+₹2,000).
- Seminar topics and sample events are in `assets/events-data.js`.

## Who can open which page (demo)

- Dashboard, Jobs and Courses: only members who are logged in, have paid and finished setup.
  Not logged in → login page. Free member → Explorer page. Paid but setup not done → setup.
- Setup (onboarding): logged in.
- Sample members (`?rank=1..4`) and the admin panel: club team only, after the team passcode
  Open `login.html?team=1` to enter it (the Team login link is hidden from visitors and shows only
  on a device that already has team access). The passcode is not printed on the page; ask the club team.
  "End team access on this device" turns it off.
- Real site: the server must do these checks; the browser checks here are for the demo only.


## Smaller files for going live (optional)

`npm install` then `npm run build` writes a shrunk copy of the site to `dist/` (HTML, CSS and JS minified; about 10% smaller after the compression GitHub Pages already applies). The files in the main folder stay readable for editing. The live site currently serves the main folder as it is; to serve `dist/` instead, GitHub Pages has to be set to deploy from a GitHub Actions workflow.

## Member area

`onboarding.html` is the member page (dashboard). It, `profile.html`, `jobs.html` and `courses.html` share one menu from `assets/member.js` and `assets/member.css`. Free and paid members see the same pages; buttons listed in `MEMBER_ONLY` (`assets/site.js`) show free members a small lock and the "Upgrade for ₹1,000" popup.

## Install as an app (PWA)

The site can be installed on a phone like an app. No Play Store or APK is needed.

- `manifest.webmanifest`: app name, colours, icons and start page
- `sw.js`: service worker. Pages load from the network first and fall back to the saved copy when offline (`offline.html` shows if a page was never saved). Files in `assets/` load from the saved copy first. Change `VERSION` in `sw.js` after a release so phones drop old files.
- `assets/pwa.js`: registers the service worker and shows the small "Install" button (Android/Chrome) or the "Share, Add to Home Screen" hint (iPhone Safari). Hidden for 7 days after a member taps ×.
- `assets/icons/`: app icons (192, 512, maskable 512, Apple touch icon), drawn from the logo bars
- Every page has the manifest, theme colour and `pwa.js` lines in its `<head>`. All paths are relative, so it works at a domain root (Hostinger) and in a subfolder (GitHub Pages).
- Needs HTTPS. GitHub Pages and Hostinger's free SSL both provide it.
- Not done yet: push notifications. They need a server to store each member's subscription and send messages.

## Before launch: confirm with Nanda’s Engineering Classes
- Trust strip on the home page: "20 years of Nanda’s Engineering Classes" and "2,000+ former students".
- The club's WhatsApp number (`SUPPORT_WA` in `assets/site.js`; it is a placeholder now).
- The open items listed under "To confirm before launch" on the legal page.
- The sample members, stories, seminars and jobs on the home page (marked "Sample") are replaced by real ones.
