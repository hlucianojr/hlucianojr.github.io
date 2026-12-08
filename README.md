# Hector Luciano — Tampa Bay Small Business AI Consulting (`hlucianojr.github.io`)

Bilingual (**English-first** at `/` with full **Spanish** mirror at `/es/`) Astro 5 + Tailwind CSS static consulting site deployed to GitHub Pages.

Showcases independent AI consulting services for **Tampa Bay, FL small businesses** and partner agencies—bringing **26+ years of enterprise IT, AI training, integration architecture, AI workflow automation, and technical presales** experience directly to local teams.

## Site Structure

- `/` & `/es/` — SMB consulting homepage (Hero, Authority Strip, Shadow AI vs. Governed Workflows, 4 Capabilities, OpenWorks-aligned Tampa Bay callout, 4 Illustrative SMB Workflow Blueprints, 3-Step Delivery, Latest Insights, CTA).
- `/services` & `/es/services` — 4 Productized Fixed-Scope Packages, dedicated **For Agencies & Partners: Technical Presales** block, and Security/Ownership FAQ (`Service` + `FAQPage` JSON-LD).
- `/about` & `/es/about` — Enterprise-to-SMB story, drop-in headshot slot, updated 4-group capabilities grid, and Tampa Bay service area.
- `/insights` & `/es/insights` — Locale-filtered playbooks & technical articles with interactive topic filtering and dual RSS feeds (`/rss.xml` and `/es/rss.xml`). Legacy Spanish `/insights/<slug>` URLs redirect automatically to `/es/insights/<slug>`.
- `/contact` & `/es/contact` — Booking calendar CTA, accessible static inquiry form (`?service=` pre-selection + EN/ES preference), and direct email/LinkedIn/GitHub links.

## Quick Configuration (`src/config/site.ts`)

All live business details are centralized in `src/config/site.ts`:

1. **Booking Calendar:** Set `contact.bookingUrl` to your Calendly, Cal.com, or Google Calendar Appointment Schedule URL.
2. **Contact Form:** Set `contact.formAction` to your Formspree (`https://formspree.io/f/...`) or Web3Forms (`https://api.web3forms.com/submit` + `web3formsKey`) endpoint. While blank, the form gracefully generates a pre-filled `mailto:` draft.
3. **Business Email:** Update `contact.email`.
4. **Headshot (Optional):** Drop your photo at `public/images/hector.jpg` and set `profile.hasHeadshot = true`.
5. **Testimonials (Optional):** Add verified client quotes to the `testimonials` array to automatically unhide the Testimonials section on the homepage.
6. **Analytics (Optional):** Set `analytics.plausibleDomain` to enable privacy-friendly Plausible analytics.

## Local Development

```bash
npm ci
npm run dev      # Local dev server at http://localhost:4321
npm run build    # Static production build into dist/
npm run preview  # Preview built output locally
```

## Deployment

Pushes to `main` automatically build and deploy `dist/` via `.github/workflows/deploy.yml` (Node 20 + GitHub Pages).
