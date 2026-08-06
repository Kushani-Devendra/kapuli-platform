**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Trip Management Module - v1.0

**1\. TRIP STRUCTURE**

**Context:** Detours operates three trip types. Standard Trips and One-Time Trips follow the same creation and management flow. Trip Extensions are a separate, simpler content type and are covered in their own section.

| **Type**                | **Description**                                                                                                                                                                                                                                      | **Examples**                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Standard Trip           | A recurring multi-destination trip run multiple times per year. Has a full itinerary, accommodations, inclusions, and price. Multiple departure instances exist per trip.                                                                            | 11 Days in Greece, 13 Days in Thailand & Cambodia, 10 Days in Japan |
| One-Time / Holiday Trip | A trip that runs once or a limited number of times. Follows the same structure as a standard trip but is not recurring.                                                                                                                              | Holidays in New Zealand & Australia, Rhine River Cruise             |
| Trip Extension          | A standalone add-on that can be attached to a guest's existing booking. Shorter content structure but created through the same trip UI as standard trips using the Trip Type field. Contacted-based - not self-service booked. Covered in Section 3. | Extensions: Finland & Estonia, Extensions: Sahara                   |

**2\. STANDARD TRIPS & ONE-TIME TRIPS**

2.1 Creating a Trip

**User Story | Owner or Operator**

As an Owner or Operator, I want to create a new trip with all the details needed to publish it on the website, so that the trip is fully defined before any departures or pricing are added.

**Acceptance Criteria:**

| **Field**             | **Type**                        | **Required** | **Notes**                                                                                                                               |
| --------------------- | ------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Trip title            | Text                            | Yes          | Public-facing name used across the site and booking flow. e.g. 11 Days in Greece                                                        |
| Trip URL / slug       | Text (auto-generated, editable) | Yes          | Manually updated and editable by the operator. Must be unique per brand. e.g. /gay-tours/greece <br>Platform shows a warning if editing |
| Short description     | Rich text                       | Yes          | Introductory paragraph shown on trip cards and at the top of the trip page.                                                             |
| Full description      | Rich text                       | Yes          | Full trip narrative on the trip page. Supports text formatting and images.                                                              |
| Carousel gallery      | Images Upload                   | No           | Photo carousel shown on the trip page below map image                                                                                   |
| Trip type             | Dropdown                        | Yes          | Standard Trip, One-Time Trip, or Trip Extension. Determines the trip's behaviour and navigation placement.                              |
| ~~Brand~~             | ~~Dropdown~~                    | ~~Yes~~      | ~~Detours or Mawari. Determines which website the trip appears on and the default payment and email schedule for departures.~~          |
| Duration (days)       | Number                          | Yes          | e.g. 11. Displayed on trip cards and the booking summary.                                                                               |
| Destination(s)        | Tag / multi-select              | Yes          | One or more destinations. e.g. Greece, Thailand & Cambodia. Used for navigation menu categorisation.                                    |
| Region                | Dropdown                        | Yes          | Europe, Asia-Pacific, Africa, Latin America, or Other. Used for the navigation menu grouping.                                           |
| Departure city        | Text                            | Yes          | The city where the trip starts. Shown on the booking summary.                                                                           |
| End city              | Text                            | Yes          | The city where the trip ends. Shown on the booking summary.                                                                             |
| Hero image            | Image upload                    | Yes          | Main trip image shown on the trip page, booking summary, trip calendar, and trip cards.                                                 |
| Map Image             | Image upload                    | Yes          | Map Image shown in the Trip page                                                                                                        |
| Base price (USD)      | Decimal                         | Yes          | Per-person price. Used as the displayed price and the default for departures.                                                           |
| Navigation menu label | Text                            | No           | The label shown in the site navigation dropdown. May differ from the full trip title.                                                   |
| Trip category tag     | Multi-select                    | No           | e.g. One Time Trips. Used for special navigation groupings.                                                                             |
| SEO title             | Text                            | No           | Title used by search engines for the trip page.                                                                                         |
| SEO description       | Text                            | No           | Description used by search engines for the trip page.                                                                                   |
| SEO keywords          | Text                            | No           | Keywords for search engine indexing.                                                                                                    |

- A trip can be saved as a draft at any time without completing all required fields.
- All required fields must be completed before a trip can be published.
- The trip URL slug must be unique per brand. The platform validates conflicts on save.

2.2 Itinerary

**User Story | Owner or Operator**

As an Owner or Operator, I want to build a day-by-day itinerary for each trip so that guests can see exactly where the trip goes and what is included each day.

**Acceptance Criteria:**

| **Field**           | **Type**    | **Required** | **Notes**                                          |
| ------------------- | ----------- | ------------ | -------------------------------------------------- |
| Stop title          | Text        | Yes          | e.g. Days 1 and 2 - ATHENS                         |
| Day range           | Text        | Yes          | e.g. Days 1 and 2 or Days 8, 9, 10 and 11          |
| Destination / city  | Text        | Yes          | e.g. Athens, Santorini, Mykonos                    |
| Stop description    | Rich text   | Yes          | Narrative for this stop. Supports formatting.      |
| Included activities | Text (list) | No           | Activities covered in the trip price at this stop. |
| Optional activities | Text (list) | No           | Activities available at extra cost.                |

- Stops are displayed in order and can be reordered by the operator.
- Each stop is rendered as an expandable section on the public trip page.
- Changes take effect immediately on saving.

2.3 Destination-Specific Pre-Trip Requirements

**User Story | Owner or Operator (Trip Management / Owner)**

As an Owner or Operator, I want to select which pre-trip requirements apply to each trip from the central requirements library, so that the correct requirements are automatically assigned to each traveler booked on that trip.

**Acceptance Criteria:**

1. On the trip record, a Pre-Trip Requirements section allows the operator to select requirements from the central requirements library.
2. Multiple requirements can be assigned to a trip. Each selected requirement can have a completion deadline configured (e.g. 30 days before departure).
3. The selected requirements apply to all departures of that trip by default. Departure-level overrides are available from the departure record.
4. When a booking is confirmed and Traveler on Trip records are created, the platform automatically assigns the applicable requirements to each Traveler on Trip record individually.

**Cross-Reference:** The central requirements library, compliance tracking, operator review, and guest-side completion will be covered in the Pre-Trip Requirements Management module.

**Note:** Pre-trip requirement reminders map to Email #10 (Pre-Trip Requirement Due Date Email) in the email register. See Section 8 of this document.

2.4 Accommodations

**User Story | Owner or Operator**

As an Owner or Operator, I want to add accommodation details for each destination on a trip so that guests can see where they will be staying before booking.

**Acceptance Criteria:**

| **Field**               | **Type**          | **Required** | **Notes**                                                                                          |
| ----------------------- | ----------------- | ------------ | -------------------------------------------------------------------------------------------------- |
| Accommodation name      | Text              | Yes          | e.g. 360 Degrees Pop Art Hotel                                                                     |
| Linked destination stop | Dropdown / linked | Yes          | Links to the accommodation to the relevant itinerary stop.                                         |
| Description             | Rich text         | Yes          | Description of the property and its amenities.                                                     |
| Image                   | Image upload      | No           | Photo of the property shown on the trip page.                                                      |
| Disclaimer note         | Text              | No           | e.g. Properties listed represent where we have stayed in the past and where we are likely to stay. |

- Multiple accommodations can be added per trip.
- Accommodations appear in a dedicated tab on the public trip page.

2.5 What's Included & Trip Notes

**User Story | Owner or Operator**

As an Owner or Operator, I want to define what is and is not included in the trip price so that guests understand exactly what they are paying for before registering.

**Acceptance Criteria:**

| **Field**                | **Type**                    | **Required** | **Notes**                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | --------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inclusions               | Rich text / structured list | Yes          | Items covered in the trip price. Based on the Central Europe trip, examples include: All taxes and service charges / All group transportation between destinations / All accommodation as listed / Dinner cruise on the Danube (Budapest) / 3-hour walking tours at each destination / Welcome dinner and drinks / Knowledgeable Detours leader throughout. |
| Exclusions               | Rich text / structured list | Yes          | Items not covered. Examples include: International airfare / Airport arrival and departure transfers / Meals and drinks outside of those listed / Optional activities and excursions / Personal expenses / Travel insurance / Gratuities.                                                                                                                   |
| Additional spending note | Text                        | No           | Operator-provided guidance on recommended additional budget. e.g. We recommend budgeting an additional \$800-\$1,200 USD for optional activities, meals, and personal expenses.                                                                                                                                                                             |

1. The What's Included section appears as its own tab on the public trip page.
2. Both inclusions and exclusions are displayed on the same tab, clearly labelled.
3. Changes take effect immediately on save.

2.6 Trip Notes

**User Story | Owner or Operator**

As an Owner or Operator, I want to add a Trip Notes section to each trip so that guests have all the practical information they need to prepare for the trip.

Trip Notes covers the following types of content:

| **Content Type**      | **Description**                                                                          | **Example from Central Europe**                                                                                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Weather and climate   | Seasonal conditions guests can expect at each destination during the trip.               | In the months we operate our Central Europe trips, Vienna, Prague, and Berlin enjoy mild to warm weather. Days range from the high 60s to mid-70s F. Evenings can be cooler - bring a light jacket. |
| Activity level        | Physical demands of the trip. Helps guests assess suitability.                           | This is a city-focused active trip with plenty of walking involved.                                                                                                                                 |
| Group size            | Typical group size so guests know what to expect.                                        | Groups typically run between 10 and 20 travelers.                                                                                                                                                   |
| Itinerary notes       | Caveats about itinerary validity or version differences between years.                   | This itinerary is valid for 2026 trips. Check out our 2025 trips where Vienna replaces Budapest.                                                                                                    |
| Arrival and logistics | Meeting times, arrival instructions, and key logistics.                                  | We start our trip together at 4:00pm on day 1.                                                                                                                                                      |
| Additional guidance   | Any other destination-specific or trip-specific notes the operator wants to communicate. | Free-text for anything not covered above.                                                                                                                                                           |

**Acceptance Criteria:**

1. Trip Notes is a rich text field. Operators can structure the content freely using headings, paragraphs, and bullet points.
2. Trip Notes appears as its own tab on the public trip page, separate from What's Included.
3. Changes take effect immediately on save.

**4\. TRIP DEPARTURES (INSTANCES)**

4.1 Creating a Departure

**User Story | Owner or Operator**

As an Owner or Operator, I want to create departure instances for a trip so that guests can select a specific date and register for that departure.

**Acceptance Criteria:**

| **Field**                | **Type**                       | **Required** | **Notes**                                                                                                                                                     |
| ------------------------ | ------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Departure date           | Date                           | Yes          | The start date of this departure.                                                                                                                             |
| Return date              | Date                           | Yes          | The end date of this departure. Default based on the Start date                                                                                               |
| Departure city           | Text                           | Yes          | Defaults from the trip. Can be overridden per departure.                                                                                                      |
| End city                 | Text                           | Yes          | Defaults from the trip. Can be overridden per departure.                                                                                                      |
| Price (USD)              | Decimal                        | Yes          | Defaults from the trip base price. Can be overridden per departure for seasonal or promotional pricing.                                                       |
| Deposit amount (USD)     | Decimal                        | Yes          | Fixed deposit amount required to confirm a space on this departure.                                                                                           |
| Minimum participants     | Number                         | Yes          | Minimum number of travelers needed to run this departure. See Section 4.3.                                                                                    |
| Maximum participants     | Number                         | Yes          | Total capacity for this departure.                                                                                                                            |
| Balance payment deadline | Number (days before departure) | Yes          | Number of days before departure by which the full balance must be paid. Defaults from brand settings. Cross-reference: Brand & Global Settings - Section 6.1. |
| Status                   | Dropdown                       | Yes          | Open for Booking, Sold Out, Waitlist Only, Closed, Cancelled, Completed.                                                                                      |
| Waitlist enabled         | Toggle                         | No           | When on, guests can join a waitlist once the departure is sold out. Default: off.                                                                             |
| Internal notes           | Text                           | No           | Not visible to guests.                                                                                                                                        |

- A departure cannot be published without all required fields to complete.
- The balance payment deadline date is calculated as departure date minus the configured number of days and displayed on the departure detail view. This date drives automatic balance charges and pre-trip reminder emails.

4.2 Brand Defaults per Departure

When a trip's brand is set to Detours or Mawari, new departures created under that trip automatically inherit the following defaults from Brand & Global Settings. These can be overridden at the departure level.

| **Setting**                    | **Detours Default**      | **Mawari Default**        |
| ------------------------------ | ------------------------ | ------------------------- |
| Balance payment deadline       | 90 days before departure | 120 days before departure |
| First pre-trip reminder email  | 90 days before departure | 120 days before departure |
| Second pre-trip reminder email | 30 days before departure | 30 days before departure  |
| Third pre-trip reminder email  | 10 days before departure | 10 days before departure  |

4.3 Occupancy & Capacity

**User Story | Owner or Operator / System**

As an Owner or Operator, I want the platform to automatically track available spaces on each departure based on confirmed bookings, so that I always have an accurate view of availability.

**Acceptance Criteria:**

- Each booking creates one Traveler on Trip record per individual traveler. A booking made by Guest A for both Guest A and Guest B creates two Traveler on Trip records and occupies two spaces on the departure.
- Available spaces = maximum participants minus the total number of Traveler on Trip records in a confirmed state on that departure.
- Departure occupancy count updates automatically when a booking is confirmed or cancelled. If a booking for two travelers is cancelled, two spaces are released.
- When available spaces reach zero, the departure status automatically changes to Sold Out.
- When a guest attempts to register a group larger than the number of available spaces, the registration is blocked and the guest is directed to contact Detours. The check is against the number of Traveler on Trip records that would be created, not the number of bookings.
- When Sold Out and waitlist is enabled, the departure status changes to Waitlist Only and new registrations are directed to the waitlist.

4.4 At-Risk Departures

**User Story | Owner or Operator**

As an Owner or Operator, I want the platform to flag departures that are at risk of not meeting their minimum participant threshold so that I can decide whether to run, promote, or cancel a departure before it is too late.

**Acceptance Criteria:**

- A departure is flagged as At Risk when confirmed bookings fall below the minimum participant threshold within 90 days of departure.
- At-risk departures are highlighted in the trip management view and on the platform dashboard.
- The operator can view the current headcount against the minimum threshold from the departure detail view.

4.5 Waitlist Management

**User Story | Owner or Operator / Guest**

As an Owner or Operator, I want to manage a waitlist for sold-out departures so that I can fill spaces that become available from cancellations.

**Acceptance Criteria:**

- When a departure is Sold Out and waitlist is enabled, guests see a Join Waitlist option instead of Register Now.
- The waitlist form captures: guest name, email address, number of travelers, and an optional message.
- Waitlist entries are visible to operators from the departure view, ordered by submission date.
- When a confirmed booking is cancelled and a space becomes available, the system automatically sends a notification email to the next waitlisted guest (in submission order) with a time-limited booking link.
- The booking link expires after a configurable window (default: 48 hours). If not used, the system moves to the next waitlisted guest.
- The operator is notified each time a waitlist notification is sent, and each time a waitlist booking link expires without being used.
- If the waitlisted guest completes the booking within the window, their waitlist entry is marked as converted and the departure occupancy is updated.

**Note:** Waitlist confirmation maps to Email #7 (Waitlist Email) and waitlist spot availability notification maps to Email #8 (Waitlist Notify Email) in the email register. See Section 8.

**5\. ROOM PREFERENCES & ROOMING MANAGEMENT**

5.1 Tracking Room Preferences

**User Story | Owner or Operator**

As an Owner or Operator, I want to set up a room inventory for a departure so that guests can select a specific room during registration and availability is tracked automatically.

**Acceptance Criteria:**

| **Field**          | **Type**     | **Required** | **Notes**                                                                                                                                                                                                              |
| ------------------ | ------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Room name / number | Text         | Yes          | A unique identifier for the room on this departure. e.g. Room 101, Cabin 4, Garden Suite.                                                                                                                              |
| Room type          | Dropdown     | Yes          | Options: Single / Double / Twin. Determines which rooming preferences this room is shown for during guest registration.                                                                                                |
| Capacity           | Number       | Yes          | Maximum number of guests this room can accommodate. Typically 1 for Single, 2 for Double or Twin.                                                                                                                      |
| Price              | Decimal      | Yes          | Per-room price for this room. When a guest selects this room during registration, the trip cost is updated to reflect this price. Can be different per room - e.g. a sea view room may cost more than a standard room. |
| Description        | Rich text    | No           | Description of the room shown to guests during selection. e.g. Sea view, en-suite bathroom, ground floor.                                                                                                              |
| Images             | Image upload | No           | One or more photos of the room. Shown to guests during room selection in registration.                                                                                                                                 |

- Multiple rooms can be added to a departure. Each room has a unique name/number within that departure.
- Room inventory is optional. If no rooms are added to a departure, the preference-only flow applies and the operator assigns rooms manually.
- During guest registration, rooms are displayed filtered by the guest's selected rooming preference. A guest who selects One bed - solo sees only Single rooms. A guest who selects Two beds - with a partner or Two beds - with a friend sees Double and Twin rooms. A guest who selects Two beds - pair me with another solo traveler sees Double and Twin rooms available for pairing.
- Once a room is reserved by a confirmed booking, it is no longer available for selection - except in the case of double-occupancy pairing rooms. See pairing exception below.
- Double-occupancy pairing exception: when a guest selects Two beds - pair me with another solo traveler and books a double-occupancy room, that room remains visible and available to a second guest with the same pairing preference. The room is only fully marked as unavailable once both occupancy slots are filled.
- A time-based hold of 15 minutes is placed in a room as soon as a guest begins selecting it during registration. No other guest can select that room during the hold window. If the booking is not completed within 15 minutes, the hold is released and the room becomes available again.
- When a guest selects a room, the trip total updates dynamically to reflect that room's configured price.
- On booking confirmation, the selected room is marked as reserved (or fully unavailable if it has reached capacity), and the price is locked to the guest's record.
- Operators can add or remove rooms from a departure at any time. Removing a room that is already assigned to a confirmed booking requires reassigning that booking first.
- Room inventory is configured per departure. The same trip can have different room configurations across departure dates.

5.2 Tracking Room Preferences (No Inventory Configured)

**User Story | System / Owner or Operator**

As an Owner or Operator, when a departure does not have room inventory configured, I want the room preferences captured at registration to be stored against each Traveler on Trip record and visible from the departure view, so that I can assign rooms manually.

**Acceptance Criteria:**

1. Room preference (One bed - with partner / One bed - solo / Two beds - with friend / Two beds - pairing requested) is captured at guest registration and stored against the Traveler on Trip record.
2. Bed type preference (King/Double or Two Beds) is captured at registration and stored against the Traveler on Trip record.
3. Operators can view a rooming summary for each departure showing: count of each rooming preference type, guests awaiting room assignment, and guests already assigned.
4. Rooming preferences are visible on the individual booking record and Traveler on Trip record.

5.3 Assigning Rooms

**User Story | Owner or Operator**

As an Owner or Operator, I want to assign or reassign rooms to guests from the platform so that all room allocations are recorded centrally and reflected on each booking.

**Acceptance Criteria:**

- Room assignments are made per Traveler on Trip record, not per booking.
- For departures with room inventory configured: guests select a specific room number during registration. The operator can reassign rooms manually from the departure room management view if needed.
- For departures without room inventory: operator assigns rooms manually from the departure room management view. Operator can assign a room type group (e.g. Solo Room, Double Room, Twin Room) or a specific room number.
- Auto-grouping by room preference is available for preference-only departures. The operator can then adjust assignments manually.
- Room assignments are saved against each Traveler on Trip record and reflected immediately on both the Traveler on Trip record and the parent booking record.

5.4 Rooming List Export

**User Story | Owner or Operator**

As an Owner or Operator, I want to export the rooming list for a departure so that I can share it with accommodation providers without manual reformatting.

**Acceptance Criteria:**

- Export is available from the departure view.
- The export produces one row per Traveler on Trip record, not one row per booking. A booking for two travelers produces two rows in the export.
- Each row includes: first name, last name, preferred name, rooming preference, bed type preference, dietary requirements, room assignment (if set), and the booking reference the traveler is registered under.
- Export format: CSV.
- Export reflects Traveler on Trip records linked to confirmed bookings only.

**6\. TRIP PAGE & WEBSITE MANAGEMENT**

6.1 Trip Page

**User Story | Guest**

As a Guest, I want to view a fully detailed trip page so that I can decide whether the trip is right for me before registering.

**Acceptance Criteria:**

- The trip page is accessible at the correct URL
- The page contains the following tabs, each accessible via navigation links: Trip overview (default) / Itinerary / Accommodations / What's Included / Trip Notes.
- The trip overview shows hero image, title, short description, full description, price, and available departures with Register Now CTAs.
- Sold-out departures show a Sold-Out label and Join Waitlist CTA if waitlist is enabled.
- Closed and cancelled departures are not shown on the trip page.
- All content changes made in the platform take effect on the website immediately on saving.
- SEO title, description, and keywords configured on the trip are applied to the trip page.

6.2 Trip Calendar

**User Story | Guest**

As a Guest, I want to see all available departure dates across all trips on a trip calendar so that I can find a departure that fits my schedule.

**Acceptance Criteria:**

- The trip calendar shows all open departures across all trips, filterable by destination, region, and date range.
- Each entry shows: trip name, departure date, price, available spaces, and a Register Now link.
- Sold-out departures show a Sold Out label and Join Waitlist link if enabled.
- Cancelled departures are not shown.

**7\. TRIP CONFIGURATION & MAINTENANCE**

7.1 Publishing Control

**User Story | Owner or Operator**

As an Owner or Operator, I want to control each trip's publish status so that I can prepare trips internally before making them live.

**Acceptance Criteria:**

- Each trip has a publish status: Draft, Published, or Inactive.
- Draft and Inactive trips are not shown on the website or in the navigation.
- Published trips are visible and bookable, subject to departure availability.
- Status changes take effect immediately.

7.2 Near-Departure Availability Warning

**User Story | System / Guest**

As a System, when a departure's date is within 90 days of today, I want the registration flow to display an availability warning without blocking the guest from proceeding, so that Detours can still capture registrations while keeping guests informed.

**Acceptance Criteria:**

- The system checks the number of days between today and the departure date on every registration page load.
- The 90-day threshold is configurable per operator.
- When the threshold is met, a warning banner is shown across Steps 1, 3, and 4 of the registration flow.
- The guest is not blocked from completing the registration.

7.3 Post-Trip Charges

**User Story | Owner or Operator**

As an Owner or Operator, I want to raise additional charges against bookings on a completed departure so that unexpected post-trip costs can be formally billed to the correct guests.

**Acceptance Criteria:**

- Operator can raise a post-trip charge from the departure view once the departure status is set to Completed.
- Charge record requires: description, amount, and which guests it applies to.
- Post-trip charges appear on the booking record and in financial reports.
- Guest receives an itemised email/notification with a payment link.

7.4 Audit History

**User Story | Owner or Operator**

As an Owner or Operator, I want to see a history of changes made to a trip and its departures so that I can understand what changed, when, and by whom.

**Acceptance Criteria:**

- Change log records: field changed, old value, new value, user who made the change, and timestamp.
- Log is read-only and cannot be edited or deleted.

7.5 Internal Notes & Tags

**User Story | Owner or Operator**

As an Owner or Operator, I want to add internal notes and tags to trips and departures so that staff have important contexts that are not visible to guests.

**Acceptance Criteria:**

- Free-text internal notes available on both trip records and departure records.
- Tags are configurable by the operator.
- Notes and tags are never shown to guests.

**8\. EMAIL MANAGEMENT**

**Context:** All emails currently sent via Salesforce or the Django backend for Detours and Mawari will be migrated to and maintained from the Kapuli Platform. Operators manage email templates in Kapuli. All dynamic content referenced in templates (guest name, trip name, dates, deadlines, amounts, links, etc.) is automatically populated by the platform - no manual data entry is required to trigger any email. The complete list of all backend-generated and Salesforce-maintained emails for Detours and Mawari is in this [attached document.](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQCdE8uMJ9DzQIZQSP6207iEAZDlTQA83HnvD_agugAiZXs?e=tamjP1)

8.1 Email Template Management

**User Story | Owner (Admin)**

As an Owner, I want to create and manage email templates in the Kapuli Platform so that all outgoing emails for Detours and Mawari use the correct content and branding without manual intervention.

**Acceptance Criteria:**

- Operators can create and edit email templates from Settings → Email Templates in the platform.
- Each template is linked to a specific email trigger (e.g. registration confirmation, waitlist confirmation, cancellation).
- Templates support dynamic content fields (e.g. \[First Name\], \[Trip Name\], \[Departure Date\]) that are automatically populated by the platform when the email is sent.
- All dynamic fields used in a template must have a corresponding data source in the Kapuli Platform. No field should require manual input to populate.
- Separate templates can be configured per brand (Detours and Mawari).
- A preview of the populated email (with example data) is available before saving a template.
- Changes to a template take effect immediately for all subsequent emails triggered by that event.

8.2 Email Register - Trip-Relevant Emails

The following emails are relevant to trip management. All must be triggered automatically by the platform based on the events listed. Templates are maintained by the operator in Kapuli.

Customer-Facing Emails

| **#** | **Email Type**                       | **Trigger**                                                            | **Applies To**   | **Key Dynamic Content**                                                                                                                                                                                                                                                         |
| ----- | ------------------------------------ | ---------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Welcome Email with Login Credentials | New guest account created at registration                              | Detours + Mawari | Guest first name, last name, email address, temporary password, login URL, cross-platform login note (same credentials work for both Detours and Mawari)                                                                                                                        |
| 2     | Welcome Email (booking confirmed)    | Booking deposit paid and trip confirmed                                | Detours + Mawari | Guest first name, trip name, departure city, start date, end date city, end date, arrival time and airport code, room type and partner details, pre-trip requirements deadline date, balance charge notice if departure is within 90 days, guest email (username), account link |
| 3     | ACH Payment Processing Email         | ACH payment submitted and moved to processing                          | Detours only     | Guest first name, trip name, payment amount, ACH processing timeline notice                                                                                                                                                                                                     |
| 4     | ACH Payment Confirmed Email          | ACH payment settled                                                    | Detours only     | Guest first name, trip name, confirmed payment amount, booking fully paid confirmation                                                                                                                                                                                          |
| 5     | Cancellation Email                   | Booking or trip cancellation processed                                 | Detours + Mawari | Guest first name, trip name, departure start date, credit note if applicable, contact link for insurance documentation                                                                                                                                                          |
| 6     | Cancellation Credit Email            | Credit issued to guest account following cancellation                  | Detours + Mawari | Guest first name, credit amount, account link to view credit                                                                                                                                                                                                                    |
| 7     | Waitlist Confirmation Email          | Guest joins a waitlist for a sold-out departure                        | Detours + Mawari | Guest first name, trip name, departure date, waitlist position (if shown), contact info                                                                                                                                                                                         |
| 8     | Waitlist Spot Available Email        | A spot becomes available on a waitlisted departure                     | Detours + Mawari | Guest first name, trip name, departure date, time-limited booking link, link expiry deadline                                                                                                                                                                                    |
| 10    | Pre-Trip Requirement Overdue Email   | Pre-trip requirements deadline has passed with items still outstanding | Detours + Mawari | Guest first name, due date, list of outstanding requirements, account link                                                                                                                                                                                                      |

Admin Notification Emails

| **#** | **Email Type**                 | **Trigger**                                                  | **Applies To**   | **Key Dynamic Content**                                                                                           |
| ----- | ------------------------------ | ------------------------------------------------------------ | ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| A1    | New Registration Notification  | A new traveler completes trip registration                   | Detours + Mawari | Traveler full name, trip name, trip dates, group code, admin profile URL, flagged traveler notice (if applicable) |
| A3    | Welcome Email CC (Mawari only) | Welcome email sent to a Mawari traveler - admin team is CC'd | Mawari only      | Same content as the customer welcome email                                                                        |

**10\. GUEST LIFECYCLE - TRIP-RELEVANT POLICIES**

**Context:** This section captures the Detours policies directly relevant to how trip and booking records are managed in Kapuli. Full requirements for bookings, payments, and credits will be addressed in their respective modules.

10.1 Changes, Cancellations & Trip Switching

| **Timing**                      | **Trip Switch**                                            | **Cancellation**                                     | **Self-Service?**           |
| ------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------- | --------------------------- |
| 180+ days before departure      | Allowed at no cost - full deposit transferable to new trip | Full deposit retained as credit for future trips     | No - operator-assisted only |
| 120-179 days before departure   | Not applicable                                             | 50% of deposit forfeited; 50% retained as credit     | No - operator-assisted only |
| Under 120 days before departure | Not permitted                                              | Full deposit and any balance forfeited               | No - operator-assisted only |
| Operator-initiated cancellation | Not applicable                                             | 100% of payments refunded or credited with no expiry | Not applicable              |

- Trip switches and cancellations are never self-service for Detours. Guests cannot initiate these from their account.
- All changes are processed by the Detours team and recorded in the platform. The platform then applies the correct credit or forfeiture amount based on the configured policy.

10.2 Loyalty & Milestone Credits - Policy Reference

| **Credit Type**                                                | **Trigger**                               | **Amount** | **Notes**                                                                     |
| -------------------------------------------------------------- | ----------------------------------------- | ---------- | ----------------------------------------------------------------------------- |
| Loyalty Credit                                                 | Departure marked Completed                | \$100      | Issued to each traveler on the completed departure. Excludes milestone trips. |
| Milestone - 5th trip                                           | 5th completed trip recorded for traveler  | \$500      | Replaces the standard \$100 for that trip.                                    |
| Milestone - 10th / 15th / 20th trip (and every 5th thereafter) | 10th, 15th, 20th+ completed trips         | \$1,000    | Replaces the standard credit for those trips.                                 |
| Referral Credit                                                | Referred friend pays deposit on a booking | \$100      | Issued to the referring traveler. Tracked via referral code at registration.  |

**Note:** When a departure is marked as Completed in the platform, loyalty and milestone credits are automatically evaluated and issued to all eligible travelers on that departure. Full credit requirements are in the Credits and Rewards Management module.