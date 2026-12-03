# Authentication Controls

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Hairscope workforce accounts and sign-in to the Hairscope platform |

## Purpose

This policy describes how Hairscope verifies the identity of people who reach systems holding electronic protected health information (ePHI), in line with the HIPAA Security Rule person or entity authentication and unique user identification standards.

## Scope

- Hairscope workforce accounts for cloud, code, deployment and support tools.
- Staff sign-in to the Hairscope platform (clinic staff accounts, administered by each clinic).

## Policy

1. Every user has a unique account. Credentials are not shared.
2. Passwords are stored only as strong one-way hashes and are never shown or logged.
3. Repeated failed sign-ins are throttled.
4. Sessions are time-limited and revocable.
5. Compromised or suspected credentials are reset at once and treated as a possible incident.
6. Workforce members use a password manager and unique passwords for every system, and do not reuse passwords across work and personal accounts.

## How this works in the platform

- **Unique accounts.** Each staff member has an individual account created by invitation from an administrator.
- **Password storage.** Passwords are hashed with Argon2.
- **Lockout.** Five failed sign-ins for an email lock sign-in for 15 minutes. The same applies to unknown emails, so the lockout does not reveal whether an account exists.
- **Sessions.** Sign-in sessions use refresh. Automatic idle logoff exists but is opt-in per deployment and is not on by default. HIPAA treats automatic logoff as addressable.
- **Deactivation.** Deactivating a staff member revokes their sessions.
- **Password reset.** Reset emails contain no patient information.
- **Audit.** Denied access attempts are written to the audit log.
- **Transport.** All sign-in traffic uses TLS.

## Current status and planned work

**Multi-factor authentication (MFA) is not implemented in the platform.** It has been deferred. HIPAA does not currently require it, but Hairscope recognizes it as good practice for accounts with access to patient data.

What stands in its place today:

- Argon2 password hashing, unique accounts and invite-based onboarding.
- Account lockout after repeated failures.
- Expiring sessions and session revocation on deactivation.
- Audit logging of access and denied access, reviewed under [Audit Controls and System Alerts](/legal-compliance/02-hipaa/audit-controls-and-system-alerts).
- Role-based access limiting what any single account can reach.

Planned work:

- Add MFA to the platform for staff accounts, starting with administrator roles.
- Require MFA on Hairscope workforce accounts for the cloud console, source repositories and email, using the providers' own MFA features. This should be done now and does not depend on the platform feature. Whether it is currently enforced on every workforce account has not been verified for this document.
- Review whether to make automatic idle logoff the default.
- Confirm and document the password rules (minimum length and checks) enforced by the platform when a password is set.

## Procedure: forgotten or compromised credentials

1. The user reports the problem to the Security Officer, or uses the platform's reset flow.
2. For a suspected compromise, sessions are revoked and the password is reset. Related keys or tokens are rotated where relevant.
3. The Security Officer checks the audit log for activity from the account and decides whether the event is a security incident under [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response).

## Records kept

Register of workforce accounts, account creation and removal records, credential-compromise reports and their handling. Six years.

## Related documents

- [Access Rights](/legal-compliance/02-hipaa/access-rights)
- [Acceptable Use Policy](/legal-compliance/02-hipaa/acceptable-use-policy)
- [Workstation Security](/legal-compliance/02-hipaa/workstation-security)
- [Information Security Plan](/legal-compliance/02-hipaa/information-security-plan)
