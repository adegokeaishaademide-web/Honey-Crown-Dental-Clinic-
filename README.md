# Honey Crown Dental Clinic website

HTML, CSS and JavaScript with one Vercel serverless function (`api/appointment.js`) that emails booking requests through Resend.
No packages to install. Fonts and icons load from Google Fonts and cdnjs.

## 1. Email service
1. Create an account at resend.com **using honeycrowndentalclinic@gmail.com**.
2. Create an API key and copy it. Never put it in a file or on GitHub.

## 2. GitHub
1. Unzip the project on a computer.
2. Create a new repository on github.com (Private is fine).
3. Choose "uploading an existing file", drag in everything INSIDE the `honey-crown` folder, then Commit.
   `package.json` and `vercel.json` must be at the top level of the repository.

## 3. Vercel
1. At vercel.com, sign in with GitHub and choose Add New > Project, then import the repository.
2. Leave Framework Preset as "Other". `vercel.json` already sets the build.
3. Add these Environment Variables:

| Name | Value |
|---|---|
| RESEND_API_KEY | the key from step 1 |
| FROM_EMAIL | Honey Crown Website <onboarding@resend.dev> |
| TO_EMAIL | honeycrowndentalclinic@gmail.com |

4. Click Deploy. If you add or change a variable later, redeploy.

`onboarding@resend.dev` only delivers to the email that owns the Resend account.
With your own domain: verify it in Resend, change FROM_EMAIL, add the domain in Vercel, and set SITE_DOMAIN.

## 4. Check the live site
- Send a test booking and look in the clinic inbox and spam folder.
- Tap each Book This Service button, the floating WhatsApp button, phone numbers, email, social links and the map.
- Submit `https://your-site/sitemap.xml` in Google Search Console and create a Google Business Profile.

## Editing
- Prices and services: `public/js/config.js`
- Page text and hours: `public/index.html` (hours appear in the hours section, contact section and structured data)
- Pictures: replace files in `public/images` using the same names
- Reviews: the testimonials section holds placeholders. Add only genuine reviews, or delete that section.

## Good to know
The form has validation, duplicate protection and a spam trap, but no rate limiting. If spam appears, add a rule in Vercel Firewall.
