# Razorpay and Stripe

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Role | Subprocessor for subscription billing (no patient data) |

## What they do for Hairscope

Razorpay takes subscription payments when a clinic or organization pays Hairscope for the platform. Stripe is built into the billing service as a second gateway but is not enabled.

## Data and PHI

These providers receive the paying customer's business details: the organization name, billing contact, email and payment instrument handled by the provider's own checkout. They never receive patient data. Patient invoices are issued by the clinic through the platform, and Hairscope does not process patient card payments.

Because no PHI is involved, a business associate agreement is not required.

## Agreements

A data processing agreement or the provider's standard data processing terms apply for GDPR. Status: see [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas).

## Controls Hairscope applies

- Card details are entered on the provider's own checkout. Hairscope does not store card numbers.
- Webhook secrets and API keys are deployment secrets.
- Gateway access is limited to the billing service.

## Open items

- Sign or record the DPA with Razorpay.
- If Stripe is enabled, give customers 30 days' notice, update the subprocessor list and record its DPA first.

## Related documents

- [Refund policy](/legal-compliance/01-gdpr/04-dpa-and-legal/refund-policy)
- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
