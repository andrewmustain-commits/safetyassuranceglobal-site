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

January 1 execution update: PR #183 is merged and deployed with passing build,
CodeQL and hosted smoke checks. Cloudflare Email Sending is enabled for the
verified destination, with five separate bounce/authentication records added;
Google MX/SPF/DKIM and the single existing strict DMARC policy are preserved.
The two explicitly approved, clearly labeled Contact/Proposal tests show
Delivered and Not billed in Cloudflare. Exclude them from lead and sales counts.
Andrew independently confirmed both labeled messages reached the approved inbox.
This satisfies issue #58's positive-path receipt condition. Received authentication
headers remain uninspected; do not infer their individual SPF/DKIM results.
Message-body previews are disabled; no new funnel collector was introduced.

The live tests also found stale character counts after a successful form reset.
PR #184 refreshes all limited-field counts after acceptance and adds isolated
success-path coverage for both forms. It is merged and deployed; all five PR
checks and all three production workflows passed. PR #185 is also merged and
deployed after exact-head checks, with live contractor service-selection prefill
verified. No further positive-path inquiry was submitted.

| ID | Priority | Work | Evidence and next action |
| --- | --- | --- | --- |
| SAG-WEB-001 | P1 | Sitemap discovery | Existing index submitted January 1 at 16:12:06 UTC. GSC readback reports downloaded at 16:12:10 UTC, pending=false, zero errors/warnings. Continue checking useful exact URLs without repeated submissions. |
| SAG-WEB-002 | P1 | Public robots discrepancy | Source contains the sitemap directive and PR #183 hosted smoke passed its sitemap marker. The workspace client received managed-only robots and 403 on other routes. Preserve this client distinction; compare useful GSC evidence without weakening crawler or security controls. |
| SAG-WEB-003 | P0 resolved | Inquiry delivery | Account sender enabled, destination verified and five bounce/authentication records added while retaining Google mail and strict DMARC. Both approved Contact/Proposal tests show Delivered/Not billed; Andrew confirms both reached the inbox. Issue #58 acceptance is complete. |
| SAG-WEB-004 | P1 deployed | Initialization and verification messages | PR #183 bounds initialization and distinguishes waiting, ready, expired and error states. Both approved production tests completed verification and were accepted. Follow-up counter reset is covered by isolated shipped-runtime checks. |
| SAG-WEB-005 | P1 deployed | Preserve carried-forward requirements | PR #183 removes prefill truncation. The shared 3,000-character validator preserves oversized text for user correction. |
| SAG-WEB-006 | P2 deployed | Metadata | PR #183 differentiates homepage/maritime titles, clarifies government/capabilities titles and shortens 13 descriptions, with no new service, credential or performance claims. |
| SAG-WEB-007 | P1 | Qualified inquiry measurement | Reconcile verified receipts to business, owner, source, fit, next action and commercial outcome in the existing pipeline. Persistent external event collection requires its own concrete purpose, destination, retention and privacy disposition. |
| SAG-WEB-008 | P1 deployed | Dependency security gate | PR #183 patches transitive js-yaml and ws while retaining Wrangler 4.177.0. Exact-head CI and deployed dependency audit passed with zero reported vulnerabilities. |
| SAG-WEB-009 | P1 deployed | Preserve buying intent | PR #185 carries service-page hero and closing actions into editable proposal intake. All ten rendered service routes passed validation; live contractor selection verified. |
| SAG-WEB-010 | P1 deployed | Contractor buyer routing | PR #185 adds the direct contractor service/proposal path from the teaming page and decision-focused service context. No new service, qualification, price or delivery-time claim. |
| SAG-WEB-011 | P1 implemented | Evidence review to inquiry | Service sheets and illustrative scenarios gain direct contextual proposal paths. Reuse one service mapping and validate every card against its actual capability page. Preserve guided scoping and consultation paths. |
| SAG-WEB-012 | P2 implemented | Direct commercial buyer guidance | Explain how a buyer without an RFP can describe approver/buying context, including unknowns. Retain current qualification fields and avoid requesting sensitive records. |
| SAG-WEB-013 | P1 implemented | Direct business-call path | PR #187 deployed a native call path. The owner then confirmed the current business number as (619) 433-7867. Use this shared value on Contact, Capabilities and Organization telephone data, and correct the public capability PDF. The owner's current correction supersedes the older published phone. No tracking vendor, call forwarding, recorded call or response-time promise is added. |

The demand clue for this follow-up is Search Console's December 3–30, 2026
query/page result: "contractor assurance" appeared once at average position 7,
landing on /partners/. The seven visible query/page rows account for seven of
the property's eleven impressions. This is sparse discovery evidence, not a
reliable CTR diagnosis, traffic forecast or revenue estimate. Keep the original
baseline and let the first settled week inform the next decision. Do not target
offshore or tanker specializations from isolated query matches without capability
evidence. Prioritize the existing contractor/readiness services and working intake.

Additional January 1 URL Inspection: /service-sheets/ and /partners/ report
Submitted and indexed, with Google/user canonicals aligned and crawling allowed.
The exact /services/contractor-assurance/ URL is still unknown to Google, with no
crawl time. This is a three-URL observation, not a sitewide indexing rate. Useful
internal links from indexed buyer pages are the next free discovery step; they
do not guarantee crawling, indexing, inquiries or revenue. Sitemap submission is
already complete and is not repeated.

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

The free-email documentation alone does not establish account or delivery state;
use the execution evidence above and the current private monitoring checkpoint.
Sender-domain onboarding can change DNS; inspect the proposed records and
obtain any required specific authorization before making those changes.
