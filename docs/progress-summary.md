# Gamers Exile: progress summary

**As of:** 1 December 2026
**Status:** Live on [gamersexile.net](https://gamersexile.net). gamersexile.org redirects there.
**Details per phase:** [Phase 1](phase-1-summary.md) · [Phase 2](phase-2-summary.md) · Phases 3 and 4 below · [Phase 4 report](compliance-security-report-2026-11-30.md)

---

## 1. At a glance

| Phase | What it delivered | Status |
|---|---|---|
| 1. Redesign | Neo-samurai visual identity, five pages, animated logo, domain redirects | Done |
| 2. Community platform | Sign-in, teams, clips, reactions, moderation, leaderboard, 8 languages | Done |
| 3. Launch, security and compliance | Code on GitHub, live deployment, security audit and fixes, compliance review, legal pages | Done and live |
| 4. Compliance, security and clip editing | Rate limits and CSRF checks, data export and account deletion, recorded consent, four legal pages, light theme, accessibility fixes, clip editing with in-browser trimming, automatic checks on every PR | Done and live |

**Live version:** `556ccf29`, deployed 30 November 2026 (21:51 UTC) from `main` at PR #10. The Clerk secret key was rotated on 1 December (a secret change only; no new code).
**Work log for 30 November – 1 December:** [work-log-2026-11-30-to-12-01.md](work-log-2026-11-30-to-12-01.md)

---

## 2. Phase 4: compliance, security and clip editing (30 November – 1 December)

Full item-by-item status: [compliance-security-report-2026-11-30.md](compliance-security-report-2026-11-30.md).

### What changed
- **Security:**
  - per-user rate limits on every action and on uploads
  - cross-site request checks on the upload API
  - structured security logging
  - a full Content Security Policy in report-only mode
  - HSTS preload
  - AI-training crawlers blocked in `robots.txt`
  - reports from brand-new accounts no longer count toward auto-hiding a clip
- **Data rights:**
  - members can download all their data as JSON and delete their account from the Account page
  - deleting a user in Clerk also erases their site data, via a signed webhook
  - a daily job (03:17 UTC) removes abandoned uploads, old reports and dead invite links
- **Consent:**
  - before posting, members tick boxes accepting the Terms and Privacy Policy and confirming they are 18+
  - news emails are a separate, optional choice that can be switched off
  - the accepted version and dates are stored
- **Legal pages:** separate Privacy, Cookie, Terms and Refund pages in English and Arabic, plus an information-only cookie notice. Unsupported claims were removed, and the licence is now "all rights reserved".
- **Clips:**
  - owners can edit the title, game and description
  - before upload, videos can be trimmed, and large or non-H.264 files are compressed on the member's own device (Mediabunny, MPL-2.0)
  - a posted clip can be re-cut, keeping its link and reactions
- **Look and accessibility:** a light theme with a toggle, contrast raised to WCAG AA, keyboard fixes, and accessible names for videos and images.

### Pull requests
| PR | What it did |
|---|---|
| #6 | Security hardening (rate limits, CSRF, logging, CSP) |
| #7–#9 | Data rights and consent. These merged into the stacked branches, not `main`, and reached `main` through #10 |
| #10 | Everything else from phase 4, including in-browser trimming |
| #11 | Compliance report update |
| #12 | Automatic checks on every pull request |
| #13 | This progress summary |
| #14 | Work log for 30 November – 1 December |

### Repository safeguards
- `main` is protected:
  - changes only arrive through a pull request
  - the `checks` job must pass
  - force-pushes and deletion are blocked
  - the rules apply to admins too
- The `checks` job (GitHub Actions) runs on every PR: typecheck, lint, the translation check, the OpenNext Cloudflare build and a production dependency audit. It takes about 1.5 minutes.
- Merged feature branches were deleted. The one open Dependabot alert (an old esbuild inside the dev-only `drizzle-kit` tool) was dismissed as tolerable: it never runs in production.

### Testing
- **Local:**
  - the signed-in suite passed 23 of 23
  - the trim and compress suite passed 20 of 20 in Microsoft Edge, with real videos made by ffmpeg
- **Live site, 1 December**, 17 of 17 passed. The test used two temporary accounts on the production sign-in, both deleted afterwards:
  - the consent page appears before posting
  - a trimmed clip uploads and plays
  - a re-cut swaps the video and **deletes the old video and poster from storage**
  - the data export includes the clip and the consent record
  - deleting the account through the site removes the sign-in account, the database rows and the stored files
  - deleting a user in Clerk erases their site profile through the webhook within a minute
  - signed out, all four legal pages load in English and Arabic

---

## 3. Phase 3: launch, security and compliance

### Code and repository
- The project is now under git and lives at [Cyb0rgbytes/Gamersexile](https://github.com/Cyb0rgbytes/Gamersexile). The redesign replaced the old site on `main`.
- All changes went through pull requests:

| PR | What it did |
|---|---|
| #1 | The redesign and community platform (phases 1 and 2) |
| #2 | Fixed a sign-in crash on Cloudflare; connected the database |
| #3 | Security hardening |
| #4 | Removed the giveaways section |
| #5 | Added the Privacy & Cookie Policy and Terms & Refund Policy pages |

### Going live
- **Cloudflare:**
  - the database (D1) is created and its tables set up
  - the clip storage and page-cache buckets (R2) are created
  - unfinished and abandoned uploads are cleaned up automatically after one day
- **Clerk sign-in** runs on a **production instance** for gamersexile.net, with Discord, Google, Twitch and email. Its domain, SSL and email records are verified.
- **gamersexile.org** redirects to gamersexile.net. One sign-in setup covers both domains.
- **Deploys** use `npm run deploy` from `main`. There is no automatic deploy from GitHub.

### Testing
- An automated browser test covers 21 steps of the signed-in experience:
  - signing in and setting a Discord username
  - creating a team, making an invite link and joining through it
  - uploading a clip and playing it with seeking
  - reacting, reporting, and admin moderation
  - the upload limits
- It passes on the development server and on the Cloudflare build. A shorter sign-in test also passed on the live site; its test accounts were deleted afterwards.

### Bugs fixed
- **Sign-in crash on Cloudflare:** every visitor carrying a cookie got an error page, so nobody could sign in. The cause was a bug in a library the Cloudflare adapter depends on. It was fixed by pinning a compatible version.

### Security audit and fixes
The audit found no critical or high-severity problems in the site's own code. Every action checks who you are and what you're allowed to do on the server, database queries are safe, and uploads are size-limited and checked. Secret scanning found no committed secrets. Static analysis (semgrep) found no issues.

The fixes, all live:

| Fix | Why |
|---|---|
| Secret keys are removed from the deployed code, and the deploy stops if any remain | The build tool was copying secret keys into the deployed code |
| Unfinished uploads now count toward the 10-clips-a-day limit | The limit could be bypassed to fill storage |
| The site is served only on its own domains | An extra public Cloudflare address was serving a copy of the site |
| Security headers added | Protects against clickjacking and similar attacks |
| A vulnerable dependency updated | Known denial-of-service issue in a build tool |

### Compliance review (EU and Middle East)
- **Review documents:** an assessment covering the EU, the UAE, Saudi Arabia, the other GCC states, Egypt and Jordan, written as shared documents. They hold:
  - the risks
  - what blocks launch
  - a data map
  - how features should differ by region
  - company set-up options
  - draft policies in English and Arabic
  - a build checklist and a review calendar
- **Key finding:** the money features that were planned can't launch in any target market as designed. Those were paid loot boxes, credits that can be cashed out or traded, and paid-entry cash tournaments. They would be treated as gambling or need e-money licences, and payment providers like Paddle and Lemon Squeezy don't allow them.
- **The safer model, if payments are added later:**
  - items sold directly at a shown price
  - points that can only be spent on the site
  - free-entry tournaments with sponsor-funded prizes
- **Giveaways removed:** the Winners/Giveaways page is gone, because random prize draws need permits in the UAE and are restricted across the Gulf. Tournaments stay free to enter.

### Legal pages
- **Privacy & Cookie Policy** at `/privacy`, and **Terms of Service & Refund Policy** at `/terms`.
- In English and Arabic (right to left). The other six languages show the English text with a short note in their language.
- They describe the site as it works **today**:
  - everything is free
  - only necessary cookies, so no cookie banner is needed
  - no ads or tracking
  - nothing is sold, so there is nothing to refund yet
- Linked from the footer on every page and listed in the sitemap.
- The text lives in `lib/legal/privacy.ts` and `lib/legal/terms.ts`.

### Tools set up
- **GitHub CLI** (`gh`), signed in.
- **graphify** (a code knowledge graph), set up in all 20 projects in `M:\AI_Projects`.

---

## 4. What the site does today

| Area | Features |
|---|---|
| Pages | Home, Tournaments, Teams, Clips, Community, Leaderboard, Creators, Join, Account, Privacy, Cookies, Terms, Refunds |
| Languages | English, Arabic (right to left), German, Russian, Chinese, Spanish, French, Japanese |
| Accounts | Sign in with Discord, Google, Twitch or email. Recorded acceptance of the Terms and 18+ confirmation. Download my data. Delete my account |
| Teams | Create and join teams, captains and roles, invite links with expiry and use limits |
| Clips | Upload up to 45 MB, from sources up to 1 GB that are trimmed and compressed in the browser. Edit details, re-cut the video, reactions, reporting, admin moderation |
| Look | Dark and light themes, following the device setting until you choose |
| Leaderboard | MEE6 ranking for the Discord server (needs the Server ID) |
| Money | None. Everything is free. |

---

## 5. Open items for the owner

| # | Item | Why |
|---|---|---|
| 1 | Delete the OLD Clerk secret key on the Clerk API keys page (the new key was rotated in on 1 December and checked live) | The old key keeps working until it is deleted |
| 2 | Give yourself admin rights in the production Clerk instance (public metadata `{ "role": "admin" }`) | Without it nobody can open `/admin/clips`, so clips hidden automatically after reports are never reviewed |
| 3 | Make sure `hello@gamersexile.net` exists in Proton Mail and is read | The policies promise replies to privacy requests, appeals and copyright complaints within a month |
| 4 | Register the company, then add its name and address to the Privacy Policy and bump `LEGAL_UPDATED` | The policies currently name the "Gamers Exile team" |
| 5 | Have a lawyer review the four legal pages, and a native legal translator check the Arabic | They are careful drafts, not legal advice. Brief in the phase 4 report, section 5 |
| 6 | Appoint an EU representative (GDPR Art. 27) once the company exists outside the EU | Required when serving EU users from abroad |
| 7 | Accept and keep copies of the Clerk and Cloudflare data processing agreements | The Privacy Policy says they process data under DPAs |
| 8 | Confirm you hold the rights to the brand artwork (and whether the hero art is AI-made) | No documented source |
| 9 | Around 8 December: if the logs show no `csp-violation` lines (or only harmless ones), switch the CSP to enforced | It's report-only today, so it doesn't block anything yet |
| 10 | Not set up yet: uptime alerts, and a backup of clip videos (the database has Cloudflare's point-in-time restore; R2 videos have none) | A deletion or outage would go unnoticed or be permanent |
| 11 | Add a DNS record for www.gamersexile.org | It doesn't resolve today |
| 12 | Send the Discord Server ID (on hold) | Enables the live MEE6 leaderboard |
| 13 | Before adding anything paid, AI-powered or age-checked, follow the compliance build checklist and update the policies first | These features carry the legal risks found in the review |
| 14 | Keep the `gamersexile.org` Redirect Rule (Cloudflare dashboard, gamersexile.org zone → Rules → Redirect Rules) while the Worker Cache is on. To turn the cache off, set `"cache": { "enabled": false }` in `wrangler.jsonc` and deploy | The cache ignores the hostname, so without the rule a cached .net page would be served on .org. A new version never reuses old cache entries, so turning it off takes effect at once |
