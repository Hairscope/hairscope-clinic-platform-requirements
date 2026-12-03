# Subprocessor List (Summary)

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Third parties that process personal data on Hairscope's behalf |

## Purpose

This page summarises the subprocessors Hairscope uses. The canonical, detailed list is at [subprocessors](/legal-compliance/05-vendor-management/subprocessors). If the two differ, the detailed list prevails.

## Scope

A subprocessor is a third party Hairscope engages to process personal data for a clinic. Hairscope is the processor and the clinic is the controller.

## Subprocessors

| Name | Service | Data | Purpose | Location | Transfer mechanism |
|---|---|---|---|---|---|
| Google Cloud | Hosting (Compute Engine), file storage (Cloud Storage), container registry | All platform data, including patient files, in encrypted form | Run the platform and store files | See DPA annex | SCCs Module Three or an adequacy decision, as set in the DPA annex |
| MongoDB Atlas | Managed database | Platform records, with sensitive fields encrypted by the application | Store application data and managed backups | See DPA annex | SCCs Module Three or an adequacy decision, as set in the DPA annex |
| SMTP2Go | Transactional email | Recipient email address and message text. No patient health information. | Invitations, password resets, export-ready notices | See DPA annex | SCCs Module Three or an adequacy decision, as set in the DPA annex |
| Google Gemini API | AI analysis of images | Patient images for some female hair-loss global image analysis | Decision support for clinicians | See DPA annex | SCCs Module Three or an adequacy decision, as set in the DPA annex |
| Razorpay | Subscription payments | Clinic business billing data. No patient data. | Payments by clinics to Hairscope | See DPA annex | As set in the DPA annex |
| Firebase Cloud Messaging | Push notifications | Device tokens. No patient health information in messages. | Deliver app notifications | See DPA annex | SCCs Module Three or an adequacy decision, as set in the DPA annex |

Stripe is built into the platform but not enabled. It is not a subprocessor until it is enabled and the customers have had notice.

Hairscope's own image models run on Hairscope-operated model servers and are not a subprocessor.

### Caveat on Gemini

Google's Gemini Developer API is not covered by Google's Cloud BAA. Until the analysis is moved to Gemini on Vertex AI, it must not be used for the PHI of US covered entities. Customers can ask Hairscope how AI analysis is configured for their account. See [Gemini AI](/legal-compliance/05-vendor-management/gemini-ai).

### Integrations a clinic chooses

Google Calendar, Microsoft Outlook, webhooks to a clinic's own CRM and embedded web components are set up by the clinic. The clinic's own agreements with those providers apply. See [calendar and CRM integrations](/legal-compliance/05-vendor-management/calendar-and-crm-integrations).

## Policy: notice and objection

1. Hairscope gives customers 30 days' notice before a new subprocessor is added or an existing one is replaced.
2. Notice goes by email to the customer's registered contact and is reflected in the detailed list.
3. The customer may object in writing to `privacy@hairscope.com` within the 30 days, giving reasons related to data protection.
4. Hairscope will try to resolve the objection, for example by offering a different configuration or by not using the new subprocessor for that customer.
5. If the objection cannot be resolved, the customer may end the affected service under the terms of the contract.
6. Hairscope binds each subprocessor by a written agreement with data protection terms equal to those in the DPA.

## How this works in the platform

- Notices to clinics contain no patient health information.
- Application-level encryption protects sensitive fields before they reach the database provider.
- Each subprocessor is reviewed before use and annually.

## Current status and planned work

- Executed BAAs with Google Cloud, MongoDB Atlas and any Gemini or Vertex AI service are not yet confirmed. They are required before a US covered entity's PHI is processed. See [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas) for the status table.
- Hosting region and transfer details are not shown here. They are in the DPA annex.

## Records kept

- Subprocessor agreements, review notes, change notices and customer objections.

## Related documents

- [Subprocessors (detailed list)](/legal-compliance/05-vendor-management/subprocessors)
- [Vendor management policy](/legal-compliance/05-vendor-management/vendor-management-policy)
- [International transfers](/legal-compliance/01-gdpr/08-international-transfers/scc-templates)
- [Data processing agreement](/legal-compliance/01-gdpr/04-dpa-and-legal/data-processing-agreement)
