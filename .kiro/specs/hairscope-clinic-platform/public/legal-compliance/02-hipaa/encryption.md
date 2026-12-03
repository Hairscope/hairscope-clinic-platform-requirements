# Encryption

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | PHI stored, processed or sent by the Hairscope platform, and devices used to reach it |

## Purpose

This policy states how Hairscope protects electronic PHI with encryption, as addressed by 45 CFR 164.312(a)(2)(iv) and 164.312(e)(2)(ii).

## Scope

It covers data in transit, data at rest in databases and storage, field-level encryption inside the application, secrets and keys, email, and staff devices.

## Policy

1. All traffic to and from the platform uses TLS. Plain HTTP is not used for PHI.
2. Databases and storage are encrypted at rest by the providers.
3. The application also encrypts sensitive fields itself before they are written to the database.
4. Keys and other secrets are kept in the deployment environment, never in source code, and are not shared across environments.
5. No PHI is put in email.
6. Laptops and workstations used for Hairscope work have full-disk encryption.
7. Any decision not to encrypt something that holds PHI is written down with the reason and the compensating controls.

## How this works in the platform

**In transit.** nginx terminates TLS in front of the API. The web app and the API are served over TLS.

**At rest, provider level.** The managed database (MongoDB Atlas) and Google Cloud storage and disks are encrypted by the providers. Image and document files rely on the storage provider's encryption at rest.

**At rest, field level.** The application encrypts these fields with AES-256-GCM:

- patient name, email, phone, date of birth and external id
- clinical notes
- questionnaire answers
- document titles
- appointment notes
- treatment snapshots
- lead notes, lead form answers and webhook payloads

Because encrypted values cannot be searched directly, search uses keyed hashes (HMAC) of word prefixes. The search index stores hashes, not words. Searching matches the start of a word, not any part of it.

**Keys.** One key is used per environment. Development, staging and production use different keys and separate databases. The key comes from the server environment as a secret. Copies are also kept in a secret manager, because losing the key means losing the encrypted data. Access to the key is limited to the Security Officer and named technical staff.

**Secrets.** Database credentials, signing secrets and API keys are set in the deployment environment. Logs mask email addresses.

**Email.** Transactional email goes through SMTP2Go. By design, invitations, password resets and export-ready notices contain no patient details.

## Current status and planned work

- **No key rotation.** Rotation of the field-encryption key is deferred. A rotation procedure that re-encrypts existing data is planned work. Until then, the key is protected by access limits and secret-manager backup.
- **Files are not encrypted at field level.** Images and documents rely on provider encryption at rest and on expiring signed links.
- **Minimum TLS version** is to be confirmed and documented. The target is TLS 1.2 or higher.
- **Staff devices.** Full-disk encryption is a requirement checked by the Security Officer. There is no central device management.
- **Business associate agreements.** Google Cloud, MongoDB Atlas and any Gemini or Vertex AI BAA are required before a US covered entity's PHI is processed. They are not yet confirmed as executed. Google's Gemini Developer API is not covered by Google's Cloud BAA, so Gemini analysis must not be used for US covered-entity PHI until it is moved to Vertex AI.
- No certification (ISO 27001, SOC 2, HITRUST) is held.

## Records kept

The annual encryption review, records of decisions not to encrypt, key custody records and incident records are kept for 6 years.

## Related documents

- [Transmission security](/legal-compliance/02-hipaa/transmission-security)
- [Information security plan](/legal-compliance/02-hipaa/information-security-plan)
- [Data integrity](/legal-compliance/02-hipaa/data-integrity)
- [Workstation security](/legal-compliance/02-hipaa/workstation-security)
- [Google Cloud](/legal-compliance/05-vendor-management/google-cloud)
- [SMTP2Go](/legal-compliance/05-vendor-management/smtp2go)
