# Workstation Security

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Devices that Hairscope workforce members and clinic staff use to reach the platform |

## Purpose

This policy implements the HIPAA workstation use and workstation security standards (45 CFR 164.310(b) and (c)). It sets how the devices that can reach electronic protected health information (ePHI) are used and protected.

## Scope

Two groups of devices are in scope. The first is Hairscope's own laptops and phones used by workforce members. The second is the devices clinic staff use to sign in to the platform. Hairscope controls the first group. Each clinic controls the second, and Hairscope gives guidance and platform features that help.

## Policy

### For Hairscope workforce devices

1. Devices lock automatically after at most 10 minutes of inactivity and require a password, PIN or biometric unlock.
2. Disk encryption is turned on for every laptop and phone used for Hairscope work.
3. A device is never left unattended and unlocked while clinic data is on screen. Screens are positioned so others cannot read them, including at home.
4. Work devices are not shared with other people, including family members.
5. Personal storage devices such as USB drives are not used to hold clinic data. The Security Officer may approve an exception in writing, and the device must then be encrypted and logged.
6. Clinic data is not downloaded to a device unless the task needs it. Exports are removed from the device when the task ends.
7. Loss or theft of a device is reported to the Security Officer at once. See [Security Incident Response](/legal-compliance/02-hipaa/security-incident-response).
8. Devices that reach production systems use accounts that belong to the person, not shared accounts.

### For clinic devices

Clinics are responsible for the devices their staff use. Hairscope recommends the same measures: screen lock, disk encryption, a supported operating system, no shared logins and prompt sign-out on shared reception computers.

## Procedure

1. At onboarding the Security Officer confirms that each new device meets the rules above and records it in the device inventory.
2. At least quarterly the Security Officer checks a sample of devices for lock settings and encryption.
3. When a person leaves, the device is collected and wiped. See [Termination Procedures](/legal-compliance/02-hipaa/termination-procedures).
4. Each year, training covers workstation use. See [HIPAA Training](/legal-compliance/02-hipaa/hipaa-training).

## How this works in the platform

- Each person has an individual account. Sign-in is by invitation, and passwords are hashed with Argon2.
- After 5 failed sign-ins for an email, sign-in is locked for 15 minutes.
- Sign-in sessions use refresh, and an administrator can deactivate a staff account, which revokes its sessions. A lost phone or laptop can therefore be cut off from the platform.
- Automatic idle logoff exists in the platform. It is opt-in per deployment and is not on by default. HIPAA treats automatic logoff as addressable, so Hairscope documents its choice and relies on device screen lock as the main control.
- Patient file links are signed and expire after one hour by default, so a file link left in a browser history stops working.
- Every read of patient data is logged, so access from any device can be traced to an account.
- Security headers are set on the web app.

## Current status and planned work

- The platform's idle logoff is off by default. Clinics that want it need a deployment setting. This is a decision to review at the annual risk assessment.
- The 10-minute device lock and the disk encryption rules come from the source policy. Hairscope has not confirmed they are enforced on every device. The Security Officer must check and record the result, and set up central device management if it is needed.
- Multi-factor authentication is not built. It is deferred.
- The source policy mentioned USB port restrictions and a device inventory. Hairscope has not confirmed that port restrictions are in place.

## Records kept

Device inventory, quarterly check results, approved exceptions and loss or theft reports. Kept for 6 years.

## Related documents

- [Device, Media and Hardware Controls](/legal-compliance/02-hipaa/device-media-and-hardware-controls)
- [Authentication Controls](/legal-compliance/02-hipaa/authentication-controls)
- [Facility Access Controls](/legal-compliance/02-hipaa/facility-access-controls)
- [Acceptable Use Policy](/legal-compliance/02-hipaa/acceptable-use-policy)
- [Malware Protection and Updates](/legal-compliance/02-hipaa/malware-protection-and-updates)
- [Encryption](/legal-compliance/02-hipaa/encryption)
