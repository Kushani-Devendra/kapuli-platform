**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Pre-Trip Requirements Management - v1.0

**Context:** This document covers the Pre-Trip Requirements Management module for Detours & Mawari Travel on the Kapuli Platform. It defines how operators build and manage a central requirements library, assign requirements to trips, track compliance per traveler, and communicate outstanding items to guests. Guest-side completion of requirements is referenced here and covered in full in the Guest Profiles & Traveler Portal module.

**Key Concept - Traveler on Trip:** Pre-trip requirements are tracked per Traveler on Trip record, not per booking. A booking made by Guest A for both Guest A and Guest B creates two Traveler on Trip records - each with their own independent set of requirements to complete. All compliance tracking and operator views in this module operate at the Traveler on Trip level.

**1\. OVERVIEW**

**Context:** Pre-trip requirements are items that each traveler must complete before their departure. Requirements vary by trip and destination - some are standard across all trips (e.g. passport details, emergency contact) while others are destination-specific (e.g. wetsuit size, proof of travel insurance for certain regions). Operators manage a central library of requirement types and select which apply to each trip. Travelers complete their requirements from the traveler portal. Operators track compliance from the platform.

**2\. REQUIREMENTS LIBRARY**

**Context:** The Requirements Library is a central store of all pre-trip requirement types available to the operator. Operators build this library once and then select from it when configuring individual trips. This avoids duplicating configuration across trips and ensures consistent naming and input types across the platform.

2.1 Creating a Requirement

**User Story | Owner or Operator (Trip Management / Owner)**

As an Owner or Operator, I want to create pre-trip requirement types in a central library so that I can select from them when configuring trips, without having to define the same requirement from scratch each time.

**Acceptance Criteria:**

| **Field**                  | **Type**  | **Required** | **Notes**                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------- | --------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Requirement name           | Text      | Yes          | Short label displayed to both operators and guests. e.g. Passport Details, Medical Insurance, Wetsuit Size, Emergency Contact, Dietary Requirements.                                                                                                                                                                                                            |
| Description                | Rich text | No           | Explanation of what is required and why. Shown to guests when they are completing the requirement. e.g. "Please upload a clear copy of your passport photo page. Your passport must be valid for at least 6 months beyond your return date."                                                                                                                    |
| Input type                 | Dropdown  | Yes          | Determines how the guest completes the requirement. See Section 2.2 for input types.                                                                                                                                                                                                                                                                            |
| Required for all travelers | Toggle    | Yes          | If on, this requirement applies to every Traveler on Trip record individually. If off, it applies once per booking (primary guest only). Default: on.                                                                                                                                                                                                           |
| Default due date           | Dropdown  | Yes          | The number of days before departure by which this requirement must be completed. Options: 10 days before departure / 30 days before departure / 60 days before departure / 90 days before departure / 120 days before departure / By departure date. This default applies to all trips the requirement is assigned to unless overridden at the departure level. |
| Requires operator review   | Toggle    | Yes          | If on, submissions made by guests are set to Submitted status and must be manually reviewed and approved by an operator before the requirement is marked as complete. If off, submissions are automatically approved on receipt. Default: on for file upload requirements, off for all other input types.                                                       |
| Active                     | Toggle    | Yes          | Inactive requirements are not available for selection on trips. Default: on.                                                                                                                                                                                                                                                                                    |

- A requirement can be saved as active or inactive at any time.
- Deactivating a requirement removes it from the selection list on new trips but does not affect trips where it has already been assigned.
- Requirement names must be unique within the library.

2.2 Input Types

Each requirement in the library has an input type that determines how the guest provides the information. The following input types are supported:

| **Input Type**             | **Description**                                                                            | **Example Use Case**                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| File upload                | Guest uploads a document or image. Accepted formats: PDF, JPG, PNG. Max file size: 5MB.    | Passport copy, medical insurance certificate, travel insurance document                                         |
| Text (short)               | Guest enters a short free-text response. Single line.                                      | Wetsuit size (e.g. M / L / XL), T-shirt size, shoe size                                                         |
| Text (long)                | Guest enters a longer free-text response. Multi-line.                                      | Medical conditions or allergies that the operator should be aware of                                            |
| Dropdown                   | Guest selects from a predefined list of options. Options are configurable by the operator. | Wetsuit size (if specific sizes are offered), room preference override, flight arrival airport                  |
| Checkbox (acknowledgement) | Guest checks a box to confirm they have read or agree to something.                        | "I confirm I have valid travel insurance for this trip" / "I understand the physical requirements of this trip" |
| Date                       | Guest selects a date.                                                                      | Passport expiry date, flight arrival date                                                                       |

**Note:** For dropdown input types, the operator defines the available options when creating the requirement in the library. Options can be edited at any time. Existing responses already submitted by travelers are not affected by changes to the option list.

2.3 Managing the Requirements Library

**User Story | Owner or Operator (Trip Management / Owner)**

As an Owner or Operator, I want to manage the requirements library so that it stays up to date and only contains the requirement types we actively use.

**Acceptance Criteria:**

- Operator can view all requirements in the library from Pre-Trip Requirements.
- Operator can edit the name, description, input type, or options of any requirement. Changes apply immediately to all trips where the requirement is assigned and to any future guest submissions. Submissions already made by travelers are not retroactively affected.
- Operator can deactivate a requirement to remove it from the selection list on new trips without deleting it or affecting existing assignments.
- Operator can reactivate a deactivated requirement at any time.
- Operator cannot delete a requirement that is currently assigned to one or more trips. It must be deactivated instead.

**3\. ASSIGNING REQUIREMENTS TO TRIPS**

3.1 Trip-Level Requirement Selection

**User Story | Owner or Operator (Trip Management / Owner)**

As an Owner or Operator, I want to select which pre-trip requirements apply to each trip from the central library, so that the correct requirements are presented to travelers for that trip without having to define them from scratch each time.

**Acceptance Criteria:**

- On the trip record, a Pre-Trip Requirements section is available where the operator selects which requirements from the library apply to this trip.
- Requirements are selected by name from the active items in the library. Multiple requirements can be assigned to a trip.
- Each selected requirement inherits its default due date from the library (e.g. 30 days before departure). The operator can override the due date per requirement at the departure level if needed.
- The selected requirements and their inherited due dates apply to all departures of that trip by default.
- The operator can override the requirement selection or due dates at the departure level if a specific departure has different needs.
- Changes to the requirement selection on a trip take effect for new bookings immediately. Travelers who have already completed a requirement that is subsequently removed are not affected - their submission is retained on their Traveler on Trip record.

3.2 Departure-Level Overrides

**User Story | Owner or Operator (Trip Management / Owner)**

As an Owner or Operator, I want to override the pre-trip requirements for a specific departure when needed, so that I can accommodate departures that have different requirements from the standard trip configuration.

**Acceptance Criteria:**

- From the departure record, the operator can add requirements not on the trip-level list, remove requirements that are on the trip-level list, override the due date for any requirement, or change whether operator review is required for a specific requirement on this departure only. Due date overrides use the same dropdown options as the library: 10 / 30 / 60 / 90 / 120 days before departure, or By departure date.
- Departure-level overrides are clearly indicated in the platform so operators can distinguish them from the trip-level defaults.
- Overrides apply only to the specific departure and do not affect the trip-level configuration or any other departure.

**4\. COMPLIANCE TRACKING**

4.1 Compliance Dashboard - Departure View

**User Story | Owner or Operator (Operations Manager / Owner)**

As an Owner or Operator, I want to see the pre-trip requirement status for every traveler on a departure in one view, so that I can quickly identify who has outstanding items and take action before the trip.

**Acceptance Criteria:**

- The compliance dashboard is accessible from the departure record in the platform.
- The dashboard shows one row per Traveler on Trip record - not per booking. Travelers from the same booking appear as separate rows.
- Each row shows: traveler's first name, last name, booking reference, the due date for each requirement, and the status of each assigned requirement (Not Started / Submitted / Approved / Not Required).
- The overall compliance percentage for the departure is shown as a summary (e.g. 14 of 20 travelers fully compliant).
- Operators can filter the view by requirement status (show only incomplete), individual requirement, or booking reference.
- Operators can click into any Traveler on Trip record from the compliance dashboard to view or manage their individual requirement submissions.

4.2 Requirement Statuses

| **Status**   | **Description**                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Not Started  | The traveler has not yet submitted anything for this requirement.                                                                           |
| Submitted    | The traveler has submitted a response. Awaiting operator review if approval is required or automatically approved if no review is needed.   |
| Approved     | The requirement has been marked as complete - either automatically (no review required) or manually by an operator.                         |
| Not Required | The operator has marked this requirement as not applicable for this specific traveler. e.g. a traveler with a documented medical exemption. |

4.3 Operator Review & Approval

**User Story | Owner or Operator (Operations Manager / Owner)**

As an Owner or Operator, I want to review and approve submitted requirements where operator sign-off is needed, so that I can confirm each traveler's submission is acceptable before the trip.

**Acceptance Criteria:**

- For requirements that need operator review (e.g. passport upload, insurance document), the operator can view the submitted file or response from the Traveler on Trip record.
- Operator can approve a submission, changing the status from Submitted to Approved.
- Operator can reject a submission with a note explaining why. When rejected, the status returns to Not Started and the traveler receives a notification to resubmit.
- Operator can mark a requirement as Not Required for a specific traveler with an optional internal note explaining the reason.
- For requirements that do not need review (e.g. acknowledgement checkboxes, wetsuit size), the status automatically moves to Approved on submission.

4.4 Manual Operator Submission

**User Story | Owner or Operator (Operations Manager / Owner)**

As an Owner or Operator, I want to enter or upload a pre-trip requirement on behalf of a traveler when they have provided the information through another channel (e.g. by email or phone), so that the compliance record stays accurate even when the guest does not use the portal.

**Acceptance Criteria:**

- Operator can submit a response for any requirement on any Traveler on Trip record directly from the platform.
- The submission is logged with a note indicating it was entered by an operator, and the operator's name and timestamp are recorded.
- Manual submissions follow the same approval workflow as guest submissions.

**5\. AUTOMATED REMINDERS**

5.1 Reminder Schedule

**User Story | System**

As a System, I want to automatically send reminder emails to travelers with outstanding pre-trip requirements at scheduled intervals before their departure, so that operators do not need to chase travelers manually.

**Acceptance Criteria:**

| **Brand** | **First Reminder**        | **Second Reminder**      | **Third Reminder**       |
| --------- | ------------------------- | ------------------------ | ------------------------ |
| Detours   | 90 days before departure  | 30 days before departure | 10 days before departure |
| Mawari    | 120 days before departure | 30 days before departure | 10 days before departure |

- Reminder emails are sent only to travelers who have one or more requirements in Not Started or Submitted (awaiting approval) status at the time the reminder is triggered.
- Travelers who are fully compliant at the time of a reminder trigger do not receive a reminder email.
- The reminder email lists the outstanding requirements by name with a direct link to the traveler portal to complete them.
- The reminder schedule is configurable per departure to accommodate any departure-level overrides.
- Operators can view the reminder send history for each departure from the compliance dashboard.

**Note:** Full email template requirements including dynamic content fields and template management will be covered in the Email Management module.

**6\. GUEST-SIDE COMPLETION**

**Context:** This section summarises the guest experience of completing pre-trip requirements. Full requirements for the guest-facing flow are covered in the Guest Profiles & Traveler Portal module.

6.1 Guest View of Requirements

**User Story | Guest**

As a Guest, I want to see all the pre-trip requirements I need to complete for my upcoming trip from my account, so that I know exactly what is outstanding and can complete everything in one place.

**Acceptance Criteria:**

- The traveler portal shows each upcoming trip with a requirements section listing all assigned requirements and their current status.
- If the guest has registered additional travelers under their booking, they can view and complete requirements for each Traveler on Trip record from the same account.
- Each requirement clearly shows: name, description, input type, completion deadline, and current status.
- A guest cannot see or access another traveler's requirements unless they are the primary guest who registered that traveler under their own booking.

6.2 Submitting a Requirement

**User Story | Guest**

As a Guest, I want to submit my pre-trip requirements from my account so that the operator has everything they need before my departure.

**Acceptance Criteria:**

- Guest can submit each requirement using the input type configured for that requirement (file upload, text, dropdown, checkbox, or date).
- On submission, the status updates to Submitted and the operator is notified if the requirement needs review.
- If no review is required, the status updates automatically to Approved.
- Guest can update a previously submitted response up until the requirement deadline, unless it has already been approved by an operator.

**7\. CONNECTION TO OTHER MODULES**

**7\. CONNECTION TO OTHER MODULES**

| **Module**                       | **Connection**                                                                                                                                                                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trip Management                  | Requirements are selected from the library on the trip record. Departure-level overrides are managed from the departure record. Section 2.3 of the Trip Management module references this document.                              |
| Booking Lifecycle                | When a booking is confirmed and Traveler on Trip records are created, the platform automatically assigns the applicable requirements (from the trip and departure configuration) to each Traveler on Trip record.                |
| Guest Profiles & Traveler Portal | Guests view and complete their requirements from the traveler portal. The traveler portal shows requirement status per Traveler on Trip record. Full guest-side requirements are in the Guest Profiles & Traveler Portal module. |
| Email Management                 | Reminder emails at 90/30/10 days (Detours) and 120/30/10 days (Mawari) are triggered by this module. Email template management is covered in the Email Management module.                                                        |