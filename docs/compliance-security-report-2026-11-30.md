# Compliance, security and UX pass: report

**Date:** 30 November 2026
**Request:** [docs/requests/2026-11-30-compliance-security-request.md](requests/2026-11-30-compliance-security-request.md)
**Code:** built on four stacked branches. A shipped as PR #6. B, C and D, plus in-browser trimming (E, added 1 December), reach `main` together in PR #10. Merge it, then deploy once (see section 3).

| Part | Branch | What it does |
|---|---|---|
| A | `security/hardening-2` | Rate limits, CSRF checks on the upload API, security logging, report-only CSP, AI-crawler blocking, Sybil-resistant reports, dependency fix |
| B | `privacy/data-rights` | Download-my-data, delete-my-account, Clerk deletion webhook, remove Discord username, daily data-retention job |
| C | `legal/consent` | Recorded acceptance of the Terms and Privacy Policy (with 18+), separate marketing consent and unsubscribe, cookie notice, separate Privacy / Cookie / Terms / Refund pages, claims cleanup, licence |
| D | `feature/clip-edit-theme-a11y` | Clip editing, light/dark theme, colour contrast, keyboard and alt-text fixes |
| E | `feature/clip-trim-compress` | Trim and compress videos in the browser before upload; re-cut a posted clip's video |

---

## 1. Why rotate the Clerk production secret key

Before PR #3, the build copied `CLERK_SECRET_KEY` into the deployed Worker code. PR #3 stopped that, but Cloudflare keeps older Worker versions, and those still contain the key. Anyone who gets hold of an old version or build artifact could use the key to act as your Clerk backend: read every user's email, create sign-in sessions, delete users, or make someone an admin. Rotating the key in Clerk (and storing the new one with `npx wrangler secret put CLERK_SECRET_KEY`) makes the leaked copy worthless.

You asked to skip this for now. The risk stays open until you do it. It takes about five minutes.

---

## 2. Status of every item

**Done** = changed in this pass. **Already OK** = checked, no change needed. **N/A** = the site doesn't have this feature. **You** = needs the owner or an outside professional.

### Security

| Item | Status | What was found / done |
|---|---|---|
| Hide API keys | Already OK | Only the Clerk *publishable* key reaches the browser. The deploy script strips secrets from the bundle and fails if any remain. `.env*` and `.dev.vars` are gitignored. |
| Scan Git history for leaked secrets | Already OK | All 18 commits on all branches scanned for Clerk, Stripe, AWS, webhook and private-key patterns. No secret values found. No env file was ever committed. |
| Secure the database | Already OK | All queries use bound parameters (no SQL injection). Every write checks who you are and what you may do. |
| OWASP Top 10 | Done | Access control, injection, SSRF and XSS were already sound. Fixed: missing rate limits (A04/A07), no Origin check on the upload API (A01/CSRF), thin security logging (A09), the "3 throwaway accounts can hide any clip" design flaw (A04), vulnerable dependency (A06). |
| CSRF protection | Done | Server actions already had Next.js's built-in Origin check. The cookie-authenticated upload API now rejects cross-site requests (`Origin` / `Sec-Fetch-Site`) and requires a JSON content type. Tested: cross-site and `text/plain` requests get 403. |
| Update vulnerable dependencies | Done | `npm audit fix`: **0** vulnerabilities in production dependencies. 4 moderate ones remain in the dev-only database tool `drizzle-kit`; the only fix is a breaking downgrade, so they're left for the upstream fix. They never ship to the site. |
| Remove unused dependencies | Already OK | All 10 runtime dependencies are imported and used. |
| Enforce HTTPS | Done | HSTS was already on for a year with subdomains. `preload` added. Optionally submit gamersexile.net at hstspreload.org. Only do that if every subdomain will always use HTTPS. |
| Validate input | Already OK | Every form and API field is validated on the server. New fields (clip description, consent boxes) follow the same pattern. |
| Log and monitor suspicious activity | Done | Structured `"type":"security"` log lines for blocked cross-site requests, rate-limit hits, forbidden actions, auto-hidden clips, admin moderation, account deletions, rejected webhooks and CSP violations. View them in Cloudflare → Workers → gamersexile → Logs and filter on `security`. |
| Rate limiting | Done | Per-user limits: 30 actions/min (reactions, reports, team actions, edits), 60 upload requests/min. CSP reports: 20/min per IP. The 10-clips-a-day limit is unchanged. Tested locally. |
| Password reset links expire / hash passwords | N/A (Clerk) | The site stores no passwords. Clerk handles sign-in, hashing and reset links, and its reset codes expire. |
| Lock down the admin route | Already OK | Admin pages return 404 to non-admins, and every admin action re-checks the role on the server. Failed attempts are now logged. Crawlers are told to stay out of `/admin`. |
| Security headers | Done | Existing: HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, a frame-ancestors CSP. Added: a full script/style/connect CSP in **report-only** mode that reports to `/api/csp-report`. Local testing already caught three Clerk bot-protection hosts that an enforced CSP would have broken; they are now allowed. After a week of clean logs, switch it to enforced (one line in `next.config.ts`). |
| Restrict core settings (CORS) | Already OK | No CORS headers anywhere, so other sites can't read the API. `workers.dev` and preview URLs are off. |
| Restrict file upload types and sizes | Already OK | MP4/WebM/MOV only, checked by file signature, not just name; 45 MB cap enforced three times; posters WebP/JPEG ≤300 KB, also signature-checked. |
| Check for exposed files | Already OK | `public/` has only images. No source maps are shipped. Build folders are gitignored. `Assets/` (gitignored, never deployed) contains a stray `Git-2.56.1-64-bit.exe`, which you may want to delete. |
| Thorough security review | Done | This table. The full earlier audit is in `SECURITY-AUDIT.md` (gitignored because the repo is public). |

### Privacy and data

| Item | Status | What was found / done |
|---|---|---|
| Data access and deletion requests | Done | Account page: **Download my data** (JSON with profile, clips, reactions, reports, teams, invites and consent records) and **Delete my account** (type DELETE to confirm). Deletion removes everything and the Clerk account. Teams pass to their longest-standing member, or are disbanded if empty. A signed Clerk `user.deleted` webhook runs the same clean-up when an account is deleted in Clerk. Tested end to end. |
| Set data-retention limits | Done | A daily job (03:17 UTC) deletes unfinished uploads after 1 day, reports after 12 months, and expired or revoked invite links 30 days after they lapse. The privacy policy states these periods. Tested locally. |
| Stop collecting unnecessary data | Done | Nothing unnecessary was being collected. Members can now remove their Discord username, and it's no longer silently refilled from Discord sign-in. |
| Block trackers until consent | Already OK | There are no trackers, analytics or ad scripts. The only third-party requests are Clerk (sign-in), Cloudflare's bot check, and Discord-hosted leaderboard avatars. These are now disclosed in the Privacy and Cookie policies. |
| Prevent unauthorised AI training | Done | `robots.txt` blocks GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Bytespider, Meta-ExternalAgent and others. The Terms say the content licence excludes AI training, and the Privacy Policy says we don't train on or sell member data. Note: robots.txt is honoured by reputable crawlers only. |
| Data processing agreements | You | Policies now state that Clerk and Cloudflare process data under DPAs. Confirm you've accepted each provider's DPA (both are in their dashboards / legal pages) and keep a PDF copy of each. |
| Parental consent for children's data | N/A by design | You chose to keep the site 18+. Members must tick "I am 18 or older", and the date is recorded. Accounts found to belong to under-18s are closed and deleted. No children's data is collected, so no parental-consent flow is needed. |

### Consent, legal pages and claims

| Item | Status | What was found / done |
|---|---|---|
| Checkbox to accept the Terms and Privacy Policy | Done | Every member sees a **Before you start** page with two required boxes (Terms + Privacy; 18+). The server refuses posting, reacting, reporting and team actions until they're ticked. Existing members see it on their next visit. |
| Record acceptance of the Terms | Done | The database stores the accepted version (`2026-11-30`), the acceptance time and the age-confirmation time. These are included in the data export. Bumping the version date asks everyone again. |
| Separate marketing consent | Done | A third, optional, unticked box for news emails, stored separately with its own timestamp. |
| Unsubscribe from marketing emails | Done | Subscribe / Unsubscribe switch on the Account page. No marketing emails are sent today. When you start, every email must also carry an unsubscribe link (the policy promises this). |
| Cookie usage policy | Done | New `/cookies` page (EN + AR) listing every cookie and storage item. |
| Cookie banner | Done (information notice) | As you chose: a dismissible notice saying only necessary cookies are used, with a link to the policy. The dismissal is stored in the browser, not as a cookie. If optional cookies are ever added, it must become a real Accept/Reject banner first (noted in the code). |
| Privacy policy | Done | Rewritten (EN + AR): consent records, email choices, AI, Discord image host, self-service rights, retention periods, EU representative placeholder. |
| Terms of service | Done | Rewritten (EN + AR): recorded acceptance, no subscriptions or auto-renewal, clip editing, AI-content labelling, no AI training, a full copyright-complaint process, trademark disclaimer, self-service account deletion. |
| Refund policy | Done | New `/refunds` page (EN + AR). Nothing is sold, and it sets the rules that apply if that changes: price shown, EU/UK 14-day withdrawal, digital-content waiver only with consent. |
| Make subscriptions easy to cancel | N/A (committed) | No subscriptions exist. The Terms and Refund Policy commit to online cancellation in a few clicks. |
| Disclose auto-renewals | N/A (committed) | None exist. Both documents say there are none, and commit to disclosing price, frequency and auto-renewal before payment. |
| Remove unsupported claims | Done | Removed the "5+ creators" stat (the creator roster is empty). Replaced "free forever" / "free and always will be" with "free to join" / "membership is free" in all 8 languages, since a permanent promise conflicts with possible paid features later. The "687 members" figure stays; update it as the Discord grows. |
| Remove fake reviews | Already OK | There are no reviews or testimonials. The home-page quote is the community's own motto, not a customer quote. |
| Remove false SOC 2 claims | Already OK | No SOC 2, ISO or "GDPR compliant" claims anywhere. |
| Don't use customers' logos without permission | Already OK, with a note | No partner or customer logos are on the site. Social icons (Discord, Twitch, YouTube, X, TikTok) only link to your profiles, which brand guidelines allow. The Terms now say game names and logos identify the games and imply no endorsement. `Assets/` holds Overwatch, VALORANT and 007 art, which is not published; keep it that way unless you have permission. |
| Label AI-generated content | Done / You | The site has no AI features. The Terms ask members to label AI-made clips, and the upload form says so. **You:** `public/art/hero-sakura.webp` and `background.jpg` may be AI-generated (noted in the phase-1 summary). If they are, confirm you have the rights and consider a small "artwork: AI-assisted" credit in the footer. |
| DMCA registration | You (optional) | The Terms now include a notice-and-takedown process with counter-notices and a repeat-infringer rule. US safe-harbour protection also needs a designated agent registered with the US Copyright Office (online, small fee, renew every 3 years). It's only worth doing if you want US safe harbour; it isn't required to operate. |
| Check open source / verify code licences | Done | Dependency tree: MIT, Apache-2.0, ISC and BSD; no GPL or AGPL. One note: the sharp image library bundles libvips under LGPL-3.0, which is fine as a separate library. GSAP uses GreenSock's free "Standard" licence; this site's use is allowed. |
| Verify font licences | Already OK | All 8 fonts are Google Fonts under the SIL Open Font License, self-hosted at build time. |
| Verify image licences | You | Brand art (logo, sakura shrine, torii) has no documented source. Confirm you created it or hold a licence. |
| Repository licence | Done | CC0 (public domain) replaced with "All rights reserved", plus a third-party notice section, as you chose. |

### Accessibility and UX

| Item | Status | What was done |
|---|---|---|
| Edit uploaded clips | Done | Owners can edit title, game and a new optional description (up to 500 characters). Clips show an "edited" marker. Since 1 December (part E), the video can also be trimmed before upload and re-cut afterwards. Large or non-H.264 files are compressed to MP4 under 45 MB on the member's own device with Mediabunny (MPL-2.0), so the original never leaves the device. |
| Dark and light mode | Done | Light theme with a toggle in the header and mobile menu. It follows the OS setting until you choose, then remembers your choice. The hero art, cards, forms and Clerk sign-in all follow the theme. |
| Fix colour contrast | Done | Form-field borders now 3.5–3.8:1 (were 1.2–1.3:1). Placeholder and faint text raised to ≥5:1 (were 2.2–3.2:1). Light theme: every text colour ≥5:1. |
| Keyboard navigation | Done | Already good: skip link, visible focus ring, real buttons, mobile menu focus trap. Fixed: the language menu returns focus on Escape and closes when you Tab away (Home/End added); the mobile-menu trap covers form controls; FAQ buttons point to their panels; the scrolling marquee has a pause button (WCAG 2.2.2). |
| Alt text | Done | Decorative art was already hidden from screen readers. Added names to the clip video player, the admin moderation thumbnails, and team-card avatar stacks (which show faces without names). |

---

## 3. Things you need to do

**To ship this work:**
1. Review and merge PR #10. It carries B–E; A is already in `main` as PR #6.
2. Apply the three database migrations: `npm run db:migrate:remote`. Wrangler is installed and signed in.
3. In the Clerk dashboard (production instance) → Webhooks → Add endpoint `https://gamersexile.net/api/webhooks/clerk`, event **user.deleted**. Copy the signing secret, then run `npx wrangler secret put CLERK_WEBHOOK_SIGNING_SECRET`.
4. Deploy from `main`: `npm run deploy`.
5. Optional, in Clerk → Legal: turn on "Require express consent to legal documents" and set the Terms and Privacy URLs. The site's own acceptance step already covers this; Clerk's setting adds a second record at sign-up.
6. After about a week, check the logs for `csp-violation` lines. If there are none (or only harmless ones), switch the CSP from report-only to enforced.

**Open items you kept or that need people:**
- Rotate the Clerk production secret key (section 1).
- Have a lawyer review the four legal documents, and a native legal translator check the Arabic (brief below).
- Appoint an EU representative (GDPR Art. 27) once the company is set up outside the EU (section 4).
- Accept and file the Clerk and Cloudflare DPAs.
- Confirm the rights to the brand artwork.
- Optional: DMCA designated-agent registration; HSTS preload submission.

---

## 4. EU representative (GDPR Art. 27)

A company outside the EU that offers a service to people in the EU must name a representative in an EU country where those people are, unless its processing is occasional and low-risk. Gamers Exile has ongoing accounts, so assume one is needed once the operating company exists.

- **Who:** a specialist representative service (typically a few hundred euros a year), or a law firm. Pick one in the EU country with the most members.
- **What they need:** company name and address, a description of the processing (send them the Privacy Policy and the data map from the compliance assessment), and your contact for forwarding requests.
- **Then:** add their name and address to the "Who we are" section of the Privacy Policy (`lib/legal/privacy.ts`, EN + AR) and bump `LEGAL_UPDATED`.

---

## 5. Brief for the lawyer and the Arabic translator

**Documents** (live after deploy at `/privacy`, `/cookies`, `/terms`, `/refunds`; source in `lib/legal/*.ts`):
Privacy Policy, Cookie Policy, Terms of Service and Refund Policy, each in English and Arabic. The other six site languages show the English text with a short note.

**Context to give them:** a free gaming-community site for adults (18+) in the EU and the Gulf (UAE, KSA, other GCC, Egypt, Jordan). No payments, ads, analytics or AI features. Processors: Clerk (US, sign-in) and Cloudflare (hosting, storage). The operating company is not registered yet. The earlier compliance assessment is in the Claude Docs pack.

**Questions for the lawyer:**
1. Is "legal obligation; consent" the right basis for the consent-record row, and "legitimate interests" right for keeping reports 12 months?
2. Is relying on recorded self-declaration of age (18+) enough for each target market, or does any market need stronger age checks?
3. Is the information-only cookie notice adequate in every target market, given that all cookies are strictly necessary?
4. Does the copyright section meet US DMCA §512 and the EU Digital Services Act notice-and-action requirements?
5. Governing law and disputes: what to name once the company's country is chosen.
6. Is the "no AI training" licence carve-out worded effectively?
7. Are the forward-looking refund and subscription commitments acceptable, or should they be removed until something is actually sold?

**For the translator:** check legal terminology and register in all four Arabic documents, and the new Arabic interface strings (consent page, account data section, cookie notice). The Arabic was drafted alongside the English, not by a native legal translator.

---

## 6. How this was tested

- Typecheck, lint, the i18n checker (8 languages) and the production build pass on every branch.
- Upload API: cross-site `Origin`, `Sec-Fetch-Site: cross-site` and `text/plain` requests are rejected with 403.
- Rate limiter: the 21st CSP report in a minute gets 429.
- Daily retention job, run through the built Cloudflare Worker: it deleted only the 400-day-old report and the dead invite, and recounted the clip's reports.
- Clerk webhook: a tampered signature gets 400. A correctly signed `user.deleted` erased the profile, clips, reactions (and fixed the other clip's counts), memberships and invites, and passed captaincy on. Running it twice is safe.
- Browser end-to-end test (Clerk development instance, throwaway user): **23/23 checks pass**, covering the cookie notice, theme switching and persistence, sign-in, the server refusing uploads before consent, redirect to the consent page, required boxes, unticked marketing box, upload with description, edit with "edited" marker, over-long description refused, subscribe/unsubscribe, data export (including consent record), and account deletion (Clerk user and clip both gone).
- Screenshots reviewed in dark and light themes (home, clips, teams, community, privacy, consent and account pages) and Arabic right-to-left.
- Production build: no CSP violations on the home, clips, sign-in and privacy pages.

**Not tested:** the Cloudflare rate-limit bindings and cron on the live account (they need the deploy); the Clerk production webhook (needs step 3 above).
