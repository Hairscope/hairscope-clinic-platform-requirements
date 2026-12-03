# Ongoing Risk Assessment

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | All systems, services and processes that create, receive, maintain or transmit ePHI for Hairscope customers |

## Purpose

The HIPAA Security Rule (45 CFR 164.308(a)(1)) requires an accurate and thorough assessment of risks to the confidentiality, integrity and availability of electronic PHI, and a plan to manage them. This policy sets out how Hairscope does that on a continuing basis.

## Scope

- The application (API, web app, embeddable components) and the services behind it: MongoDB Atlas, Google Cloud Storage, Compute Engine VMs running Docker, Redis, PostgreSQL (billing and admin), Hairscope's model servers.
- Third-party services that touch PHI or could: Google's Gemini API, SMTP2Go, Firebase Cloud Messaging, calendar sync, customer webhooks.
- Staff devices and accounts used to administer these systems, and the CI/CD pipeline (GitHub Actions).
- Development, staging and production environments.

## Policy

1. A full risk assessment is done at least **annually** and after any major change. Major changes include a new subprocessor, a new feature that handles PHI, a new hosting arrangement, a change in the AI pipeline, a significant incident, or a change in law.
2. The **Security Officer** leads the assessment. The Data Protection Lead and the Director take part and approve the result.
3. Findings are rated by likelihood and impact, assigned an owner and a due date, and tracked until closed.
4. **Access review** is done quarterly. Policies are reviewed annually.
5. Residual risks accepted by management are recorded with the reason.

## Procedure

1. **Inventory.** List the systems, data stores, integrations and data flows that hold or move PHI, and which environments they cover.
2. **Identify threats and vulnerabilities.** Consider account takeover, misconfigured storage, leaked secrets, insider misuse, vendor failure, data loss, malicious uploads, AI errors and misuse of integrations.
3. **Evaluate current controls.** Compare each risk with the controls listed below.
4. **Rate the risk.** Likelihood times impact, with a short written reason.
5. **Plan treatment.** Reduce, transfer, accept or avoid. Record owner and target date.
6. **Review.** Re-test after changes. Report the outcome to the Director.
7. **Quarterly access review.** The Security Officer exports the active users and roles per organization for Hairscope's own administrative access, and removes access that is no longer needed. Clinics review their own staff roles with the same frequency.

## How this works in the platform

Controls that the assessment treats as in place:

- TLS in transit; provider encryption at rest; field-level AES-256-GCM encryption of sensitive fields with HMAC search hashes.
- Role-based permissions per module and action; isolation by organization and clinic; optional restricted visibility; Argon2 password hashing; invite-based onboarding; sessions revoked on deactivation.
- Sign-in lockout after 5 failed attempts for 15 minutes.
- Audit log of creates, updates, erasures, exports, reads and denied access.
- Signed, expiring links to files (one hour by default).
- Security headers, secrets held in the deployment environment, masked email addresses in logs, separate databases and keys for production.
- Data subject tooling: export and erasure with a data request record.

## Current status and planned work

Known open risks that the assessment tracks:

| Risk | State |
|---|---|
| Two-step verification is off by default | An organization can require it for all staff. Without that setting each user chooses. |
| No encryption key rotation. Key loss means data loss, so keys are also stored in a secret manager. | Deferred |
| Automatic idle logoff is off by default | Decided. HIPAA treats it as addressable. Device screen lock is the control. |
| No check for unresolved records when staff are deactivated | Not built |
| Backups and restore | MongoDB Atlas provides managed backups. No restore test has been documented. Recovery targets are targets only. |
| BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI provider | Not yet confirmed as executed. Required before US PHI is processed. |
| Gemini Developer API used for some female hair-loss global image analysis | Not covered by Google's Cloud BAA. Must not be used for US covered-entity PHI until moved to Vertex AI. |
| No certification (ISO 27001, SOC 2, HITRUST) | Not held. Not claimed. |

The first documented full assessment under this policy is to be completed and dated in the risk register. This page describes the method, not a completed result.

## Records kept

- Risk register and each assessment report (6 years).
- Treatment plans, owners and closure evidence.
- Quarterly access review records.
- Annual policy review record.

## Related documents

- [Information Security Plan](/legal-compliance/hipaa/information-security-plan)
- [Security Incident Response](/legal-compliance/hipaa/security-incident-response)
- [Disaster Recovery](/legal-compliance/hipaa/disaster-recovery)
- [Vendor Management Policy](/legal-compliance/vendor-management/vendor-management-policy)
- [Trust page](/trust)
