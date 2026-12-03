# Restricted Internal Access to PHI

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Access to PHI by Hairscope personnel, and role-based access inside the platform |

## Purpose

To limit access to PHI to the people who need it for their duties, and to show how the platform enforces and records that.

## Scope

- Hairscope personnel and contractors with access to production systems.
- Users of the platform at each clinic, whose access the clinic's administrators control.

## Policy

1. Access to PHI is granted on a need-to-know basis and by role.
2. Hairscope personnel do not access customer PHI except to provide support, keep the service secure or as the clinic instructs. Access is limited to what the task needs.
3. Access is reviewed **quarterly** and removed when a person changes role or leaves.
4. Every access to patient data is logged. Hairscope staff and clinic users know this.
5. PHI is not shared by email, chat or personal accounts. System email carries no patient health information.
6. Contractors and external advisers who might see PHI sign a confidentiality agreement first, and a BAA where the law requires it.
7. Anyone who finds PHI they should not see reports it to the Data Protection Lead.

## Procedure

1. **Request.** A manager or the person requests access. The Security Officer approves it with the minimum role needed.
2. **Grant.** Access is given through an invitation and a named account. Shared accounts are not used.
3. **Review.** Each quarter the Security Officer reviews who has access to production systems and removes what is not needed.
4. **Remove.** On departure or role change, the account is deactivated the same day. Deactivation revokes sessions.
5. **Monitor.** The audit log is reviewed for unusual reads, exports and denied attempts.
6. **Clinic users.** A clinic's organization or clinic administrator sets roles for the clinic's staff and reviews them, ideally each quarter.

## How this works in the platform

### Role-based permissions

- Permissions are set per module and action. System roles are OrganizationAdmin, ClinicAdmin, Doctor, Receptionist, Nurse, Sales, Marketing and Frontdesk.
- Each role sees only the modules and actions it is given. The default permissions of each role are set to its function, for example front desk and sales roles are not meant for clinical work.
- Data is isolated by organization and clinic. Cross-organization reads are blocked.
- Optional **restricted visibility** narrows who can see records beyond the role permissions.
- Only organization or clinic administrators can use the export and erasure tools. See [Export patient data](/guides/data-management/export-patient-data) and [Process GDPR erasure](/guides/patients/process-gdpr-erasure).

### Authentication

- Passwords are hashed with Argon2. Onboarding is by invitation.
- Five failed sign-ins for an email lock sign-in for 15 minutes, including for unknown emails.
- Sign-in sessions refresh. Automatic idle logoff exists but is opt-in per deployment. Deactivating a staff member revokes their sessions.

### Audit logging

- Every create, update, erase and export is logged. Every read of patient data is logged, including patient, list, documents, sessions, images, analysis and reports.
- Each entry records who, when, the action, the record, the client IP and the user agent. Denied attempts are logged as `ACCESS_DENIED`.
- Entries cannot be edited or deleted through the application. Patient details are stripped from entry metadata. The log is kept at least 6 years.
- Organization admins read the whole organization, and clinic admins read their clinic, under Settings, Compliance, Audit log. Each patient's Compliance tab shows the entries for that patient.

### Data handling

- Sensitive fields are encrypted by the application (AES-256-GCM). Search uses keyed hashes of word prefixes, so encrypted fields can still be searched without storing them in the clear.
- Links to patient files are signed and expire after one hour by default.

## Current status and planned work

- Multi-factor authentication is not implemented. It is deferred.
- Idle logoff is not on by default. The decision for each deployment is to be recorded, because HIPAA treats it as addressable.
- Encryption key rotation is not implemented. The key is held in the server environment, one per environment, and is also stored in a secret manager.
- The platform does not check for unresolved records when staff are deactivated. Clinics handle reassignment manually.
- Password length and change-interval rules are not stated here, because they are not confirmed for the platform.
- Physical handling of paper PHI does not apply to the platform, which holds no paper records. Hairscope staff are asked not to print PHI.

## Records kept

- Access requests and approvals, quarterly review records, deactivation records (6 years).
- Audit log (at least 6 years).

## Related documents

- [Minimum Necessary Requirement](/legal-compliance/02-hipaa/minimum-necessary-requirement)
- [Authentication Controls](/legal-compliance/02-hipaa/authentication-controls)
- [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts)
- [Termination Procedures](/legal-compliance/02-hipaa/termination-procedures)
- [Workstation Security](/legal-compliance/02-hipaa/workstation-security)
