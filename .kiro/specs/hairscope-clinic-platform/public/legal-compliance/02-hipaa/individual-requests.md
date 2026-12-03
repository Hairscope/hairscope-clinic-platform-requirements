# Individual Requests

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Requests from individuals about PHI that Hairscope holds for US clinics |

## Purpose

This policy explains how Hairscope handles requests from individuals about their PHI. HIPAA gives individuals rights to access, amend, receive an accounting of disclosures, request restrictions and request confidential communications (45 CFR 164.522 to 164.528).

## Scope

Hairscope is a business associate. The clinic is the covered entity and owns the relationship with the patient. The clinic receives and decides requests. Hairscope supports the clinic as the business associate agreement requires. It does not decide a request for the clinic.

## Policy

1. A patient who writes to Hairscope is told to contact their clinic. Hairscope sends the request to the clinic unless the clinic has told Hairscope otherwise.
2. Hairscope forwards a request it receives to the clinic within 5 working days.
3. Hairscope supports a clinic's request for help promptly. Hairscope does its part so the clinic can meet the legal period: 30 days for access, with at most one 30-day extension by the clinic, and 60 days for amendment and accounting.
4. Hairscope does not release PHI to an individual directly, unless the clinic instructs it in writing and the person's identity is verified.
5. Fees and denial decisions belong to the clinic.

## Procedure

1. Hairscope logs the request: date, source and clinic. It is acknowledged within 5 working days.
2. The Data Protection Lead sends it to the clinic's designated contact and confirms receipt.
3. If the clinic asks for support, the Data Protection Lead agrees the scope and a date that fits the clinic's deadline.
4. The work is done through the platform tools below, by the clinic's own admins where possible, or by Hairscope at the clinic's written request.
5. The clinic sends the response to the individual. Hairscope records completion.

## How each right is supported

| Right | Support |
|---|---|
| Access and copy | The clinic's organization or clinic admin requests an export from the patient's Compliance tab. See [Export patient data](/guides/data-management/export-patient-data). The zip holds patient.json, one folder per session with images, analysis images and report PDFs, documents, treatment plans, and invoice, receipt and refund PDFs. |
| Amendment | Authorized clinic staff correct records in the platform. Changes are recorded in the audit log. |
| Accounting of disclosures | The audit log shows who read or exported a patient's record and when. See below. |
| Restrictions and confidential communications | The clinic records and applies these in its own workflow. Hairscope follows the clinic's instructions. |
| Deletion (where the clinic decides to erase) | See [Process GDPR erasure](/guides/patients/process-gdpr-erasure). |
| Notice of Privacy Practices | The clinic issues it. See [Notice of privacy practices](/legal-compliance/02-hipaa/notice-of-privacy-practices). |

## How this works in the platform

- **Export and erasure tooling is for the clinic's admins.** Organization admins and clinic admins can use it. Other roles cannot. Hairscope does not use it on its own initiative.
- **Export.** It runs in the background, and one export runs at a time per patient. The requester gets an email with no patient name and a link to the app only. The zip is available for 48 hours and is then deleted. Download links last 10 minutes and each download is logged.
- **Erasure.** It needs typed-name confirmation. It deletes sessions, images, analysis, reports, documents, treatment plans and their files, blanks the patient and linked leads, and keeps a blank "[ERASED]" marker. Invoices, receipts and refunds stay as financial records for 7 years, without PDFs and without the name.
- **Data requests list.** Every export and erasure is recorded as a data request (who, when, optional reference, no patient details) under Settings, Compliance, Data requests.
- **Audit log.** Every read of patient data is logged, with who, when, record, client IP and user agent. This is the main source for an accounting of disclosures. Organization admins read the whole organization and clinic admins their clinic, also on each patient's Compliance tab.

## Current status and planned work

- There is no dedicated accounting-of-disclosures report. An accounting is assembled from the audit log. Internal reads for treatment, payment and operations are logged but do not need to be listed. Disclosures to outside parties made by the clinic outside the platform are not logged by Hairscope.
- Amendment does not keep a separate request record. The clinic keeps its own record of requests and decisions.
- There is no tool for restriction requests. The clinic manages them.
- Hairscope does not verify an individual's identity itself. The clinic verifies identity.
- Business associate agreements with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI service are required before US covered-entity PHI is processed. They are not yet confirmed as executed.

## Records kept

The request log, correspondence with the clinic and completion notes are kept for 6 years. The platform's data request records and audit log follow the retention periods in [Records retention and destruction](/legal-compliance/02-hipaa/records-retention-and-destruction).

## Related documents

- [Access rights](/legal-compliance/02-hipaa/access-rights)
- [Personal representatives](/legal-compliance/02-hipaa/personal-representatives)
- [Complaints](/legal-compliance/02-hipaa/complaints)
- [Business associate relationship](/legal-compliance/02-hipaa/business-associate-relationship)
- [Rights request SOP](/legal-compliance/01-gdpr/05-data-subject-rights/rights-request-sop)
