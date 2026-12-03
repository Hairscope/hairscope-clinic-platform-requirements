# Frequently Asked Questions

> Short answers about getting started, patient data, sessions and AI analysis, appointments, billing, and security, with links to the full guides.

## Getting started

### How do I create an account?

Register your organization with your name, email, phone, organization name and first clinic. The platform creates the organization, the clinic and your account, then emails you an invitation link. Open it and set a password of at least 8 characters with a letter, a number and a symbol. A trial starts straight away. Finish your clinic profile (timezone, currency and language) to unlock every feature. See [Register your organization](/guides/getting-started/register-organization).

### How do I add my team?

Open Staff Management, choose Invite Staff, enter an email and pick one or more roles. The invitation link works for 7 days. If it expires, resend it. OrganizationAdmins can invite staff to any clinic, and ClinicAdmins can invite to their own clinic. See [Invite staff](/guides/getting-started/invite-staff).

### What roles are there?

OrganizationAdmin and ClinicAdmin are built in. Doctor, Receptionist, Nurse, Sales, Marketing and Frontdesk are provided as defaults, and you can create your own roles. Permissions are set per module and action. The person who registers receives both administrator roles. An OrganizationAdmin on its own has no access to patient, appointment, billing or catalog data. See [Manage roles and permissions](/guides/staff-access/manage-roles-permissions).

### Can I import my existing patients from a spreadsheet?

Not yet. Import from CSV or Excel is planned. For now, add patients one at a time. See [Import patients](/guides/data-management/import-patients) for the planned flow and [Add a patient](/guides/patients/add-patient).

### Can I add more clinics?

Yes, up to the number your plan allows. Sprout includes 1 clinic, Bloom up to 5 and Flourish up to 100. When you reach the limit the platform asks you to upgrade. See [Add a new clinic](/guides/organization/add-new-clinic) and [Pricing](/pricing).

## Patients and privacy

### Who controls patient data?

The clinic. For patient, lead and staff data that you enter, the clinic is the controller (GDPR) or covered entity (HIPAA), and Hairscope is the processor and business associate. See the [Trust Center](/trust) and [Data role definition](/legal-compliance/gdpr/roles-and-governance/data-role-definition).

### Can staff at one clinic see another clinic's patients?

No. Each organization and clinic sees only its own data, and access inside a clinic follows each person's role. A clinic can also switch to restricted visibility, where staff only see records assigned to them. See [Enable restricted visibility](/guides/staff-access/enable-restricted-visibility).

### How is patient data protected?

Traffic uses TLS. Databases and file storage are encrypted by the providers, and the application also encrypts sensitive fields such as names, contact details, date of birth, clinical notes and questionnaire answers with AES-256-GCM. Links to patient files are signed and expire. See the [Encryption policy](/legal-compliance/hipaa/encryption).

### Is there an audit trail?

Yes. Changes and reads of patient data are logged with who, when and from where, and denied access attempts are recorded too. Entries cannot be edited or deleted through the application and are kept for at least six years. See [Audit controls](/legal-compliance/hipaa/audit-controls-and-system-alerts).

### How do I give a patient a copy of their data?

An OrganizationAdmin or ClinicAdmin opens the patient, goes to the Compliance tab and requests a data export. The export is a zip file with the patient's details, sessions, images, reports, documents, treatment records and billing. The download link works for 10 minutes and the file is kept for 48 hours. See [Export patient data](/guides/data-management/export-patient-data).

### How do I erase a patient?

From the same Compliance tab, an administrator can erase the patient after typing the patient's name to confirm. Erasure cannot be undone. Invoices, receipts and refunds are kept as financial records without the patient's identity. Export the data first if the patient also wants a copy. See [Process GDPR erasure](/guides/patients/process-gdpr-erasure).

### How long is data kept?

Clinical records stay until the clinic deletes them or the contract ends. Invoices, receipts and refunds are kept for 7 years. The audit log is kept for at least 6 years. See the [Data retention policy](/legal-compliance/gdpr/data-retention/data-retention-policy).

### Does Hairscope use my patient data to improve its AI?

Hairscope may use clinic data, including images, analysis results and clinician corrections, to improve its own AI models. It is used for Hairscope's own models only, it is never sold, and it is not used to train models for others. You can opt out of this use. See the [Privacy Policy](/legal-compliance/company-policies/privacy-policy) and the [Terms of Service](/legal-compliance/company-policies/terms-of-service).

## Sessions and AI analysis

### What is a session?

A session is one trichoscopy analysis workflow for a patient. It starts as a draft, moves to saved when you save it and to completed when the AI analysis finishes. A patient can have one draft session of a type at a time, and drafts can be deleted. See [Create a session](/guides/sessions/create-session).

### What does the AI analysis produce?

For each trichoscopy image, the analysis returns hair count, density and thickness. Global images give an overall hair loss stage. A clinical report is created automatically when the session completes. See [Review AI analysis results](/guides/sessions/review-ai-results).

### Can I correct the AI results?

Yes. AI output is decision support. A clinician reviews every result and can edit the annotations on any trichoscopy image. Overrides are tracked. See [Edit annotations](/guides/sessions/edit-annotations).

### What if an image fails analysis?

You can submit that image again from the session. See [Review AI analysis results](/guides/sessions/review-ai-results).

### How many analyses does my plan include?

Sprout includes 100 AI analyses per clinic per month. Bloom and Flourish include 300 per clinic per month. The quota refills each billing cycle, and unused analyses do not roll over. When a clinic has used its quota, new sessions are blocked until it refills. See [Pricing](/pricing).

### How do I share a report?

Download the PDF, email it, send it by WhatsApp or create a shareable link. Links stop working if the patient is erased. If you change questionnaire answers after the session completes, the report is marked outdated and you regenerate it yourself. See [Generate the clinical report](/guides/sessions/generate-clinical-report).

## Appointments

### How are staff assigned to appointments?

Smart scheduling picks a person automatically. It first tries the staff member the patient saw last for that service, then the least busy qualified person who is free, then any qualified person who is free. If nobody is free, the appointment is flagged for a ClinicAdmin to assign. Patients never see who was assigned. See [Configure smart scheduling](/guides/appointments/configure-smart-scheduling).

### What do I need before I can book appointments?

The clinic needs a timezone, working hours and at least one service with qualified staff who have availability. See [Book an appointment for a patient](/guides/appointments/book-for-patient).

### Can patients book, change and cancel online?

Yes, with the booking component on your website. Patients can book, look up their appointments after a one-time code check, reschedule and cancel. The times they see match what staff see. See [Embed appointment booking](/guides/web-components/embed-appointment-booking).

### What happens when an appointment is cancelled?

The slot is released, the patient or lead receives an email, and a linked draft session is deleted. Saved and completed sessions are not touched. Completed and no-show appointments cannot be cancelled. See [Cancel an appointment](/guides/appointments/cancel-appointment).

### Does the platform send reminders?

Yes. By default the patient gets an email 24 hours before and an email and WhatsApp message 2 hours before. Administrators can change the timing, channels and recipients. See [Set up appointment reminders](/guides/communication/setup-appointment-reminders).

## Billing and plans

### What plans are available?

| Plan | Price | Clinics | AI analyses |
|---|---|---|---|
| Sprout | USD 199 per month | 1 | 100 per clinic per month |
| Bloom | USD 299 per month | Up to 5 | 300 per clinic per month |
| Flourish | USD 399 per month | Up to 100 | 300 per clinic per month |

The full comparison is on the [Pricing](/pricing) page.

### Is there a free trial?

A trial may be available, depending on your plan, a custom trial granted by an administrator, or a current offer. Check your subscription settings to see what applies to you.

### Can I get a refund?

Only annual plans are eligible for refunds. Monthly plans are not refunded. You can cancel a monthly plan at any time, and the cancellation takes effect at the end of the current billing period. To ask about a refund, follow the steps in the [Refund Policy](/legal-compliance/company-policies/refund-policy).

### Does Hairscope process my patients' payments?

No. Hairscope does not process patient card payments. Invoices and refunds you give your own patients are created in the platform's invoicing and follow your own policy. See [Review a draft invoice](/guides/billing/review-draft-invoice) and [Record a refund](/guides/billing/record-refund).

### Can I export my invoices or the whole organization?

Spreadsheet export of invoices and a full organization export are planned and not available yet. You can export one patient's complete record today. See [Export invoices](/guides/data-management/export-invoices).

## Security and compliance

### Is two-step verification available?

Yes. Every user can turn on two-step verification from their profile and choose an email code, Google Authenticator or Microsoft Authenticator. You get ten one-time recovery codes in case you lose access to your method. An administrator can reset a colleague's two-step verification. It is off by default, and an organization administrator can require it for every clinic and staff member. The platform also uses unique accounts, Argon2 password hashing, a 15 minute lockout after five failed sign-ins, expiring and revocable sessions, role-based access and audit logging. See [Authentication controls](/legal-compliance/hipaa/authentication-controls).

### Do sessions log out automatically when idle?

Automatic idle logoff is off by default, by design. Deactivating a staff member ends their sessions at once, and staff can sign out at any time.

### Does Hairscope have ISO 27001, SOC 2 or HITRUST certification?

No. Hairscope does not hold any of these certifications. The policies, controls and vendor information we do have are published in the [Trust Center](/trust) and the [Legal Compliance](/legal-compliance) section, including the [information security plan](/legal-compliance/hipaa/information-security-plan).

### Will you sign a business associate agreement?

Hairscope acts as a business associate for US clinics and offers a standard agreement. Business associate and data processing agreements with Hairscope's own vendors are being put in place, and the status of each is published. A US clinic should request its agreement and check the vendor status before it enters protected health information. Write to `privacy@hairscope.com`. See [Business associate agreement for US clinics](/legal-compliance/vendor-management/customer-baa) and [BAAs and DPAs](/legal-compliance/vendor-management/baas-and-dpas).

### What about GDPR?

Hairscope acts as a processor and offers a data processing agreement. An EU representative is appointed, patient export and erasure tools are built in, and breaches affecting a clinic are reported to the clinic within 72 hours of Hairscope becoming aware. See the [Data processing agreement](/legal-compliance/gdpr/dpa-and-legal/data-processing-agreement) and the [72 hour notification procedure](/legal-compliance/gdpr/breach-response/72-hour-notification-sop).

### Which vendors handle my data?

The current list of subprocessors is published, and customers are told 30 days before one is added or replaced. Invitations, password resets and notices never contain patient health information. See [Subprocessors](/legal-compliance/vendor-management/subprocessors).

### How do I report a security concern?

Write to `privacy@hairscope.com` with the word SECURITY in the subject line. The [Trust Center](/trust) lists the other documents and contacts.
