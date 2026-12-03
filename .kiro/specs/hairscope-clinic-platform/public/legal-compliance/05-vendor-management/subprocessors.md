# Subprocessors

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Third parties that process personal data on Hairscope's behalf for clinic customers |

This is the canonical list of Hairscope's subprocessors. A summary also appears under [GDPR, subprocessor list](/legal-compliance/01-gdpr/09-subprocessors/subprocessor-list). If the two differ, this page prevails.

## Current subprocessors

| Provider | What it does for Hairscope | Data it can receive | PHI | Agreements | Details |
|---|---|---|---|---|---|
| Google Cloud | Compute Engine servers, Cloud Storage for patient files, Container Registry | All platform data in encrypted form, including patient files | Yes | DPA and BAA | [Google Cloud](/legal-compliance/05-vendor-management/google-cloud) |
| MongoDB Atlas | Managed primary database and its backups | Platform records. Sensitive fields are encrypted by the application before storage | Yes | DPA and BAA | [MongoDB Atlas](/legal-compliance/05-vendor-management/mongodb-atlas) |
| Google Gemini API | AI analysis of some hair images | Patient hair and scalp images for some analyses | Yes | DPA, BAA through Vertex AI | [Gemini AI](/legal-compliance/05-vendor-management/gemini-ai) |
| SMTP2Go | Sends transactional email | Recipient address and message text. No patient health information | No, by design | DPA | [SMTP2Go](/legal-compliance/05-vendor-management/smtp2go) |
| Razorpay | Takes subscription payments from clinics | Clinic business and billing contacts. No patient data | No | DPA | [Razorpay and Stripe](/legal-compliance/05-vendor-management/razorpay-and-stripe) |
| Firebase Cloud Messaging | Push notifications to staff devices | Device tokens and short notification text. No patient health information | No, by design | DPA | [Firebase Cloud Messaging](/legal-compliance/05-vendor-management/firebase-cloud-messaging) |

## Not subprocessors

- **Stripe** is built into the platform and not enabled. It becomes a subprocessor, with 30 days' notice to customers, if and when it is enabled.
- **Hairscope's own AI models** run on Hairscope-operated model servers. They are Hairscope's own processing, not a third party.
- **Redis and PostgreSQL** run in containers on Hairscope's Google Cloud servers. They are part of Hairscope's own processing.
- **Code hosting and CI** (GitHub) hold source code and build secrets, never customer data.
- **Integrations a clinic chooses**, such as Google Calendar, Microsoft Outlook and the clinic's own CRM, are the clinic's own arrangements. See [calendar and CRM integrations](/legal-compliance/05-vendor-management/calendar-and-crm-integrations).

## Locations and transfers

Hairscope Software Private Limited is based in India. Transfers of personal data from the EU, EEA, United Kingdom and Switzerland to Hairscope and onward to subprocessors use the EU Standard Contractual Clauses, with the UK and Swiss addenda where they apply. Processing locations for each provider are listed in the annex to the data processing agreement. See [international transfers](/legal-compliance/01-gdpr/08-international-transfers/scc-templates).

## Notice and objection

1. Hairscope gives customers 30 days' notice before a new subprocessor is added or an existing one is replaced.
2. Notice goes by email to the customer's registered contact, and this page is updated.
3. A customer may object in writing to `privacy@hairscope.com` within the 30 days, with data protection reasons.
4. Hairscope will try to resolve the objection. If it cannot, the customer may end the affected service under its contract.

## Change history

| Date | Change |
|---|---|
| December 2026 | First published version of this list |

## Related documents

- [Vendor management policy](/legal-compliance/05-vendor-management/vendor-management-policy)
- [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas)
- [Data processing agreement](/legal-compliance/01-gdpr/04-dpa-and-legal/data-processing-agreement)
