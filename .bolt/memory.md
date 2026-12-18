# Project memory

## Product intent & audience

- Formal, official personal portfolio website built from the owner's resume (owner: Prudhvi).
- Sections: introduction/profile, experience, education, recognition, competencies, languages, contact.
- Content highlights: CodeMind project, Microsoft hackathon experience, NCC certification, football achievement.
- Primary audience: recruiters, hiring managers, professional contacts.
- Built with Vite + React (JSX, Tailwind, lucide-react icons, `@/` path alias per `.bolt/prompt`).

## Brand personality & voice

- Formal, professional, credible — no casual or playful tone.
- Presentation should feel authoritative and résumé-accurate; no embellishment beyond provided facts.

## Visual design & UX direction

- Strictly monochrome palette: black, grey, and white only — no accent colors. Exception: the user's hero photo is shown in full original color.
- Hero card uses the user-supplied photo as a clean image — no overlay text, caption, letters, or dark gradient on top of it (explicitly removed at user request).
- Clean, structured single-page layout with clear section flow (intro → experience → education → recognition → competencies → contact).
- Contact section includes actionable contact methods (email, phone, WhatsApp) with lucide-react icons; no colored accents from these controls.
- Responsive, production-quality layout; emphasis on polish and non-generic design (per `.bolt/prompt` global instructions).

## Decisions, constraints & rationale

- Color restriction is an explicit user requirement: black/grey/white only for the site design.
- Starter Vite placeholder screen replaced entirely; resume is the single source of content.
- Name strings normalized to "Prudhvi" for consistency.
- Page title updated from starter placeholder to match the portfolio.
- LinkedIn button opens the user's profile in the same tab without displaying the URL externally (user-requested concealed-link pattern).
- Contact email updated to a new official Gmail address; user requests email changes be applied everywhere (nav, hero flow, contact details). Do not store the raw address; treat the contact email as a rotating value supplied in-chat.
- "Start a conversation" flow changed (user request): hero CTA now scrolls to the contact section instead of opening the mail client immediately; visitors choose email/phone/WhatsApp there.
- No floating Bolt badge exists in site code; remaining Bolt references (default social-preview metadata) were removed. Any badge still visible belongs to the preview environment, not the site.
- Photo treatment history: grayscale dossier-style block → color photo with caption → clean full-color photo with no text/gradient overlay (current state).
- Unused leftover helpers cleaned; production build, type checks, and lint verified passing.

## Open questions & assumptions

- Assume resume content is current; update sections if the user supplies revised resume data.
- No other external links or projects confirmed yet.
- Photo asset is user-supplied; replace if a higher-resolution version is provided. Full-color display is intended unless the user asks to change it.
- Confirm whether other Bolt-related artifacts (e.g., preview-badge behavior) need clarification if the user reports seeing them again.