# AGENTS.md: rules for all AI coding agents on IRON HOUSE

## Read first
`docs/PROJECT_BRIEF.md`, then the requirements, constraints, architecture and open questions in `docs/`.

## Approval gate
- Write no application code until the Product Owner has reviewed `docs/planning/IMPLEMENTATION_PLAN.md`. The design, development plan and architecture are approved. Work through `docs/planning/TASKS.md`.
- "Proposed" means not approved. "TBD" means unknown.

## Scope
- Build only what `docs/FUNCTIONAL_REQUIREMENTS.md` lists. Do not invent features.
- Do not make product decisions. Record the question in `docs/OPEN_QUESTIONS.md` and ask.
- Essential features come before polish.

## Stack (do not change)
- React with Vite; HTML and basic CSS; JavaScript.
- Node.js and Express only where backend work is necessary.
- Free hosting only. No paid APIs or services.

## Dependencies
- Add none beyond `docs/ARCHITECTURE.md` without the Product Owner's approval. State why it is needed and that it is free.

## Content
- Never make up prices, hours, addresses, phone numbers, trainer names, biographies, credentials or testimonials.
- Use obvious placeholders such as `[PRICE TBD]`. No placeholder may reach production.
- AI images must not be presented as real photos of the gym or of real trainers.

## Code
- Small, readable components. Keep editable content in one data file.
- Semantic HTML, mobile-first CSS.
- No speculative abstractions.

## Security
- Never commit secrets. Use environment variables and keep `.env` in `.gitignore`.
- Never put a secret in frontend code or in a `VITE_` variable.
- Validate all input on the server. Client validation is for usability only.
- Do not use `dangerouslySetInnerHTML`.
- Do not log personal data from enquiries.

## Before calling work done
- Production build succeeds.
- Checked at mobile, tablet and desktop widths.
- Relevant acceptance criteria verified. Say plainly what was not tested.
- Update the docs if an approved decision changes.
