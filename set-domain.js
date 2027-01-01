// Runs during the Vercel build: puts the live web address into the SEO tags and sitemap.
// Set SITE_DOMAIN in Vercel when you buy a domain (for example: honeycrowndental.com).
const fs = require("fs");
const domain = (process.env.SITE_DOMAIN || process.env.VERCEL_PROJECT_PRODUCTION_URL || "").replace(/^https?:\/\/|\/+$/g, "");
if (process.env.VERCEL && domain) {
  for (const file of ["public/index.html", "public/robots.txt", "public/sitemap.xml"])
    fs.writeFileSync(file, fs.readFileSync(file, "utf8").replaceAll("YOUR-DOMAIN", domain));
  console.log("Domain set to " + domain);
} else console.log("Domain left unchanged (not a Vercel build).");
