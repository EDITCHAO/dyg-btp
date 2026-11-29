/**
 * Réveille Supabase avec une lecture publique d'une ligne.
 * Vercel appelle ce fichier via /api/keepalive.
 * GitHub Actions l'exécute aussi : node frontend/api/keepalive.js
 */
const fs = require('fs');
const path = require('path');

function publicConfig() {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    return { url: process.env.SUPABASE_URL, key: process.env.SUPABASE_ANON_KEY };
  }
  const file = path.join(__dirname, '..', 'public', 'admin', 'supabase-config.js');
  const text = fs.readFileSync(file, 'utf8');
  const url = (text.match(/SUPABASE_URL = '([^']+)'/) || [])[1];
  const key = (text.match(/SUPABASE_ANON_KEY = '([^']+)'/) || [])[1];
  if (!url || !key) throw new Error('config supabase introuvable');
  return { url, key };
}

async function ping() {
  const { url, key } = publicConfig();
  const res = await fetch(url + '/rest/v1/membres_equipe?select=id&limit=1', {
    headers: {
      apikey: key,
      Authorization: 'Bearer ' + key,
      Accept: 'application/json'
    }
  });
  if (!res.ok) throw new Error('supabase ' + res.status);
  return res.status;
}

async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== 'Bearer ' + secret) {
    res.status(401).json({ ok: false });
    return;
  }
  try {
    const status = await ping();
    res.status(200).json({ ok: true, status });
  } catch (err) {
    res.status(502).json({ ok: false });
  }
}

if (require.main === module) {
  ping()
    .then((status) => {
      console.log('supabase', status);
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}

module.exports = handler;
