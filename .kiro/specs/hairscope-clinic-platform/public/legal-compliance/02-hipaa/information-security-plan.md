# Information Security Plan

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Hairscope Software Private Limited, its workforce, and the Hairscope platform |

## Purpose

This plan sets out the administrative, physical and technical safeguards Hairscope uses to protect the confidentiality, integrity and availability of electronic protected health information (ePHI) and other sensitive data. It supports Hairscope's obligations as a business associate under the HIPAA Security Rule, Privacy Rule and Breach Notification Rule.

## Scope

All Hairscope workforce members and all systems that hold or process patient data: the platform, its databases and file storage on Google Cloud Platform, the model servers, CI/CD, and the accounts and devices used to run them.

Patient data held in the platform: identity and contact details, demographics, clinical notes, questionnaire answers, global and trichoscopy images, AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments and invoices.

## Definitions

- **PHI / ePHI**: individually identifiable health information, and its electronic form.
- **Covered entity**: a US clinic that is a customer and holds the patient relationship.
- **Business associate**: Hairscope, when it handles PHI for a covered entity.
- **Subcontractor**: a vendor that handles PHI for Hairscope.
- **Critical system**: any system that stores or processes ePHI.

## Policy

1. Hairscope assigns security responsibility to the Security Officer and privacy responsibility to the Data Protection Lead, who also acts as Privacy Officer. See [Personnel Designations](/legal-compliance/02-hipaa/personnel-designations).
2. Risk is assessed at least annually and after major changes. See [Ongoing Risk Assessment](/legal-compliance/02-hipaa/ongoing-risk-assessment).
3. Access is limited by role and reviewed quarterly.
4. Workforce members are trained at onboarding and annually, and acknowledge this plan.
5. Policies are reviewed annually and when systems, law or contracts change.
6. Incidents are reported, contained, investigated and, where needed, notified. See [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response).
7. Documentation is kept for six years from creation or last effect.

## How this works in the platform

**Administrative safeguards.** Named roles, annual risk assessment, training, sanctions, quarterly access review, vendor management and BAAs, and incident response.

**Technical safeguards.**

- **Encryption in transit:** TLS everywhere, with nginx in front of the API.
- **Encryption at rest:** databases and storage are encrypted by the providers. In addition, the application encrypts sensitive fields (AES-256-GCM, field level), including patient names, email, phone, date of birth, external id, clinical notes, questionnaire answers, document titles, appointment notes, treatment snapshots, lead notes, lead form answers and webhook payloads. Search over encrypted fields uses keyed hashes of word prefixes. One key is used per environment and comes from the server environment. Image and document files rely on the storage provider's encryption at rest.
- **Access control:** role-based permissions per module and action, isolation per organization and clinic, optional restricted visibility, Argon2 password hashing, invite-based onboarding, session revocation on deactivation.
- **Sign-in protection:** five failed sign-ins lock sign-in for 15 minutes.
- **Audit log:** creates, updates, erases, exports and reads of patient data, plus denied access, kept at least six years and not editable through the application.
- **Signed file links** expire after one hour by default.
- **Security headers** on the API and web app. Secrets stay in the deployment environment. Logs mask email addresses.
- **Data subject tooling:** admin-only export and erasure.

**Physical safeguards.** Production runs on Google Cloud, and physical data centre security is the provider's. See [Facility Access Controls](/legal-compliance/02-hipaa/facility-access-controls).

**Environments.** Development, staging and production are separate, with separate databases and keys for production. Deployment uses GitHub Actions. Container images are held in Google Container Registry.

## Current status and planned work

Not yet in place:

- Multi-factor authentication (deferred).
- Encryption key rotation (deferred). Because losing a key means losing data, keys are also held in a secret manager.
- Automatic idle logoff on by default (it is opt-in).
- A staff-deactivation check for unresolved records.
- Proven backup restore tests and automatic backup purge.
- Any security certification. Hairscope does not hold ISO 27001, SOC 2 or HITRUST and does not claim to.
- Confirmed executed BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex service. These are required before a US covered entity's PHI is processed. Status is on [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).
- Gemini through the Developer API is not covered by Google's Cloud BAA. Until the analysis moves to Vertex AI, it must not be used for US covered-entity PHI.

## Plan updates

The Security Officer updates the plan after changes in law, system configuration, data types, organization, contracts or after an incident, and at least annually. Material changes are communicated to the workforce.

## Records kept

This plan and prior versions, risk assessments, training records, acknowledgments, access reviews and incident records. Six years.

## Related documents

- [Acceptable Use Policy](/legal-compliance/02-hipaa/acceptable-use-policy)
- [Encryption](/legal-compliance/02-hipaa/encryption)
- [Data Backup and Storage](/legal-compliance/02-hipaa/data-backup-and-storage)
- [Disaster Recovery](/legal-compliance/02-hipaa/disaster-recovery)
- [Business Associate Relationship](/legal-compliance/02-hipaa/business-associate-relationship)
- [Trust page](/trust)
