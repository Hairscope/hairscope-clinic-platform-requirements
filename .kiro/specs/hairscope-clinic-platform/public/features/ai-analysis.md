# AI-Powered Hair Analysis

> Capture scalp photos and trichoscopy images in a session, and get structured hair loss grading and measurable hair metrics that staff can review and correct.

## What it does

Hairscope analyses the images taken during a hair analysis session and turns them into numbers a clinician can use and track over time. There are two kinds of images, and each is analysed differently.

- **Global images** are photos of the whole scalp taken from set positions, such as anterior, posterior, left and right lateral, temporal, superior, top of the head and vertex. The AI uses them to grade the stage of hair loss and to estimate hair coverage.
- **Trichoscopy images** are close-up, magnified images taken with a trichoscope and placed on a head diagram. The AI finds individual hair roots (follicles) and individual hair strands in each image.

The AI returns structured values only. It does not write free-text findings and it does not diagnose diseases. Hairscope does not offer disease detection. The clinician stays responsible for the clinical conclusion.

## How it works

1. **Create a session.** Open a patient and start a hair analysis session. The session starts as a draft and is assigned to you.
2. **Capture images.** Add global photos and trichoscopy images. At least one anterior global photo is needed before the session can be saved. A session can hold up to 10 trichoscopy images.
3. **Save the session.** Saving locks the images and starts the analysis in the background. You do not need to stay on the screen. You are notified when it finishes.
4. **AI analysis runs.**
   - For global images, the AI returns a hair loss scale and stage, plus hair coverage and the share of high, medium and low density zones. Female patients are graded on the Ludwig scale. All other patients are graded on the Norwood scale.
   - For each trichoscopy image, the AI returns the position of every detected root and the two end points and thickness of every detected strand, and a scalp coverage percentage with a coverage mask.
5. **Review and correct.** Staff open the completed session, check the results and fix anything the AI got wrong (see Staff review and overrides below).
6. **Generate the report.** Staff generate a PDF report from the session data.

A session moves from draft to saved to completed. It becomes completed when every image has finished analysis successfully. If an image fails, the session stays saved and you can resubmit the failed image. Each image is retried automatically a few times before it is marked as failed.

## Who can use it

Access follows the permissions of each role. With the default roles:

- **Doctor** and **ClinicAdmin** can create sessions, capture images, save them, edit annotations and generate reports.
- **Nurse**, **Receptionist**, **Frontdesk** and **Sales** can open patient records and view results, but cannot start or edit a session.
- **OrganizationAdmin** and **Marketing** have no clinical access.

ClinicAdmins can change permissions per role, so your clinic may differ from these defaults. See [Manage roles and permissions](/guides/staff-access/manage-roles-permissions).

## Key capabilities

### Metrics from trichoscopy images

Hairscope does not store a fixed AI summary for trichoscopy. It stores the individual roots and strands, and calculates the metrics from them whenever they are needed. That is why edits by staff change the numbers straight away. The metrics include:

- Hair count per image and total hair count.
- Hair density per square centimetre.
- Average hair thickness in microns.
- A split into terminal hairs (thick, medium and thin) and vellus hairs, and the terminal to vellus ratio.
- Average inter-follicular distance.
- Scalp coverage percentage per image.

Measurements assume a standard image width unless the image has been calibrated with its real width and height in millimetres.

### Staff review and overrides

- **Edit roots and strands.** Staff can add a follicle, draw a strand, adjust a strand, or delete any root or strand, whether the AI or a person created it. Every point records whether it came from the AI or from a person. See [Edit trichoscopy annotations](/guides/sessions/edit-annotations).
- **Override the hair loss stage.** Staff can set the session's hair loss scale and stage by hand. A staff-set value is protected: re-running analysis or adding another photo does not overwrite it. The override is recorded in the audit log with the previous and new value.
- **Re-run one image.** A single global or trichoscopy image can be analysed again. Re-running a trichoscopy image replaces the AI results for that image and keeps the points staff added by hand.
- **Image adjustments.** Brightness and contrast are saved per image.

### Session grading

For each session, Hairscope shows one hair loss stage. It is the highest stage found across the completed global image analyses, unless staff have set it manually. The report and the session screen use the same value.

### Reports

The report is a PDF built from the session data. It includes patient and clinic details, the captured images, the analysis results, the questionnaire summary, the staff note, and any comparisons added to it.

- Reports can be generated in English, Spanish, Italian, Dutch, French, Russian, Arabic or German.
- Each report carries the clinic's branding.
- Generating a report is an action by staff. It is not regenerated automatically.
- Every generation creates a new numbered version of the PDF for that language. Earlier versions are kept in storage.
- When the underlying data changes, the report is flagged as outdated. This covers new or removed images, edited roots or strands, a changed note or questionnaire answer, a changed hair loss stage, a new comparison, and a change to the clinic's logo or contact details. Staff then regenerate it.
- If nothing has changed since the last version, regenerating does not create a new version.

See [Generate the clinical report](/guides/sessions/generate-clinical-report).

### Comparing sessions

Staff can compare two images of the same type from different sessions, for example the same scalp position before and after treatment. A comparison can be added to the report of the newer session. See [Compare two sessions](/guides/sessions/compare-sessions).

### Questionnaire

Each hair analysis session has a questionnaire. Hairscope calculates a likely root cause and a stress score from the answers by fixed rules, not by AI. The same answers always give the same result. Editing an answer after completion recalculates both and marks the report as outdated. See [Fill the session questionnaire](/guides/sessions/fill-questionnaire).

## Limits and notes

- **Support, not diagnosis.** Results are measurements and gradings to assist a clinician. There is no disease detection.
- **Analysis quota.** Analysis is metered per clinic under your subscription plan. One unit is used for each trichoscopy image that is analysed successfully, plus one flat unit for the session's global images as a group, however many photos there are. Failed images cost nothing. Re-running an image that already counted does not charge it again. Creating a session requires an active subscription or trial for the organization.
- **Trichoscopy images per session.** At most 10.
- **Images lock on save.** After a session is saved you cannot add or replace images.
- **Draft rules.** A patient can have only one draft session of a given type at a time. Only draft sessions can be deleted.
- **No undo in the editor.** Deletions and placements in the annotation editor take effect at once.
- **Hair score and volume.** A single hair score and a volume retained value are not calculated yet.
- **Sharing.** You can download the report as a PDF and share the file yourself.

## Related guides

- [Create a session](/guides/sessions/create-session)
- [Capture global images](/guides/sessions/capture-global-images)
- [Capture trichoscopy images](/guides/sessions/capture-trichoscopy-images)
- [Save a session for AI analysis](/guides/sessions/save-session)
- [Review AI results](/guides/sessions/review-ai-results)
- [Edit trichoscopy annotations](/guides/sessions/edit-annotations)
- [Generate the clinical report](/guides/sessions/generate-clinical-report)
- [Compare two sessions](/guides/sessions/compare-sessions)
- [View treatment progress](/guides/patients/view-treatment-progress)
- [Patient Management](/features/patient-management)
