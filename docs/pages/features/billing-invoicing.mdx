# Billing & Invoicing

> Turn a signed treatment plan into an invoice automatically, record payments and issue receipts and refunds, with numbered PDFs and a full audit trail.

## What it does

Billing connects what the doctor recommended to what the clinic charges. Each invoice belongs to one session and one patient. When the treatment plan and prescription for a session are signed, Hairscope builds a draft invoice from the recommended catalog items, using the prices saved with those recommendations. Staff review it, add anything else, and record the payment when the patient pays. Hairscope then produces a numbered receipt. If money has to be returned, staff issue a refund against the invoice.

Hairscope keeps the books for the visit. It does not take card payments or move money. Payments and refunds are recorded by staff after they happen.

## How it works

1. **Sign the documents.** A doctor reviews the session's recommendations and signs the treatment plan and, when there are medications, the prescription. See [Generate a treatment plan](/guides/sessions/generate-treatment-plan).
2. **A draft invoice appears.** When every document that has items is signed, Hairscope creates a draft invoice for the session. If no document has items, no invoice is created until staff add an item. An invoice is never created empty.
3. **Review the draft.** Staff check the lines and can change a quantity, remove a line, add a manual line (for example a pharmacy item or an extra service), or take a plan item off with "Not now" and bring it back later.
4. **Record the payment.** Staff choose how the patient paid and enter an optional reference such as a slip number. Hairscope records the payment, issues a receipt number and marks the invoice Paid.
5. **Download the PDFs.** The invoice, each receipt and each refund have their own PDF.
6. **Handle changes later.** If the plan changes after payment, Hairscope shows what differs and offers a supplementary invoice for added items or a prefilled refund for removed ones.

### Invoice statuses

| Status | Meaning |
| --- | --- |
| Draft | Open for changes, nothing paid yet |
| Partially paid | Some money recorded, balance still due |
| Paid | Fully paid |
| Partially refunded | Part of the payment has been returned |
| Refunded | All of the payment has been returned |
| Voided | Cancelled before any payment |

The status is worked out from the recorded payments and refunds, so it always agrees with the money on the invoice.

## Who can use it

With the default roles:

| Role | Default access to billing |
| --- | --- |
| ClinicAdmin | View, create, edit and manage (void, refund) |
| Receptionist | View, create, edit |
| Frontdesk | View, create, edit |
| Doctor | View |
| Nurse, Sales, Marketing, OrganizationAdmin | No access |

Creating invoices, adding lines and recording payments need create or edit access. Voiding a payment or invoice and issuing or voiding a refund need the manage permission, which only ClinicAdmin has by default. Clinic admins can change this per role. See [Manage roles and permissions](/guides/staff-access/manage-roles-permissions).

## Key capabilities

### Invoices

- One invoice per session, with a separate supplementary invoice when items are added after payment.
- Lines come from the signed plan, or are added by hand with a name, quantity and unit price.
- Only one draft can exist per session. Regenerating a draft rebuilds it from the current plan, keeps the manual lines, and keeps the same invoice number.
- An invoice can be started by hand from the Billing page by choosing a patient and one of their sessions.
- Lines lock as soon as a payment is recorded.
- A draft with no payments can be voided. A voided invoice can be replaced by a new one.

### Payments and receipts

- Payment methods: cash, card, UPI, bank transfer, other.
- Each payment gets a receipt number and a receipt PDF with the invoice number, patient, amount, method, reference, who received it and the date.
- The invoice PDF lists every payment made against it and the balance due.
- A payment taken by mistake can be voided by someone with manage access, as long as no refund exists on the invoice. The receipt then shows a void stamp.
- Overpaying is not possible, even if two staff submit at the same moment.

### Refunds

- Refund against a paid invoice, by line, with a reason. Each line is capped at what was billed for it minus what has already been refunded, and the total cannot exceed what was paid.
- A refund has its own number and PDF, and records how the money was returned.
- Several partial refunds are allowed on the same invoice.
- A refund entered by mistake can be voided, which also reverses the payout entry.

### Numbering, money and currency

- Documents are numbered per clinic and restart each month: HS, the year and month, a letter for the type (Q for invoice, R for refund, P for payment receipt), then six digits. Example: HS202611Q000001.
- The month follows the clinic's time zone. Numbers are not reused, including voided documents.
- Amounts are stored in the smallest unit of the clinic's currency, so there are no rounding drifts between the screen, the PDF and exports.
- Prices are treated as tax inclusive. The invoice shows the tax contained in the total.
- Each clinic has a currency. An organization can require all clinics to use one currency. See [Configure currency enforcement](/guides/organization/configure-currency-enforcement).

### Reporting

The dashboard shows monthly revenue for the clinic, or for the organization when the clinics share one currency: payments received minus refunds issued, split into product and service sales. It shows no combined total when clinics use different currencies.

### Audit

Billing actions are recorded in the audit log with who did them and when. Every line records the staff member who created it.

### Platform subscription

Separate from patient billing, your clinics' use of Hairscope is covered by a subscription plan. Hairscope AI analysis is metered per clinic against that plan. See [AI-Powered Hair Analysis](/features/ai-analysis).

## Limits and notes

- **No online payments.** Hairscope does not process cards, UPI or bank transfers. It records what happened.
- **Partial payments.** The data model supports them, but the current payment form always records the full balance.
- **Discounts and extra charges.** Percentage or fixed discounts and free-form miscellaneous charges are not available. Line prices cannot be negative, so agree the final price before the plan is signed or set it on a manual line.
- **No finalize step.** An invoice is open until it is paid. After payment it never changes. Corrections are made with a refund or a supplementary invoice.
- **Exports.** Exporting invoices to CSV or Excel is planned and is not available yet. Download PDFs one by one, or use the patient data export for a single patient.
- **Erasure.** When a patient is erased, invoices, receipts and refunds are kept as financial records. The patient's name is removed and the PDFs are rebuilt without it. See [Patient Management](/features/patient-management).
- **Sharing.** Download the PDF and send it yourself. Sending invoices by email or WhatsApp from Hairscope is planned.

## Related guides

- [Generate a treatment plan](/guides/sessions/generate-treatment-plan)
- [Generate a prescription](/guides/sessions/generate-prescription)
- [Edit recommendations after signing](/guides/sessions/edit-after-signing)
- [Add a service to the catalog](/guides/catalog/add-service)
- [Configure currency enforcement](/guides/organization/configure-currency-enforcement)
- [Export patient data](/guides/data-management/export-patient-data)
- [Appointment Scheduling](/features/appointment-scheduling)
