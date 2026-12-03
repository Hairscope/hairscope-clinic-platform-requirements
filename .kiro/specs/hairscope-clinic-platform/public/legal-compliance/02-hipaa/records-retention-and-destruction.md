# Records Retention and Destruction

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | HIPAA documentation, platform records and PHI held by Hairscope |

## Purpose

This policy sets how long Hairscope keeps its HIPAA documentation and platform records, and how records are destroyed when they are no longer needed. It follows 45 CFR 164.316(b) and 164.530(j).

## Scope

Two kinds of records are covered:

- Compliance documentation that Hairscope itself creates.
- Customer data held in the platform on behalf of clinics. The clinic decides how long its patient records are kept. Hairscope keeps and deletes them according to the clinic's instructions and the business associate agreement.

## Policy

1. HIPAA policies, procedures and the records that show they were followed are kept for 6 years from creation or from the date last in effect, whichever is later.
2. Platform retention periods are fixed as follows.

| Record | Retention |
|---|---|
| Audit log | At least 6 years |
| Invoices, receipts and refunds | 7 years |
| Patient export zip files | 48 hours, then deleted |
| Erased patients | A blank marker only, with the text "[ERASED]" |
| Patient clinical data | Until the clinic deletes or erases it, or the contract ends |

3. Hairscope does not use PHI after a contract ends except as the BAA allows. On termination, PHI is returned or destroyed as the BAA provides.
4. Destruction is secure and irreversible, and is recorded.
5. Legal holds suspend destruction of the records they cover.

## Procedure

1. **Compliance documents.** The Data Protection Lead keeps an index of required documents and where each is stored. Superseded versions are kept, dated, for the full retention period.
2. **Review.** The index and retention periods are reviewed annually.
3. **Destruction of compliance records.** Records past retention are deleted from storage. The Data Protection Lead logs the date, the records and the method.
4. **Destruction of customer data.** On a clinic's instruction or at contract end, an admin or the Security Officer deletes the data. Files are removed from Google Cloud Storage, and database records are deleted or blanked. The step is recorded.
5. **Devices and media.** Hardware is sanitized as set out in [Device, media and hardware controls](/legal-compliance/02-hipaa/device-media-and-hardware-controls).
6. **Printed material.** Hairscope does not keep PHI on paper as part of the service. Any printed PHI is cross-cut shredded.

## How this works in the platform

- **Erasure.** A clinic's organization or clinic admin can erase a patient with typed-name confirmation. It deletes sessions, images, analysis, reports, documents, treatment plans and all their stored files. It blanks the patient and linked leads, clears appointment notes and the contact details copied into appointment snapshots, and removes name and email from old audit entries. A blank marker stays so references do not break. Invoices, receipts and refunds are kept as financial records for 7 years, their PDFs are deleted and they are flagged to regenerate without the name. See [Process GDPR erasure](/guides/patients/process-gdpr-erasure).
- **Export.** The export zip is deleted after 48 hours. Download links last 10 minutes.
- **Audit log.** Entries cannot be edited or deleted through the application. Every export and erasure is also recorded as a data request.
- **Patient file links.** Links expire after one hour by default.

## Current status and planned work

- Automatic purge of backups is not in place. Data erased from the live system can remain in provider backups until those backups expire. The backup retention period is to be confirmed and documented.
- Destruction of compliance records is manual.
- State laws may require longer retention of clinical records. The clinic is responsible for those rules. Hairscope follows the clinic's instruction.

## Records kept

The document index, destruction logs, legal hold records and data request records are kept for 6 years.

## Related documents

- [Data retention policy](/legal-compliance/01-gdpr/06-data-retention/data-retention-policy)
- [Backup retention policy](/legal-compliance/01-gdpr/06-data-retention/backup-retention-policy)
- [Individual requests](/legal-compliance/02-hipaa/individual-requests)
- [Termination procedures](/legal-compliance/02-hipaa/termination-procedures)
