# Web Components Integration

> Embed Hairscope Selfie Analysis and Appointment Booking on your own website, and control access, appearance and the data your page receives.

## Overview

Hairscope provides embeddable web components that run on your clinic website:

| Component | Element | What visitors do |
|---|---|---|
| Selfie Analysis | `hairscope-selfie` | Take guided photos, fill in a short form and questions, get an AI hair analysis and a PDF report. A lead is created in your clinic. |
| Appointment Booking | Booking flow | Pick a service, a date and a time, then book. Visitors can also search for, reschedule and cancel their own appointments. |

The booking flow is built into the Selfie Analysis results screen as a Book Appointment button. The step-by-step guides also describe a standalone booking embed. Copy the embed code for it from your organization settings.

Both components use one organization API key and one list of allowed domains. They work as a visitor-facing front end for your clinic. The actions they take are limited to capturing leads and booking appointments.

Task guides:

- [Embed Selfie Analysis](/guides/web-components/embed-selfie-analysis)
- [Embed appointment booking](/guides/web-components/embed-appointment-booking)
- [Configure allowed domains](/guides/web-components/configure-allowed-domains)
- [Customize the theme](/guides/web-components/customize-theme)
- [Handle component events](/guides/web-components/handle-events)
- [Send lead data to your CRM](/guides/web-components/webhook-setup)

## Before you start

1. Your organization has a website saved in its profile. The website domain is allowed automatically at no cost.
2. An OrganizationAdmin has opened the API key section of organization settings and copied the organization API key.
3. Any other domain you want to embed on, such as a staging site or a second brand site, is on the allowed domain list.

If the organization has no usable website saved, the settings page asks you to add one before it shows the key.

## API key

- There is one API key for each organization. It is shared by Selfie Analysis and Appointment Booking.
- Only OrganizationAdmins can view the key, generate it or revoke it.
- The key goes into the embed script tag as the `data-key` attribute, so it is visible in your page source. The allowed domain list is what stops another website from using it. Keep the list short and only add sites you control.
- If the key is wrong or missing, the component shows an error and does not start the camera.

## Allowed domains

The components only run on domains your organization allows. On any other domain, visitors see an Access Denied message.

| Item | Rule |
|---|---|
| Primary domain | The website saved in your organization profile. Allowed for free. It is always listed first and cannot be removed from the list. |
| Additional domains | Extra domains are purchased. Your plan record shows how many you have bought and how many are used. Adding a domain beyond that number is refused with a message to purchase more. |
| Format | Enter a bare host such as `booking.myclinic.com`. Do not add a scheme, a path or a trailing slash. Hosts are stored in lowercase. |
| Subdomains | Each subdomain is a separate host. `www.myclinic.com` and `myclinic.com` are different entries. |
| Who can change it | OrganizationAdmins only. |
| When it takes effect | New page loads use the updated list. |
| Audit | Every addition and removal is recorded. |

If you add a domain and see a message that you have not purchased any additional domains, contact your account owner or Hairscope support to add domains to your plan. See [Pricing](/pricing) for plan details.

## Embed Selfie Analysis

Add the embed script with your key, load the component script, and place the element on the page.

```html
<!-- Required: this exact id, with your organization API key -->
<script id="hairscope-embed-script" data-key="YOUR_API_KEY"></script>

<!-- The component -->
<script
  type="module"
  src="https://api.hairscope.ai/hairscope-selfie/dist/esm/hairscope-selfie.js"></script>

<hairscope-selfie id="hairscope-comp"></hairscope-selfie>
```

The `hairscope-embed-script` id and the `data-key` attribute are required. Without them the component cannot load clinics or time slots and cannot run an analysis. The exact script address for your account is shown with the embed code in your organization settings. Use that value if it differs from the one above.

Configure the component by setting its `config` property from JavaScript:

```html
<script>
  const comp = document.getElementById('hairscope-comp');
  comp.config = {
    theme: { primaryColor: '#0070f3' },
    disableAppointment: false,
    defaultCountryCode: 'de'
  };
</script>
```

### Properties

| Property | Attribute | Type | Default | Purpose |
|---|---|---|---|---|
| `config` | `config` | object | none | Main configuration. |
| `isDev` | `is-dev` | boolean | false | Shows a toolbar for jumping between screens while you style the component. Remove it before you publish. |
| `containerClass` | `container-class` | string | empty | Extra class for the outer wrapper. |

### What visitors go through

1. Camera capture with guide masks and live checks for lighting, blur, glare and pose. Photos that fail the checks are not accepted.
2. A contact form with first name, last name, email, phone, gender and age.
3. Your questions, if you configured any.
4. Analysis and report creation.
5. The results screen with the report, key measures and an optional Book Appointment button.

Behavior that depends on your setup:

- **Several clinics:** visitors must choose a clinic. The step cannot be skipped.
- **One clinic:** the step is skipped, and the lead goes to that clinic.
- **Lead assignment:** with automatic assignment, the lead is assigned to the chosen clinic at once. With manual assignment, it is created as an unassigned lead until an OrganizationAdmin confirms the clinic. See [Configure lead assignment mode](/guides/leads/configure-assignment-mode).
- **Anonymous mode:** set `skipDataRetention` to true to run the analysis without storing the visitor's personal details. No lead is created.
- **Errors:** visitors see a plain message and a Try Again button. Technical details are never shown to them.

## Embed Appointment Booking

Visitors can:

- Choose a service, then pick from the dates and times that are really free. Availability matches what your staff see when they book, and it follows clinic working hours and staff availability.
- Book with their name, email and phone. Email is required.
- Search for their appointments. A one-time code (OTP) verifies them first.
- Reschedule or cancel an appointment.
- Confirm attendance from the link in their confirmation email, or in the component.

If a visitor picks a slot that has just been taken, they see an error and return to slot selection. Staff assignment happens on the server and is never shown to visitors. See [Set up the booking component](/guides/appointments/setup-booking-component) and [Configure smart scheduling](/guides/appointments/configure-smart-scheduling).

Booking requires a clinic timezone and at least one service with qualified staff.

## Theming and layout

### Theme colors

Set `config.theme` to change the colors across every screen. Both components share it.

| Key | Used for |
|---|---|
| `primaryColor` | Action buttons and accents |
| `secondaryColor` | Secondary accents |
| `highlightColor` | Highlights |
| `textMain` | Main text |
| `textSecondary` | Secondary text |
| `bgMain` | Page background |
| `bgSecondary` | Card and form background |

```javascript
comp.config = {
  theme: {
    primaryColor: '#0070f3',
    bgMain: '#ffffff',
    bgSecondary: '#f9fafb',
    textMain: '#333333',
    textSecondary: '#666666'
  }
};
```

### CSS parts

The components use Shadow DOM. Style the inside with `::part()` selectors. Examples of available part names:

| Part | Targets |
|---|---|
| `hsap-camera-frame` | The camera container |
| `hsap-results` | The whole results screen |
| `hs-appointment-btn` | The Book Appointment button |
| `hsap-button` | Primary themed buttons |
| `hsap-calendar-grid`, `hsap-calendar-day-selected` | The booking calendar |
| `hsap-slot-btn`, `hsap-slot-selected` | Time slot buttons |
| `hsap-popup-container` | The popup box |
| `hsap-input`, `hsap-label` | Form inputs and labels |

```css
hairscope-selfie::part(hsap-button) {
  border-radius: 8px;
  font-weight: 600;
}
```

### Slots

Named slots let you place your own content inside the component. If you do not provide a slot, Hairscope shows its default content there.

| Slot | Position |
|---|---|
| `top`, `bottom` | Main header and footer |
| `camera-top`, `camera-bottom` | Above and below the camera view |
| `form-top`, `form-bottom` | Header and footer of the popup form |
| `lead-form-top` | Text above the contact form |
| `details-form-top` | Text above your questions |
| `loading-top`, `loading-msg` | The loading screen header and message |

```html
<hairscope-selfie>
  <div slot="top">Check your hair health</div>
  <div slot="camera-top">Hold the camera at arm's length.</div>
</hairscope-selfie>
```

### Camera guide masks

Replace the on-screen guides with your own images through `frontGuideMask`, `frontActiveGuideMask`, `frontalGuideMask` and `frontalActiveGuideMask`. Each takes an image address. The active mask shows when the visitor is aligned.

### Forms and questions

Use `config.form` to change labels, hide labels, list your clinics and add your own questions. Every setting can be given per locale.

```javascript
comp.config = {
  form: {
    leadFormLabels: { en: { phone: 'WhatsApp number' } },
    centers: { en: [{ label: 'London North', value: 'london_n' }] },
    detailsForm: {
      en: [
        {
          title: 'Hair loss history',
          inputs: [
            {
              name: 'history',
              label: 'How long have you noticed hair loss?',
              isRequired: true,
              options: [
                { label: 'Less than 6 months', value: '6m' },
                { label: '1 to 2 years', value: '1-2y' },
                { label: 'More than 2 years', value: '2y+' }
              ]
            }
          ]
        }
      ]
    }
  }
};
```

Limits: section titles are cut at 30 characters, and question and option labels at 50. All required questions must be answered before the form can be sent.

### Language

Supported locales: `en`, `es`, `it`, `nl`, `fr`, `ru`, `ar`, `de`. Set the locale with the `data-locale` attribute, for example on the embed script tag. See [Customize the theme](/guides/web-components/customize-theme) for the element form.

## Events

The components send standard browser custom events on `window`. Data is in `event.detail`. Events are client side only. They do not change anything on the Hairscope server.

| Event | When it fires |
|---|---|
| `all-selfies-captured-event` | All required photos were taken |
| `lead-form-submit` | The contact form was submitted |
| `details-form-submit` | Your questions were submitted |
| `result-data` | The analysis finished. The detail holds the analysis data, coverage data, predicted age, captured images and the report address. |
| `lead-captured` | The lead was saved. The detail holds the lead ID. |
| `hs-open-appointment` | The visitor opened booking |
| `hs-appointment-close` | The booking popup closed |
| `application-error` | A critical error occurred |

```javascript
window.addEventListener('lead-captured', (e) => {
  console.log('Lead saved', e.detail.leadId);
});

window.addEventListener('result-data', (e) => {
  const { analysisData, coverageData, selfieReportUrl } = e.detail;
  // Send to your analytics or CRM
});
```

The events carry the visitor's personal and health related details. Only forward them to tools you have a lawful basis and agreement for, and follow your own consent rules.

## Forwarding leads to your own system

Set `leadDataApi` in the component config to a public HTTPS address. When a visitor submits the contact form, the component sends a POST with a JSON body to that address from the visitor's browser. It has no signature, no retries and no response handling, and it carries only the contact form data. Read [Webhooks](/developer/webhooks) for the payload and limits, and [Send lead data to your CRM](/guides/web-components/webhook-setup) for a full walkthrough.

## Troubleshooting

| Symptom | Check |
|---|---|
| Access Denied | The page domain is not on the allowed list, or the key is wrong. Check the exact host, including `www`. |
| Nothing loads | The script id must be exactly `hairscope-embed-script`, and `data-key` must be your key. Look for 401 errors in the browser console. |
| Camera does not start | The visitor denied camera permission, or the browser is not supported. The component shows how to fix it. |
| Booking shows no times | The clinic needs a timezone, working hours and a service with qualified staff who have availability. |

## Related pages

- [API overview](/developer/api-overview)
- [Webhooks](/developer/webhooks)
- [Set up Selfie Analysis](/guides/leads/setup-selfie-analysis)
- [Pricing](/pricing)
- [Frequently asked questions](/faq)
