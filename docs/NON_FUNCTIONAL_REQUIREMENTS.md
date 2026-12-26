# Non-functional requirements
Status: Draft. Numeric targets are proposed.

## Responsiveness and compatibility
- NFR-01: No horizontal scrolling from 360 px up; check at 360, 768 and 1280 px.
- NFR-02: Current Chrome, Safari, Firefox and Edge.

## Security
- NFR-03: HTTPS for site and API.
- NFR-04: Server validates type, length and format; request body size is capped.
- NFR-05: No unescaped user input in pages or emails; email headers are never built from raw input.
- NFR-06: Rate limiting and a hidden honeypot field on the form endpoint.
- NFR-07: CORS allows only the site's origin. CORS does not stop bots or scripts.
- NFR-08: Security headers on both the static site and the API.
- NFR-09: Secrets only in server environment variables.
- NFR-10: `npm audit` reviewed before release; no unresolved high or critical issues.
- NFR-11: Errors do not expose stack traces or configuration.

These reduce common risks. They do not guarantee the site is secure.

## Performance
- NFR-12: Compressed, correctly sized images; lazy loading below the first screen.
- NFR-13: Target Lighthouse mobile scores of 85+ for performance and 90+ for accessibility.

## Accessibility and usability
- NFR-14: Semantic headings, alt text, labelled inputs, visible focus, readable contrast.

## Privacy
- NFR-15: Collect only the fields needed; tell visitors how they are used (Q12).

## Maintainability
- NFR-16: Content editable in one data file; README covers setup and deployment.

## Availability
- NFR-17: No uptime guarantee on free hosting. The page itself must load even when the API is asleep.
