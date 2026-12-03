# Notice of Privacy Practices

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | US clinics (covered entities) using Hairscope, and Hairscope as their business associate |

## Purpose

HIPAA requires a covered entity to give patients a Notice of Privacy Practices (NPP). This document explains who owns that duty, what Hairscope provides to help clinics, and, in Part B, how Hairscope itself handles PHI as a business associate.

## Scope

Part A applies to clinics that are covered entities. Part B is Hairscope's own statement and applies to all PHI Hairscope processes for those clinics.

## Part A. The clinic's Notice of Privacy Practices

### Responsibility

The NPP is the covered entity's obligation under 45 CFR 164.520. The clinic writes it, gives it to patients, makes it available on its website, collects any acknowledgment of receipt, and updates it when its practices change. Hairscope does not issue an NPP to patients in its role as business associate, and it does not decide the clinic's practices.

### What Hairscope provides to help

- **A consent record.** The platform requires a consent checkbox when a patient is added or a lead is converted. It stores who recorded the consent and when. Staff can add it later from the patient's Compliance tab. The wording refers to the clinic's terms and privacy notice, so a clinic should have its own NPP and terms ready before it onboards US patients.
- **Access tooling.** Administrators can export a patient's data (patient record, sessions with images, analysis images and report PDFs, documents, treatment plans, and invoice, receipt and refund PDFs) as a zip, to answer an access request. See [Export patient data](/guides/data-management/export-patient-data).
- **Request log.** Exports and erasures are recorded under Settings, Compliance, Data requests.
- **Clinic website components.** The embeddable selfie analysis and booking components run on the clinic's website, where the clinic can place its notice and links.
- **Information for the NPP.** Hairscope supplies on request the description of how it processes data (see Part B), the subprocessor list, and its security summary, so the clinic's NPP and risk analysis are accurate.

### What the clinic should do

- Describe in its NPP that it uses a cloud service provider (a business associate) to maintain records, including AI image analysis that a clinician reviews.
- Post the NPP on its website and give it to patients before the first service.
- Keep acknowledgments and keep each version of the NPP for 6 years.
- Not use a patient's consent checkbox in the platform in place of an NPP acknowledgment.

## Part B. How Hairscope handles PHI as a business associate

- **Who we are.** Hairscope Software Private Limited, 303, Crossroads, Bhumkar Chowk, Wakad, Pune, India 411057. Hairscope processes PHI only on behalf of the clinic under a business associate agreement.
- **PHI we hold for a clinic.** Patient identity and contact details, demographics, clinical notes, questionnaire answers, images (global and trichoscopy), AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments and invoices. Hairscope does not offer insurance, laboratory or mental health record features.
- **How we use it.** To provide and support the service for the clinic, to keep it secure, and as the BAA and law permit. Hairscope does not sell PHI and does not use it for marketing or fundraising. Hairscope may use data to improve its own AI models only as the BAA permits, and the clinic may opt out.
- **AI.** Hairscope's own image models run on Hairscope-operated servers. For some female hair-loss global image analysis the platform calls Google's Gemini API. The Gemini Developer API is not covered by Google's Cloud BAA, so this analysis must not be used for US covered-entity PHI until it is moved to Gemini on Vertex AI under a BAA. AI output is decision support, and a clinician reviews and can override it.
- **How we protect it.** Encryption in transit and at rest, field-level encryption of sensitive fields, role-based access, an audit log of reads and changes, expiring file links and sign-in lockout. See [Encryption](/legal-compliance/hipaa/encryption) and [Audit Controls](/legal-compliance/hipaa/audit-controls-and-system-alerts).
- **Who else sees it.** Subcontractors that host or process data for Hairscope, under written agreements. See [Subprocessors](/legal-compliance/vendor-management/subprocessors).
- **Your rights.** Patients make access, amendment, accounting and restriction requests to their clinic. Hairscope assists the clinic. See [Individual Requests](/legal-compliance/hipaa/individual-requests).
- **Breaches.** Hairscope tells the affected clinic no later than 72 hours after it becomes aware of a confirmed breach. The clinic notifies individuals and regulators. See [Notification of Breach](/legal-compliance/hipaa/notification-of-breach).
- **Questions.** `privacy@hairscope.com`. A complaint may also be sent to the US Department of Health and Human Services.

## Current status and planned work

- The platform has no NPP template, NPP version tracking or NPP acknowledgment capture. Organization and clinic terms are not versioned. This is a planned improvement.
- Executed BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI provider are not yet confirmed. See [BAAs and DPAs](/legal-compliance/vendor-management/baas-and-dpas).

## Records kept

- Each version of this document, for 6 years from the date it was last in effect.
- Clinic-side NPP and acknowledgment records are kept by the clinic.

## Related documents

- [HIPAA Privacy Policy](/legal-compliance/hipaa/privacy-policy)
- [Business Associate Relationship](/legal-compliance/hipaa/business-associate-relationship)
- [Personal Representatives](/legal-compliance/hipaa/personal-representatives)
- [Company Privacy Policy](/legal-compliance/company-policies/privacy-policy)
