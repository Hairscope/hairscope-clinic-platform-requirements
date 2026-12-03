# HIPAA Privacy Policy

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Hairscope Software Private Limited workforce, contractors and subcontractors handling PHI |

This is the internal policy that governs protected health information (PHI) at Hairscope. It is separate from the public [Company Privacy Policy](/legal-compliance/04-company-policies/privacy-policy), which describes how Hairscope handles its own business data such as customer accounts and website visitors.

## Purpose

To set out how Hairscope complies with the HIPAA Privacy Rule, as changed by the HITECH Act and the Omnibus Final Rule, in its role as a business associate.

## Scope

Hairscope is a business associate of US clinics (covered entities). It signs a business associate agreement (BAA) with each clinic and requires BAAs from subcontractors that handle PHI. This policy covers all PHI Hairscope creates, receives, maintains or transmits for a clinic. That PHI is patient identity and contact details, demographics, clinical notes, questionnaire answers, images (global and trichoscopy), AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments and invoices. Hairscope does not offer insurance, laboratory or mental health record features.

## Policy

1. **Role.** Hairscope uses and discloses PHI only as its BAA permits or as law requires: to provide the service to the clinic, for its own management and administration, and for data aggregation services the BAA allows. The clinic remains the covered entity and decides how PHI is used with its patients.
2. **No sale or marketing.** Hairscope does not sell PHI, and does not use it for marketing or fundraising. See [Marketing and Fundraising](/legal-compliance/02-hipaa/marketing-and-fundraising).
3. **Minimum necessary.** Access, use and disclosure are limited to what is needed. See [Minimum Necessary Requirement](/legal-compliance/02-hipaa/minimum-necessary-requirement).
4. **Safeguards.** Administrative, technical and physical safeguards protect PHI. See [Information Security Plan](/legal-compliance/02-hipaa/information-security-plan).
5. **Individual rights.** Hairscope helps clinics answer access, amendment, accounting and restriction requests. See [Individual Requests](/legal-compliance/02-hipaa/individual-requests).
6. **Subcontractors.** A subcontractor that handles PHI must sign a BAA before it receives any. See [Vendor Management Policy](/legal-compliance/05-vendor-management/vendor-management-policy).
7. **Breaches.** Hairscope notifies the affected clinic within 72 hours after it becomes aware of a confirmed breach. See [Notification of Breach](/legal-compliance/02-hipaa/notification-of-breach).
8. **Workforce.** Everyone with PHI access is trained at onboarding and annually, signs a confidentiality agreement, and is subject to sanctions for violations.
9. **No retaliation.** See [Non-Retaliation and Waiver](/legal-compliance/02-hipaa/non-retaliation-and-waiver).
10. **Documentation.** Policies, records of requests, training and incidents are kept 6 years. Policies are reviewed annually and when the law or the system changes materially.

## Key definitions

- **PHI.** Individually identifiable health information created or received by a covered entity or on its behalf, relating to health, care or payment for care.
- **Business associate.** A person or entity that creates, receives, maintains or transmits PHI on behalf of a covered entity. Hairscope is one. Subcontractors that do so for Hairscope are also business associates.
- **BAA.** A written contract setting the permitted uses of PHI and the associate's obligations.
- **Privacy Officer.** The Data Protection Lead. **Security Officer.** The role responsible for the Security Rule. See [Personnel Designations](/legal-compliance/02-hipaa/personnel-designations).

## How this works in the platform

- **Isolation and access.** Data is separated by organization and clinic, and cross-organization reads are blocked. Role-based permissions apply per module and action, with optional restricted visibility. See [Restricted Internal Access to PHI](/legal-compliance/02-hipaa/restricted-internal-access-to-phi).
- **Encryption.** TLS in transit. Provider encryption at rest. Field-level AES-256-GCM encryption of names, email, phone, date of birth, external id, clinical notes, questionnaire answers, document titles, appointment notes, treatment snapshots, lead notes, form answers and webhook payloads.
- **Audit log.** Creates, updates, erasures, exports, reads and denied attempts are logged with user, time, client IP and user agent, and cannot be changed through the application. Kept at least 6 years.
- **Email.** No patient health information is put in email.
- **AI.** Hairscope's image models run on Hairscope-operated servers. For some female hair-loss global image analysis the platform calls Google's Gemini API. The Gemini Developer API is not covered by Google's Cloud BAA, so it must not be used for US covered-entity PHI until it is moved to Gemini on Vertex AI under a BAA. A clinician reviews every AI result and can override it.
- **Rights tooling.** Administrators can export a patient's data and can erase it. Each request is recorded under Settings, Compliance, Data requests.

## Current status and planned work

- Executed BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI provider are not yet confirmed. They are required before a US covered entity's PHI is processed. See [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).
- Not yet in place: multi-factor authentication, encryption key rotation, idle logoff on by default (it is opt-in per deployment), and any certification such as ISO 27001, SOC 2 or HITRUST.
- Backups are managed by MongoDB Atlas. Restore tests are not yet documented.

## Records kept

- This policy and each prior version, 6 years from last in effect.
- BAAs, training records, individual request records, incident records and audit log.

## Related documents

- [Notice of Privacy Practices](/legal-compliance/02-hipaa/notice-of-privacy-practices)
- [Permitted Uses and Disclosures](/legal-compliance/02-hipaa/permitted-uses-and-disclosures)
- [Business Associate Relationship](/legal-compliance/02-hipaa/business-associate-relationship)
- [Data Retention Policy](/legal-compliance/01-gdpr/06-data-retention/data-retention-policy)
