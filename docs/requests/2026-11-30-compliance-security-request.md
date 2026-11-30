# Request: compliance, security and UX pass

**Date:** 30 November 2026
**From:** site owner
**Plan:** four pull requests (security, data rights, consent and legal pages, clip editing / theme / accessibility), plus a report in `docs/compliance-security-report-2026-11-30.md`.

## Original request (verbatim)

> Why should I update and rotate clerk production secret?
>
> add Legal review of policies and arabic translation
> Setup EU representative
> Enable Branch protection on github
> ignore 7,3,,2,1,8
> update compliance checklist
> add a cookie usage policy and privacy policy.
>
> Add the ability for people on the site to edit the clips they upload.
> add terms of service
> add cookie banner
> add unsubscribe to marketing emails.
> fix color contrast.
> enable keyboard navigation
> enable data access and deletion request
> enable dark and light mode
> add a refund policy
> add alt text.
> don't use customers logos without permission
> set data retention limit
> verify image, font and code licenses.
> Add a checkbox to accept the privacy policy and terms of service.
> Label AI Generated content
> remove fake reviews.
> remove unsupported claims
> record acceptance of the
> make subscriptions easy to cancel.
> record acceptance of the terms
> Stop collecting unneccessary data
> Check open source
> Optain  parental consent before collecting children data
> check DCMA registereation requirements
> Add seperate marketing consents
> Prevent unauthorized AI training on user data.
> setup data processing agreements
> Block trackers remove until user consent
> remove false SOC2 Claims
> Disclose Auto Renewals
> Hide API Keys
> Secure Database
> Protect against all OWASP 10 security vulnerability list
> Add CSRF protection
> Update vulnerable dependencies
> Scan my Git history for leaked secrets.
> Enforce HTTPS
> Validate
> Log and monitor suspicious activity
> Add rate limiting
> Make password reset links expire
> remove unused depen
> Hash passwords
> Lock down my admin route
> Add security headers.
> Restrict my core settings
> Restrict file upload types and sizes
> Check for exposed files.
> run a thourough security review
>
> aand make a report of the things.
>
> save this prompt in an MD File.

"ignore 7,3,2,1,8" refers to these open items from `docs/progress-summary.md`: 1 rotate the Clerk production secret, 2 the hello@ mailbox, 3 company registration, 7 the Clerk admin role, 8 the Discord Server ID.

## Decisions taken while planning

| Question | Decision |
|---|---|
| Minimum age | Keep 18+. Add a required "I am 18 or older" checkbox and record it. No parental-consent flow, because children's data is not collected. |
| Cookie banner | An information notice only. The site uses strictly necessary cookies, so no consent choices are needed. |
| Clip editing | Owners can edit title, game and a new description field. |
| Repository licence | Replace CC0 with "All rights reserved". |
