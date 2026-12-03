# Lead Capture & CRM

> Collect enquiries from your website and your front desk, follow each lead through a simple pipeline, and turn the ones who book into patients without retyping anything.

## What it does

A lead is someone who has shown interest but is not yet a patient. Hairscope captures leads from the hair analysis widget on your website and from staff entering them by hand. Each lead has a status, notes, a history of contacts and, when it came from the website, the AI hair analysis report the visitor received. When a lead is ready, staff convert it to a patient and the history stays attached.

## How it works

1. **A lead arrives.**
   - **Website widget.** A visitor takes selfies in the hair analysis widget, fills in a short form and receives an AI-based report. The widget creates the lead, stores the report and the selfie images on it, and records marketing details such as UTM tags and campaign identifiers.
   - **Manual entry.** Staff add a lead for a phone call, walk-in or referral.
2. **Work the lead.** Staff log each contact (phone call, email, WhatsApp, Facebook message, in-person meeting or other), add notes, set a priority, and add tags.
3. **Book a visit.** Staff book an appointment for the lead from the lead's profile. See [Appointment Scheduling](/features/appointment-scheduling).
4. **Convert.** When the lead becomes a patient, staff convert it. Details are carried over, the lead is marked Converted, and the lead's history and website report stay linked to the patient. Any active appointments move to the new patient record.
5. **Or close it.** If the lead goes nowhere, staff mark it Lost with a reason. A lost lead can be reopened later.

### Lead statuses

| Status | Meaning | Can move to |
| --- | --- | --- |
| New | Just arrived | Contacted, Lost |
| Contacted | First contact made | Qualified, Lost |
| Qualified | Real interest, ready to book or treat | Converted, Lost |
| Converted | Became a patient | Final |
| Lost | Not going ahead | New, Contacted |

Logging a call, WhatsApp, email or meeting on a New lead moves it to Contacted automatically. Every status change adds a system note to the lead.

## Who can use it

With the default roles:

| Role | Default access to leads |
| --- | --- |
| OrganizationAdmin | View, create, edit, manage and delete across the organization |
| Sales | View, create, edit, delete |
| ClinicAdmin | View, create, edit |
| Receptionist | View, create, edit |
| Frontdesk | View, create |
| Marketing | View only |
| Doctor, Nurse | No access |

Clinic admins can change role permissions. When restricted visibility is on, staff only see leads assigned to them. See [Enable restricted visibility](/guides/staff-access/enable-restricted-visibility).

## Key capabilities

### Website hair analysis widget

- Embed the widget with your organization's API key and a list of allowed domains. It shows an access denied message on any other domain.
- The visitor gets a report with a hair loss stage, a few hair health measures and the images they took. A PDF of the report is stored on the lead.
- For multi-clinic organizations, the visitor chooses a clinic. For a single clinic this step is skipped.
- Visitors can be offered an appointment right after the report.
- Look and wording can be customised with themes, locale, form fields and named slots. See [Embed selfie analysis](/guides/web-components/embed-selfie-analysis) and [Set up the selfie analysis component](/guides/leads/setup-selfie-analysis).
- If a lead with the same email or phone already exists in that clinic, the widget reuses it instead of creating a duplicate.

### Send leads to your own CRM

The widget can post each submitted lead form to a web address you control, so your CRM or marketing tool receives it straight away. It can also raise browser events that your page code can use. A sample integration with GoHighLevel is documented. The web address is called without any signature, and a failed call is not retried, so use a small service of your own in between for anything important. See [Webhook setup](/guides/web-components/webhook-setup) and [GoHighLevel CRM](/guides/web-components/gohighlevel-crm).

### Lead profile

- Name, email, phone, date of birth or age, gender, priority (low, medium, high, urgent), tags and source.
- Source values include selfie analysis, website, referral, walk-in, webhook and manual.
- Notes with a title and text, and a log of contacts, each with the staff member and time.
- Marketing details such as UTM source, medium, campaign, content and term, plus click identifiers and landing pages.
- Extra answers from the website form, grouped by title.
- Duplicate protection: staff cannot create a second lead in the same clinic with the same email or phone.

### Conversion to a patient

- Staff can create a new patient from the lead or link it to a patient who already exists.
- A new patient needs consent to data processing to be confirmed.
- Conversion is blocked if a patient with the same email or phone already exists in the clinic. Link the lead to that patient instead.
- A patient can be linked to many leads, for example when someone fills in the form again years later.

See [Convert a lead to a patient](/guides/leads/convert-lead-to-patient).

### Reporting

The dashboard shows monthly lead figures: new leads, leads converted to patients, leads still waiting for a first contact, and the average time from creation to the first logged contact. Clinic staff see their own clinic. An OrganizationAdmin sees the whole organization.

## Limits and notes

- **Inbound webhook sources are planned.** Receiving leads from external ad platforms through a webhook that you configure in organization settings is not available yet. Use manual entry, the website widget or your own middleware.
- **Automatic assignment is planned.** Distributing new leads across staff or clinics by rules, and an organization wide unassigned lead queue with approval, are not built. Widget leads go to the clinic the widget's key points to.
- **Deleting a lead** hides it and removes it from lists. It is not a hard delete.
- **No messaging from the lead screen.** Email, WhatsApp or SMS are not sent from Hairscope. The contact log is for recording what you did outside the platform.
- **AI report on the widget.** It gives a stage and indicative measures from selfies. It is a screening aid and not a diagnosis.
- **Patient erasure** also clears the identity details of leads linked to that patient. See [Patient Management](/features/patient-management).

## Related guides

- [Create a lead manually](/guides/leads/create-lead-manually)
- [Log an interaction](/guides/leads/log-interaction)
- [Convert a lead to a patient](/guides/leads/convert-lead-to-patient)
- [Book an appointment for a lead](/guides/appointments/book-for-lead)
- [Set up the selfie analysis component](/guides/leads/setup-selfie-analysis)
- [Embed selfie analysis on your website](/guides/web-components/embed-selfie-analysis)
- [Webhook setup](/guides/web-components/webhook-setup)
- [Configure allowed domains](/guides/web-components/configure-allowed-domains)
- [Customize the widget theme](/guides/web-components/customize-theme)
