# Minimum Necessary Requirement

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | All Hairscope workforce members who use, disclose or request PHI |

## Purpose

This policy applies the HIPAA minimum necessary standard (45 CFR 164.502(b)). When Hairscope Software Private Limited, as a business associate, uses or discloses protected health information (PHI) or asks for it, it limits the PHI to what the purpose needs.

## Scope

The standard covers PHI that a clinic customer places in the platform: identity and contact details, demographics, clinical notes, questionnaire answers, images, AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments and invoices. Hairscope does not hold insurance data, lab results or mental health records as product features.

The standard does not apply to:

- Disclosures to a provider for treatment.
- Disclosures to the individual.
- Uses and disclosures under a valid authorization.
- Disclosures to the US Department of Health and Human Services for compliance review.
- Uses and disclosures required by law.

## Policy

1. Hairscope staff do not access clinic PHI unless a task requires it, such as a support request the clinic raised.
2. Access is by role. Each role gets the permissions it needs and no more.
3. Hairscope asks for or discloses only the fields and records the purpose needs. It does not request or disclose an entire patient record unless that is justified and the Data Protection Lead records the reason beforehand.
4. Hairscope prefers de-identified data for development, testing and analytics. See [De-identification Policy](/legal-compliance/02-hipaa/de-identification-policy).
5. Hairscope does not sell PHI, does not use it for marketing and does not use it for fundraising.
6. The Data Protection Lead reviews who has access every quarter.

## Procedure

### Workforce access

1. The Security Officer keeps a register of workforce members who may reach production systems or clinic data, with the reason for each.
2. A new person is added only after approval by the Security Officer and after training. See [HIPAA Training](/legal-compliance/02-hipaa/hipaa-training).
3. Each quarter the Data Protection Lead checks the register against the roles and removes anything no longer needed.

### Disclosure and requests

1. Before a disclosure, state the purpose and list the fields needed.
2. Verify who is asking and on what authority.
3. Send only those fields. Use the platform's export and signed links rather than copying data into email or chat.
4. Record any non-routine disclosure and the reason.
5. When Hairscope requests PHI from a clinic or another party, it asks for specific records and fields, not whole files.

### Support access

When support work needs a view of a clinic's data, the clinic's own administrators are asked to share only the relevant records or to reproduce the issue with test data where possible.

## How this works in the platform

- Role-based permissions apply per module and action. The system roles are OrganizationAdmin, ClinicAdmin, Doctor, Receptionist, Nurse, Sales, Marketing and Frontdesk, and an optional restricted visibility setting narrows what a user sees.
- Clinic data is isolated per organization and per clinic, and cross-organization reads are blocked.
- Sensitive fields are encrypted by the application, so a database viewer does not show them in clear text.
- Calendar events synced to Google or Outlook carry generic detail by default, and the client name appears only if the clinic turns that on.
- Email sent by the platform contains no patient health information.
- Every read of patient data is logged with who, when and which record, and denied attempts are logged as `ACCESS_DENIED`. This supports the quarterly review.

## Current status and planned work

- Gemini analysis of some female hair-loss global images sends the patient's images to Google's Gemini Developer API. That service is outside Google's Cloud BAA, so it must not be used for a US covered entity's PHI until it is moved to Vertex AI on Google Cloud under a BAA. AI output is decision support and a clinician reviews it.
- A Google Cloud BAA, a MongoDB Atlas BAA and any Vertex AI BAA are not yet confirmed as executed. They are required before a US covered entity's PHI is processed. See [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).
- Data loss prevention tooling is not in place.

## Records kept

The workforce access register, quarterly review records, records of non-routine disclosures and justifications for any whole-record use. Kept for 6 years.

## Related documents

- [Restricted Internal Access to PHI](/legal-compliance/02-hipaa/restricted-internal-access-to-phi)
- [Access Rights](/legal-compliance/02-hipaa/access-rights)
- [Permitted Uses and Disclosures](/legal-compliance/02-hipaa/permitted-uses-and-disclosures)
- [De-identification Policy](/legal-compliance/02-hipaa/de-identification-policy)
- [Personnel Designations](/legal-compliance/02-hipaa/personnel-designations)
- [Gemini AI](/legal-compliance/05-vendor-management/gemini-ai)
