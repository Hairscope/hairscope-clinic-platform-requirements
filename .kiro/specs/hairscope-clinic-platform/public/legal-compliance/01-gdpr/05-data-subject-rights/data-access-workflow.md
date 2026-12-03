# Data Access, Portability and Erasure Workflow

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Clinic administrators using the Hairscope platform; Hairscope staff supporting them |

## Purpose

This page describes how a patient's right of access, right to data portability and right to erasure are carried out in the Hairscope platform. It covers the tools, who may use them, the timelines and what each request produces.

## Scope

The clinic is the controller of patient data and decides on each request. Hairscope is the processor and provides the tooling. This workflow covers patient records, linked leads, sessions, images, analysis results, reports, documents, treatment plans, appointments and invoices. For the full request process (identity checks, rectification, restriction, objection) see the [rights request SOP](/legal-compliance/01-gdpr/05-data-subject-rights/rights-request-sop).

## Policy

1. Only an organization administrator or a clinic administrator can start an export or an erasure.
2. The clinic acknowledges a request within 5 working days and completes it within 30 days of receipt.
3. Every export and erasure is recorded as a data request.
4. Hairscope staff do not export or erase a patient's data unless the clinic instructs them in writing.
5. No patient health information is sent by email. Notices contain a link to the app only.

## Procedure

### Access and portability (export)

1. The clinic receives the request and verifies the identity of the requester.
2. An administrator opens the patient's record and selects the **Compliance** tab.
3. The administrator requests an export. Only one export can run at a time for a patient.
4. The platform builds the export in the background as a zip file. The zip contains:
   - `patient.json` with the patient's details;
   - one folder per session, with images, analysis images and report PDFs;
   - uploaded documents;
   - treatment plans;
   - invoice, receipt and refund PDFs.
5. The requester receives an email saying the export is ready. The email has no patient name and links only to the app.
6. The administrator downloads the zip. Download links last 10 minutes. Each download is logged.
7. The zip is available for 48 hours and is then deleted. If it is needed again, request a new export.
8. The clinic gives the file to the patient by a secure method the clinic chooses.

Step-by-step screens are in the guide [Export patient data](/guides/data-management/export-patient-data).

### Erasure

1. The clinic confirms it has a legal basis to erase and no reason to keep the data (for example a legal hold or a legal duty to retain).
2. An administrator opens the patient's **Compliance** tab and starts erasure.
3. The administrator confirms by typing the patient's name.
4. The platform then:
   - deletes sessions, images, analysis results, reports, documents and treatment plans, and all their stored files;
   - blanks the patient and any linked leads (identity fields);
   - clears appointment notes and the contact details copied into appointment snapshots;
   - keeps a blank `[ERASED]` patient marker so references do not break;
   - keeps invoices, receipts and refunds as financial records for 7 years, deletes their PDFs and flags them to regenerate without the name;
   - removes the patient's name and email from old audit entries.
5. Erased patients no longer appear in lists or search, and no new records can be added to them.
6. The clinic tells the patient the request is complete.

Step-by-step screens are in the guide [Process a GDPR erasure](/guides/patients/process-gdpr-erasure). Erasure cannot be undone.

## How this works in the platform

| Request | Where | Who | Produces |
|---|---|---|---|
| Access, portability | Patient, Compliance tab, export | Organization or clinic admin | Zip file for 48 hours, download log, data request entry |
| Erasure | Patient, Compliance tab, erase | Organization or clinic admin | Blank `[ERASED]` marker, financial records kept, data request entry |
| Review of requests | Settings, Compliance, Data requests | Organization or clinic admin | List of who, when and an optional reference. It holds no patient details. |

Each request also appears in the audit log, which cannot be edited or deleted through the application.

## Current status and planned work

- Erased data may remain in backups until they expire. See the [backup retention policy](/legal-compliance/01-gdpr/06-data-retention/backup-retention-policy).
- Rectification and restriction are done by editing the record or by the clinic's own process. There is no separate restriction flag.

## Records kept

- Data request entries (who, when, optional reference).
- Audit log entries for each export, download and erasure, kept at least 6 years.
- The clinic's own request log, kept as set out in the SOP.

## Related documents

- [Rights request SOP](/legal-compliance/01-gdpr/05-data-subject-rights/rights-request-sop)
- [Data retention policy](/legal-compliance/01-gdpr/06-data-retention/data-retention-policy)
- [Data processing agreement](/legal-compliance/01-gdpr/04-dpa-and-legal/data-processing-agreement)
- [Process a GDPR erasure](/guides/patients/process-gdpr-erasure)
- [Export patient data](/guides/data-management/export-patient-data)
