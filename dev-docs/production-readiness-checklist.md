# Hairscope Clinic Platform — Production Readiness Checklist

> Status: Draft · First written September 2026 · **Updated 3 December 2026**
> (code as of the merge of the leads and appointments PRs into `dev`, 2 Dec 2026,
> plus the GDPR / HIPAA work on the unmerged branch `feature/gdpr-hipaa-compliance`
> in `hairscope-backend` and `hairscope-clinic-web`. Items marked **(branch)**
> exist only there until it is merged and deployed).
> Source: `project_overview.md`, `.kiro/specs/hairscope-clinic-platform/requirements/modules/`,
> and a direct code audit of `hairscope-backend`, `hairscope-clinic-web`,
> `hairscope-admin` and `hairscope-selfie` (which holds both web components).

This checklist tracks what's required before opening the platform to public
production traffic, module by module. Each item's status reflects **actual
code**, not the requirements spec alone and not the `progressive.md` steering
notes, which are stale.

Legend: ✅ Done · ⚠️ Partial / needs work / not re-verified · ❌ Not started

What changed since the September version, in one line each:

- Leads (7), Appointments (8) and clinic Billing (9) are now built, backend and frontend.
- The selfie widget's lead capture has a backend to land on (13), and the appointment booking widget exists inside `hairscope-selfie` (14). The earlier "absent everywhere" claim was wrong.
- Digital signatures on treatment plans and prescriptions are built (6).
- **Audit and compliance (3) is built on a branch (not merged):** a readable audit
  trail with patient-data reads logged, full patient erasure and export,
  consent capture, encryption of patient data at rest, sign-in lockout and
  access checks. It still needs a key setup, a data migration and the
  non-code items (agreements, policies) before it counts as launched.
- Notification, Reminder and Communication Policy (10–12) are still **not on `dev`**. A first implementation sits on the unmerged branch `feature/notifications-and-reminders`.
- New: staff calendar sync with Google and Outlook (16), and a deployment and environment section (17).

---

## 1. Identity & Access (IAM)

- [x] ✅ Invite flow (single-use link, TTL, invitee sets password)
- [x] ✅ Self-registration (org + clinic + staff creation)
- [x] ✅ Role & permission management, permission matrix UI
- [x] ✅ Staff lifecycle (`PENDING_REGISTRATION → ACTIVE ↔ INACTIVE`)
- [x] ✅ Multi-device JWT, deactivation invalidates tokens
- [x] ✅ Password reset (forgot-password flow)
- [x] ✅ Accept-invite sets session cookies with the same scope as login (fix shipped on `staging`/`main`, now merged into local `dev`)

**Status: Production-ready.** Backend (`hairscope-backend/packages/api/src/modules/iam/`)
and frontend both complete and wired end-to-end.

---

## 2. Organization Management

- [x] ✅ Org & clinic profile (name, address, timezone, currency, language,
      working hours, logo, T&Cs)
- [x] ✅ Currency enforcement policy (org-level)
- [x] ✅ Clinic closures, staff availability configuration
- [x] ✅ Report template configuration
- [x] ✅ Org setting: what staff calendar events show about the client
      (`calendarEventDetail`: `GENERIC` or `INCLUDE_CLIENT_NAME`), see section 16
- [ ] ⚠️ Record Visibility Mode (`CLINIC_ONLY` / `ORGANIZATION_WIDE`) — there is
      a visibility interceptor, but enforcement across every module was not
      independently confirmed; verify before launch if any clinic uses the
      restricted mode
- [ ] ❌ **Record reassignment on staff deactivation — verified NOT enforced.**
      `StaffService.deactivateStaff` calls an `UnresolvedRecordsChecker`, but it
      is injected as `@Optional()` and **no implementation is registered
      anywhere**, so the check never runs. Deactivating a staff member who
      still has assigned patients, leads or **future appointments** is not
      blocked and nothing is reassigned. Future appointments keep the
      deactivated person as assignee, and their calendar events stay (see 16).

**Status: Mostly production-ready.** The record-reassignment gap is a hard
requirement (GI invariants) for any clinic that deactivates staff who own records.

---

## 3. Audit & Compliance — ⚠️ Built on a branch, not merged

Built on `feature/gdpr-hipaa-compliance` (backend and clinic web, all
committed, **not pushed or merged**). Controls, rollout steps and open items
are written up in `hairscope-backend/COMPLIANCE.md`.

**Built (branch):**

- [x] ✅ **Audit trail is readable.** Settings → Compliance → Audit log (the old
      mock page is replaced) with filters by action, record type, record id and dates.
      Organization admins see the whole organization, clinic admins their own
      clinic, nobody else. Viewing the log is itself logged.
- [x] ✅ **Reads of patient data are logged**, not only changes: patient and
      patient list, documents, sessions, images, analysis, reports. Entries
      cannot be edited or deleted through the app, and patient details are
      stripped from them.
- [x] ✅ **Erasure reaches everything.** Sessions, images, analysis, reports,
      documents, treatment plans and the stored files are deleted; the patient
      and linked leads are blanked; appointment notes cleared; calendar events
      refreshed; invoices, receipts and refunds are kept as financial records
      with their PDFs removed. Admins only, typed-name confirmation.
- [x] ✅ **Data export** (access / portability): built in the background as a
      zip (patient.json, every session with images, analysis images and report
      PDFs, documents, billing PDFs). The requester gets an email when it is
      ready; it stays 48 hours; every request and download is logged with the
      IP. Admins only, from the patient's Compliance tab; history under
      Settings → Compliance → Data requests.
- [x] ✅ **Erased patients are hidden** from the patient list, search and
      links; new sessions, appointments, documents and edits are refused;
      appointments and invoices show "Erased patient".
- [x] ✅ **Audit entries carry the IP** for every action (a bug dropped it for
      service-written entries), and denied attempts are logged.
- [x] ✅ **Consent recorded**: required checkbox when adding a patient and when
      converting a lead into a new patient; stored with who, when and the
      wording version.
- [x] ✅ **Encryption at rest** of names, email, phone, date of birth, clinical
      notes, questionnaire answers, appointment notes, treatment snapshots,
      lead notes, form answers and webhook payloads. Search still works
      (start of a word, any 3+ digit run of a phone number).
- [x] ✅ **Sign-in protection**: 5 failed attempts lock an email for 15 minutes.
- [x] ✅ **Access check on sessions**: reading or changing a session, image or
      analysis by id now verifies it belongs to the caller's organization
      (before, several reads accepted any id).
- [x] ✅ Patient file links last one hour; security headers on API responses;
      email addresses masked in server logs.

**Still to do before this counts as launched:**

- [ ] ❌ **Merge and deploy the branch** to dev, then staging, then production.
- [ ] ❌ **Run the encryption migration** on each database (back up first, dry
      run, then apply; steps in `COMPLIANCE.md`). Keys are generated and set
      as GitHub secrets for development, staging and production; **keep a
      copy of each key in a secret manager**, a lost key means unreadable data.
      Dev and staging share one database and therefore one key.
- [ ] ⚠️ Erasure was tested on a throwaway patient; deleting real stored files,
      and an organization admin erasing in another clinic, were not exercised.
- [ ] ⚠️ **Automatic logoff is off by default.** HIPAA lists it as addressable;
      record your decision in the risk analysis (or turn it on with
      `SESSION_IDLE_TIMEOUT_MINUTES` and `NEXT_PUBLIC_IDLE_TIMEOUT_MINUTES`).
- [ ] ❌ **No multi-factor sign-in.** Not required by HIPAA today (the proposed
      2025 rule would require it; not final as of late 2026, target mid-2027).
- [ ] ⚠️ Clinics in one organization share patient records by design. If a
      clinic must be hidden from its siblings, that needs a separate rule
      (see module 2, record visibility).
- [ ] ⚠️ No key rotation tooling; backend lint is not set up (the repo's lint
      script has no dependencies installed).
- [ ] ❌ **Outside the code:** signed business associate agreements (MongoDB
      Atlas, Google Cloud, email provider, any AI vendor that receives patient
      images), a privacy notice for the consent text, a breach response
      procedure, retention and access-review policies, staff training, and
      encrypted, retention-covered backups.

**Status: Built, not yet launched.** The code blocker is closed on the
branch; what remains is deployment, the migration, and the non-code items.
The platform is explicitly GDPR + HIPAA scoped (`project_overview.md`, System
Principle #2), and the non-code items are as much a launch gate as the code.

---

## 4. Patients

- [x] ✅ Patient CRUD, per-clinic uniqueness, search
- [x] ✅ Medical documents upload
- [x] ✅ Linked leads card on the patient page; a lead can be linked to an
      existing patient on conversion
- [x] ✅ GDPR export and erase live in the patient's Compliance tab (last tab),
      admins only (on a branch, see module 3)
- [x] ✅ Consent checkbox on the add-patient form (branch, see module 3)
- [ ] ⚠️ Treatment progress graph (`hairCount`/`thickness`/`coverage` across
      completed sessions) — not re-verified; a session comparison module
      exists. Spot-check before launch.

**Status: Production-ready once module 3's branch is deployed and migrated.**

---

## 5. Sessions (Trichoscopy / Hair Analysis)

- [x] ✅ Session lifecycle (`DRAFT → SAVED → COMPLETED`), one draft per type,
      subscription/quota check when a session is created
- [x] ✅ Global + trichoscopy image capture, AI analysis pipeline
- [x] ✅ Annotation editor (follicle/strand tools)
- [x] ✅ Questionnaire + stress test, auto-calculated root cause
- [x] ✅ Clinical PDF report generation
- [x] ✅ Staff hairfall-stage override, with a clinician's value protected
      from later AI reruns (`hairlossSource: HUMAN`)
- [x] ✅ **Started from an appointment.** "Start session" on a patient's
      appointment creates the draft through the normal creation path (plan
      check, one-draft rule, audit) and opens capture. Draft sessions never
      open the view page; they go to the global or trichoscopy capture step.
- [x] ✅ A session reaching COMPLETED completes its appointment; deleting a
      draft unlinks the appointment and sets it back to Confirmed
- [ ] ⚠️ **What marks a session completed is still undecided.** Today a
      session becomes COMPLETED only when every image's AI analysis
      succeeded, or through Live View's explicit complete call. A session
      done without AI analysis never completes, so its appointment stays
      "In progress" with no manual way out. Decide the completion rule first,
      then the appointment follows automatically.
- [ ] ⚠️ `volumeRetained` and `hairScore` — **verified still unbuilt**: the
      analysis service writes `volumeRetained: null` in all paths and the
      report passes `hairScore: null`. No formula exists yet.
- [ ] ⚠️ Density-zone rollups at session level and `analysisOverrides[]` for
      other overridable fields — not re-verified; earlier notes said deferred.

**Status: Core clinical workflow is production-ready.** The completion rule
and the two null metrics are the open items.

---

## 6. Catalog

- [x] ✅ Unified catalog (services/medications/cosmetics/supplements)
- [x] ✅ Treatment plan generation
- [x] ✅ **Digital signature — built.** Staff upload a signature image on
      their profile; treatment plans and prescriptions can be signed and
      re-signed (versioned documents, signed PDF output, "upload a signature
      first" error when missing).
- [ ] ⚠️ Treatment kits (bundled pricing) — not re-verified
- [ ] ⚠️ Session recommendations (routine customization) — not re-verified

**Status: Production-ready**, apart from the two unverified items.

---

## 7. Leads

- [x] ✅ Backend `LeadsModule`: lifecycle (new → contacted → qualified →
      converted / lost), notes and activity timeline, date of birth, priority
      and tags, permission gating
- [x] ✅ Public capture from the selfie widget (`captureLead`,
      `captureLeadMetadata`, `captureLeadAdditionalData`,
      `captureLeadSelfieReport`, `captureLeadImage`), token-checked
- [x] ✅ Lead → Patient conversion: creates or links a patient, **moves the
      lead's appointments to the patient**, needs permission to create patients
- [x] ✅ Frontend: kanban and list, lead detail, create, notes, mark lost,
      convert popup; unit and e2e specs exist
      (`test/e2e/leads-appointments-lifecycle.e2e-spec.ts`)
- [ ] ⚠️ Assignment: the org setting `MANUAL` / `ROUND_ROBIN` exists; the
      round-robin distribution itself was not verified
- [x] ✅ Lead erasure is part of patient erasure on the branch (blanks the
      lead, deletes its timeline and files); a lead with no patient has no
      erase action yet
- [x] ✅ Converting a lead into a new patient asks for consent (branch)
- [ ] ⚠️ Lead events do not notify anyone until module 10 ships

**Status: Built.** Needs manual end-to-end testing and the items above.

---

## 8. Appointments

- [x] ✅ Booking by staff, slots from **clinic hours in the clinic timezone**,
      staff shifts, clinic closures, buffer and slot interval, walk-ins
- [x] ✅ No double booking: bookings and reschedules are serialized per staff
      member inside a transaction
- [x] ✅ Status flow: Scheduled → Confirmed → In progress → Completed, plus
      Cancelled and No show (a no-show can still be rescheduled)
- [x] ✅ Staff availability check on assignment: hard block for staff, warning
      with override for clinic admins
- [x] ✅ Calendar view (day, week, month), booking modal, appointment popup,
      settings page
- [x] ✅ Start session / Add patient (leads) / Open session as the main step
- [ ] ⚠️ **Several appointment settings are stored but not enforced** (verified
      by reading the slot generator and booking code): `minNoticeHours`,
      `maxAdvanceDays` and `cancellationCutoffHours` do nothing, and slots in
      the past are not filtered out. Staff can book the past and the far
      future, and cancel at any time.
- [ ] ⚠️ Virtual appointments are switched off (`VIRTUAL_APPOINTMENTS_READY =
      false`); deferred to the virtual consultations work
- [ ] ⚠️ Cancelling an **in-progress** appointment leaves its linked draft
      session behind
- [ ] ⚠️ Public (widget) bookings pick a staff member automatically and do not
      check that person's calendar until the booking is submitted

**Status: Built for staff use.** Fix the unenforced settings before launch;
the public booking path is covered by module 14.

---

## 9. Billing (clinic invoicing)

- [x] ✅ Backend billing module: invoices and line items (including manual
      items), numbering sequences, readiness checks, draft invoice
      auto-generation (triggered when a treatment plan is signed), payments
      recorded in a ledger, refunds, receipts, invoice / receipt / refund PDFs
- [x] ✅ Frontend: clinic invoice list (`/billing`, wired to the backend),
      per-session billing page, record payment, refund and receipt panels
- [x] ✅ Scope as designed: tracks amounts only, no payment gateway inside the
      clinic platform
- [ ] ⚠️ Not verified end-to-end in this pass. Run the invoice lifecycle by hand
      (generate, edit, finalize, pay, refund, PDFs) before launch.
- [ ] ⚠️ Generation is triggered by signing the treatment plan, not by session
      completion as the original spec said; confirm this is the intended rule

Do not confuse this with `hairscope-admin`'s subscription billing (module 15),
which is clinics paying Hairscope.

**Status: Built, needs end-to-end testing.**

---

## 10. Notification Service — ⚠️ Built on a branch, not merged

- [ ] ❌ On `dev`, `packages/worker-notification` is still an empty shell
      (a `main.ts` and a module file)
- [ ] ⚠️ `origin/feature/notifications-and-reminders` holds a first
      implementation (notifications module with processors, delivery records,
      dead letters and in-app notifications). It was branched **before** the
      leads, appointments and billing work, and has not been merged,
      reviewed or tested against current `dev`.
- [ ] ❌ Not wired to any domain event yet (appointment confirmed, lead
      captured, invoice issued)

**Status: Not production-ready.** Merging that branch is a project of its
own: bring it up to date with `dev`, review it, then connect the events.

---

## 11. Reminder Service — ⚠️ Built on a branch, not merged

- [ ] ❌ `packages/worker-reminder` on `dev` is an empty shell
- [ ] ⚠️ A reminders module (schedules, service) exists on the same unmerged
      branch as module 10

**Status: Not production-ready.** Appointment reminders depend on this.

---

## 12. Communication Policy — ⚠️ Built on a branch, not merged

- [ ] ⚠️ The unmerged branch contains a communication-policy module
      (templates, channel preferences, quiet hours, unsubscribe preferences,
      reminder rules, rate limiter, seeds, internal event endpoint)
- [ ] ❌ Nothing of it is on `dev`

**Status: Not production-ready.** Merge with modules 10 and 11.

---

## 13. Selfie Analysis Web Component

- [x] ✅ Implemented in its own repo, `hairscope-selfie` (Stencil)
- [x] ✅ Admin-side capture endpoint exists (`hairscope-admin/src/selfie/`)
- [x] ✅ The clinic backend now has a Leads module with public capture
      mutations, so captured selfie leads have somewhere to land (the
      September dead end is gone)
- [ ] ⚠️ The widget's calls against the **current** backend schema were not
      re-verified. The widget calls `captureLead(input, token)`; check the
      shapes match before relying on it. To be done with the selfie-analysis
      update.

**Status: Widget built; contract with the new backend needs a check.**

---

## 14. Appointment Booking Web Component

- [x] ✅ **It exists.** It is the `appointment-flow` component inside
      `hairscope-selfie`, opened from the selfie widget. (The September
      checklist said "absent everywhere"; that search missed it.)
- [ ] ❌ **It does not match the backend today** (verified by comparing the
      calls): the widget asks for `getSlotsByToken(monthIndex, year, token)`
      and sends `captureAppointment(input, token)`, while the backend expects
      `getSlotsByToken(publicToken, date, serviceId, doctorId)` and
      `captureAppointment(input)` with a signed slot token. Public booking
      will fail until one side is changed.
- [ ] ⚠️ Public booking needs the same rules as staff booking once aligned
      (see the unenforced settings in module 8)

**Status: Blocked on alignment.** Planned together with the selfie-analysis work.

---

## 15. Subscription / Billing for Clinics (`hairscope-admin`)

- [x] ✅ Plans, trials, entitlements, usage meters
- [x] ✅ Payment gateway adapters, Razorpay and Stripe, real and tested
- [x] ✅ Webhook ingestion (gateway events, controller + service + tests)
- [x] ✅ Referral/partner system (self-service auth, analytics, admin and
      public controllers)
- [x] ✅ Subscriber/partner portal frontend (dashboard, checkout, plans,
      partner pages)
- [x] ✅ Cross-service runtime wiring to `hairscope-backend` is live
      (`SubscriptionClientService`: `attach` / `check` / `track` / `cancel` /
      `sync-quantity` against `ADMIN_API_URL` with `X-Service-Token`)
- [x] ✅ Registration-time referral attribution (fan-out of one `PENDING`
      referral per eligible product, subscriber provisioned at registration)
- [x] ✅ Shipped on `staging`/`main` since September (taken from the commit
      history, not re-tested here): a default trial for every newly registered
      organization, a no-card trial flag with pending per-clinic allocations,
      cancelling `PAST_DUE` / `HALTED` subscriptions, a rollover percentage fix
- [ ] ⚠️ **Purchase-time activation is still the old path** (re-verified):
      `attach` still calls `createAttribution` directly; the `linkSubscription`
      endpoint exists on the referrals controller but nothing in the
      entitlements flow calls it, and the `PENDING → ACTIVE` flip and
      sibling-row disabling are not done. Referral commissions will not
      reflect an organization that registered with a code and later bought.
- [ ] ⚠️ No "add a code later" entry point (only the registration-time one)

**Status: The most mature module outside the clinic backend.** The two open
items are contained follow-ups.

---

## 16. Staff Calendar Sync (Google / Outlook) — new

- [x] ✅ Each staff member connects their own calendar from the **Sync
      Calendar** card on their profile page (one connection per person)
- [x] ✅ Appointments assigned to a staff member are added to their calendar
      one way (create, move, reassign, cancel). Failed pushes are saved and
      retried automatically; a revoked connection shows "Reconnect needed".
- [x] ✅ When a staff member is selected, their calendar's busy times hide
      those slots and are checked again at booking and assignment
- [x] ✅ Tokens are stored encrypted; event detail is generic by default, with
      an organization setting to include the client's name
- [x] ✅ Deployment wiring done: GitHub Environment secrets set for
      development, staging and production, and `deploy.yml` passes them (PR #30)
- [ ] ❌ **Google OAuth app is in "Testing" mode.** Only listed test users can
      connect, and Google expires their connection after 7 days. Before real
      clinics connect: complete the consent screen Branding page (logo,
      privacy policy, authorized domain) and pass Google's verification for the
      calendar permissions (days to weeks; start early).
- [ ] ❌ **Outlook is not set up.** No Microsoft (Azure) app is registered, so
      the Outlook button is disabled everywhere. Needs an app registration,
      the three redirect URIs, and `MICROSOFT_CALENDAR_CLIENT_ID/SECRET`
      in each GitHub Environment.
- [ ] ⚠️ Each environment has its own `CALENDAR_TOKEN_ENCRYPTION_KEY`. Production
      refuses to use calendar sync without it, and losing it forces every
      staff member to reconnect. Keep a secure copy.
- [ ] ⚠️ The same Google client is shared by all environments (one set of
      credentials, four redirect URIs). Consider a separate production client.
- [ ] ⚠️ The Tauri desktop app cannot start the connection (staff connect from
      a browser; sync then works everywhere). In-app connect needs a desktop
      OAuth client and loopback redirect.
- [ ] ⚠️ Event titles can contain a client's name when that org setting is on.
      That is personal health information on a third-party service; decide
      whether it needs a note in the privacy policy or data-processing terms.
- [ ] ⚠️ A deactivated staff member's future appointments and calendar events
      stay in place (see module 2)
- [x] ✅ Erasing a patient refreshes the calendar events of their appointments
      (branch), so a client name shown there is replaced

**Status: Works for testers; blocked for real clinics by Google verification,
and Outlook needs its app.**

---

## 17. Deployment & Environments — new

- [x] ✅ CI runs typecheck and build (backend) and lint and typecheck
      (clinic web) on every PR. The backend's deploy workflow has jobs for
      `dev`, `staging` and `main`, each tied to a GitHub Environment (the
      clinic web and admin pipelines were not reviewed in this pass).
- [ ] ⚠️ **Every new environment variable must be added in two places**: the
      `deploy.yml` env block and the GitHub Environment secrets. The deploy
      rewrites the VM `.env` from a fixed list, so a variable that is only in
      `.env.example` never reaches a server. (This was missed once for the
      calendar variables and fixed in PR #30.) Check this on every PR that
      touches config.
- [ ] ❌ **Merging the compliance branch needs the encryption key first.**
      `FIELD_ENCRYPTION_KEY` is already a GitHub secret in all three
      environments and `deploy.yml` passes it, but a server in production mode
      **refuses to start without it**. Local, dev, devserver and staging share
      the database `hairscope-dev`, so they must keep the same key and be
      deployed together; encrypt (migrate) only after dev and staging run the
      new code, or they will show scrambled names.
- [ ] ⚠️ `dev` was missing the hotfixes shipped on `staging`/`main` (release
      branches `release/staging-*`) in each repo. On 2 Dec 2026 `main` was
      merged into the **local** `dev` of clinic web and the backend, but not
      pushed, and `hairscope-admin` was not touched. Push or PR those
      merges so the environments stop drifting.
- [ ] ⚠️ Stale branches and one unmerged feature branch
      (`feature/notifications-and-reminders`) should be cleaned up or
      scheduled, so "what is in production" is easy to answer
- [ ] ⚠️ Production smoke test list not written yet (login, invite, booking,
      session capture, report, invoice, subscription checkout, calendar connect)

**Status: Works, with process gaps worth closing before launch.**

---

## 18. Dashboard — ⚠️ Built on a branch, not merged

Built on `feature/dashboard-stats` (backend `dashboardStats` query, clinic web
dashboard page). Numbers are computed from the records on each load, with no
counter collection. Month navigator (clinic time zone), per-card permissions
(a card shows "–" when the user cannot view that module), revenue in the
clinic currency.

- [x] ✅ **Leads:** new leads, converted to patients, action pending (still
      NEW), average response time (lead creation to first logged call,
      message, meeting or note on the timeline).
- [x] ✅ **Appointments:** booked in the month (cancelled included), how many of
      those completed, rescheduled and cancelled by the month the change
      happened.
- [x] ✅ **Patients:** new patients (Live View test patient excluded), sessions
      completed, trichoscopy analyses completed, patients with a cancelled or
      no-show appointment.
- [x] ✅ **Revenue:** payments received minus refunds issued; product and
      service sales from lines of invoices fully paid in the month.
- [ ] ⚠️ **Time Saved:** only "Longest session" is real (completed minus
      created). The saved-time estimate is still to be defined, so it shows 0.
- [ ] ⏸ **API Usage:** shows 0, usage is not metered yet.
- [ ] ⚠️ Organization-admin view across all clinics is not built (the
      dashboard is per clinic).
- [ ] ⚠️ "Longest session" is created-to-completed, so a draft left open for
      days inflates it.

---

## Summary

| # | Module | Backend | Frontend | Blocking? |
|---|--------|---------|----------|-----------|
| 1 | IAM | ✅ | ✅ | No |
| 2 | Organization | ✅ / ❌ record reassignment | ✅ | Maybe, if clinics deactivate staff who own records |
| 3 | Audit & Compliance | ⚠️ built on branch (audit, erasure, consent, encryption) | ⚠️ built on branch | **Yes: merge, migrate, and the non-code items** |
| 4 | Patients | ✅ | ✅ | No (erasure depth is module 3) |
| 5 | Sessions | ✅ | ✅ | No; decide the completion rule |
| 6 | Catalog | ✅ (signature built) | ✅ | No |
| 7 | Leads | ✅ | ✅ | No; test end to end |
| 8 | Appointments | ✅ (⚠️ settings not enforced) | ✅ | Fix unenforced settings |
| 9 | Billing (clinic) | ✅ | ✅ | No; test end to end |
| 10 | Notification Service | ⚠️ branch only | N/A | Yes, if reminders or alerts are in scope |
| 11 | Reminder Service | ⚠️ branch only | N/A | Yes, if appointment reminders are in scope |
| 12 | Communication Policy | ⚠️ branch only | N/A | Yes, with 10 |
| 13 | Selfie widget | ✅ (own repo) | — | No; check contract |
| 14 | Appointment widget | ❌ contract mismatch | ⚠️ exists in selfie repo | Yes, if public booking is in scope |
| 15 | Subscription/Admin | ✅ (⚠️ referral activation) | ✅ | No |
| 16 | Calendar sync | ✅ | ✅ | Google verification and Outlook app before real clinics |
| 17 | Deployment & environments | — | — | Process gaps, not code |

### One unconditional blocker (regardless of launch scope)
1. **Module 3, Audit & Compliance.** The code now exists on
   `feature/gdpr-hipaa-compliance`. It is a blocker until it is merged,
   deployed with its key, and the data migrated, and until the non-code items
   (business associate agreements, privacy notice, breach procedure,
   retention and training policies) are in place.

### Scope-dependent blockers
- **Reminders and alerts** (modules 10, 11, 12): one implementation exists on
  a branch. If the launch needs appointment reminders or lead and invoice
  notifications, this is now a merge, review and wiring job, not a build from
  scratch.
- **Public booking** (module 14, plus the selfie widget in 13): needs the
  widget and backend contracts aligned.
- **Calendar sync** (module 16): Google verification takes calendar time, so
  start it as soon as the launch date is known; Outlook needs its app too.

If the first launch is deliberately narrower (staff-only booking, no
automated messages, no public widgets), only module 3 plus the "fix before
launch" items inside modules 2, 8 and 17 need to close.
**This scoping decision should be made explicitly before prioritizing.**

---

## Notes on sourcing

- This pass (December 2026) read the current code on local `dev`, which
  contains the merged leads and appointments PRs and the `main` hotfixes, and
  compared branches against `origin/dev` in all three repos.
- **Module 3 (3 Dec 2026)** reflects the compliance branch, tested against the
  running backend (consent, audit, erasure, role checks, lockout, headers,
  cross-organization blocking) and throwaway databases (encryption and its
  migration). The full backend unit suite passes (1,309 tests). It has not been
  run on dev or staging data.
- **Verified by reading code in the December pass:** unregistered
  `UnresolvedRecordsChecker`; digital
  signature flow; `volumeRetained` / `hairScore` still null; appointment
  settings not enforced; empty notification and reminder workers on `dev`;
  the notification branch's contents; widget versus backend call shapes;
  referral purchase-time path.
- **Taken from commit history, not re-tested:** the trial, no-card trial and
  cancel fixes in module 15.
- **Not re-verified** (marked ⚠️ above): record visibility enforcement,
  treatment progress graph, treatment kits, session recommendations,
  round-robin lead assignment, billing end to end, the selfie widget's
  `captureLead` shape.
- `progressive.md` steering files in the backend and clinic-web repos are
  still stale. Update or retire them so future sessions don't repeat the
  September mistakes (two items in the first version were wrong because of them).
- Manual test scripts for several of these areas live in
  `docs/pages/internal/testing/` on this branch.
