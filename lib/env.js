// Shared helpers: find the site address and report missing Vercel variables.
const REQUIRED = ["DISCORD_CLIENT_ID", "DISCORD_CLIENT_SECRET", "PULL_RELAY_KEY", "PULL_RELAY_WEBHOOK"];
const clean = (v) => String(v || "").trim().replace(/^["']|["']$/g, "");
exports.get = (name) => clean(process.env[name]);
exports.missing = () => REQUIRED.filter((n) => !clean(process.env[n]));
// SITE_URL is optional now: if it is not set we use the address the visitor is on.
exports.site = (req) => {
  const set = clean(process.env.SITE_URL).replace(/\/+$/, "");
  if (set) return /^https?:\/\//i.test(set) ? set : `https://${set}`;
  const host = (req && req.headers && (req.headers["x-forwarded-host"] || req.headers.host)) || "";
  return host ? `https://${host}` : "";
};
