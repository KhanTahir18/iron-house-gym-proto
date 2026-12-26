# One-day development plan (Approved 26 Dec 2026, about 8 working hours)

Design gate: a design proposal must be approved before the website is implemented.

Before the day: provide the recipient email address, create the hosting and email accounts, and gather whatever content is ready.

| Time | Work | Done when |
|------|------|-----------|
| 0:00-0:45 | Scaffold client and server; deploy empty versions | Both are live |
| 0:45-2:45 | Page structure, navigation, all content sections | Every section renders from `content.js` |
| 2:45-4:00 | Responsive styling | Works at 360, 768, 1280 px |
| 4:00-5:30 | Form, API, validation, email delivery | Real enquiry arrives from the live site |
| 5:30-6:15 | Security measures | NFR-03 to NFR-11 checked |
| 6:15-7:00 | Images and real content | Images optimised; placeholders listed |
| 7:00-8:00 | Testing, fixes, README, final deploy | Acceptance criteria checked |

Deploying first exposes hosting problems early.

**If time runs short,** cut visual polish and animation first. Do not cut security, the form or mobile layout.

**Launch gate:** no placeholders remain. Missing content can delay launch even if the build is finished.
