// Cloudflare Pages Function → /api/stats
// Live follower counts via the official Instagram Graph API (business_discovery), cached 6h at the edge.
// Cloudflare → Workers & Pages → project → Settings → Variables and secrets:
//   IG_TOKEN, IG_BUSINESS_ID (your own IG business account), IG_USERNAME (the restaurant), optional FB_PAGE_ID + FB_TOKEN
export async function onRequest({ env }) {
  const out = {};
  const { IG_TOKEN, IG_BUSINESS_ID, IG_USERNAME, FB_PAGE_ID, FB_TOKEN } = env;
  try {
    if (IG_TOKEN && IG_BUSINESS_ID && IG_USERNAME) {
      const f = `business_discovery.username(${IG_USERNAME}){followers_count,media_count}`;
      const j = await (await fetch(`https://graph.facebook.com/v21.0/${IG_BUSINESS_ID}?fields=${encodeURIComponent(f)}&access_token=${IG_TOKEN}`)).json();
      if (j.business_discovery) out.instagram = { followers: j.business_discovery.followers_count, posts: j.business_discovery.media_count };
    }
    if (FB_PAGE_ID && FB_TOKEN) {
      const j = await (await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}?fields=followers_count,fan_count&access_token=${FB_TOKEN}`)).json();
      if (j.followers_count || j.fan_count) out.facebook = { followers: j.followers_count || j.fan_count };
    }
  } catch (e) {}
  out.updated = new Date().toISOString();
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=21600" } });
}
