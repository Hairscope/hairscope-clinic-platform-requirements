# API Overview

> How the Hairscope GraphQL API handles sign-in, tenancy, permissions, errors, pagination and long-running work, with examples that match the live schema.

## What the API is

The Hairscope platform exposes a single GraphQL endpoint at `/graphql`. The Hairscope clinic web app uses the same endpoint, so every screen you see in the app is backed by queries and mutations you can also call yourself.

- **Transport:** HTTPS POST with a JSON body containing `query`, and optionally `variables` and `operationName`. In local development the API listens on port 4000, so the endpoint is `http://localhost:4000/graphql`.
- **Host:** use the API host for your environment. Hairscope support can confirm it. This page writes it as `API_HOST`.
- **Identifiers and dates:** record IDs are opaque strings. Dates and times are ISO 8601 strings.
- **File uploads:** GraphQL multipart uploads are accepted, up to 10 MB per file and 5 files per request.
- **Schema discovery:** schema introspection and the Apollo Sandbox page are switched on for development and staging and switched off in production. Use the examples on this page and the schema from a non-production environment to explore field names.
- **Status page:** a browser request to the API root shows a short status page with the health of the database and cache.

Two integration routes are built for third parties and are covered on their own pages:

- Embeddable website components. See [Web components](/developer/web-components).
- Inbound lead webhooks and the data the components can forward to your systems. See [Webhooks](/developer/webhooks).

Calling the GraphQL API directly is possible with a staff account, as described below. Hairscope has not yet published a separate API version number or a deprecation policy, so field names can change as the product grows. Pin your integration to the operations you use and test it after each release.

## Authentication

The API authenticates staff members. There is no separate machine API key or OAuth client for the GraphQL API. The organization API key you see in settings is only for the website components.

### Sign in

Call the `login` mutation with an email and password. It needs no token.

```graphql
mutation Login($input: LoginInput!) {
  login(input: $input) {
    success
    staff {
      id
      email
      organizationId
      clinicId
      roles { id name }
      effectivePermissions { module actions }
    }
  }
}
```

```json
{
  "input": { "email": "doctor@example-clinic.com", "password": "YOUR_PASSWORD" }
}
```

The response does not contain a token in its body. The tokens arrive as HTTP-only cookies:

| Cookie | Purpose | Default lifetime |
|---|---|---|
| `accessToken` | Signed JWT that identifies the staff member, organization, clinic and sign-in session | 15 minutes |
| `refreshToken` | Used to get a new access token | 30 days |
| `authSessionId` | Lets the refresh step find the session after the access token has expired | 30 days |

The lifetimes are server settings. The values above are the defaults.

### Send authenticated requests

Send the access token in either of these ways:

- **Cookies.** A browser or an HTTP client with a cookie jar sends them automatically.
- **Bearer header.** Copy the `accessToken` cookie value and send `Authorization: Bearer ACCESS_TOKEN`. The header takes priority over the cookie.

```bash
# Sign in and keep the cookies
curl -c cookies.txt -X POST https://API_HOST/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation Login($input: LoginInput!) { login(input: $input) { success } }","variables":{"input":{"email":"doctor@example-clinic.com","password":"YOUR_PASSWORD"}}}'

# Use the cookies on later requests
curl -b cookies.txt -X POST https://API_HOST/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"query { me { id email firstName lastName } }"}'
```

Browsers can only call the API from origins that the server allows. Requests from tools such as curl or your own server send no origin and are not affected by this rule.

### Refresh, sign out, reset

| Operation | Notes |
|---|---|
| `refreshAccessToken` | Reads the `refreshToken` and session cookies and sets a new cookie pair. Keep the cookie jar between calls. |
| `logout` | Revokes the sign-in session and clears the cookies. |
| `requestPasswordReset` | Always reports success, so it never reveals whether an email has an account. |
| `resetPassword` | Takes the emailed token and a new password, and signs the user in. |
| `changePassword` | Signed-in users change their own password. |

### Sign-in protection

- Passwords set through registration or an invitation need at least 8 characters, including a letter, a number and a symbol.
- Five failed sign-ins for the same email lock sign-in for 15 minutes. The error code is `RATE_LIMITED`. Unknown emails are counted the same way.
- Every request checks that the sign-in session is still active. Signing out, or deactivating the staff member, revokes the session and later calls fail with `SESSION_REVOKED`.
- Two-step verification is optional per user unless the organization requires it. When it is on, `login` returns `mfaRequired: true`, a `mfaChallengeToken` and the `mfaMethod` instead of a session. Send the token and the code to `verifyMfa` to receive the session cookies. The token lasts 5 minutes and allows 5 attempts. If the organization requires it and the user has not set it up, `login` returns `mfaSetupRequired: true` and a `mfaSetupToken`. Use `beginMfaSetup` and `completeMfaSetup` to finish setup and sign in. Use a dedicated integration account without two-step verification only if your security policy allows it, and see [Authentication controls](/legal-compliance/hipaa/authentication-controls).
- Automatic idle logoff is off by default by design.

For a server integration, create a dedicated staff account with a role that has only the permissions the integration needs. Do not share a person's login.

## Tenancy: organization and clinic scope

Every signed-in request carries an identity made of four values taken from the verified token: the staff member, the organization, the clinic and the sign-in session. The server uses them to scope every read and write.

- You never pass an organization ID to select a tenant. A caller can only reach data in their own organization.
- Clinical records (patients, sessions, appointments, billing) belong to a clinic and are scoped to the clinic of the caller. Some list queries accept a `clinicId` filter so an administrator can look at another clinic in the same organization.
- Subscription and plan operations always act on the caller's own organization.
- A request that reaches across organizations is refused. Related error codes are `ORG_SCOPE_VIOLATION` and `CROSS_ORG_ACCESS_DENIED`.
- A clinic can run in restricted visibility, in which staff see only the records assigned to them, and ClinicAdmins see all. See [Enable restricted visibility](/guides/staff-access/enable-restricted-visibility).
- The organization chooses a lead assignment mode that controls how new leads are routed. See [Configure lead assignment mode](/guides/leads/configure-assignment-mode).

## Roles and permissions

Access is deny by default. Each operation names a module and an action, and the server allows the call only if one of the caller's roles grants that pair. When a staff member has several roles, their permissions are combined.

- **Modules in use:** `organization`, `clinics`, `staff`, `leads`, `patients`, `sessions`, `appointments`, `catalog`, `billing`, `subscription`.
- **Actions:** `view`, `create`, `edit`, `manage`, `delete`.
- A denied call returns `FORBIDDEN` with the message "Insufficient permissions", and the attempt is written to the audit log.

Every organization starts with these roles:

| Role | Type | What it covers |
|---|---|---|
| OrganizationAdmin | System role, cannot be edited or deleted | Organization settings, clinics, staff, leads and subscription. View access to sessions. No access to patients, appointments, billing or catalog unless the person also holds ClinicAdmin. |
| ClinicAdmin | System role, cannot be deleted | The clinical and operational modules of one clinic, plus staff, clinic settings and leads. No subscription actions. |
| Doctor | Default role | Patients, sessions and view access to appointments and billing. |
| Receptionist | Default role | Patients (view, create), appointments, leads and billing. |
| Nurse | Default role | View patients. View, create and edit sessions. |
| Sales | Default role | Leads. View patients. |
| Marketing | Default role | View leads. |
| Frontdesk | Default role | Patients (view, create), appointments (no delete), leads (view, create) and billing. |

The person who registers an organization receives both OrganizationAdmin and ClinicAdmin. Other roles can be adjusted or created by administrators. See [Manage roles and permissions](/guides/staff-access/manage-roles-permissions).

A few operations check the administrator role itself rather than a module permission. Patient data exports and erasures are one example. They are limited to OrganizationAdmin and ClinicAdmin.

The `me` query returns the signed-in staff member with their roles and `effectivePermissions`, so a client can tell in advance what is allowed.

## Errors

GraphQL errors come back in the standard `errors` array. Hairscope adds a stable machine-readable code in `extensions`.

```json
{
  "errors": [
    {
      "message": "Your plan allows up to 1 clinic. Upgrade your plan to add more.",
      "extensions": {
        "code": "PLAN_LIMIT_EXCEEDED",
        "traceId": "0b1e5c1a-6f0c-4c1c-9a6e-3f1f2d0c9a11",
        "metadata": { "reason": "MAX_CLINICS_EXCEEDED", "maxClinics": 1 }
      }
    }
  ],
  "data": null
}
```

| Field | Meaning |
|---|---|
| `message` | Readable text that is safe to show to a user. |
| `extensions.code` | The stable code. Branch on this, not on the message. |
| `extensions.traceId` | A unique ID for the failure. Quote it when you contact support. |
| `extensions.field` | The input field at fault, present on validation errors. |
| `extensions.metadata` | Extra detail for some codes, such as the plan limit that was hit. |

Do not rely on the HTTP status code. Read the `errors` array of the response body. Unexpected server problems return the code `INTERNAL_ERROR` with the message "Internal server error". No stack traces or internal details are sent.

### Error codes

| Group | Codes |
|---|---|
| Authentication and authorization | `UNAUTHENTICATED`, `UNAUTHORIZED`, `FORBIDDEN`, `INVALID_CREDENTIALS`, `ACCOUNT_DEACTIVATED`, `ACCOUNT_NOT_ACTIVATED`, `SESSION_REVOKED`, `ORG_SCOPE_VIOLATION`, `CROSS_ORG_ACCESS_DENIED`, `PLAN_LIMIT_EXCEEDED` |
| Invites and registration | `INVITE_NOT_FOUND`, `INVITE_EXPIRED`, `INVITE_ALREADY_USED`, `INVITE_REVOKED`, `INVITE_CANCELLED`, `EMAIL_ALREADY_EXISTS`, `EMAIL_ALREADY_INVITED`, `RESET_TOKEN_EXPIRED`, `REFERRAL_CODE_INVALID` |
| Validation | `VALIDATION_ERROR`, `INVALID_TIMEZONE`, `INVALID_DATE_FORMAT`, `FILE_TOO_LARGE`, `INVALID_FILE_TYPE`, `SIGNATURE_REQUIRED` |
| Staff and organization | `LAST_CLINIC_ADMIN`, `LAST_ORG_ADMIN`, `LAST_ACTIVE_CLINIC`, `RECIPIENT_REQUIRED`, `RECIPIENT_INACTIVE`, `TRANSFER_FAILED`, `ROLE_NOT_EDITABLE`, `ROLE_NOT_DELETABLE`, `CROSS_ORG_TRANSFER_DENIED`, `TRANSFER_RECORDS_UNRESOLVED`, `CURRENCY_ENFORCEMENT_VIOLATION`, `VISIBILITY_MODE_ENFORCEMENT_VIOLATION` |
| Patients | `PATIENT_NOT_FOUND`, `PATIENT_ERASED`, `DUPLICATE_PATIENT_EMAIL`, `DUPLICATE_PATIENT_PHONE`, `PATIENT_DELETE_NOT_ALLOWED` |
| Sessions and AI | `ACTIVE_SESSION_EXISTS`, `SESSION_NOT_DRAFT`, `SESSION_NOT_DELETABLE`, `SESSION_LOCKED`, `ANTERIOR_IMAGE_REQUIRED`, `MAX_TRICHOSCOPY_IMAGES`, `NO_GLOBAL_IMAGES`, `AI_API_FAILED`, `GEMINI_NOT_CONFIGURED`, `GEMINI_ANALYSIS_FAILED`, `ROOT_DETECTION_FAILED`, `STRAND_DETECTION_FAILED` |
| Appointments | `APPOINTMENT_NOT_FOUND`, `APPOINTMENT_DOUBLE_BOOKED`, `SLOT_NOT_AVAILABLE`, `SLOT_OUTSIDE_WORKING_HOURS`, `INVALID_APPOINTMENT_STATUS_TRANSITION`, `APPOINTMENT_NOT_CANCELLABLE`, `SERVICE_NO_QUALIFIED_STAFF`, `CLINIC_TIMEZONE_NOT_SET`, `INVALID_SLOT_TOKEN`, `STAFF_UNAVAILABLE` |
| Leads | `LEAD_NOT_FOUND`, `INVALID_LEAD_STATUS_TRANSITION`, `LEAD_ALREADY_CONVERTED`, `LEAD_NOTE_NOT_FOUND`, `INVALID_LEAD_TOKEN`, `LEAD_ALREADY_EXISTS` |
| System | `INTERNAL_ERROR`, `SERVICE_UNAVAILABLE`, `NOT_FOUND`, `RATE_LIMITED`, `RATE_LIMIT_EXCEEDED`, `CONFIRMATION_REQUIRED`, `CONSENT_REQUIRED`, `INVALID_STATE`, `CONFLICT` |

`PLAN_LIMIT_EXCEEDED` is the code to expect when an organization has no active plan, has used its AI analysis quota, or tries to add more clinics than its plan allows. The `metadata.reason` value says which. See [Pricing](/pricing) for what each plan includes.

## Rate limits

Requests are limited per client to 20 per second and 1,000 per minute. Back off and retry later when you are limited. Failed sign-ins have their own lockout, described above.

## Pagination

List queries do not share one pagination style. Check the arguments of each query.

| Query | Style | Arguments | Result fields |
|---|---|---|---|
| `getLeads` | Offset | `filter.limit` (default 50), `filter.offset` (default 0) | `items`, `totalCount`, `limit`, `offset`, `hasMore` |
| `patients` | Page number, or cursor | `page` and `limit` (default 1 and 7), or `first` and `after` | `items`, `totalCount`, `page`, `totalPages` |
| `subscriptionHistory` | Page number | `page` (default 1), `pageSize` (default 20) | `items`, `total` |
| `patientDataRequests` | Page number | `page` (default 1), `limit` (default 25) | `items`, `totalCount`, `page`, `totalPages` |

For `patients`, offset mode is used when you pass `page` or `limit`, or no cursor arguments. Cursor mode is used when you pass only `first` or `after`.

To read everything, loop until `hasMore` is false, or until `page` reaches `totalPages`.

## Idempotency and retries

The API does not accept an idempotency key header. A mutation that you send twice may run twice, so check the state before you retry a request whose outcome you did not see.

- Queries are safe to repeat.
- Analysis usage is counted once per image or session even if the work is retried, so a retry does not charge for the same analysis twice.
- Appointment booking refuses a slot that has already been taken with `SLOT_NOT_AVAILABLE` or `APPOINTMENT_DOUBLE_BOOKED`.
- Creating a patient with an email or phone that already exists is refused with `DUPLICATE_PATIENT_EMAIL` or `DUPLICATE_PATIENT_PHONE`.

## Asynchronous work and exports

Some work runs in the background. The mutation returns quickly and you check on the result later.

**AI analysis.** When a clinician saves a session, the images are queued for analysis. The session moves from DRAFT to SAVED, then to COMPLETED when analysis finishes, and the clinical report is generated. A failed image can be submitted again. See [Review AI analysis results](/guides/sessions/review-ai-results).

**Patient data exports.** An export of everything held about one patient runs as a request with a status you can poll:

1. `requestPatientExport` starts the export and returns a request.
2. `patientDataRequests` lists requests. The `status` moves through QUEUED, PREPARING and READY, or ends as FAILED or EXPIRED. `progressDone` and `progressTotal` show progress.
3. When the status is READY, `exportDownloadLink` returns a download link that works for 10 minutes. Ask again for a fresh link.
4. The finished file is kept for 48 hours, then deleted.

Only OrganizationAdmin and ClinicAdmin can use these operations, and every request and download is written to the audit log. See [Export patient data](/guides/data-management/export-patient-data).

Spreadsheet exports of invoices and a full organization export are planned and are not available yet. See [Export invoices](/guides/data-management/export-invoices) and [Full organization export](/guides/data-management/full-organization-export).

## More examples

### Who am I

```graphql
query {
  me {
    id
    email
    firstName
    lastName
    organizationId
    clinicId
    status
    roles { id name }
    effectivePermissions { module actions }
  }
}
```

### List new leads

Needs the `leads` view permission. Lead status values are NEW, CONTACTED, QUALIFIED, CONVERTED and LOST.

```graphql
query Leads($filter: LeadsFilterInput) {
  getLeads(filter: $filter) {
    items { id firstName lastName email phoneNumber status source priority createdAt }
    totalCount
    limit
    offset
    hasMore
  }
}
```

```json
{ "filter": { "status": "NEW", "limit": 50, "offset": 0 } }
```

### Search patients

Needs the `patients` view permission. Each read of patient data is recorded in the audit log.

```graphql
query Patients($page: Int, $limit: Int, $filter: PatientFilterInput) {
  patients(page: $page, limit: $limit, filter: $filter) {
    items { id firstName lastName email phone }
    totalCount
    page
    totalPages
  }
}
```

```json
{ "page": 1, "limit": 20, "filter": { "search": "garcia" } }
```

### Export one patient's data

```graphql
mutation StartExport($patientId: String!, $reference: String) {
  requestPatientExport(patientId: $patientId, reference: $reference) {
    id
    status
    progressDone
    progressTotal
  }
}

query ExportStatus($patientId: String) {
  patientDataRequests(patientId: $patientId, type: "EXPORT") {
    items { id status progressDone progressTotal expiresAt failureReason }
  }
}

mutation ExportLink($requestId: String!) {
  exportDownloadLink(requestId: $requestId)
}
```

### Allow another website domain

Needs the `organization` edit permission. The domain is stored as a bare host. See [Web components](/developer/web-components).

```graphql
mutation AddDomain($domain: String!) {
  addWhitelistedDomain(domain: $domain) {
    id
    name
    website
    whitelistedDomains
  }
}
```

### Read plan usage

Needs the `organization` edit permission and always reads the caller's own organization.

```graphql
query {
  subscriptionUsage {
    subscriptions { productKey planDisplayName status currentPeriodEnd }
    meters { featureKey clinicRef balance }
  }
}
```

## Related pages

- [Web components](/developer/web-components)
- [Webhooks](/developer/webhooks)
- [Pricing](/pricing)
- [Trust Center](/trust)
- [Frequently asked questions](/faq)
