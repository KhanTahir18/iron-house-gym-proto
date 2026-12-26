# Open questions and assumptions

## Decided (Product Owner, 26 Dec 2026)
| ID | Decision |
|----|----------|
| Q6 | Each form submission is emailed to the gym. An email service such as Resend may be used. |
| Q13 | Free-hosting limits are accepted. |

The recipient address is still needed for configuration before live delivery can be tested.

## Needed before launch (use placeholders for now; directions to follow)
| ID | Question |
|----|----------|
| Q1 | Introduction text. What does "hybrid gym" mean for IRON HOUSE? |
| Q2 | Who is the target audience, and what should a visitor do first? |
| Q3 | List of facilities, equipment and amenities. |
| Q4 | Trainer names, roles, qualifications and bios. Real photos with consent, or no portraits? |
| Q5 | Membership plans, prices, currency, taxes, joining fees. |
| Q7 | Operating hours, holidays, women-only or other special timings if any. |
| Q8 | Address, phone, email, social links. Is a map link or embedded map wanted? |
| Q9 | Form fields and which are required. |
| Q10 | Logo, colours, fonts, tone, reference sites. |
| Q11 | Which free image generator, and do its terms allow commercial use? |
| Q12 | Privacy notice wording, and any legal requirements where the gym operates. |
| Q14 | Who owns the hosting, email and repository accounts? |
| Q15 | Resolved: the repository is KhanTahir18/iron-house-gym-proto. It held only a short README when checked on 26 Dec 2026. |

## Assumptions (approved 26 Dec 2026)
| ID | Assumption |
|----|------------|
| A1 | JavaScript, not TypeScript. |
| A2 | One page with section links; no router. |
| A3 | English only. |
| A4 | No database; enquiries are delivered by email only. |
| A5 | Content changes are made in code and redeployed. |
| A6 | Free hosting subdomain is acceptable. |
| A7 | "Basic CSS" means plain CSS with no UI framework. |

## Risk to note
AI images of equipment or facilities the gym does not have could mislead visitors. Proposed: label them as illustrative, and do not generate faces for real trainers.
