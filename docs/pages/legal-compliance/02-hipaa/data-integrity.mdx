# Data Integrity

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | ePHI stored, processed or transmitted by the Hairscope platform |

## Purpose

This policy protects ePHI from improper alteration or destruction, as the HIPAA Security Rule integrity standard requires, and describes how Hairscope detects it when it happens.

## Scope

All ePHI in the platform database, file storage, backups and in transit, and the people and systems that can change it.

## Policy

1. Only authorized users can change patient data, and each change is attributable.
2. Changes are recorded in a log that cannot be edited through the application.
3. Data is protected in transit and at rest against tampering and corruption.
4. Suspected unauthorized changes or corruption are escalated to the Security Officer and handled as incidents.
5. Clinicians remain responsible for clinical content. AI output is decision support, and a clinician reviews and can override every result.

## How this works in the platform

- **Authorization.** Role-based permissions per module and action decide who can create, update or delete. Clinic data is isolated per organization and clinic.
- **Audit trail.** Every create, update, erase and export is logged with who, when, action, record, client IP and user agent. Denied access attempts are logged. Entries cannot be edited or deleted through the application. Retention is at least six years.
- **Encryption.** TLS protects data in transit. Sensitive fields are encrypted by the application with AES-256-GCM, an authenticated mode that detects tampering with stored ciphertext. Providers encrypt databases and storage at rest.
- **AI results and overrides.** AI analysis results are stored as structured values. Staff overrides are tracked, and points or strands that staff delete are marked deleted and not silently removed.
- **Reports.** Generated reports are versioned. A new version is created when a clinician regenerates a report, so earlier versions remain.
- **Soft deletion and erasure.** Erasure of a patient is a deliberate admin action with typed-name confirmation. It is recorded as a data request.
- **Backups.** Managed backups provide a recovery path from corruption. See [Data Backup and Storage](/legal-compliance/02-hipaa/data-backup-and-storage).
- **Export.** Each export zip download is logged.

## Procedure

1. **Monitoring.** The Security Officer reviews audit and infrastructure logs on a regular schedule for unexpected modifications, deletions or exports. See [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts).
2. **Quarterly review.** Access is reviewed each quarter. The review records findings and follow-up.
3. **Anomalies.** Suspected tampering, unexplained data changes or corruption are reported immediately and handled under [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response).
4. **Recovery.** Where data is damaged, it is restored from backup and the restore is recorded.

## Current status and planned work

- Automated alerts on anomalous modifications are not fully in place. See [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts).
- Restore tests are not yet shown to have been performed. See [Data Backup and Storage](/legal-compliance/02-hipaa/data-backup-and-storage).
- Encryption key rotation is deferred. Key loss means data loss, so keys are also kept in a secret manager.
- Hairscope does not claim cryptographic hash verification of backups or storage object versioning as controls. These may be added after review of the provider configuration.
- Required business associate agreements with the providers that store ePHI are tracked on [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Records kept

The audit log, log review records, incident records and restore test records. Six years.

## Related documents

- [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts)
- [Encryption](/legal-compliance/02-hipaa/encryption)
- [Transmission Security](/legal-compliance/02-hipaa/transmission-security)
- [Information Security Plan](/legal-compliance/02-hipaa/information-security-plan)
