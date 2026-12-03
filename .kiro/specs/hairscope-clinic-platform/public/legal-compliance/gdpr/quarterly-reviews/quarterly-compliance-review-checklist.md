# Quarterly Compliance Review Checklist

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | Hairscope's compliance programme (GDPR and HIPAA) |

## Purpose

This checklist is completed once every 3 months. It confirms that the controls described in the compliance documents are working, and records evidence of it.

## Scope

It covers governance, access, security, retention, incidents, data subject rights, HIPAA, vendors, training and regulatory change. Where an answer changes the documentation, update the documents immediately.

## How to use it

1. The Data Protection Lead runs the review with the Security Officer.
2. Tick each item when it is confirmed. Leave it open and note an action if it is not.
3. Save the evidence listed in each section in the compliance evidence folder.
4. Finish with the one-page report.

## 1. Governance and ownership

- [ ] A Data Protection Lead is clearly assigned.
- [ ] A Security Officer is assigned (HIPAA security responsibility).
- [ ] Team changes affecting data access are reviewed.
- [ ] New regions or countries served are listed.

Evidence: current role assignments and the list of changes.

## 2. Access control review

- [ ] Review the list of users with production access.
- [ ] Remove former staff and unused accounts.
- [ ] Review whether the organization requires two-step verification and how many staff have it turned on.
- [ ] Review role permissions in the software (system roles and any custom roles).
- [ ] Review organization and clinic administrators for each customer where support access applies.

Evidence: access list export, the review date and the signed-off result, and the two-step verification adoption figure.

## 3. Security controls review

- [ ] Encryption at rest is active (provider encryption and field-level encryption).
- [ ] TLS certificates are valid and not near expiry.
- [ ] Backups are running. Check the status of the restore test (planned work; record the date of the last test, if any).
- [ ] The audit log is working and capturing reads and changes.
- [ ] No critical vulnerabilities are unresolved.
- [ ] Secrets and keys are stored in the secret manager. Note the status of key rotation (deferred).

Evidence: a one-page status summary from engineering.

## 4. Data retention and deletion

- [ ] Deletion and erasure requests were processed within the 30-day limit.
- [ ] No data is held beyond its retention period (export zips 48 hours, audit log at least 6 years, invoices 7 years).
- [ ] Ended customer accounts have been deleted after their exit period.
- [ ] Backups holding erased data are within their expiry. Erasures were re-applied after any restore.
- [ ] Legal holds were reviewed.

Evidence: the data requests list and the contract-end deletion confirmations.

## 5. Incident and breach review

- [ ] List the security incidents this quarter.
- [ ] Each one was documented in the incident record.
- [ ] Root cause analysis was completed.
- [ ] Near misses were recorded.
- [ ] Clinic notices were sent within 72 hours where required.

Evidence: the incident log and the decision log.

## 6. Data subject rights (GDPR)

- [ ] List access, erasure and other requests received.
- [ ] Each was acknowledged within 5 working days and completed within 30 days.
- [ ] Identity verification was done and recorded.
- [ ] Requests received by Hairscope for clinic data were forwarded to the clinic within 5 working days.

Evidence: the request log and the data requests list.

## 7. HIPAA review

- [ ] Review any risk of PHI exposure.
- [ ] The audit log captures access to PHI.
- [ ] No improper disclosures occurred.
- [ ] A signed BAA exists for each US covered-entity customer.
- [ ] Check the status of BAAs with subcontractors that handle PHI (Google Cloud, MongoDB Atlas, any Gemini or Vertex AI service). Record any not yet executed.
- [ ] Confirm Gemini analysis is not used for US covered-entity PHI until it runs on a service covered by a BAA.
- [ ] Audit logs are kept at least 6 years.

Evidence: the BAA status table and an audit log sample.

## 8. Vendor and subprocessor review

- [ ] New vendors this quarter are listed.
- [ ] The subprocessor list is updated and customers had 30 days' notice of changes.
- [ ] A data processing agreement or equivalent terms exist for each vendor.
- [ ] Hosting region settings are unchanged from the DPA annex.

Evidence: the subprocessor list and notices sent.

## 9. Training and awareness

- [ ] Staff training was held this quarter, or the annual training is on schedule.
- [ ] New hires were trained at onboarding.
- [ ] Secure coding practice was reinforced.

Evidence: attendance records. Training must be documented.

## 10. Regulatory risk scan

- [ ] Check for plans to enter a new market (EU, US, Middle East or others).
- [ ] Check for new AI features that use patient data.
- [ ] Confirm customer data was used to improve models only for customers that have not opted out, and that Google Calendar data was not used.
- [ ] Check for changes of hosting region.

If any answer is yes, a new data protection impact assessment is required. See the [DPIA](/legal-compliance/gdpr/dpia/dpia-for-health-data).

## Quarterly compliance report (one page)

At the end of the review, produce one page with:

- Status: Green, Yellow or Red.
- Top 3 risks.
- Actions required.
- Owner and deadline for each action.

Save it in the compliance evidence folder.

## Red flags

- No audit logs.
- No access review.
- No tested way to delete data and to remove it from backups.
- No breach policy.
- Model improvement using the data of customers that opted out.
- A vendor without a data processing agreement.

## The programme is mature when you can answer these at once

- Who has access to production?
- When was the last access review?
- Show the last incident log.
- Show proof of encryption.
- Show the last training record.

If you can show each of these within 3 minutes, the programme is in good shape.

## Current status and planned work

- Encryption key rotation and restore testing are not yet in place, and two-step verification is off by default. They stay on the checklist until they are done.

## Records kept

- Completed checklist, evidence files and the one-page report. Retained at least 6 years.

## Related documents

- [Data retention policy](/legal-compliance/gdpr/data-retention/data-retention-policy)
- [Incident response policy](/legal-compliance/gdpr/breach-response/incident-response-policy)
- [Subprocessor list](/legal-compliance/gdpr/subprocessors/subprocessor-list)
- [Ongoing risk assessment (HIPAA)](/legal-compliance/hipaa/ongoing-risk-assessment)
