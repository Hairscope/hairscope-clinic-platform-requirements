# Business Associate Agreements and Data Processing Agreements

| | |
|---|---|
| Document owner | Security Officer, with the Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Hairscope's customers (clinics), its vendors and its subprocessors |

## Purpose

This page shows which agreements Hairscope has, or must have, with each party, and the status of each. It is updated when a status changes.

## Two directions of agreement

1. **With customers.** Hairscope is a processor under GDPR and a business associate under HIPAA. Each clinic signs a data processing agreement (DPA). A US clinic that is a covered entity also signs a business associate agreement (BAA).
2. **With vendors.** Hairscope signs a DPA with every subprocessor and a BAA with every subcontractor that handles PHI.

## Agreements with customers

| Agreement | Who signs | When | Where to read it |
|---|---|---|---|
| Data processing agreement | Every clinic customer that handles personal data of people in the EU, EEA, UK or Switzerland, and in practice every customer | Part of onboarding, with the master service agreement | [Data processing agreement](/legal-compliance/01-gdpr/04-dpa-and-legal/data-processing-agreement) |
| Business associate agreement | Every US covered-entity customer | Before the clinic enters any PHI | [Customer BAA](/legal-compliance/05-vendor-management/customer-baa) |
| Standard contractual clauses | Customers in the EU, EEA, UK and Switzerland | With the DPA | [International transfers](/legal-compliance/01-gdpr/08-international-transfers/scc-templates) |

## Agreements with vendors: status

Status values: **Executed** (signed and filed), **Required, not yet confirmed** (needed before the stated use, not yet confirmed as signed), **Not required** (the provider receives no PHI, by design).

| Provider | BAA (for PHI) | DPA (GDPR) | Notes |
|---|---|---|---|
| Google Cloud | Required, not yet confirmed | Required, not yet confirmed | Google's HIPAA BAA covers Google Cloud as a whole, so it also covers Compute Engine and Cloud Storage. See [Google Cloud](/legal-compliance/05-vendor-management/google-cloud) |
| MongoDB Atlas | Required, not yet confirmed | Required, not yet confirmed | MongoDB offers a BAA for Atlas. See [MongoDB Atlas](/legal-compliance/05-vendor-management/mongodb-atlas) |
| Google Gemini | Required through Vertex AI, not yet confirmed | Required, not yet confirmed | The Gemini Developer API is not covered by Google's Cloud BAA. See [Gemini AI](/legal-compliance/05-vendor-management/gemini-ai) |
| SMTP2Go | Not required, by design | Required, not yet confirmed | No patient health information is sent by email. See [SMTP2Go](/legal-compliance/05-vendor-management/smtp2go) |
| Razorpay | Not required | Required, not yet confirmed | Business billing data only. See [Razorpay and Stripe](/legal-compliance/05-vendor-management/razorpay-and-stripe) |
| Firebase Cloud Messaging | Not required, by design | Required, not yet confirmed | No patient health information in messages. See [Firebase Cloud Messaging](/legal-compliance/05-vendor-management/firebase-cloud-messaging) |

## What this means for customers

- A US covered entity should not enter PHI into the platform until its own BAA with Hairscope is signed and Hairscope's vendor BAAs for the services that handle PHI are confirmed. Hairscope will tell customers when each vendor BAA is executed, and this page will show the date.
- Until the AI analysis that uses Google's Gemini Developer API is moved to Vertex AI, it must not be used for the PHI of US covered entities.
- Hairscope will not move PHI to a provider that cannot or will not sign a BAA.

## Procedure

1. The Security Officer requests the vendor's BAA or DPA through the vendor's own process (for Google Cloud, the HIPAA BAA that Google offers through its console and contract process; for MongoDB, the BAA it offers for Atlas).
2. The Director signs for Hairscope.
3. The signed copy is stored with access limited to the Security Officer, the Data Protection Lead and the Director, and entered in the register below.
4. This page and the [subprocessors](/legal-compliance/05-vendor-management/subprocessors) page are updated.

## Register

| Provider | Agreement | Date signed | Reviewed |
|---|---|---|---|
| Google Cloud | BAA, DPA | Pending | Pending |
| MongoDB Atlas | BAA, DPA | Pending | Pending |
| Google Gemini through Vertex AI | BAA, DPA | Pending | Pending |
| SMTP2Go | DPA | Pending | Pending |
| Razorpay | DPA | Pending | Pending |
| Firebase Cloud Messaging | DPA | Pending | Pending |

## Records kept

BAAs and DPAs are kept for at least six years from signature or last effective date, whichever is later.

## Related documents

- [Vendor management policy](/legal-compliance/05-vendor-management/vendor-management-policy)
- [Business associate relationship (HIPAA)](/legal-compliance/02-hipaa/business-associate-relationship)
- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
