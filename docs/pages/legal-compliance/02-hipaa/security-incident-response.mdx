# Security Incident Response

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | All Hairscope workforce members and all systems that hold clinic customer data |

## Purpose

This document sets out how Hairscope Software Private Limited responds to an actual or suspected security incident that affects electronic protected health information (ePHI) or other clinic data. It follows the HIPAA Security Rule requirement to identify, respond to, mitigate and document security incidents.

## Scope

It covers the platform, its hosting on Google Cloud Platform, the databases, file storage, the AI services, email delivery and the devices workforce members use. It applies to Hairscope as a business associate of clinics. For the contractual and legal notice rules, see [Notification of Breach](/legal-compliance/02-hipaa/notification-of-breach). For how workforce members raise a concern, see [Incident Reporting Policy](/legal-compliance/02-hipaa/incident-reporting-policy).

## Policy

1. Any workforce member who suspects an incident reports it immediately to the Security Officer.
2. The Security Officer leads the response. The Data Protection Lead decides whether the event is a breach of PHI and handles notices. The Director is informed of every incident rated high or critical.
3. Hairscope notifies an affected clinic without undue delay and no later than 72 hours after it becomes aware of a confirmed breach affecting that clinic's data. The BAA may set a shorter period. Notice is never later than 60 days after discovery.
4. The clinic is the covered entity. The clinic decides on notice to individuals, the US Department of Health and Human Services and the media. Hairscope provides the facts and help it needs.
5. Every incident is documented, and the documents are kept for 6 years.

## Procedure

### 1. Identify and classify

Record when and how the incident was found, which systems and which clinics are involved and what kind of data is affected. Rate severity as critical, high, medium or low based on the amount and sensitivity of the data. Patient images, clinical notes and identity details are treated as highly sensitive.

### 2. Contain

- Revoke or rotate affected credentials and secrets, and deactivate any compromised staff account. Deactivation revokes that account's sessions.
- Isolate affected servers or containers and disable unauthorized access paths.
- Preserve evidence: audit log entries, server and application logs and Google Cloud logs.
- Stop any outbound flow that spreads the problem, such as a misconfigured integration or webhook.

### 3. Assess

Decide whether PHI was acquired, viewed, used or disclosed without authorization. Use the four-factor risk assessment:

1. The nature and extent of the PHI, including how identifiable it is.
2. Who the unauthorized person was.
3. Whether the PHI was actually acquired or viewed.
4. How far the risk has been reduced.

PHI that was encrypted as the guidance requires, with the key not exposed, may not count as unsecured PHI. The Data Protection Lead records the reasoning either way.

### 4. Eradicate and recover

Fix the cause, patch or reconfigure the system, restore from managed backups if data was lost or altered, and check that normal service and access controls work. Backups are a managed-service feature. Hairscope has not yet validated them with a restore test (see current status below).

### 5. Notify

The Data Protection Lead sends the clinic notice within the time in the policy section, then supports the clinic. Law enforcement is contacted when a crime is suspected. Legal counsel is consulted when the incident may carry legal liability.

### 6. Review

Within 30 days of resolution, hold a review of the cause and the response. Update policies, controls and training. Record the actions and owners.

## How this works in the platform

- The audit log records every create, update, erase and export and every read of patient data, with who, when, the action, the record, the client IP and the user agent. Denied attempts are logged as `ACCESS_DENIED`. Entries cannot be edited or deleted through the application. This lets Hairscope work out which records an account touched.
- Sign-in is locked for 15 minutes after 5 failed attempts for an email, including unknown emails.
- Sensitive patient fields are encrypted by the application with AES-256-GCM, in addition to provider encryption at rest. Patient files are reached through signed links that expire.
- Email sent by the platform contains no patient health information, so an email incident does not expose PHI by design.
- Organization admins read the audit log for their whole organization and clinic admins for their clinic, which helps a clinic check its own exposure.

## Current status and planned work

- A Google Cloud BAA, a MongoDB Atlas BAA and any Gemini or Vertex AI BAA are not yet confirmed as executed. They are required before a US covered entity's PHI is processed. The status table is on the [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas) page.
- Multi-factor authentication and encryption key rotation are not built. Each is deferred, and the response plan treats a leaked key as requiring a manual replacement, with the key also held in a secret manager.
- Restore tests of backups have not been run. Hairscope will run one and record the result.
- Incident contacts are held by role. Named contacts for external forensic support and legal counsel are not yet recorded and must be set.

## Records kept

Incident report, timeline, severity rating, evidence, risk assessment, notices sent, the post-incident review and actions taken. Kept for 6 years.

## Related documents

- [Notification of Breach](/legal-compliance/02-hipaa/notification-of-breach)
- [Incident Reporting Policy](/legal-compliance/02-hipaa/incident-reporting-policy)
- [Mitigation](/legal-compliance/02-hipaa/mitigation)
- [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts)
- [Disaster Recovery](/legal-compliance/02-hipaa/disaster-recovery)
- [72-Hour Notification SOP](/legal-compliance/01-gdpr/07-breach-response/72-hour-notification-sop)
- [Business Associate Relationship](/legal-compliance/02-hipaa/business-associate-relationship)
