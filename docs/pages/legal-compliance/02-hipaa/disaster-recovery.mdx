# Disaster Recovery

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | The Hairscope platform and the infrastructure that runs it |

## Purpose

This plan describes how Hairscope restores the platform and the PHI it holds after a disruptive event, as required by 45 CFR 164.308(a)(7). The recovery times below are targets. They have not yet been proven by a restore test.

## Scope

The plan covers the API and web application, the primary database, file storage, the billing and admin database, Redis, the AI model servers and email delivery. It does not cover an outage of the underlying Google Cloud or MongoDB Atlas infrastructure itself. Hairscope relies on those providers for their own resilience and is responsible for configuring its use of them and for being able to restore its data.

## Policy

1. Hairscope keeps backups of the primary database and files, and protects them as strongly as the live data.
2. Recovery order is: hosting and network, the primary database, application servers, access control and audit logging, file storage, then secondary services (email, notifications, integrations).
3. Normal operation resumes only after access control, encryption and audit logging are confirmed working.
4. Hairscope sets the following targets. They are objectives, not guarantees.

| Target | Value | Status |
|---|---|---|
| Recovery time objective (RTO) | 24 hours for core platform services | Target, not yet validated |
| Recovery point objective (RPO) | To be set by the Security Officer after the backup configuration is reviewed | Not yet defined |
| Restore test | At least annually | Planned, not yet performed |

5. The plan is reviewed at least annually and after any activation.

## Procedure

1. **Declare.** Anyone who sees a major outage tells the Security Officer. The Security Officer decides whether to activate the plan and informs the Director.
2. **Assess and contain.** Establish what is affected and whether PHI may be exposed. If it may be, open a security incident under [Security incident response](/legal-compliance/02-hipaa/security-incident-response).
3. **Restore.** The technical team rebuilds VMs from container images, restores the database from the latest usable managed backup, reconnects file storage and checks the data.
4. **Verify.** Confirm that sign-in, role checks, tenant isolation, encryption and audit logging work. Spot-check restored records.
5. **Communicate.** Tell affected clinics about the disruption without undue delay. If a breach of their data is confirmed, notify the clinic within 72 hours of becoming aware, as set out in [Notification of breach](/legal-compliance/02-hipaa/notification-of-breach).
6. **Close.** The Director, on the Security Officer's advice, ends the activation once services and integrity are confirmed. A post-incident review follows and the plan is updated.

## How this works in the platform

- The primary database is managed MongoDB Atlas, which provides managed backups. Files are in Google Cloud Storage.
- Services run as Docker containers on Compute Engine VMs. Images are held in the container registry and deployed through GitHub Actions, so the application tier can be rebuilt from versioned images.
- Development, staging and production are separate, with separate databases and encryption keys.
- The encryption key for field-level encryption is held in the deployment environment and in a secret manager. Restored data cannot be read without it. See [Encryption](/legal-compliance/02-hipaa/encryption).
- The audit log is stored in the database and is restored with it.

## Current status and planned work

- RTO and RPO are targets only. The RPO has no defined value yet.
- No restore test has been run. A documented restore test, with measured recovery time, is planned and its result will be used to confirm or change the targets.
- Backup frequency and retention settings are not stated here. They are to be confirmed and recorded.
- Automatic purge of old backups is not in place.
- Redis and PostgreSQL run in containers on the VMs. Their backup arrangements are to be confirmed.
- Business associate agreements with Google Cloud and MongoDB Atlas are required before a US covered entity's PHI is processed.

## Records kept

Activation records, recovery logs, restore test results and post-incident reviews are kept for 6 years.

## Related documents

- [Data backup and storage](/legal-compliance/02-hipaa/data-backup-and-storage)
- [Backup retention policy](/legal-compliance/01-gdpr/06-data-retention/backup-retention-policy)
- [Security incident response](/legal-compliance/02-hipaa/security-incident-response)
- [Information security plan](/legal-compliance/02-hipaa/information-security-plan)
