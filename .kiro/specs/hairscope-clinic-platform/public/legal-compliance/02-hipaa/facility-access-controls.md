# Facility Access Controls

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Hairscope offices, remote work locations, and the hosting facilities Hairscope relies on |

## Purpose

This policy sets out the physical safeguards that protect systems holding PHI, as required by 45 CFR 164.310(a) and (b).

## Scope

Hairscope does not own or operate a data center. The platform runs on Google Cloud, and physical protection of the servers, storage and network is provided by Google. This policy therefore covers two things: how Hairscope relies on that provider protection, and what Hairscope requires of its own offices and of staff working remotely.

## Policy

1. **Hosting facilities.** Physical access to the servers is controlled by Google Cloud. Hairscope relies on Google's data center controls and reviews Google's published compliance information as part of vendor management. Hairscope cannot visit or inspect those facilities.
2. **No PHI in the office.** Customer PHI is kept in the cloud platform. It is not stored on office servers, and printed PHI is not kept as part of the service.
3. **Office access.** Offices are locked when unattended. Only staff and approved visitors enter. Visitors are accompanied and do not see screens that show PHI.
4. **Remote work.** Staff who work from home or elsewhere use a private space where others cannot see or hear PHI, use company-approved or compliant devices, and never leave devices unattended in public places.
5. **Screens and devices.** Screens lock automatically after inactivity and are locked by hand when the person leaves. Laptops are kept with the person or locked away.
6. **Keys and credentials.** Office keys and access cards are recorded when issued, returned when a person leaves, and replaced if lost.
7. **Contingency.** If an office becomes unusable, work moves to other locations. The platform is reached over the internet and does not depend on the office.
8. **Repairs and changes** to office locks and security equipment are approved by the Security Officer and recorded.

## Procedure

1. The Security Officer keeps a list of office locations and of who holds keys or cards.
2. Lost keys or cards are reported at once and the lock or credential is replaced.
3. When a person leaves, keys, cards and devices are collected on or before the last day.
4. The Security Officer reviews physical safeguards and the access list at least annually and after any change of premises.

## How this works in the platform

Physical safeguards for the platform infrastructure are inherited from Google Cloud for Compute Engine, Cloud Storage and the container registry. The primary database runs on managed MongoDB Atlas, so its physical security is inherited from the cloud provider that hosts Atlas. Hairscope controls the logical side: role-based access, tenant isolation, audit logging, encrypted fields and signed, expiring file links. Hosting region and transfer details are in the DPA annex.

## Current status and planned work

- Hairscope has no visibility into data center access logs. It depends on Google's and MongoDB's assurances. Those are not yet backed by executed business associate agreements for US covered-entity PHI. They are required before that PHI is processed. See [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).
- Hairscope holds no ISO 27001, SOC 2 or HITRUST certification. It reviews provider certifications as vendor evidence only.
- Office security equipment (alarms, cameras) is not required by this policy. Controls are scaled to an office that does not hold PHI.

## Records kept

Key and card records, office security change records and annual review notes are kept for 6 years.

## Related documents

- [Workstation security](/legal-compliance/02-hipaa/workstation-security)
- [Device, media and hardware controls](/legal-compliance/02-hipaa/device-media-and-hardware-controls)
- [Google Cloud](/legal-compliance/05-vendor-management/google-cloud)
- [MongoDB Atlas](/legal-compliance/05-vendor-management/mongodb-atlas)
