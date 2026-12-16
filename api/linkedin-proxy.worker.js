// LinkedIn profile proxy for Top Engineers Club (Cloudflare Worker).
//
// Why: onboarding.html runs in the visitor's browser, so it must never hold
// the Apify token. This small worker keeps the token secret and calls the
// Apify actor harvestapi/linkedin-profile-scraper for the page.
//
// Set up (free Cloudflare account):
//   1. Create a Worker and paste this file.
//   2. Settings → Variables → add a secret named APIFY_TOKEN (your Apify API token).
//   3. Add a variable ALLOWED_ORIGIN = https://pratik-ezo.github.io
//   4. Deploy, then put the worker's URL in PROFILE_API at the top of the
//      script in onboarding.html.
//
// Cost: the actor charges per profile read (see its Apify page for the current price).

const ACTOR = 'harvestapi~linkedin-profile-scraper';
const LINKEDIN = /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]{3,100}\/?(\?.*)?$/i;

export default {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN || '*';
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('Use POST', { status: 405, headers: cors });

    let url = '';
    try { ({ url } = await request.json()); } catch (e) { /* bad body */ }
    if (!url || !LINKEDIN.test(url)) {
      return Response.json({ error: 'Send {"url": "<LinkedIn profile link>"}' }, { status: 400, headers: cors });
    }

    // Runs the actor and waits for the result (one profile).
    const api = `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?token=${env.APIFY_TOKEN}`;
    const run = await fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ queries: [url], profileScraperMode: 'Profile details no email ($4 per 1k)' }),
    });
    if (!run.ok) return Response.json({ error: 'Profile lookup failed' }, { status: 502, headers: cors });

    const items = await run.json();
    const p = Array.isArray(items) ? items[0] : items;
    if (!p || !p.firstName) return Response.json({ error: 'Profile not found or not public' }, { status: 404, headers: cors });

    // Send back only the fields the onboarding page uses.
    const keep = ({ publicIdentifier, linkedinUrl, firstName, lastName, headline, location, photo,
      experience, education, skills, certifications }) =>
      ({ publicIdentifier, linkedinUrl, firstName, lastName, headline, location, photo,
        experience, education, skills, certifications });
    return Response.json(keep(p), { headers: cors });
  },
};
