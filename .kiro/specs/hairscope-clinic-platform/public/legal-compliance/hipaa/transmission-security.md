# Transmission Security

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | All ePHI sent over a network by the Hairscope platform or by Hairscope workforce members |

## Purpose

This policy implements the HIPAA transmission security standard (45 CFR 164.312(e)). It protects electronic protected health information (ePHI) from unauthorized access while it travels over a network.

## Scope

It covers traffic between users and the platform, between platform components, and between the platform and third-party services. It also covers how workforce members move data by hand, such as by email or chat.

## Policy

1. All traffic between users and the platform uses TLS.
2. Patient files are reached only through signed links that expire.
3. No patient health information is sent by email, text message or consumer chat. This applies both to emails the platform sends and to messages workforce members write.
4. Credentials and keys that give access to ePHI are never sent over email or chat.
5. Data is shared with a third party only where a contract covers it and only to the extent the purpose needs.
6. Remote access to production systems uses encrypted channels.

## Procedure

### Moving data by hand

1. Do not copy patient data into email, chat, tickets or shared documents. Point the person to the record in the platform instead.
2. When a clinic needs a copy of a patient's data, an organization or clinic administrator uses the export tool. See [Export patient data](/guides/data-management/export-patient-data).
3. Share secrets and credentials through the secret manager or the deployment environment. Never by email or chat.

### Reviewing transmission controls

1. The Security Officer checks TLS configuration and certificate validity as part of each risk assessment, at least annually and after major changes.
2. The Security Officer reviews new integrations and third-party services for transmission protection before they handle clinic data.
3. Anything found non-compliant is logged and fixed. Violations by staff are handled under [Sanctions for Non-Compliance](/legal-compliance/hipaa/sanctions-for-non-compliance).

## How this works in the platform

- **TLS everywhere.** nginx sits in front of the API and terminates TLS. The web app and API send security headers.
- **Signed links.** Links to patient files are signed and expire after one hour by default, never in less than 60 minutes. Logos and similar assets last a day.
- **Export downloads.** The export zip is built in the background and is available for 48 hours. Each download link lasts 10 minutes, and each download is logged.
- **No PHI in email.** Transactional email goes through SMTP2Go. Invitations, password resets and export-ready notices carry no patient details. The export notice contains only a link to the app and no patient name.
- **Push notifications.** Firebase Cloud Messaging messages contain no PHI.
- **Calendar sync.** Google Calendar and Outlook sync is a per-staff choice. Event detail is generic by default and shows the client name only if the clinic enables it.
- **Webhooks.** A clinic can send lead data to its own CRM, for example GoHighLevel. The clinic chooses the destination and is responsible for it. Webhook payloads are stored encrypted in the platform.
- **Integrity.** Encrypted fields use AES-256-GCM, which also detects tampering with stored values.
- **Logs.** Log output masks email addresses, and the audit log records exports and reads of patient data.

## Current status and planned work

- The source policy required end-to-end encrypted email, a VPN and SFTP. Hairscope does not use these, because the design keeps PHI out of email and file transfer happens through the platform. If a future need arises, this policy will be updated before the method is used.
- A Google Cloud BAA, a MongoDB Atlas BAA and any Vertex AI BAA are not yet confirmed as executed. They are required before a US covered entity's PHI is processed. See [BAAs and DPAs](/legal-compliance/vendor-management/baas-and-dpas).
- The Gemini analysis sends patient images to Google's Gemini Developer API for some female hair-loss global image analysis. That service is not covered by Google's Cloud BAA. Until it moves to Vertex AI, it must not be used for US covered-entity PHI.
- Region and cross-border transfer details are in the data processing agreement annex.
- Two-step verification is off by default and can be required by an organization.

## Records kept

TLS and security header review notes, integration review records and incident records related to transmission. Kept for 6 years.

## Related documents

- [Encryption](/legal-compliance/hipaa/encryption)
- [Information Security Plan](/legal-compliance/hipaa/information-security-plan)
- [Data Integrity](/legal-compliance/hipaa/data-integrity)
- [Authentication Controls](/legal-compliance/hipaa/authentication-controls)
- [SMTP2Go](/legal-compliance/vendor-management/smtp2go)
- [Calendar and CRM Integrations](/legal-compliance/vendor-management/calendar-and-crm-integrations)
- [Gemini AI](/legal-compliance/vendor-management/gemini-ai)
