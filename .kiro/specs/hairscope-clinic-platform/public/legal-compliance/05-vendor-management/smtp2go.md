# SMTP2Go

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Role | Subprocessor (no PHI by design) |

## What it does for Hairscope

SMTP2Go delivers the platform's transactional email: staff invitations, password resets, and notices such as "your patient data export is ready".

## Data and PHI

Email is not a secure channel, so Hairscope's rule is that **no patient health information is put in email**. Messages contain the recipient's address and generic text. The export-ready notice, for example, links to the signed-in app and does not name the patient. Patient-facing messages that a clinic sends through the communication features follow the same rule: reminders carry no clinical detail.

Because no PHI is sent, a business associate agreement is not required for this provider. If that rule ever changes, a BAA must be in place first or the provider must be replaced.

## Agreements

A data processing agreement is required for GDPR (recipient email addresses and names are personal data). Status: see [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Controls Hairscope applies

- Email addresses are masked in application logs.
- Templates are reviewed so that they do not include clinical or patient identifying information.
- The sending key is a deployment secret, not stored in code.
- Email sending is best effort and never blocks the action that triggered it.

## Open items

- Sign the DPA and record it.
- Confirm SMTP2Go's data location and retention of message content and logs, and record them in the DPA annex.
- Review each email template once a year against the no-PHI rule.

## Related documents

- [Transmission security](/legal-compliance/02-hipaa/transmission-security)
- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
