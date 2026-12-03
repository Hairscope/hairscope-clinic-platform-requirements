# Backup Retention Policy

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Production data held in MongoDB Atlas and Google Cloud Storage |

## Purpose

This policy states what is backed up, how long backups are kept, how erased data is treated in backups, and how restores are done and tested.

## Scope

- The primary database, hosted on MongoDB Atlas.
- Patient files, images, reports and documents in Google Cloud Storage.

Redis and PostgreSQL (the billing and admin service) run in containers on Hairscope's virtual machines. Their backup arrangements are to be documented separately.

## Policy

1. The primary database relies on the managed backups of MongoDB Atlas.
2. Files rely on the durability and versioning options of Google Cloud Storage.
3. Backups are encrypted by the providers and are subject to the same access control as live data.
4. Erased data may remain in backups until they expire. It is not restored into the live system without re-applying the erasure.
5. Restores are authorised, logged and tested.

### Targets

These are targets set by the company. They are not claims about what has been proven. A restore test must validate them.

| Item | Target |
|---|---|
| Database backup frequency | Daily, with continuous or point-in-time recovery where the plan allows |
| Backup retention | 30 days |
| Recovery point objective (RPO) | 24 hours or less |
| Recovery time objective (RTO) | 24 hours or less |

## Procedure

### Restore

1. The Security Officer approves the restore in writing and records the reason, the data affected and the backup point.
2. Restore to an isolated environment first where possible.
3. Check the data, then move it into production if required.
4. Re-apply every erasure and contract-end deletion completed after the backup point. Use the data request list and the audit log to find them.
5. Record the outcome and the time taken in the decision log.
6. If personal data was lost or exposed, follow the [72-hour notification SOP](/legal-compliance/01-gdpr/07-breach-response/72-hour-notification-sop).

### Erasure and backups

1. When a clinic erases a patient, the live system is cleaned straight away.
2. Backups that hold the earlier data expire on their cycle.
3. After any restore, erasures made since the backup point are repeated before users get access.

## How this works in the platform

- Production uses separate databases and keys from other environments.
- Application-level field encryption protects sensitive fields in the database and so in its backups. The key comes from the server environment and is also stored in a secret manager. A restored database cannot be read without the key.
- Access to the database console and storage is limited to named staff and logged by the providers.

## Current status and planned work

- Backup frequency, retention, RPO and RTO above are targets. They have not been confirmed by a restore test.
- Restore testing is planned work. The plan is a documented restore test at least twice a year and after major changes, with the result recorded.
- There is no automatic purge of data from backups after erasure. Backups age out on their cycle.
- Cloud Storage backup and versioning settings are to be confirmed and documented.

## Records kept

- Restore approvals and results.
- Restore test reports once testing starts.
- Backup configuration screenshots or exports.

## Related documents

- [Data retention policy](/legal-compliance/01-gdpr/06-data-retention/data-retention-policy)
- [Data backup and storage (HIPAA)](/legal-compliance/02-hipaa/data-backup-and-storage)
- [Disaster recovery (HIPAA)](/legal-compliance/02-hipaa/disaster-recovery)
- [MongoDB Atlas](/legal-compliance/05-vendor-management/mongodb-atlas)
- [Google Cloud](/legal-compliance/05-vendor-management/google-cloud)
