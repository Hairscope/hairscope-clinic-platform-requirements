# Process GDPR Erasure

> Permanently erase a patient's data in response to a verified right-to-erasure request, in compliance with GDPR obligations.

## Prerequisites

- You have the **OrganizationAdmin** or **ClinicAdmin** role. Other staff cannot erase a patient.
- You have received and verified a legitimate right-to-erasure request from the patient.
- If the patient also asked for a copy of their data, [export it first](/guides/data-management/export-patient-data). Erasure cannot be undone.

## Steps

1. Open the patient and go to the **Compliance** tab (the last tab).
2. In the **Erase patient data** card at the bottom, click **Erase patient data**.
3. Read what will be deleted and what is kept.
4. Optionally enter a **request reference**, such as the patient's ticket number or the date of their email. Do not enter health details.
5. Type the patient's name exactly as shown to confirm.
6. Click **Erase**. The patient disappears from the patient list.

## What is deleted

- The patient's sessions, images, AI analysis, reports, treatment plans and prescriptions, and the stored files behind them.
- Documents uploaded to the patient's record.
- The patient's name, email, phone, date of birth and other identity fields, and the identity fields of linked leads.
- Appointment notes and reasons, and the contact details copied into appointments when they were booked.
- Names and emails in older audit log entries about the patient.

## What is kept

- A blank placeholder record, so that appointments and invoices still resolve. It never appears in lists or search, and nothing new can be added to it. Appointments and invoices show **Erased patient**.
- Invoices, receipts and refunds, which the clinic must keep as financial records. Their PDFs are deleted and regenerate without the patient's name.
- The audit trail entry that records the erasure, without any patient details.

## Important notes

- **This action is irreversible.** There is no undo.
- Erasure affects the patient record in your clinic. If the same person has records at another clinic, those are not affected.
- Links that were shared earlier no longer work. Finished data exports for the patient are removed.
- The erasure is recorded in **Settings, Compliance, Data requests** with who did it, when, and your reference, and in the audit log.
