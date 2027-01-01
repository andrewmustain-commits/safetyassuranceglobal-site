# Corporate search and inquiry improvement — January 2027

Scope: safetyassuranceglobal.com only. Preserve Institute, commerce, enrollment,
credential and other separately controlled release boundaries. Reuse the existing
Command Center; this is a change queue, not a new CRM.

## Starting evidence

- GSC URL-prefix property is verified, readable and active with owner access.
- Frozen web-search baseline: December 3–30, 2026, 11 impressions, zero clicks,
  0% CTR, average position 20.73. Only December 30 has returned daily activity.
- The 46 sitemap URLs and 12 additional linked page routes returned HTTP 200.
- Google URL Inspection: homepage indexed; proposal, services and maritime hubs
  unknown to Google. This four-URL sample is not a sitewide indexing rate.
- Existing event hooks remain browser-local. No external funnel collector is
  introduced by this change. Receipt and commercial outcomes remain unknown
  until reconciled against authorized inbox/pipeline evidence.

## Single improvement queue

| ID | Priority | Work | Evidence and next action |
| --- | --- | --- | --- |
| SAG-WEB-001 | P1 | Sitemap discovery | Existing index submitted January 1 at 16:12:06 UTC. GSC readback reports downloaded at 16:12:10 UTC, pending=false, zero errors/warnings. Continue checking useful exact URLs without repeated submissions. |
| SAG-WEB-002 | P1 | Public robots discrepancy | `public/robots.txt` already declares the sitemap. The January 1 custom-domain response contained Cloudflare-managed content without that directive. Investigate deployed/origin/edge state with authorized account access; do not remove AI crawler restrictions or weaken controls. |
| SAG-WEB-003 | P0 | Inquiry delivery | Continue existing issue #58 / WEB-DEF-007. The September paid-plan diagnosis is historical. Cloudflare's November 24, 2026 documentation now permits free sending to verified destination addresses. Account configuration, destination verification and actual receipt remain unverified. No paid upgrade or alternate vendor is authorized. |
| SAG-WEB-004 | P1 | Initialization and verification messages | Candidate change bounds runtime-config and Turnstile script initialization, and distinguishes waiting, ready, expired and error states. Local regression checks use isolated transports only. Live acceptance and exact-head release gates remain separate. |
| SAG-WEB-005 | P1 | Preserve carried-forward requirements | Candidate removes prefill truncation. The shared form validator keeps the 3,000-character contract and asks the visitor to shorten oversized text without losing the original. |
| SAG-WEB-006 | P2 | Metadata | Candidate differentiates homepage/maritime titles, clarifies government/capabilities titles and shortens 13 descriptions. No new service, credential or performance claims are introduced. |
| SAG-WEB-007 | P1 | Qualified inquiry measurement | Reconcile verified receipts to business, owner, source, fit, next action and commercial outcome in the existing pipeline. Persistent external event collection requires its own concrete purpose, destination, retention and privacy disposition. |
| SAG-WEB-008 | P1 | Dependency security gate | January 1 audit detected vulnerable transitive `js-yaml` and `ws` versions. Candidate pins patched `js-yaml` 3.15.3 under gray-matter and `ws` 8.23.4 under miniflare, retaining the existing Wrangler release. Re-run dependency audit and exact-input build/validation before release. |

## Review discipline

Check route availability and new delivery evidence without submitting inquiries.
Use settled Search Console dates, retain the export window and settled-through
date, and distinguish absent data from zero. Record substantive changes and
unresolved blockers once. Review results after approximately seven new settled
days and reprioritize every two weeks. Close January 1–30 on or after February 3
only once January 30 is settled. Continue the same process thereafter.

Acceptance states are distinct: prepared, locally tested, CI qualified,
deployed, live verified and commercially effective. Never transfer a test pass
to changed source. Keep source/script fingerprints synchronized. The new local
inquiry-readiness regression check runs in build, PR and deployment validation.

No test in this change sends an inquiry, solves a CAPTCHA, opens a mail client,
or accesses a mailbox. Positive-path live acceptance remains separate and needs
explicit confirmation before sending any email or other external message.

## Authoritative external references

- https://developers.cloudflare.com/changelog/post/2026-11-24-email-sending-workers-free/
- https://developers.cloudflare.com/email-service/get-started/send-emails/
- https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/
- https://github.com/andrewmustain-commits/safetyassuranceglobal-site/issues/58

The free-email documentation does not establish the current account state.
Sender-domain onboarding can change DNS; inspect the proposed records and
obtain any required specific authorization before making those changes.
