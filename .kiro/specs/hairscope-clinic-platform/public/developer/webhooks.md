# Webhook Integration

> How leads reach Hairscope from your campaigns, how the website components forward lead data to your systems, and what Hairscope does not send.

## Summary

| Direction | Mechanism | Status |
|---|---|---|
| Into Hairscope | Webhook sources that turn campaign payloads into leads | Available. Set up by an OrganizationAdmin. |
| Out of your website | The `leadDataApi` setting on the Selfie Analysis component | Available. Sent from the visitor's browser. |
| Out of your website | Browser events from the components | Available. Client side only. |
| Out of Hairscope | Server-to-server event subscriptions | Not offered. See the end of this page. |

## Inbound lead webhooks

A webhook source lets an external campaign system, such as an ad platform, form tool or landing page, create leads in Hairscope without manual entry. Each source has its own unique endpoint URL and its own field mapping.

Only OrganizationAdmins can create, edit or delete webhook sources. ClinicAdmins and other staff cannot see this setting.

### Set up a source

1. Open **Organization Settings, Webhooks**.
2. Click **Add Webhook Source**.
3. Copy the **endpoint URL** that the platform shows for the source. This is the address your campaign system POSTs to.
4. Fill in the **field mapping**. For each field in your incoming payload, choose the lead field it fills. Map the required lead fields, for example name, email and phone.
5. Optionally map `clinicId` to route each lead to a clinic, and map `sourceDetail` to keep the campaign ID.
6. Save to activate the source.
7. Send a sample payload to the endpoint and check that a lead appears in the platform.

Step by step: [Configure webhook lead ingestion](/guides/leads/configure-webhook-ingestion).

### Sending a payload

Your payload field names are your own. The field mapping translates them. This example is only an illustration of the idea:

```bash
curl -X POST "ENDPOINT_URL_FROM_SETTINGS" \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Jane Doe","email_address":"jane@example.com","mobile":"+44 1234567890","center_id":"CLINIC_ID","campaign":"spring-2027"}'
```

In this example, the mapping would send `full_name` to the lead name, `email_address` to email, `mobile` to phone, `center_id` to `clinicId` and `campaign` to `sourceDetail`. Use the endpoint URL and the lead fields shown in your own settings. Do not copy the field names above.

Leads created this way have the source `WEBHOOK`, so you can filter for them in the lead list. The original payload is kept with the lead and is protected like the rest of its contact data.

### Authentication and secrets

Hairscope does not document a signature header or shared secret for inbound webhook sources. Until one is available:

- Treat the endpoint URL as a secret. Do not publish it in client side code or public repositories.
- Send requests over HTTPS only.
- To replace a URL that has been exposed, create a new source with the same mapping and delete the old one.
- Check your campaign tool's own delivery settings for retries and for the format of the payload.

### Assignment modes

The organization's lead assignment mode decides where a webhook lead goes. The lead guides name the modes `AUTO_ASSIGN` and `MANUAL_ASSIGN`.

| Mode | Payload has a valid `clinicId` | Payload has no `clinicId` |
|---|---|---|
| `AUTO_ASSIGN` (default) | The lead is assigned to that clinic and staff distribution runs. | The lead becomes an unassigned lead. |
| `MANUAL_ASSIGN` | The lead is created as unassigned. The clinic from the payload is shown as the suggestion. | The lead is created as unassigned. |

In manual mode an OrganizationAdmin reviews each unassigned lead and confirms the clinic before staff distribution happens. A mode change applies to future leads only. See [Configure lead assignment mode](/guides/leads/configure-assignment-mode), [Assign leads to clinics](/guides/leads/assign-leads-to-clinics) and [Manage unassigned leads](/guides/organization/manage-unassigned-leads).

### Failures

- If a payload is missing a required mapped field, the platform rejects it and writes the failure to the audit log.
- Rejected payloads do not create a lead.
- Hairscope does not retry on your behalf, because the request comes from your campaign system. Re-send from the source after you correct the mapping or the payload.
- Creating, editing and deleting webhook sources is also recorded in the audit log.

## Forwarding lead data from the Selfie Analysis component

Set `leadDataApi` in the component config to your own HTTPS address. When a visitor submits the contact form, the component sends a POST with a JSON body.

```javascript
const comp = document.getElementById('hairscope-comp');
comp.config = {
  leadDataApi: 'https://your-domain.com/webhook/hairscope-lead'
};
```

### Payload

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+44 1234567890",
  "gender": "male",
  "age": "30",
  "clinic": "London North"
}
```

| Field | Type | Description |
|---|---|---|
| `firstName` | string | First name |
| `lastName` | string | Last name |
| `name` | string | First and last name combined |
| `email` | string | Email address |
| `phone` | string | Phone number with country code |
| `gender` | string | Selected gender value |
| `age` | string | Age, sent as text |
| `clinic` | string | The selected clinic. An empty string if you did not configure `centers`. |

### Behavior and limits

| Topic | Detail |
|---|---|
| Trigger | Only the contact form submission. It does not fire for analysis results or bookings. |
| Sender | The visitor's browser. Your server must allow cross-origin requests from your website, otherwise the browser blocks the call. |
| Signature | None. Anyone can send a request to your endpoint, so protect it with a secret in the URL path or an allowlist. |
| Retries | None. If your server is down or returns an error, the lead data is not sent again. |
| Response | Ignored. The visitor flow never waits for your server. |
| Destinations | One URL only. Fan out from your server if you need more. |
| Protocol | HTTPS only. |
| Analysis data | Not included. Use the `result-data` browser event for that. |

The lead is saved in Hairscope either way. Use `leadDataApi` as a copy for your own systems, not as the only record.

For production use, put a small service of your own between the component and your CRM. It can validate and log the request, remove duplicates, normalize phone numbers, queue retries and route leads by clinic. A worked example for GoHighLevel is in [GoHighLevel integration](/guides/web-components/gohighlevel-crm).

## Browser events

If you cannot run a server endpoint, listen for events on `window` instead. `lead-form-submit` carries the same contact details, `lead-captured` carries the new lead ID and `result-data` carries the analysis results. See [Handle component events](/guides/web-components/handle-events) and [Web components](/developer/web-components).

## What Hairscope does not send

Hairscope does not currently offer outbound webhooks or an event subscription API. You cannot register a URL to be called when a lead, patient, session, appointment or invoice changes.

Internal platform events exist, but they only move work between Hairscope's own services and are not delivered to customers. Appointment and reminder emails, WhatsApp and other messages go to patients and staff as notifications, not as webhooks.

If you need to react to changes today:

- Poll the API for what changed. For example, read new leads with the `getLeads` query and a date filter. See [API overview](/developer/api-overview).
- Use the browser events and `leadDataApi` for leads created by the website components.

## Related pages

- [API overview](/developer/api-overview)
- [Web components](/developer/web-components)
- [Configure webhook lead ingestion](/guides/leads/configure-webhook-ingestion)
- [Frequently asked questions](/faq)
