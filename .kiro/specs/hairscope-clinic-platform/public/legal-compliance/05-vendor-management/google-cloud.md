# Google Cloud

| | |
|---|---|
| Document owner | Security Officer |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Role | Subprocessor and HIPAA subcontractor |

## What it does for Hairscope

- **Compute Engine** virtual machines run the platform's containers (API, web apps, Redis and PostgreSQL containers).
- **Cloud Storage** holds patient files: hair and scalp images, analysis images, reports, uploaded documents, invoice and receipt PDFs, and export zips.
- **Container Registry** stores the images that are deployed to the servers.

## Data and PHI

Cloud Storage and the servers hold PHI. Files are encrypted at rest by Google. Links to patient files are signed and expire after one hour by default. Sensitive database fields are encrypted by the application before they reach the database provider.

## Agreements

- **Business associate agreement.** Google offers a HIPAA BAA that covers Google Cloud as a whole. It must be signed by Hairscope before a US covered entity's PHI is processed. Status is tracked in [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas): required, not yet confirmed as executed.
- **Data processing terms.** Google's Cloud data processing terms apply to Hairscope as customer. Status is tracked in the same register.
- Vendor information: [Google Cloud HIPAA compliance](https://docs.cloud.google.com/docs/security/compliance/hipaa). Content was rephrased for compliance with licensing restrictions.

## Hairscope's responsibilities

Google secures the infrastructure. Hairscope is responsible for how it configures and uses it, including access to the project, who can read the storage bucket, signed link lifetimes, server patching and the keys and secrets held in the deployment environment.

## Controls Hairscope applies

- Storage access is through the platform's service account and signed links, not public URLs.
- Production, staging and development use separate environments and separate application keys.
- Deployment secrets are kept in the CI and deployment environment, not in code.

## Open items

- Execute the Google Cloud BAA and record the date.
- Record and publish the hosting location of each environment in the DPA annex.
- Confirm audit logging of administrative access in the Google Cloud project, and retention of those logs.
- Confirm bucket-level protections such as uniform access, versioning and lifecycle rules, and document them.

## Related documents

- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
- [Facility access controls](/legal-compliance/02-hipaa/facility-access-controls)
- [Data backup and storage](/legal-compliance/02-hipaa/data-backup-and-storage)
