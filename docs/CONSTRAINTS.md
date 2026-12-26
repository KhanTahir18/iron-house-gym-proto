# Constraints

## Fixed by the Product Owner
- React with Vite.
- Node.js and Express where backend functionality is necessary.
- HTML and basic CSS.
- AI-generated images.
- Free hosting only; no paid APIs or services.
- No coding before plan approval.

## Consequences of free hosting (checked 26 Dec 2026; recheck before deploying)
- Render free web services sleep after 15 minutes idle and take about a minute to wake.
- They block SMTP ports 25, 465 and 587, so email must go through an HTTPS API.
- Their local files are lost on restart, so enquiries cannot be saved to disk.
- Render says not to use free instances for production. The Product Owner accepted this (Q13).
- Render static sites are free and are a separate service type from web services.
- Vercel's free Hobby plan is non-commercial only, so it does not suit a gym's website.
- A custom domain normally costs money; assume the host's free subdomain.

Sources: https://render.com/docs/free.md and https://vercel.com/docs/limits/fair-use-guidelines

## Time
One working day, assuming blocking questions are answered beforehand.
