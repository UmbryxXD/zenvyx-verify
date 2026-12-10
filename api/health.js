const env = require("../lib/env");

// Used by the bot's `pull check`. Never returns secrets - only which variables are missing.
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const missing = env.missing();
  res.status(200).json({ ok: missing.length === 0, missing, client_id: env.get("DISCORD_CLIENT_ID") || null, site: env.site(req) });
};
