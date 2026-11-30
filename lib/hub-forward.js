// Sends a copy of every visit, booking click and lead to Website Analytics on the RGS Tools hub, where the
// client can see it inside their HighLevel sub-account (or at /analytics) and it can be grouped with their
// other websites. The site keeps working exactly as before; this only adds the copy.
//
// Turn on with two Railway variables:
//   ANALYTICS_SITE_ID=site_xxxxxxxxxxxx   (from /analytics/admin → Copy setup)
//   ANALYTICS_HUB_URL=https://app.revenuegeneratingsolutions.com   (optional, this is the default)
// On first start it also sends the history this site already has (up to 180 days).
const SITE = process.env.ANALYTICS_SITE_ID || '';
const HUB = (process.env.ANALYTICS_HUB_URL || 'https://app.revenuegeneratingsolutions.com').replace(/\/$/, '');
const on = /^site_[a-f0-9]{12}$/.test(SITE);

let queue = { views: [], events: [], leads: [] };
let timer = null;
let sending = false;

async function post(batch) {
  const r = await fetch(`${HUB}/ca/ingest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ site: SITE, ...batch }),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`hub said ${r.status}`);
}

async function flush() {
  timer = null;
  if (sending) return schedule();
  const batch = queue;
  if (!batch.views.length && !batch.events.length && !batch.leads.length) return;
  queue = { views: [], events: [], leads: [] };
  sending = true;
  try {
    await post(batch);
  } catch (e) {
    // put it back (bounded) and try again later
    const cap = (a, b) => [...a, ...b].slice(-5000);
    queue = { views: cap(batch.views, queue.views), events: cap(batch.events, queue.events), leads: cap(batch.leads, queue.leads) };
    console.warn('[analytics] hub forward failed, will retry:', e.message);
    setTimeout(schedule, 60_000);
  } finally {
    sending = false;
  }
}
function schedule() {
  if (!timer) timer = setTimeout(flush, 5000);
}
const add = (kind, row) => {
  queue[kind].push(row);
  schedule();
};

// Wraps the store so its writes are copied; reads are untouched.
function wrap(store) {
  if (!on) return store;
  const w = Object.create(store);
  w.insertView = async (v) => { await store.insertView(v); add('views', v); };
  w.insertEvent = async (e) => { await store.insertEvent(e); add('events', e); };
  w.upsertLead = async (l) => { await store.upsertLead(l); add('leads', l); };
  w.init = async () => {
    await store.init();
    backfill(store).catch((e) => console.warn('[analytics] hub backfill failed:', e.message));
    console.log(`[analytics] forwarding to Website Analytics (${SITE})`);
  };
  return w;
}

// Once per site ID: send what this site already recorded. The hub skips duplicates, so a repeat is harmless.
async function backfill(store) {
  const flag = `hub_backfill_${SITE}`;
  if ((await store.getSetting(flag)) === 'done') return;
  const since = new Date(Date.now() - 180 * 864e5);
  const views = await store.viewsSince(since);
  const events = await store.eventsSince(since);
  const leads = await store.leads();
  for (let i = 0; i < views.length; i += 2000) await post({ views: views.slice(i, i + 2000), events: [], leads: [] });
  for (let i = 0; i < events.length; i += 2000) await post({ views: [], events: events.slice(i, i + 2000), leads: [] });
  for (let i = 0; i < leads.length; i += 200) await post({ views: [], events: [], leads: leads.slice(i, i + 200) });
  await store.setSetting(flag, 'done');
  console.log(`[analytics] sent history to Website Analytics: ${views.length} page views, ${leads.length} leads`);
}

module.exports = { wrap, enabled: on };
