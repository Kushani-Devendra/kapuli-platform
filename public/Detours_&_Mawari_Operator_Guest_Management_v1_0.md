**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Operator Guest Management - v1.0

**Context:** This document covers how Owners and Operators search for, view, and manage guest profiles, Guest on trip (ToT)s, and bookings from the Kapuli Platform. It is the operator-side counterpart to the guest-facing Guest Profiles & Traveler Portal module

**1\. GUEST SEARCH & LOOKUP**

1.1 Searching for a Guest

**User Story | Owner or Operator**

As an Owner or Operator, I want to search for a guest from the Guest section of Kapuli so that I can quickly find the record I need within the brand workspace I'm currently working in.

**Acceptance Criteria:**

- A guest search bar is available from the Guest section of Kapuli. It is not available as a global search from other sections of the kapuli platform.
- Search matches on: guest first name, last name, email address, phone number, booking reference, and passport number. Partial matches are supported on name, email, and phone.
- Search results are scoped to the brand workspace that is currently active. To find a guest under the other brand, the operator switches workspace using the brand selector and searches again from that workspace's Guest section.
- Results are ranked with the closest match first, and each result shows: guest name, email, and their most recent booking within the active brand workspace.

1.2 Search Results & Selecting a Guest

**User Story | Owner or Operator**

As an Owner or Operator, when I select a guest from search results, I want to land on their full guest record so that I can see everything relevant to that person in one place.

**Acceptance Criteria:**

- Selecting a result opens the operator guest profile view for that guest (Section 2).
- If the same underlying person holds a guest profile with both Detours and Mawari, only the information related to the currently active brand workspace appears in the results - ~~the two profiles are entirely separate records (see Section 1.3) and are never returned together in a single search.~~

**Note:** Operator can manually register a new guest directly from Kapuli (e.g. phone or in-person bookings), entering the guest's details and submitting the registration on their behalf. On a manual registration, the guest gets an email verification link to complete their traveler portal access. The booking and Guest on trip record are created immediately on the guest's behalf, with verification pending until they complete that step and log in.

1.3 Brand-Scoped Guest Visibility & Workspace Switching

**User Story | System**

As a System, I want the kapuli platform to show guest data scoped to one brand workspace at a time, mirroring how the guest themselves experiences Detours and Mawari as two separate accounts, so that operator and guest data stay consistent with each other.

**Acceptance Criteria:**

- Operators switch between the Detours and Mawari workspaces using the brand selector, per Brand & Global Settings Section 1.1. Switching workspace immediately re-scopes every view - guest search, guest profiles, bookings, and reports to the newly selected brand.

**2\. OPERATOR GUEST PROFILE VIEW**

1 Guest Profile Overview

**User Story | Owner or Operator**

As an Owner or Operator, I want to see a guest's full profile from the kapuli platform so that I have the same information the guest has, plus what I need to support them.

**Acceptance Criteria:**

- The operator guest profile view shows every field defined in the Guest Profiles & Traveler Portal Section 3.1 field reference: contact and personal details, passport information, completed trip count, available credit balance, and referral link.
- In addition to the guest-visible fields, the operator view shows: internal notes (Section 5.1), flags (Section 5.2), and the full booking and Guest on trip (ToT) history for that brand.
- The account view shows the same underlying account regardless of which brand workspace is active. It is not two separate operator views for the same person. What is scoped to the active brand, is the booking and Guest on trip (ToT) history displayed within it.
- An account with no bookings on the active brand still opens normally when found via search and it simply shows an empty booking and Guest on trip (ToT) history for that brand, since the guest has never registered a trip with it.

2.2 Editing Profile Fields

**User Story | Owner or Operator**

As an Owner or Operator, I want to correct or update a guest's profile details so that our records stay accurate even when the guest can't or hasn't updated them.

**Acceptance Criteria:**

- Operators can edit any profile field a guest can edit themselves from the traveler portal (name, phone, address, passport - Guest Profiles & Traveler Portal Section 3.1).
- Changes made by an operator take effect immediately and are visible to the guest in their own traveler portal, except for internal-only fields (notes, flags).
- No. of completed trips and available credit balance remain system-calculated and are not directly editable by an operator.

**3\. GUEST ON TRIP (TOT) MANAGEMENT**

3.1 Viewing a Guest on trip (ToT)

**User Story | Owner or Operator**

As an Owner or Operator, I want to open any guest's Guest on trip (ToT) record so that I can see their full trip-specific details in one place.

**Acceptance Criteria:**

- A Guest on trip (ToT) can be opened from the guest's profile (Section 2) or from the booking record it belongs to (Section 6.2).
- The view shows the full field set defined in the Booking Lifecycle module Section 6.2: trip and booking details, traveler personal details, trip preferences, emergency and health details, flight details, financial summary, and operator flags and notes.
- For a Primary Guest, the financial summary shows the complete statement of account. For a Secondary Guest, it shows their attributed cost only, with no payment transactions - consistent with Booking Lifecycle Section 6.2.
- The current Stage (Pending Payment / Reserved / Fully Paid / Cancelled / Closed) is shown prominently, matching Booking Lifecycle Section 6.3.

3.2 Editing Guest on trip (ToT) Fields

**User Story | Owner or Operator**

As an Owner or Operator, I want to edit the fields I'm responsible for on a Guest on trip (ToT) so that trip-specific records stay accurate and complete.

**Acceptance Criteria:**

- Fields sourced "From registration" can be corrected by an operator (e.g. dietary requirements, room preference, traveling partners) - the same fields the primary guest could edit from their own portal on the guest's behalf.
- Every edit an operator makes to a Guest on trip (ToT) field is recorded in a change log showing the field changed, the previous value, the new value, the operator who made the change, and the timestamp, consistent with the audit history requirement defined in Trip Management Section 7.4. The log is visible to operators and cannot be edited or deleted.
- Fields sourced "From guest profile or direct entry" (passport number and expiry, emergency contact, insurance details) can be entered or edited directly by the operator, matching Booking Lifecycle Section 6.2.
- Fields marked Calculated (Age, Balance Remaining) or Operator-updated only where specified (Flight Booked) follow the source rules already defined in Booking Lifecycle Section 6.2 - this document does not redefine them.
- Stage is never directly editable - it changes only through payment events, operator actions (Sections 3.3-3.7), or the Mark Stage as Complete action, per Booking Lifecycle Section 6.3.

3.3 Transactions

**User Story | Owner or Operator**

As an Owner or Operator, I want to add a transaction to a Guest on trip (ToT) so that costs, offline payments, and adjustments are reflected in the guest's financial record.

**Acceptance Criteria:**

- An Add Transaction action is available on every Guest on trip (ToT), covering the transaction types defined in Booking Lifecycle Section 6.4: Additional Cost, Payment - Offline, Refund, and Credit Applied.
- Base Trip Cost, Payment - Credit Card, and Payment - ACH transactions are system-generated only and cannot be added manually by an operator.
- Every transaction requires: type, line item description, amount, and date. Reference numbers are generated automatically for manually added transactions.
- Transaction history remains read-only once saved. Correcting a mistaken entry requires a new reversal or adjustment transaction, not an edit or delete - per Booking Lifecycle Section 6.4.

3.4 Collect Payment

**User Story | Owner or Operator**

As an Owner or Operator, I want to generate a payment link for a guest so that I can collect an outstanding amount without processing a card manually.

**Acceptance Criteria:**

- A Collect Payment action generates a payment link scoped to a specific outstanding amount on the Guest on trip (ToT).
- The link can be sent to the guest by email, or copied by the operator to send through another channel.
- Once the guest completes payment through the link, the corresponding Payment transaction is created automatically and the Stage updates accordingly (e.g. to Fully Paid), per Booking Lifecycle Section 6.3.

3.5 Flag / Unflag

**User Story | Owner or Operator**

As an Owner or Operator, I want to flag a guest or a specific Guest on trip (ToT) with a reason so that other staff are alerted to something they need to know.

**Acceptance Criteria:**

- A Flag action is available on both the guest profile (Section 2.1) and an individual Guest on trip (ToT) (Section 3.1).
- Flagging requires a reason, entered as free text, and records which operator flagged it and when.
- Flags are visible to all Owners and Operators viewing that guest or Guest on trip (ToT), and are never visible to the guest.
- An Unflag action removes an active flag, and the removal is recorded the same way flagging is.

3.6 Cancel a Guest on trip (ToT)

**User Story | Owner or Operator**

As an Owner or Operator, I want to cancel an individual traveler from a booking so that I can process guest requests correctly.

**Acceptance Criteria:**

- A Cancel action on a Guest on trip (ToT) triggers the same cancellation policy calculation used for guest self-service cancellations, per Booking Lifecycle Section 8.3.
- Cancelling a single Guest on trip (ToT) releases that guest's space on the departure without affecting other guests on the same booking
- The cancellation emails are sent automatically once the cancellation is processed

3.7 Post-Trip Charges

**User Story | Owner or Operator**

As an Owner or Operator, I want to raise a post-trip charge against a Guest on trip (ToT) so that unexpected costs from the trip are formally billed to the correct guest.

**Acceptance Criteria:**

- A Raise Post-Trip Charge action is available on a Guest on trip (ToT) once its departure has been marked Completed, per Booking Lifecycle Section 8.5.
- The charge requires a description and an amount, consistent with Trip Management Section 7.3.
- On creation, the charge appears as an Additional Cost transaction on the Guest on trip (ToT) (Section 3.3) and in financial reports, and the guest receives an itemised notification with a direct payment link.
- Post-trip charges follow the same Collect Payment mechanics as any other outstanding amount (Section 3.4) once the payment link is generated.

**5\. INTERNAL NOTES & FLAGS**

5.1 Internal Notes

**User Story | Owner or Operator**

As an Owner or Operator, I want to leave internal notes on a guest or a booking so that other staff have context the next time they open the record.

**Acceptance Criteria:**

- Internal notes can be added at two levels: on a booking (Booking Lifecycle Section 8.2) and on an individual Guest on trip (ToT) (Booking Lifecycle Section 6.2, Operator Flags & Notes).
- Each note records its author, timestamp, and free-text content, and is never visible to the guest.
- Notes are shown in reverse-chronological order (most recent first) and are not editable once saved - a correction is added as a new note rather than altering the original.

5.2 Flags

**User Story | Owner or Operator**

As an Owner or Operator, I want flagged guests to stand out so that anything sensitive or unusual isn't missed by whoever handles the record next.

**Acceptance Criteria:**

- A flagged guest profile or Guest on trip (ToT) shows a visible flag indicator wherever it appears in the kapuli platform - search results, booking views, and departure lists.
- Flag reasons and history are visible from the guest profile and Guest on trip (ToT) view, per Section 3.5.

**6\. BOOKING ADMINISTRATION**

6.1 Searching for a Booking

**User Story | Owner or Operator**

As an Owner or Operator, I want to find a booking directly so that I can manage it without going through an individual guest's profile first.

**Acceptance Criteria:**

- Bookings can be searched by booking reference, trip name, or guest name/email, per Booking Lifecycle Section 8.2 - this uses the same search bar described in Section 1.1.
- Search results show trip name, departure date, booking status, and the primary guest's name.

6.2 Booking Record View

**User Story | Owner or Operator**

As an Owner or Operator, I want to see everything about a booking in one place so that I don't have to piece it together from separate screens.

**Acceptance Criteria:**

- The booking record view shows all Guest on trip (ToT)s on the booking, the payment summary, the referral/coupon code (if any), and the full booking event timeline, per Booking Lifecycle Section 8.2.
- From here, an operator can open any individual Guest on trip (ToT) (Section 3.1) or jump to the primary guest's full profile (Section 2.1).
- The current Booking Status (Pending Payment / Confirmed / Fully Paid / Cancelled - Guest / Cancelled - Operator / Cancelled - Non-Payment / Completed) is shown prominently, per Booking Lifecycle Section 8.1.

6.3 Manual Status Updates & Offline Payments

**User Story | Owner or Operator**

As an Owner or Operator, I want to update a booking's status or record a payment taken outside Stripe so that the platform reflects reality even when payment didn't happen through the guest's own checkout.

**Acceptance Criteria:**

- An operator can manually update a booking's status (e.g. to confirm an offline payment, or to cancel), per Booking Lifecycle Section 8.2.
- Recording an offline payment (cash or direct bank transfer) creates a Payment - Offline transaction on the relevant Guest on trip (ToT), per Booking Lifecycle Section 6.4, and updates the booking's balance and stage accordingly.
- Manual status changes are recorded in the booking event timeline (Section 6.4) along with which operator made the change.

6.4 Booking Event Timeline

**User Story | Owner or Operator**

As an Owner or Operator, I want to see a full timeline of everything that's happened on a booking so that I can understand its history at a glance.

**Acceptance Criteria:**

- The timeline shows, in order: registration, payments received, emails sent, and status changes, per Booking Lifecycle Section 8.2.
- Each timeline entry shows a timestamp and, where the event was operator-triggered, which operator performed it.

6.5 Adding a Trip Extension to a Booking

**User Story | Owner or Operator**

As an Owner or Operator, when a guest contacts us to request a trip extension, I want to add it to their existing booking and generate a payment link, so that the guest can pay without going through the standard registration flow.

**Acceptance Criteria:**

- An Add Extension action is available from the booking record (Section 6.2), listing only the extensions linked to the trip the guest is already booked on, per Trip Management Section 3.2.
- The extension price is pre-populated from the extension record. The operator can override the price at the time of addition.
- Adding the extension generates a payment link using the same Collect Payment infrastructure as any other outstanding amount (Section 3.4). The operator sends the link to the guest by email or another channel.
- On payment confirmation, the extension is marked as paid on the booking record and reflected on the guest's account in the traveler portal, per Trip Management Section 3.2.

6.6 Trip Switching

**User Story | Owner or Operator**

As an Owner or Operator, I want to move a guest from one booking to a different trip when they request it, so that their deposit and records carry over correctly under the applicable policy.

**Acceptance Criteria:**

- Trip switches are operator-assisted only - guests cannot initiate a switch themselves from the traveler portal, per Trip Management Section 10.1.
- At 180+ days before departure, a switch is processed at no cost with the full deposit transferred to the new trip.
- Processing a switch moves the guest's Guest on trip (ToT) to the new departure, updates occupancy on both the original and new departures, and retains the guest's prior payment history against the new booking.
- The switch is recorded on the booking event timeline along with which operator performed it.

**7\. PRE-TRIP REQUIREMENTS (OPERATOR VIEW)**

7.1 Viewing Guest Compliance

**User Story | Owner or Operator**

As an Owner or Operator, I want to see pre-trip requirement compliance across a departure so that I know who's ready to travel and who isn't.

**Acceptance Criteria:**

- A departure-level compliance view lists every guest on the departure with their overall completion status, so an operator can spot outstanding guests without opening each one individually.
- Opening an individual Guest on trip (ToT) shows their full requirement list using the input types defined in the Pre-Trip Requirements Management module Section 2.2 (file upload, short text, long text, dropdown, checkbox acknowledgement, and date), with each item showing the compliance status defined in Pre-Trip Requirements Management Section 4.2 (Not Started / Submitted / Approved / Not Required).

7.2 Reviewing & Approving Submissions

**User Story | Owner or Operator**

As an Owner or Operator, I want to review and approve a guest's submitted requirement so that compliance tracking reflects an actual check, not just a submission.

**Acceptance Criteria:**

- Requirements that need review show as Submitted until an operator approves them, per Guest Profiles & Traveler Portal Section 5.1 - approving moves the status to Approved.
- An operator can reject a submission with a reason, returning it to the guest for correction; the guest sees this the next time they open the requirement in their portal.
- Once approved, a requirement can no longer be edited by the guest, per Guest Profiles & Traveler Portal Section 5.2.

7.3 Manual Submission & Marking Not Required

**User Story | Owner or Operator**

As an Owner or Operator, I want to submit a requirement on a guest's behalf or mark it as not applicable, so that compliance records stay accurate even when a guest provides information through another channel.

**Acceptance Criteria:**

- An operator can submit a response for any requirement on any Guest on trip (ToT) directly from the platform, for guests who provide information by phone or email rather than through the portal, per Pre-Trip Requirements Management Section 4.4.
- A manual submission is logged with a note indicating it was entered by an operator, along with the operator's name and timestamp, and follows the same approval workflow as a guest-submitted response.
- An operator can mark a requirement as Not Required for a specific guest, with an optional internal note explaining the reason (e.g. a documented medical exemption), per Pre-Trip Requirements Management Section 4.3.
- Marking a requirement Not Required removes it from that guest's outstanding count on the compliance dashboard without affecting the requirement for any other guest on the departure.

**8\. CONNECTION TO OTHER MODULES**

| **Module**                       | **Connection**                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Guest Profiles & Traveler Portal | Operators view and edit the same guest profile fields the guest sees from their portal (Section 2), and this document's Section 1.3 clarifies how the brand-scoped kapuli platform mirrors the brand-siloed guest experience defined there.                                                                                                                                                                               |
| Booking Lifecycle                | Guest on trip (ToT) field reference, transaction types, stages, and operator actions (Sections 3.3-3.7 of this document) are all defined in Booking Lifecycle Sections 6 and 8.                                                                                                                                                                                                                                           |
| Pre-Trip Requirements Management | Requirement configuration and deadlines are defined there; this document covers the operator-side compliance view and approval action (Section 7).                                                                                                                                                                                                                                                                        |
| Credits & Rewards Management     | Credit issuance on cancellation or trip completion, referenced in Sections 3.6 and 3.7, is configured there.                                                                                                                                                                                                                                                                                                              |
| Brand & Global Settings          | Cancellation policy thresholds (Section 3.6) and balance payment deadlines are configured per brand there.                                                                                                                                                                                                                                                                                                                |
| Trip Management                  | Manual room assignment for no-inventory departures (Section 3.1) and rooming list management are covered in Trip Management Section 5. Adding a trip extension to a booking (Section 6.5) and processing an operator-assisted trip switch (Section 6.6) are covered in Trip Management Sections 3.2 and 10.1. Waitlist promotion and post-trip charges (Section 3.8) are covered in Trip Management Sections 4.5 and 7.3. |