# Implementation plan
Status: approved by the Product Owner on 26 Dec 2026, including P1-P5.

## Approved design (26 Dec 2026)
The "IRON HOUSE Design Proposal" canvas: https://claude.ai/code/artifact/4e9052da-2933-4471-867b-ae314d9415a0
It is private to the Product Owner, so the values agents need are recorded here.

| Item | Value |
|------|-------|
| Colours | background `#111213`, surface `#1C1E20`, light band/text `#E8E6E1`, secondary text `#A3A6AA`, action `#FF5A1F` (dark text on it) |
| Lines | dividers `#34373B`, input borders `#6F747A` |
| Type | Anton (headings, prices, uppercase); Inter 400/500/600 (body 16 px) |
| Spacing | section padding 80/48 px desktop, 48/20 px mobile |
| Hero | image above a large "IRON HOUSE" heading; "Enquire now" and "See pricing" |
| Motion | entrance: nav drop, hero settle, heading rise, intro fade; scroll fade-up; hover lift; all off for reduced motion |
| Images | placeholders until the Product Owner supplies images |

## Sections and components
| # | Section (anchor) | Component | Layout |
|---|------------------|-----------|--------|
| 1 | Navigation | `Header` | links: Facilities, Trainers, Pricing, Visit; button: Enquire now |
| 2 | Hero | `Hero` | image, then heading beside intro and buttons |
| 3 | Introduction | `Intro` | light band, two columns |
| 4 | Facilities (`#facilities`) | `Facilities` | three image cards |
| 5 | Amenities | `Amenities` | single wrapping row |
| 6 | Trainers (`#trainers`) | `Trainers` | three text cards, no portraits |
| 7 | Pricing (`#pricing`) | `Pricing` | light band, three plan cards |
| 8 | Hours, location, contact (`#visit`) | `Visit` | two columns |
| 9 | Enquiry (`#enquire`) | `EnquiryForm` | heading beside form |
| 10 | Footer | `Footer` | name, privacy note, image disclosure |

Shared: `ImagePlaceholder`. Data: `content.js`. Styles: `styles.css`.
Three zones, trainers and plans are placeholder counts; the lists render however many entries exist.

## Assets
| Asset | State |
|-------|-------|
| Hero image (wide and mobile crop) | placeholder |
| Three facility images | placeholder |
| Anton and Inter | Google Fonts, free |
| Menu icon | inline SVG |

## Backend
`POST /api/enquiry` in `server/`: JSON body with `name`, `contact`, `message` and a hidden honeypot.
It checks the origin (CORS), size, rate and fields, then sends a plain-text email through Resend's HTTPS API.
Success returns `{ "ok": true }`; failure returns a safe message. Nothing is stored or logged from the enquiry.

Environment variables: `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM`, `ALLOWED_ORIGIN`, `PORT` (server); `VITE_API_URL` (client, not secret).

## Order
Frontend (T01-T08), backend (T09-T11), connection and release (T12-T15). See `TASKS.md`.
This replaces "deploy empty versions first" in the development plan with frontend first, as directed.

## Choices (P1-P5 approved; P6 is an implementation detail)
| ID | Proposal |
|----|----------|
| P1 | Form limits: name 1-80, email or phone 5-120, message 1-1000 characters; all required |
| P2 | Rate limit: 5 enquiries per 15 minutes per visitor address |
| P3 | Mobile and tablet menu (not designed): button opens a list of the same links below the header |
| P4 | Sections missing from the mobile concept stack in one column, in desktop order |
| P5 | Form states (not designed): button reads "Sending..."; a text message under it reports success or failure |
| P6 | Server tests use Node's built-in test runner, so no new dependency |

The style board describes a one-time 0.6 s fade; the mockups use a scroll-linked fade. The plan follows the mockups.
Browsers without scroll-linked animation show the content without it.

## Needed later
The recipient email and a Resend key before T12. Real content and images before launch.
