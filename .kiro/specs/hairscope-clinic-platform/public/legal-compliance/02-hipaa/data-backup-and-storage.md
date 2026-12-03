# Data Backup and Storage

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Databases and files that hold platform data, including ePHI |

## Purpose

This policy describes how Hairscope keeps retrievable copies of ePHI, as the HIPAA data backup plan and device and media standards require, and what must be shown before the targets below are claimed as achieved.

## Scope

- The primary database, hosted on MongoDB Atlas.
- Patient files (images, reports, documents) in Google Cloud Storage.
- The billing and admin service database (PostgreSQL) and Redis, which run in containers on Google Cloud VMs.
- Source code and configuration, held in the source repository.

## Policy

1. Systems that hold ePHI are backed up so that an exact copy can be restored.
2. Backups are encrypted in transit and at rest and are accessible only to authorized personnel.
3. Backup and restore capability is tested, and results are recorded.
4. Backups are retained only as long as needed. Expired backups are deleted.
5. Backups of patient data are subject to the same access restrictions and breach rules as the data itself.

## How this works in the platform

- **Primary database.** MongoDB Atlas is a managed service and provides managed backups. The backup schedule and retention are set in the Atlas configuration.
- **Files.** Files are stored in Google Cloud Storage, which encrypts data at rest. Image and document files rely on the storage provider's encryption.
- **Application encryption.** Sensitive fields are encrypted by the application (AES-256-GCM) before they reach the database, so backups of the database hold those fields in encrypted form. The encryption key is a server secret held per environment and also kept in a secret manager. A backup is not usable without it.
- **Transit.** All traffic uses TLS.
- **Environments.** Production uses separate databases and keys from development and staging.
- **Erasure and backups.** When a clinic erases a patient, the erasure applies to live data and files. Copies in provider backups age out under the backup retention.
- **Export zips.** Patient export zips are kept for 48 hours and then deleted. They are not backups.

## Targets

Hairscope sets the following as targets. They are not statements of what is proven today and each must be validated by a restore test:

- Managed database backups run automatically, with retention set to match contractual and legal needs.
- Recovery point and recovery time objectives are agreed with the Security Officer and documented in [Disaster Recovery](/legal-compliance/02-hipaa/disaster-recovery).
- A restore test of the database and of file storage is run at least annually and after major changes, and the result is recorded.
- Access to backup configuration is limited to the Security Officer and named administrators.

## Current status and planned work

- Backup frequency, retention period, recovery objectives and region are not stated here. They are to be confirmed from the Atlas and Google Cloud configuration and recorded.
- Restore tests are not yet shown to have been performed.
- Automatic purge of expired backups is not confirmed.
- Backups held by Google Cloud and MongoDB Atlas contain ePHI. Business associate agreements with both are required before a US covered entity's PHI is processed. Status is tracked on [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).
- Retention rules for the platform are on [Records Retention and Destruction](/legal-compliance/02-hipaa/records-retention-and-destruction) and, for EU data, [Backup Retention Policy](/legal-compliance/01-gdpr/06-data-retention/backup-retention-policy).

## Records kept

Backup configuration records, restore test results, incident records for backup failures, and access records for backup systems. Six years.

## Related documents

- [Disaster Recovery](/legal-compliance/02-hipaa/disaster-recovery)
- [Data Integrity](/legal-compliance/02-hipaa/data-integrity)
- [Encryption](/legal-compliance/02-hipaa/encryption)
- [Device, Media and Hardware Controls](/legal-compliance/02-hipaa/device-media-and-hardware-controls)
- [MongoDB Atlas](/legal-compliance/05-vendor-management/mongodb-atlas)
- [Google Cloud](/legal-compliance/05-vendor-management/google-cloud)
