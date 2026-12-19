# PackFolio storefront review

Scope covers the local application and its production build. This is a technical review, not certification of compliance or verification of the live host.

| # | Check | Result and outstanding work |
|---|---|---|
| 1 | Privacy | /privacy explains draft sharing, browser history, contact channels, data use and requests. Confirm actual retention, providers and internal handling. |
| 2 | Terms | /terms explains inquiries, quotes, artwork permissions, specifications and statutory rights. Review against actual contracts. |
| 3 | Cookies | /cookies explains session storage, optional persistent storage and external sites. |
| 4 | Consent for storage | Remembering a cart across visits is off by default. The cart and /cookies offer the same reversible choice. Legacy cart items move to the current tab. No advertising consent prompt is needed to operate this implementation because no advertising tools were added. |
| 5 | Refunds | /refunds gives contact and request instructions. Eligibility, deadlines, returns freight, custom print exclusions and payment timelines remain unconfirmed. |
| 6 | Form consent | Required, initially unchecked on all three forms. WhatsApp receives the draft when opened. Pressing Send shares the message with PackFolio. No consent log or marketing permission is created. |
| 7 | Data minimization | No redundant phone input. Names and notes are optional. Only product ID, size and quantity are saved for the cart. |
| 8 | Analytics | No storefront analytics script found or added. Inspect deployed hosting, logs and any injected tags separately before making site-wide assurances. |
| 9 | Third parties | Removed automatic Maps frames, Google Fonts and remote stock photos. Maps and WhatsApp require following an external link. |
| 10 | Accessibility | Restored zoom, added skip navigation, focus outlines, pressed states and scrollable mobile dialog. Full assistive technology and WCAG testing remain open. |
| 11 | Alt text | Source scan found alt attributes on all images. Decorative and repeated imagery uses empty alt. Recheck descriptions when the catalogue photography changes. |
| 12 | Contrast | Sampled white on green 5.48 to 1, orange link on white 5.18 to 1, placeholder on white 6.22 to 1 and dark text on orange 8.91 to 1. Background photography, hover states and all devices are not exhaustively certified. |
| 13 | Keyboard | Native filter buttons, labels, required fields, dialog dismissal and keyboard focus. Tested Space and Enter on catalogue filters and Escape on quote dialog. |
| 14 | Labels | Quote buttons describe the WhatsApp handoff. Quantity, navigation and removal controls have accessible names. |
| 15 | Reviews | Removed the unsupported rating and placeholder stars, sales counts and bestseller badges. No customer endorsements added. |
| 16 | Claims | Removed visible vendor, guaranteed response, dispatch and marketplace approval claims. Existing SEO descriptions intentionally retain unverified statements. Product names, images, prices, quantities and material specifications still require evidence, especially the compostable bag. |
| 17 | Business | Retained the existing brand, city, email, phone and hours. Confirm legal entity, principal address, grievance officer and contact ownership before publication. |
| 18 | Copyright | Remote stock photos removed. Keep proof of ownership or licenses for logos, founder portrait, marketplace graphics and catalogue assets. Verify any third-party marks. Warehouse and branded display are generated illustrations. |
| 19 | Local law | Have Indian counsel assess applicable rules for B2B quotes, any consumer sales, privacy commencement dates, packaging declarations and environmental certifications. |
| 20 | Other risks | Verify the deployed site's network requests, host logs, redirects, privacy practices, artwork approvals and complaint handling. WhatsApp links can appear in history. Avoid putting sensitive data in notes. |

## Official references for review

- [India DPDP Act commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf)
- [Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf)
- [CCPA guidance on environmental claims](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/The_Guidelines_for_Prevention_and_Regulation_of_Greenwashing_or_Misleading_Environmental_Claims%2C_2024_whatsnews.pdf)
