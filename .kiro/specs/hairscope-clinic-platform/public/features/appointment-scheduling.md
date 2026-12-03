# Appointment Scheduling

> Offer only the time slots that are really free, book patients and leads in a few clicks, and connect each visit to the session that follows.

## What it does

Appointment Scheduling gives each clinic a calendar of visits. It works out which time slots are available from the clinic's working hours, each staff member's availability, the service being booked and the appointments already on the calendar. Staff can book for a patient or for a lead who has not become a patient yet, register walk-ins, move or cancel visits, and start the hair analysis session directly from the appointment.

## How it works

1. **Set up once.** An admin sets the clinic's time zone and working hours, each staff member's weekly availability, and the staff who are qualified for each service in the catalog. See the guides listed at the end.
2. **Choose service and date.** When booking, staff pick the service and a date. Hairscope shows the open slots for that day. A slot is shown only when the clinic is open and a qualified staff member is free.
3. **Pick a slot.** Each slot is matched with a free, qualified staff member. Staff can also look at one person's slots. The booking is checked again when it is saved, so the same staff member cannot be double booked.
4. **The appointment is created** as Scheduled. A walk-in is created straight away as Confirmed.
5. **On the day,** staff confirm the visit, then start the session from the appointment. Hairscope creates a draft hair analysis session for the patient, links it to the appointment, and moves the appointment to In progress.
6. **Finish.** When the linked session is completed, the appointment is marked Completed automatically. If the session is deleted, the appointment is unlinked and goes back to Confirmed.

### Appointment statuses

| Status | Meaning | Can move to |
| --- | --- | --- |
| Scheduled | Booked, not yet confirmed | Confirmed, In progress, Cancelled, No show |
| Confirmed | Attendance confirmed | In progress, Completed, Cancelled, No show |
| In progress | A session has been started from it | Completed, Cancelled |
| Completed | Visit finished | Final |
| Cancelled | Cancelled, slot released | Final |
| No show | Patient did not attend | Final |

## Who can use it

With the default roles:

| Role | Default access |
| --- | --- |
| ClinicAdmin | Full access, including delete |
| Receptionist | View, create, edit, delete |
| Frontdesk | View, create, edit |
| Doctor | View |
| Nurse, Sales, Marketing, OrganizationAdmin | No access to the appointment calendar |

Clinic admins can change these permissions per role. Only an OrganizationAdmin sets up the embeddable booking component for the website. See [Manage roles and permissions](/guides/staff-access/manage-roles-permissions).

## Key capabilities

### Booking

- Book for an existing patient or for a lead. When a lead later becomes a patient, their appointments follow them.
- The calendar offers day, week, month and list views.
- Each appointment keeps a snapshot of the service name, price and duration, the staff member's name and the client's contact details as they were when it was booked.
- Notes and a reason for the visit can be added.
- Only active services with a qualified staff list can be booked. Add staff on the service in the catalog. See [Configure qualified staff](/guides/catalog/configure-qualified-staff).

### Availability rules

- Clinic working hours and closed days set when slots exist.
- Each staff member can have a weekly schedule. Slots outside it are not offered.
- Appointment settings for each clinic control the default duration (30 minutes), the buffer between appointments (10 minutes), the slot interval (15 minutes), and whether walk-ins are accepted. The values in brackets are the defaults.
- If a clinic has not set working hours, slots follow a fallback of 9:00 to 17:00 on weekdays, closed on Sunday. Set your real hours so patients see the right times.
- A service can set its own duration, which overrides the clinic default.
- Overlap with another appointment of the same staff member is always blocked.
- If a ClinicAdmin books a person outside their working hours or into a busy time on their calendar, the booking is allowed and the override is recorded on the appointment.

### Walk-ins

Staff can add a walk-in from the calendar. It skips the Scheduled step and is created as Confirmed, and it skips the staff availability check because the person is already present. Walk-ins can be turned off in the clinic's appointment settings.

### Reschedule and cancel

- Scheduled and confirmed appointments can be moved to another slot. The earlier slot is released, and every move is stored in the appointment's history.
- Scheduled, confirmed and in-progress appointments can be cancelled. The slot is released and a cancellation reason is stored.
- A draft session linked to a cancelled appointment is removed with it. Saved or completed sessions are kept.
- Completed and no-show appointments cannot be changed.
- Changes are recorded in the audit log.
- The dashboard shows monthly counts of appointments booked, completed, rescheduled and cancelled.

### Website booking

The appointment booking component can be embedded on your website. Visitors choose a service, a date and a time from the same live availability that staff see, and the booking is saved against your clinic. The component is set up with the organization's API key and a list of allowed domains. See [Set up the booking component](/guides/appointments/setup-booking-component) and [Embed appointment booking](/guides/web-components/embed-appointment-booking).

### Calendar sync

Each staff member can connect a Google or Outlook calendar. Hairscope pushes their appointments to that calendar, and reads their busy times so they are not offered slots when they are busy elsewhere. Pushing is one way: changes made in Google or Outlook do not change the appointment in Hairscope. By default the event shows only the service name. An organization can choose to include the client's name. A staff member can disconnect at any time, which removes the upcoming events Hairscope created.

### Link to sessions and billing

Starting a session from an appointment keeps the visit, the images, the report and the invoice connected. See [Create a session](/guides/sessions/create-session) and [Billing and Invoicing](/features/billing-invoicing).

## Limits and notes

- **Reminders and confirmation emails are planned.** Automatic appointment emails, WhatsApp or SMS messages to patients, and reminder rules are not available yet.
- **Virtual appointments are not available yet.** Every appointment is in the clinic.
- **Patient self-service changes are planned.** Patients cannot yet reschedule or cancel from the website component.
- **Staff assignment.** Hairscope offers a qualified, free staff member for each slot. Rules such as preferring the staff member who saw the patient last are not built.
- **Time zones.** Slots follow the clinic's time zone. A clinic must have one set before slots can be shown.
- **Qualified staff are required.** A service with no qualified staff has no assignee to book.

## Related guides

- [Book an appointment for a patient](/guides/appointments/book-for-patient)
- [Book an appointment for a lead](/guides/appointments/book-for-lead)
- [Create a walk-in appointment](/guides/appointments/create-walkin)
- [Reschedule an appointment](/guides/appointments/reschedule)
- [Cancel an appointment](/guides/appointments/cancel-appointment)
- [Mark an appointment as confirmed, completed or no-show](/guides/appointments/mark-status)
- [Schedule a next visit](/guides/appointments/schedule-next-visit)
- [Set up working hours](/guides/getting-started/setup-working-hours)
- [Configure staff availability](/guides/staff-access/configure-staff-availability)
- [Configure qualified staff](/guides/catalog/configure-qualified-staff)
- [Set up the booking component](/guides/appointments/setup-booking-component)
