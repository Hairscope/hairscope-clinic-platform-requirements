# Notification of Breach

| | |
|---|---|
| Document owner | Data Protection Lead (Privacy Officer) |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Breaches of unsecured PHI held by Hairscope for US clinics |

## Purpose

This policy sets out how Hairscope, as a business associate, decides whether an incident is a breach of unsecured PHI and how it notifies the affected clinic (covered entity), as required by 45 CFR 164.410 and the Breach Notification Rule (45 CFR 164.400 to 164.414).

## Scope

All Hairscope personnel and subcontractors, and all PHI Hairscope creates, receives, maintains or transmits for a clinic. For incident handling in general see [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response). For GDPR see [72-hour notification SOP](/legal-compliance/01-gdpr/07-breach-response/72-hour-notification-sop).

## Policy

1. Hairscope notifies the affected clinic without undue delay and no later than **72 hours** after it becomes aware of a confirmed breach affecting that clinic's data. The BAA may require a shorter period, and the shorter period applies.
2. Hairscope never notifies later than 60 days after discovery, which is the HIPAA outer limit.
3. The clinic is the covered entity. It notifies affected individuals, the Secretary of HHS and, where required, the media. Hairscope supplies the information and help the clinic needs. Hairscope does not notify individuals or regulators unless the clinic asks it to in writing.
4. An impermissible use or disclosure is presumed to be a breach unless a documented risk assessment shows a low probability that the PHI was compromised.
5. Records are kept for 6 years.

## Procedure

1. **Detect and report.** Anyone who suspects an incident reports it at once to the Data Protection Lead and the Security Officer.
2. **Contain.** Revoke credentials and sessions, restrict access, preserve logs and evidence. See [Mitigation](/legal-compliance/02-hipaa/mitigation).
3. **Investigate.** Using the audit log, identify the clinics, the records and the types of PHI affected, the people involved and the period.
4. **Assess the risk.** Document the four factors in 45 CFR 164.402:
   - the nature and extent of the PHI, and how likely it is to identify a person;
   - who used or received the PHI, and whether they are bound to protect it;
   - whether the PHI was actually acquired or viewed;
   - how far the risk has been reduced.
   Data that was encrypted so that it is unusable by the recipient (and where the key was not exposed) is not unsecured PHI.
5. **Decide.** The Data Protection Lead decides with the Security Officer and the Director. If low probability of compromise is not shown, treat it as a breach.
6. **Notify the clinic.** Within the time in Policy rule 1, send the clinic contact a written notice. Include, as far as known:
   - what happened, with the date of the breach and the date of discovery;
   - the types of PHI involved;
   - the identity of each affected individual, or the information needed to find them;
   - what Hairscope is doing to investigate, reduce harm and prevent a repeat;
   - a Hairscope contact (`privacy@hairscope.com`).
   If facts are incomplete, send what is known and follow up. Do not wait for a full investigation.
7. **Support the clinic.** Provide further detail, logs and an export of affected records as needed for the clinic's notices to individuals, HHS and the media.
8. **Review.** Find the root cause, fix it, update training and policies and close the record.

## How this works in the platform

- The audit log records every create, update, erase and export and every read of patient data, with user, time, client IP and user agent, and records denied attempts. It is the primary evidence for scoping a breach and cannot be edited through the application. Retention is at least 6 years.
- Organization administrators can read the audit log for the whole organization and clinic administrators for their clinic, so a clinic can check its own records.
- Field-level encryption (AES-256-GCM) protects names, contact details, dates of birth, clinical notes and other sensitive fields. Whether encrypted data counts as secured depends on whether the key was exposed.
- System email carries no patient health information, so a breach notice to a clinic is sent as a plain notice and does not include patient details by email. Details go through a secure route agreed with the clinic.

## Current status and planned work

- The notification target of 72 hours is a Hairscope policy value and has not been validated by a documented tabletop exercise.
- Encryption key rotation and multi-factor authentication are not implemented. A leaked key would expose all data of that environment, which would make it unsecured PHI.
- Executed BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI provider are required before US PHI is processed and are not yet confirmed. Subcontractors' own breach duties to Hairscope depend on them. See [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Records kept

- Breach and incident register, risk assessments, notices sent to clinics and corrective actions (6 years).
- Audit log extracts used as evidence.

## Related documents

- [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response)
- [Incident Reporting Policy](/legal-compliance/02-hipaa/incident-reporting-policy)
- [Mitigation](/legal-compliance/02-hipaa/mitigation)
- [Breach Communication Template](/legal-compliance/01-gdpr/07-breach-response/breach-communication-template)
- [Customer BAA](/legal-compliance/05-vendor-management/customer-baa)
