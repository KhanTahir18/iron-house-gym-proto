# Recommended architecture (Proposed)

```
Browser
  |-- loads --> React/Vite static site   (Render Static Site)
  |-- POST /api/enquiry --> Express API  (Render free Web Service)
                               |-- HTTPS --> email API --> gym inbox
```

## Why
- The page is static, so it loads without waiting for the server to wake.
- Express exists only because the form needs a server to validate input and hold the email key.
- No database, login or CMS is required.

## Layout
```
client/   src/components/, src/content.js, src/styles.css, public/images/
server/   index.js
```

## API
`POST /api/enquiry`: validate, check honeypot, rate limit, send email, return success or a generic error.

## Dependencies
- client: react, react-dom, vite, @vitejs/plugin-react
- server: express, cors, helmet, express-rate-limit
- Built-in `fetch` calls the email API, so no email SDK. Validation is hand-written.

## Implementation notes
- Set Express `trust proxy` correctly, or rate limiting may treat all visitors as one.
- Helmet covers only the API. Set static-site headers in the host's settings.
- Resend's test sender delivers only to the account owner's address; other recipients need a verified domain. Confirm before building.

## Alternative considered
A hosted form service would remove Express, but adds a third party and changes how the approved backend is used. Not recommended without your approval.
