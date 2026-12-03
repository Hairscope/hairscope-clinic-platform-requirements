# Uses and Disclosures Without Authorization

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | All Hairscope workforce members who receive a request to disclose PHI |

## Purpose

The HIPAA Privacy Rule lets a covered entity use or disclose PHI without a patient's authorization in a defined set of cases. This policy explains which of those cases can reach Hairscope Software Private Limited, which acts as a business associate, and how Hairscope handles them.

## Scope

It applies to PHI Hairscope holds for clinics. It does not apply to the clinic's own decisions about treatment, payment or health care operations. The clinic makes those decisions, and the BAA limits what Hairscope may do.

## Policy

1. Hairscope discloses PHI without patient authorization only in these cases:
   - To the clinic that owns the data.
   - To the US Department of Health and Human Services when it investigates a complaint or checks compliance.
   - Where a law, court order or other lawful process requires it.
   - Where the BAA permits it.
2. Hairscope does not itself decide to make public health reports, research disclosures, law enforcement disclosures or disclosures to family members. These decisions belong to the clinic.
3. When Hairscope receives a legal demand for a clinic's PHI, it tells the clinic first, unless the law forbids that, and discloses only what the demand requires.
4. A disclosure to a health oversight agency or an attorney by a workforce member who reports in good faith a suspected violation by Hairscope is permitted. See [Non-Retaliation and Waiver](/legal-compliance/02-hipaa/non-retaliation-and-waiver).
5. Hairscope applies the [Minimum Necessary Requirement](/legal-compliance/02-hipaa/minimum-necessary-requirement), except where the rule exempts it, such as disclosures required by law.
6. Hairscope does not sell PHI and does not use it for marketing or fundraising.

## Procedure

1. **Receive.** Pass any request for PHI from a regulator, court, police officer, lawyer or other authority to the Data Protection Lead on the day it arrives. Do not answer it yourself.
2. **Verify.** The Data Protection Lead checks the identity of the requester, the legal authority and the scope. Hairscope asks for official documents.
3. **Notify the clinic.** The Data Protection Lead tells the affected clinic, as the BAA requires, so that the clinic can respond or object.
4. **Decide.** With legal advice where needed, the Data Protection Lead decides whether and what to disclose. The Director approves a disclosure that is not clearly required by law.
5. **Disclose.** Disclose only the specified records and fields, through a secure channel, never by email. A clinic administrator or authorized Hairscope staff member prepares the data with the export tool.
6. **Record.** Log the date, the requester, the legal basis, what was disclosed and who approved it. The clinic can ask for an accounting of disclosures, and the log supports that answer.

## How this works in the platform

- The export tool builds a zip with patient.json and one folder per session, which includes images, analysis images and report PDFs, documents, treatment plans and invoice, receipt and refund PDFs. Only organization or clinic administrators can request it.
- The export is available for 48 hours. Download links last 10 minutes, and each download is logged.
- Each export is recorded as a data request without patient details.
- The audit log records reads, exports and denied attempts with who, when, record, client IP and user agent. It supports the accounting of disclosures.
- Hairscope does not use email for patient data. Platform emails carry no patient health information.

## Current status and planned work

- The source policy referred to disclosures for organ donation, military activity, coroners and similar purposes. Hairscope does not handle these, and a request of that kind goes to the clinic. These cases are therefore not described in detail here.
- The source policy referred to mental health records, lab results and insurance data. Hairscope does not hold these as product features, so they are not covered.
- The accounting of disclosures is held as a manual log. The platform has no built-in report for it.
- A Google Cloud BAA, a MongoDB Atlas BAA and any Vertex AI BAA are not yet confirmed as executed. They are required before a US covered entity's PHI is processed.

## Records kept

The request, the verification, the clinic notice, the decision, the data disclosed and the approval. Kept for 6 years.

## Related documents

- [Permitted Uses and Disclosures](/legal-compliance/02-hipaa/permitted-uses-and-disclosures)
- [Minimum Necessary Requirement](/legal-compliance/02-hipaa/minimum-necessary-requirement)
- [Individual Requests](/legal-compliance/02-hipaa/individual-requests)
- [Personal Representatives](/legal-compliance/02-hipaa/personal-representatives)
- [Business Associate Relationship](/legal-compliance/02-hipaa/business-associate-relationship)
- [Records Retention and Destruction](/legal-compliance/02-hipaa/records-retention-and-destruction)
