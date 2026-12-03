# International Transfers and Standard Contractual Clauses

| | |
|---|---|
| Document owner | Data Protection Lead |
| Version | 1.0 |
| Last reviewed | December 2026 |
| Applies to | Transfers of personal data from EU, EEA, UK and Swiss clinics to Hairscope, and from Hairscope to its subprocessors |

## Purpose

This page explains how Hairscope handles international transfers of personal data. It is a summary of Hairscope's approach and choices. It is not the signed text. The executed clauses are signed per customer and form part of that customer's contract.

## Scope

Hairscope Software Private Limited is based in India. India has no EU adequacy decision. A transfer of personal data from a clinic in the EU, EEA, UK or Switzerland to Hairscope therefore needs a transfer mechanism under GDPR Chapter V.

## Policy

1. Hairscope relies on the EU Standard Contractual Clauses (SCCs) in Commission Implementing Decision (EU) 2021/914.
2. The clinic is the data exporter (controller). Hairscope is the data importer (processor).
3. Hairscope enters into equivalent terms with each subprocessor that receives personal data.
4. The signed clauses prevail over this summary if they differ.

## Which module applies

| Transfer | Module | Exporter | Importer |
|---|---|---|---|
| EU or EEA clinic to Hairscope | Module Two: controller to processor | Clinic | Hairscope |
| Hairscope to a subprocessor outside the EEA | Module Three: processor to processor | Hairscope | Subprocessor |
| UK clinic to Hairscope | Module Two plus the UK International Data Transfer Addendum | Clinic | Hairscope |
| Swiss clinic to Hairscope | Module Two plus the Swiss addendum | Clinic | Hairscope |

Where a subprocessor is in a country with an adequacy decision, or is certified under an approved framework, Hairscope may rely on that instead. The mechanism for each subprocessor is on the [subprocessor list](/legal-compliance/01-gdpr/09-subprocessors/subprocessor-list).

## Choices Hairscope makes in the clauses

| Clause | Choice |
|---|---|
| Clause 7, docking clause | Included. Another party may join the clauses with the agreement of the parties. |
| Clause 9, subprocessors | General written authorisation. Hairscope gives 30 days' notice of any new subprocessor. The clinic may object. |
| Clause 11, redress | The optional language on independent dispute resolution is not included. |
| Clause 13, supervisory authority | The authority of the EU member state where the clinic is established, or where its representative is, as set in Annex I. |
| Clause 17, governing law | The law of an EU member state, namely France, matching the EU representative. |
| Clause 18, forum | The courts of France. |

## UK and Swiss additions

- **UK:** the International Data Transfer Addendum issued by the Information Commissioner's Office is attached to the EU clauses for transfers subject to the UK GDPR.
- **Switzerland:** the Swiss addendum adapts the clauses to the Swiss Federal Act on Data Protection. References to the GDPR are read as references to that Act where it applies, and Swiss data subjects may enforce their rights in Switzerland.

## Annexes

| SCC annex | Content | Where it is in the contract |
|---|---|---|
| Annex I | Parties, description of the transfer (data subjects, data categories, purposes, frequency), competent supervisory authority | DPA annex describing the processing |
| Annex II | Technical and organisational measures | DPA annex on security measures |
| Annex III | List of authorised subprocessors | DPA annex on subprocessors, with the [subprocessor list](/legal-compliance/01-gdpr/09-subprocessors/subprocessor-list) |

The hosting region and transfer details for each customer are set out in the DPA annex.

## Transfer impact assessment summary

The SCCs require the parties to assess whether the law of the destination country affects the protections. Hairscope keeps a transfer impact assessment on file. In summary, the safeguards that apply are:

| Safeguard | Detail |
|---|---|
| Encryption in transit | TLS on all connections |
| Encryption at rest | Provider encryption for databases and storage, plus field-level AES-256-GCM encryption of sensitive fields in the application |
| Access control | Role-based permissions, isolation per organization and clinic, Argon2 password hashing, sign-in lockout, session revocation on deactivation |
| Audit | Audit log of every change and every read of patient data, kept at least 6 years |
| Minimisation | No patient health information in email. Patient file links expire after one hour by default |
| Contractual | Processing only on documented instructions, confidentiality duties, subprocessor flow-down, duty to challenge unlawful government access requests |

Hairscope notifies the clinic if it receives a legally binding request from a public authority for the clinic's data, unless the law forbids it, and will challenge a request it considers unlawful.

## Current status and planned work

- Multi-factor authentication and encryption key rotation are not yet in place. They are listed as planned work and are not relied on in the assessment.
- The AI analysis that uses Google's Gemini API sends images to a subprocessor. See the [Gemini AI page](/legal-compliance/05-vendor-management/gemini-ai).
- The assessment is reviewed annually and when a subprocessor or hosting location changes.

## Records kept

- Executed SCCs and addenda for each customer.
- The transfer impact assessment and its reviews.
- Subprocessor agreements.

## Related documents

- [Data processing agreement](/legal-compliance/01-gdpr/04-dpa-and-legal/data-processing-agreement)
- [Subprocessor list](/legal-compliance/01-gdpr/09-subprocessors/subprocessor-list)
- [EU representative](/legal-compliance/10-contracts/eu-representative)
- [Data role definition](/legal-compliance/01-gdpr/01-roles-and-governance/data-role-definition)
