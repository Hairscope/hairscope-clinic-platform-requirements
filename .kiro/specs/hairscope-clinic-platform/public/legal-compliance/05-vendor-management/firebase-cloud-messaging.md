# Firebase Cloud Messaging

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Role | Subprocessor (no PHI by design) |

## What it does for Hairscope

Firebase Cloud Messaging (FCM), a Google service, delivers push notifications to staff devices.

## Data and PHI

FCM receives the device token and the short notification text. Hairscope's rule is that **push messages contain no patient health information and no patient names**. A notification can say that something needs attention and the person opens the app to see the detail behind sign-in.

Because no PHI is sent, a business associate agreement is not required. If notification content ever needs clinical detail, a BAA and a review come first.

## Agreements

Google's data processing terms for Firebase apply for GDPR. Status: see [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Controls Hairscope applies

- Notification templates are reviewed against the no-PHI rule.
- Service account credentials are deployment secrets.

## Open items

- Record the DPA and the data location in the DPA annex.
- Review notification content once a year.

## Related documents

- [Transmission security](/legal-compliance/02-hipaa/transmission-security)
- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
