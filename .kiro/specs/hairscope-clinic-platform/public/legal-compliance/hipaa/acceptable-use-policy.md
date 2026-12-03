# Acceptable Use Policy

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | Everyone who uses Hairscope systems, devices, accounts or data, including employees and contractors |

## Purpose

This policy sets the rules for using Hairscope equipment, accounts, email, internet access and cloud services. Hairscope is a business associate of US covered entities. Staff may come into contact with protected health information (PHI) held for clinics, so these rules protect that data as well as company assets.

## Scope

The policy covers company devices, personal devices used for work, email, the Google Cloud environment, source code and deployment tooling, and every account used to reach them. It applies to employees, contractors and any other person given access.

Patient data held in the platform includes identity and contact details, demographics, clinical notes, questionnaire answers, images, AI analysis results, reports, treatment plans, prescriptions, uploaded documents, appointments and invoices. Hairscope does not hold insurance data, lab results or mental-health records as product features.

## Policy

1. **Business use.** Company systems are provided for business purposes. Limited personal use is allowed if it does not interfere with work, burden the systems or put data at risk. Hairscope may monitor and review use of company systems and accounts.
2. **Unique accounts.** Each person uses their own account. Credentials are never shared, written down in plain text or sent over unencrypted channels. A password manager is expected.
3. **Minimum necessary.** Access to patient data is limited to what a task needs. Never browse patient data out of curiosity or for a purpose unrelated to your role. See [Minimum Necessary Requirement](/legal-compliance/hipaa/minimum-necessary-requirement).
4. **No PHI in email.** The platform is designed so that no patient health information is placed in email. Do not send, forward or store PHI in email, chat or personal accounts. If PHI reaches you through a non-approved channel, report it as an incident.
5. **No personal storage.** Do not copy patient data to personal devices, personal cloud accounts, removable media or unapproved file-sharing services.
6. **Approved software only.** Do not install software, browser extensions or tools that the Security Officer has not approved for the device you use to reach production systems.
7. **Malware.** Do not open attachments or links from unknown senders. Keep operating systems and security software up to date. Report suspected phishing or infection straight away. See [Malware Protection and Updates](/legal-compliance/hipaa/malware-protection-and-updates).
8. **Secrets.** Secrets such as encryption keys, API keys and database credentials stay in the deployment environment or the secret manager. They are never committed to source code, pasted into tickets or written to logs.
9. **Production data in other environments.** Real patient data is not copied into development or staging environments.
10. **Remote and mobile use.** Devices used to reach production must use disk encryption and a screen lock. Lock the screen when you step away. Report a lost or stolen device immediately. See [Workstation Security](/legal-compliance/hipaa/workstation-security).
11. **Third-party AI tools.** Do not paste patient data into any external AI or productivity tool. The only AI processing of patient images is the processing built into the platform and described in [Subprocessors](/legal-compliance/vendor-management/subprocessors).
12. **Copyright and licences.** Use only software and content you are licensed to use.

## Procedure: reporting

Report any suspected policy breach, lost device, phishing, or possible exposure of patient data to the Security Officer as soon as you notice it, and in any case within 24 hours. Do not try to investigate or clean up alone. The Security Officer follows [Security Incident Response](/legal-compliance/hipaa/security-incident-response).

## How this works in the platform

- Access is role-based per module and action, and clinic data is isolated per organization and clinic.
- Every read, create, update, erase and export of patient data is written to the audit log, so misuse can be detected and traced to a user.
- Patient files are reached through signed links that expire after one hour by default.
- Sign-in is protected by an account lockout after repeated failures.
- Application logs mask email addresses.
- Secrets are held in the deployment environment, not in code.

## Current status and planned work

- Two-step verification is available to every user. An organization can require it for all staff. See [Authentication Controls](/legal-compliance/hipaa/authentication-controls).
- Automatic idle logoff is off by default in the application, by design. Device screen lock is the main control.
- Required business associate agreements with subcontractors that handle PHI are tracked on [BAAs and DPAs](/legal-compliance/vendor-management/baas-and-dpas). Until the required agreements are confirmed for a given service, that service must not be used for a US covered entity's PHI.

## Consequences

Breaking this policy can lead to disciplinary action, up to ending employment or the contract. See [Sanctions for Non-Compliance](/legal-compliance/hipaa/sanctions-for-non-compliance).

## Records kept

Signed acknowledgments of this policy, incident reports, and device and account registers are kept for six years.

## Related documents

- [Confidentiality Agreement](/legal-compliance/hipaa/confidentiality-agreement)
- [Information Security Plan](/legal-compliance/hipaa/information-security-plan)
- [Access Rights](/legal-compliance/hipaa/access-rights)
- [Incident Reporting Policy](/legal-compliance/hipaa/incident-reporting-policy)
