# Data Protection Impact Assessment: Health Data and Images with AI Analysis

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | Processing of patient health data and images on the Hairscope platform |

> Each clinic is the controller of its patients' data and remains responsible for its own DPIA under GDPR Article 35. Hairscope provides this assessment as a processor to help clinics complete theirs. It describes the platform, not a clinic's own practices.

## Purpose

To assess the risks to patients from processing health data and scalp and hair images on the platform, including AI analysis, and to record the measures that reduce those risks.

## 1. Description of the processing

| Item | Description |
|---|---|
| Nature | Storage, retrieval, analysis and deletion of patient records and images |
| Scope | Identity and contact data, demographics, clinical notes, questionnaire answers, global and trichoscopy images, AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments, invoices |
| Data subjects | Patients of hair clinics; leads; clinic staff |
| Special category | Health data (Art. 9). The clinic relies on a condition under Art. 9(2), typically explicit consent or provision of health care |
| Processing by AI | Hairscope's own image models on Hairscope-operated model servers (`model.hairscope.ai`). For some female hair-loss global image analysis, the platform sends the patient's images to Google's Gemini API (gemini-2.5-flash). Clinic data may also be used to improve Hairscope's own models unless the clinic opts out |
| Human oversight | AI output is decision support. A clinician reviews and can override every result. Staff overrides are tracked |
| Recipients | Clinic staff with the right role; subprocessors listed in the [subprocessor list](/legal-compliance/vendor-management/subprocessors) |
| Roles | Clinic is controller, Hairscope is processor |

## 2. Necessity and proportionality

- **Purpose.** Clinical record keeping, hair analysis reports and treatment planning, which the clinic needs to provide care.
- **Minimisation.** Hairscope does not collect insurance data, lab results or mental-health records as product features. Patient fields are those the clinic chooses to enter.
- **Lawful basis.** Set by the clinic. The platform records consent (who recorded it and when) when a patient is added or a lead is converted.
- **Retention.** Clinic-controlled. Admins can erase a patient. Financial records are kept for 7 years. See [data retention policy](/legal-compliance/gdpr/data-retention/data-retention-policy).
- **Data subject rights.** Export and erasure tools exist for admins. See [data access workflow](/legal-compliance/gdpr/data-subject-rights/data-access-workflow).
- **Processor compliance.** Processing is under the [DPA](/legal-compliance/gdpr/dpa-and-legal/data-processing-agreement). Subprocessors are bound by contract; customers get 30 days' notice of changes.
- **Transfers.** Standard Contractual Clauses apply. See [SCC templates](/legal-compliance/gdpr/international-transfers/scc-templates).

## 3. Risks and mitigations

Likelihood and severity are Hairscope's assessment: Low, Medium or High.

| # | Risk to patients | Likelihood and severity before | Mitigations in place | Residual |
|---|---|---|---|---|
| 1 | Unauthorised access to records by outsiders | Medium, High | TLS; provider encryption at rest; field-level AES-256-GCM encryption of sensitive fields; Argon2 password hashing; lockout after 5 failed sign-ins; security headers; secrets kept in the environment | Medium. Two-step verification is off unless the organization requires it |
| 2 | Staff access beyond need | Medium, High | Role-based permissions; isolation per organization and clinic; optional restricted visibility; audit log of every read of patient data; denied attempts logged; quarterly access review; deactivation revokes sessions | Low to Medium. Idle logoff is off by default, by design |
| 3 | AI error leads to a wrong clinical decision | Medium, Medium | Results are decision support; clinician review; every result can be overridden; overrides tracked | Low |
| 4 | Gemini API call exposes images to a third party | Medium, High | Used only for some female hair-loss global image analysis; images only; no patient name or contact details in the request (to be confirmed by technical review) | Medium. See open actions 1 and 2 |
| 5 | Cross-border transfer without adequate protection | Medium, High | Hairscope is in India; SCCs; subprocessor contracts; region and transfer details in DPA Annex I | Medium. Vendor terms to be confirmed |
| 6 | Image or document link leaks | Medium, Medium | Signed links that expire after one hour by default; each file download access is logged | Low |
| 7 | Export zip intercepted or left available | Low, High | Built in the background; available 48 hours then deleted; download links last 10 minutes; each download logged; email contains no patient name | Low |
| 8 | Erasure incomplete, so data persists | Medium, Medium | Erasure removes records and stored files and blanks identity fields; erasure recorded as a data request | Medium. Backups are not purged on erasure |
| 9 | Loss of data | Low, High | Managed backups at MongoDB Atlas; Google Cloud Storage for files | Medium. Restore tests not yet done |
| 10 | Loss of the encryption key makes data unreadable | Low, High | Key kept in the server environment and in a secret manager | Medium. No key rotation |
| 11 | Health information sent by email | Low, High | Design rule: no patient health information in email | Low |
| 12 | Breach not communicated in time | Low, High | Hairscope notifies the clinic within 72 hours of a confirmed breach; incident response policy | Low |

## 4. Residual risk

With the measures above, residual risk is **Medium** overall. It is driven by the Gemini API transfer, two-step verification being off by default, backup handling and the absence of restore tests. For US covered entities the Gemini API must not be used (see action 1).

## 5. Open actions

| # | Action | Owner |
|---|---|---|
| 1 | Google's Gemini Developer API (API key service) is not covered by Google's Cloud BAA. Gemini through Vertex AI is. Until the analysis is migrated to Vertex AI, it must not be used for US covered-entity PHI | Security Officer |
| 2 | Confirm in writing the data-use and retention terms of the Gemini service for submitted images | Data Protection Lead |
| 3 | Confirm executed Google Cloud BAA, MongoDB Atlas BAA and any Gemini/Vertex BAA. Required before a US covered entity's PHI is processed | Data Protection Lead |
| 4 | Encourage organizations to require two-step verification | Security Officer |
| 5 | Implement encryption key rotation (deferred) | Security Officer |
| 6 | Define and run backup restore tests; define a backup purge so erased data leaves backups | Security Officer |
| 7 | Document hosting region and transfer details in DPA Annex I | Data Protection Lead |
| 8 | Version organization and clinic terms and privacy notices in the platform | Data Protection Lead |

## 6. Consultation

Clinics should consult their own data protection officer and patients where appropriate. If a clinic's DPIA shows high residual risk, the clinic must consult its supervisory authority before processing (Art. 36). Hairscope will help.

## Review and sign-off

This assessment is reviewed annually and after major changes (new AI model or vendor, new data category, change of hosting).

| Role | Responsibility | Status |
|---|---|---|
| Data Protection Lead | Prepared and maintains | Pending sign-off |
| Security Officer | Reviewed technical measures | Pending sign-off |
| Director | Approved | Pending sign-off |

## Related documents

- [Article 30 record](/legal-compliance/gdpr/article-30-ropa/article-30-ropa)
- [Gemini AI vendor page](/legal-compliance/vendor-management/gemini-ai)
- [Incident response policy](/legal-compliance/gdpr/breach-response/incident-response-policy)
