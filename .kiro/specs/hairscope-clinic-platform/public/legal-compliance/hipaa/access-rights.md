# Access Rights

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.4 |
| Last reviewed | December 2026 |
| Applies to | Hairscope workforce access to Hairscope systems, and staff access inside the platform |

## Purpose

This policy ensures that only authorized people can reach electronic protected health information (ePHI) and other sensitive data. It covers how user accounts are created, what access they carry and when they are removed.

## Scope

Two groups of accounts are covered:

- **Hairscope workforce accounts** for the cloud environment, source repositories, deployment tooling and support tools.
- **Platform accounts** that clinic staff use inside the product. Clinics administer their own users. Hairscope provides the controls described below.

## Policy

1. Every user has a unique account. Shared or generic accounts are not allowed on systems that can reach patient data.
2. Access follows the minimum necessary principle and is tied to job role.
3. Access to production systems and patient data is granted by the Security Officer and is limited to what the person's duties require.
4. Outside vendors and contractors receive access only after confidentiality terms are in place and, where they handle PHI, a business associate agreement.
5. Access is removed within 24 hours when a person leaves, changes role or no longer needs it. Where misconduct or risk is suspected, access is removed immediately.
6. Access is reviewed every quarter and on any significant staffing or system change.

## Procedure

1. **Request.** The requester's manager asks for a role in writing, stating the need.
2. **Approval.** The Security Officer approves and records the request, the role granted and the date.
3. **Provisioning.** The account is created with the least privilege that works. For Google Cloud this means Identity and Access Management (IAM) roles scoped to the task.
4. **Quarterly review.** The Security Officer compares the list of active accounts and roles to current staff and duties, and removes anything that is no longer needed. The review is recorded.
5. **Removal.** On departure or role change, accounts and cloud roles are disabled, credentials and keys the person could use are rotated where relevant, and the removal is recorded.

## How this works in the platform

- **Role-based permissions** apply per module and action. System roles are OrganizationAdmin, ClinicAdmin, Doctor, Receptionist, Nurse, Sales, Marketing and Frontdesk.
- **Tenant isolation.** Clinic data is separated per organization and clinic. Reads across organizations are blocked.
- **Restricted visibility** can be switched on to narrow what a user sees further.
- **Invite-based onboarding.** Staff are invited by an administrator. Passwords are hashed with Argon2.
- **Deactivation.** Deactivating a staff member revokes their sessions.
- **Sign-in protection.** Five failed sign-ins for an email lock sign-in for 15 minutes, including for unknown emails.
- **Audit log.** Each create, update, erase, export and read of patient data is recorded, as are denied access attempts. Organization admins read the whole organization and clinic admins read their clinic.

## Current status and planned work

- Two-step verification is available to every user. An organization can require it for all staff. See [Authentication Controls](/legal-compliance/hipaa/authentication-controls).
- Deactivation does not yet check for unresolved records owned by the staff member. This is planned.
- Automatic idle logoff is off by default, by design. Device screen lock is the main control.
- Business associate agreements with subcontractors that handle PHI are required before a US covered entity's PHI is processed. Status is tracked on [BAAs and DPAs](/legal-compliance/vendor-management/baas-and-dpas).

## Records kept

Access requests and approvals, account creation and removal dates, quarterly review results, and cloud IAM configuration history. These are kept for six years.

## Related documents

- [Authentication Controls](/legal-compliance/hipaa/authentication-controls)
- [Restricted Internal Access to PHI](/legal-compliance/hipaa/restricted-internal-access-to-phi)
- [Minimum Necessary Requirement](/legal-compliance/hipaa/minimum-necessary-requirement)
- [Termination Procedures](/legal-compliance/hipaa/termination-procedures)
- [Audit Controls and System Alerts](/legal-compliance/hipaa/audit-controls-and-system-alerts)
