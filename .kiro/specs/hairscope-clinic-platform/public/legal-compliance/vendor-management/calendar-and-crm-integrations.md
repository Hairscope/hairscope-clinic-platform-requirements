# Calendar and CRM Integrations

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Role | Integrations the clinic chooses (the clinic's own processors) |

## What this covers

Some features connect the platform to services the clinic already uses. Hairscope sends data to them only when the clinic turns the feature on, so these providers are the clinic's own processors, not Hairscope's subprocessors.

| Integration | What is sent | Who sets it up |
|---|---|---|
| Google Calendar and Microsoft Outlook sync | Appointment events for the staff member who connects their calendar. By default the event is generic (it shows the service, not the client). The clinic can choose to include the client's name | Each staff member connects their own calendar. The organization admin chooses the event detail |
| Webhooks to the clinic's CRM (for example GoHighLevel) | Lead and event data configured by the clinic | The clinic's admin |
| Embedded web components (selfie analysis, booking) on the clinic's website | Visitor details the visitor enters, and images for selfie analysis | The clinic's admin, who also controls the allowed domains |

## Policy

1. The clinic decides whether to enable each integration and what detail it carries. The clinic is responsible for having a lawful basis and, for US covered entities, a BAA or equivalent with the provider if PHI is included.
2. Hairscope recommends the generic calendar event setting. Including a client's name in an external calendar can disclose that a person is a patient, so the clinic should enable it only if its calendar provider is covered by suitable agreements.
3. Hairscope sends the minimum data needed for each integration and keeps connection tokens encrypted.
4. When a patient is erased, Hairscope refreshes the calendar events that showed the patient's name.
5. Disconnecting a calendar stops further sync.
6. Hairscope's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Calendar sync is always the user's choice.

## How this works in the platform

- Calendar connections are per staff member, with their own consent screen at the provider.
- Event detail is an organization setting, generic by default.
- Webhook endpoints and allowed domains are configured by the clinic.

## Related documents

- [Subprocessors](/legal-compliance/vendor-management/subprocessors)
- [Minimum necessary requirement](/legal-compliance/hipaa/minimum-necessary-requirement)
