# Audit Controls and System Alerts

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | The Hairscope platform and the infrastructure that runs it |

## Purpose

This policy sets out how Hairscope records and examines activity in systems that hold or process electronic protected health information (ePHI), as required by the HIPAA Security Rule audit controls standard.

## Scope

- The application audit log inside the platform.
- Cloud infrastructure logs for the Google Cloud environment (Compute Engine, Cloud Storage, IAM).
- Authentication and deployment events.

## Policy

1. Activity involving patient data is recorded in a log that users cannot edit or delete through the application.
2. Logs are retained for at least six years.
3. Logs are reviewed for unusual or unauthorized activity. Anomalies are escalated to the Security Officer and handled as incidents.
4. Alerts are raised for events that may indicate an attempted or actual breach.
5. Records of reviews and responses are kept for six years.

## How this works in the platform

**Application audit log**

- Every create, update, erase and export is logged.
- Every read of patient data is logged, including the patient record, lists, documents, sessions, images, analysis and reports.
- Each entry records who acted, when, the action, the record, the client IP address and the user agent.
- Denied access attempts are recorded as `ACCESS_DENIED`.
- Entries cannot be edited or deleted through the application.
- Patient details are stripped from entry metadata, so the log itself does not become a second copy of patient data.
- Data exports and erasures are also recorded as data requests (who, when, optional reference, no patient details).
- Retention is at least six years.
- Organization admins read the whole organization's log and clinic admins read their clinic's, under Settings, Compliance, Audit log. Each patient's Compliance tab shows entries for that patient.

**Sign-in events.** Repeated failed sign-ins lock sign-in for 15 minutes (five failures per email). Application logs mask email addresses.

## Procedure

1. **Review.** The Security Officer reviews audit and infrastructure logs on a regular schedule, with attention to denied access, bulk reads or exports, unusual hours or locations, and administrative changes. The review is recorded with date, reviewer, scope and findings.
2. **Quarterly access review.** Account lists are compared to staff and duties as set out in [Access Rights](/legal-compliance/02-hipaa/access-rights).
3. **Escalation.** Anything suspicious goes to the Security Officer at once and is handled under [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response).
4. **Customer help.** Hairscope can help a clinic obtain relevant audit entries for an investigation or an individual's request.

## Current status and planned work

- The application audit log is in place. Automated alerting is not fully in place. Alerts to be configured with Google Cloud monitoring tools and application events are:
  - repeated authentication failures
  - repeated denied access
  - bulk reads or exports of patient data
  - changes to cloud IAM roles
  - failed or missed security updates
  - malware detection
- Until these are configured and tested, detection relies on log review. Alert response procedures are to be tested at least annually once configured.
- Google Cloud audit logs (Admin Activity and Data Access) and their retention need to be confirmed and set to match the six-year target for logs that hold ePHI. Their present configuration is not stated here as fact.
- Required business associate agreements with Google Cloud and other subcontractors that handle PHI are tracked on [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Records kept

The audit log itself, records of log reviews, alert records and responses, and policy change history. Six years.

## Related documents

- [Access Rights](/legal-compliance/02-hipaa/access-rights)
- [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response)
- [Ongoing Risk Assessment](/legal-compliance/02-hipaa/ongoing-risk-assessment)
- [Data Integrity](/legal-compliance/02-hipaa/data-integrity)
