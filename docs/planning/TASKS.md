# Tasks
Each task is one reviewable commit. "Depends" lists what must exist first; other tasks can be done in any order.
Status: [ ] to do, [x] done.

| ID | Task | Depends | Requirements | Done when |
|----|------|---------|--------------|-----------|
| [x] T01 | Scaffold `client/` with Vite and React; `.gitignore` | - | NFR-09 | Dev server and production build run; `.env` is ignored |
| [x] T02 | Design tokens, fonts, base styles, `content.js` with placeholders, `ImagePlaceholder` | T01 | NFR-14, NFR-16 | Colours and type match the plan; content is in one file |
| [x] T03 | `Header` with anchor links and mobile menu | T02 | FR-01, NFR-01, NFR-14 | All links jump correctly; menu works by keyboard at 360 px and closes on selection |
| [ ] T04 | `Hero` and `Intro` | T02 | FR-02, NFR-01 | Name and intro placeholder appear first; both buttons jump to their sections |
| [ ] T05 | `Facilities` and `Amenities` | T02 | FR-03, FR-04, NFR-12 | Lists render from `content.js`; placeholders keep their size |
| [ ] T06 | `Trainers` and `Pricing` | T02 | FR-05, FR-06 | Each entry shows all fields; no invented values |
| [ ] T07 | `Visit` and `Footer` | T02 | FR-07, FR-08, FR-09, NFR-15 | Every day, address, contact and privacy placeholder shown |
| [ ] T08 | Motion and hover states | T03-T07 | NFR-14 | Matches mockups; nothing stays hidden; off with reduced motion |
| [ ] T09 | Express server with validation and honeypot, plus tests | - | FR-11, NFR-04, NFR-11 | Tests reject bad, long and oversized input; no stack traces returned |
| [ ] T10 | CORS, rate limit, Helmet, `trust proxy` | T09 | NFR-06, NFR-07, NFR-08 | Sixth request in the window is refused; other origins get no CORS access |
| [ ] T11 | Email delivery through Resend | T09 | FR-12, NFR-05, NFR-09 | Test with a fake sender passes; missing key fails safely |
| [ ] T12 | `EnquiryForm` with validation and states, connected to API | T02, T09-T11 | FR-10, FR-11, FR-13, NFR-17 | Labelled fields; input kept on failure; fallback contact shown; real email received |
| [ ] T13 | Responsive, accessibility and performance pass | T03-T08, T12 | NFR-01, NFR-02, NFR-12, NFR-13, NFR-14 | Checked at 360, 768, 1280 px; Lighthouse targets recorded; untested browsers listed |
| [ ] T14 | README and deployment to Render with static-site security headers | T13 | NFR-03, NFR-08, NFR-16, NFR-17 | Site and API live on HTTPS; page loads while API sleeps |
| [ ] T15 | Release check | T14 | NFR-10, all FR | `npm audit` has no unresolved high/critical; acceptance criteria verified; placeholders listed |

## Progress
- 26 Dec 2026: T01-T03 done. T04: Hero done, Intro to do. T08: Header and Hero motion done, rest to do.
- Checked in Chromium at 360, 768 and 1280 px. Other browsers not tested.

Launch also needs real content and images: no placeholder may reach production.
