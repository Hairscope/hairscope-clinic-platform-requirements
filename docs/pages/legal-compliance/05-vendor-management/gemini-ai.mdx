# Gemini AI

| | |
|---|---|
| Document owner | Security Officer, with the Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Role | Subprocessor and HIPAA subcontractor |

## What it does for Hairscope

Most image analysis runs on Hairscope's own models on Hairscope-operated servers. For some hair-loss global image analysis, the platform sends the patient's images to Google's Gemini model (gemini-2.5-flash) and receives structured results. A clinician reviews every result and can override it.

## Data and PHI

The request contains patient hair and scalp images, which are PHI when the clinic is a US covered entity and personal health data under GDPR.

## Important limitation

Hairscope calls the **Gemini Developer API** with an API key. That service is not covered by Google's Cloud BAA. Gemini accessed through **Vertex AI** on Google Cloud can be covered, when a BAA is in place. Vendor information: [Is Gemini HIPAA compliant](https://www.aptible.com/hipaa-compliant-ai-tools/gemini-baa) and [HIPAA on Google Cloud](https://docs.cloud.google.com/docs/security/compliance/hipaa). Content was rephrased for compliance with licensing restrictions.

Until the analysis is moved to Vertex AI under a signed BAA:

- the Gemini analysis must not be used for PHI of US covered entities;
- for customers in the EU, EEA, UK and Switzerland, the clinic must be told that this analysis uses Google as a subprocessor, and the transfer terms in the DPA apply.

## Planned work

1. Move the Gemini calls to Vertex AI in the Hairscope Google Cloud project, so they fall under the Google Cloud BAA.
2. Confirm the data use and retention terms of the service. Customer images must not be used to train Google's models.
3. Confirm exactly what each request contains. The aim is images only, with no patient name or contact details.
4. Add a per-organization setting to switch this analysis off for customers who do not want it.
5. Update this page, the subprocessor list and the DPIA when the migration is done.

## Controls in place today

- The analysis is decision support. Results are shown to a clinician, who confirms or overrides them. Overrides are tracked.
- Hairscope's own models handle the male-pattern analysis and trichoscopy without a third party.

## Related documents

- [DPIA for health data](/legal-compliance/01-gdpr/03-dpia/dpia-for-health-data)
- [Subprocessors](/legal-compliance/05-vendor-management/subprocessors)
- [BAAs and DPAs](/legal-compliance/05-vendor-management/baas-and-dpas)
