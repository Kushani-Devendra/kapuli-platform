**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Booking Lifecycle Module - v1.0

**Terminology - Traveler on Trip is now Guest on trip:** From this document onwards, the Traveler on Trip is referred to as the Guest on trip. This aligns with the user roles defined for the Kapuli Platform. A Guest on trip is equivalent to the Traveler on Trip used in Detours Salesforce today.

| **Term**            | **Definition**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary Guest       | The guest who owns the booking. Has a full Guest Profile on Kapuli. All payments, statement of account, and financial history belong to the primary guest. They log in to the traveler portal, manage their profile, make payments, and complete pre-trip requirements for themselves and any secondary guests on the booking.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Secondary Guest     | Any additional guest registered under the same booking. Secondary is a role recorded on the Guest on trip (ToT) for that booking not a distinct account type. A companion added to a booking is given an ordinary Guest Account, the same type used for a Primary Guest, created at the time of registration (see Guest Profiles & Traveler Portal Section 1.4). A guest acting as Secondary does not have portal access at this stage and this is deferred to post-Detours onboarding - and receives no account or booking communications. Their account holds their own Guest on trip (ToT), which holds trip-specific details: personal information, room selection, dietary requirements, and pre-trip requirements. All pre-trip requirements for secondary guests are completed by the primary guest from the primary guest's own portal. |
| Guest on trip (ToT) | One record per individual traveler on a booking. Holds all trip-specific details: personal info, room, flight details, pre-trip requirements, and dietary requirements. The primary guest's Guest on trip (ToT) also shows their cost breakdown. Secondary guest on trip (ToT)s show cost details for operator reference but carry no payment transactions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Booking             | The parent record owned by the primary guest. Contains the booking reference, statement of account, payment history, and links to all Guest on trip (ToT)s. Only the primary guest can view the full, consolidated statement of account and only the primary guest can make a payment - but the individual payment transactions behind it are recorded against each Guest on trip (ToT) they were paid toward, not only the primary's own. See Section 6.2 (Financial Summary) and Payment Processing & Transactions Section 3.3.                                                                                                                                                                                                                                                                                                               |

**Context:** Financial visibility: the statement of account and all payments always belong to the primary guest's booking. The cost breakdown per guest is visible to operators from the booking view in Kapuli and to the primary guest from their traveler portal. Pre-trip requirements are tracked per Guest on trip (ToT) - the primary guest completes requirements for secondary guests on their behalf.

**1\. REGISTRATION FLOW OVERVIEW**

| **Step** | **Name**            | **Purpose**                                                                                                                                                                                                                |
| -------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Your Details        | Primary guest enters contact details, personal information, trip preferences, and additional details. Referral/coupon code captured here.                                                                                  |
| 2        | Additional Guest(s) | Primary Guest optionally adds one or more Secondary Guests with their own details. Maximum guests per booking is configured at the brand, trip, or departure level (Detours default: 2 total, meaning 1 additional guest). |
| 3        | Pay Deposit         | Guest reviews booking summary and pays - credit card via Stripe or ACH bank transfer with a \$50 discount.                                                                                                                 |
| 4        | Confirmation        | Booking confirmed. New vs returning guest messaging shown. Post-registration emails triggered.                                                                                                                             |

**2\. STEP 1 - YOUR DETAILS**

2.1 Booking Summary Display

**User Story | Guest**

As a Guest, I want to see the details of my selected trip and departure clearly before entering my information so that I can confirm everything is correct before I start.

**Acceptance Criteria:**

| **Element**                    | **Behaviour**                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| Trip hero image                | Displayed at the top of the booking summary panel.                                   |
| Trip name                      | Prominently displayed. e.g. 15 Days in Sri Lanka.                                    |
| Departure date and city        | Format: From: \[Date\] \[City\].                                                     |
| Return date and city           | Format: To: \[Date\] \[City\].                                                       |
| Total price (USD)              | Primary price displayed. e.g. \$5,200 USD.                                           |
| Approximate secondary currency | Displayed below USD. e.g. approx. EUR 4,489. Rate is from a live FX feed.            |
| Sub-90-day warning banner      | If departure is within 90 days of today, a warning banner is shown. See Section 2.2. |

2.2 Sub-90-Day Availability Warning

**User Story | Guest / System**

As a Guest, when the selected departure is within 90 days of today, I want to see a clear notice that availability cannot be immediately confirmed so that I do not make non-refundable commitments before speaking to Detours.

**Detours Input:** The sub-90-day warning currently on the Detours site reads: "This trip begins in less than 90 days and, as a result, cannot be immediately confirmed. Please contact us directly to confirm trip availability before proceeding with your trip and international flight bookings.

**Acceptance Criteria:**

- The system calculates days between today and the departure date on every registration page load.
- The 90-day threshold is configurable per operator.
- When the threshold is met, the warning banner is displayed on Steps 1, 3, and 4.
- The guest is not blocked from proceeding - the form remains fully open.

2.3 Registration Step Indicator

**User Story | Guest**

As a Guest, I want to see a clear visual indicator of which step I am on so that I know how many steps remain before my booking is complete.

**Acceptance Criteria:**

- Four steps displayed across all registration pages: 1. Your Details / 2. Additional Guest / 3. Pay Deposit / 4. Confirmation.
- Each step has a distinct icon: form icon (Step 1), person icon (Step 2), dollar icon (Step 3), checkmark icon (Step 4).
- Current and completed steps are visually distinct from upcoming steps.

2.4 Contact Details

**User Story | Guest**

As a Guest, I want to enter my contact details at the start of registration so that the operator has accurate information to communicate with me.

**Acceptance Criteria:**

| **Field**              | **Type**     | **Required** | **Notes**                                                                                                                                  |
| ---------------------- | ------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Email Address          | Text (email) | Yes          | Primary identifier. Used for account creation and all booking communications.                                                              |
| Primary Phone Number   | Text (phone) | Yes          |                                                                                                                                            |
| Secondary Phone Number | Text (phone) | No           | Additional contact number.                                                                                                                 |
| Travel Agent Email     | Text (email) | No           | For registered travel agents. Helper text: "Registered travel agents, enter your email here."                                              |
| Referral / Coupon Code | Text         | No           | Helper text: "If you received a referral code, enter it here." Validated against active codes on submission. Stored on the booking record. |

2.5 Personal Details

**User Story | Guest**

As a Guest, I want to enter my personal details during registration so that the operator has accurate traveler information on record.

**Acceptance Criteria:**

| **Field**                       | **Type** | **Required** | **Notes**                                                                               |
| ------------------------------- | -------- | ------------ | --------------------------------------------------------------------------------------- |
| First Name (Given Name)         | Text     | Yes          | Validation note: "Please ensure this matches your passport info."                       |
| Middle Name                     | Text     | No           |                                                                                         |
| Last Name (Family Name)         | Text     | Yes          | Validation note: "Please ensure this matches your passport info."                       |
| Preferred First Name (Nickname) | Text     | No           | Helper text: "Name you'd prefer to be called." Stored as Nickname on the guest profile. |
| Citizenship                     | Dropdown | Yes          | Default: blank.                                                                         |
| Date of Birth                   | Date     | Yes          | Format: YYYY-MM-DD.                                                                     |
| Gender                          | Radio    | Yes          | Options: Male / Female / X / Other.                                                     |
| Street Address (Line 1)         | Text     | Yes          |                                                                                         |
| Street Address (Line 2)         | Text     | No           |                                                                                         |
| City                            | Text     | Yes          |                                                                                         |
| State / Province                | Text     | No           |                                                                                         |
| Zip / Postal Code               | Text     | Yes          |                                                                                         |
| Country                         | Dropdown | Yes          | Default: blank.                                                                         |

2.6 Room Selection or Preference

**User Story | Guest**

As a Guest, I want to select or specify my room during registration so that my accommodation is confirmed or noted before my trip.

**Context:** This step behaves differently depending on whether the departure has room inventory configured. When inventory is set up, the guest selects a specific room number. When it is not set up, the guest states a rooming preference and the operator assigns rooms manually after registration.

When Room Inventory Is Configured on the Departure

**Acceptance Criteria:**

| **Field**      | **Type**    | **Required** | **Notes**                                                                                                                                                                                               |
| -------------- | ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Room selection | Room picker | Yes          | The guest first selects their rooming preference and bed type. These selections are then used to sort and filter the available rooms shown in the room picker. The guest selects from filtered results. |

When No Room Inventory Is Configured on the Departure

**Acceptance Criteria:**

| **Field**           | **Type** | **Required** | **Options**                                                                                                                                                                                  |
| ------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rooming Preference  | Radio    | Yes          | One bed - traveling with my partner / One bed - traveling solo (private room upgrade applicable) / Two beds - traveling with a friend / Two beds - please pair me with another solo traveler |
| Bed Type Preference | Radio    | Yes          | King/Double Bed / Two Beds. Conditionally enabled based on rooming preference.                                                                                                               |

- Rooming preference and bed type are stored on the Guest on trip (ToT). The operator assigns rooms manually from the departure room management view after registration.

**Cross-Reference:** Room inventory setup per departure is covered in the Trip Management module - Section 5.1.

**Open Question:** When a guest selects their rooming preference and available rooms are shown, should this room selection happen inline within the Detours registration form - or should the guest be redirected to the Kapuli platform to select their room (as described in the Room Inventory Management module) and then redirected back to complete the booking?

2.7 Additional Details

**User Story | Guest**

As a Guest, I want to provide additional details about my requirements so that the operator can prepare appropriately.

**Acceptance Criteria:**

| **Field**                               | **Type**             | **Required** | **Notes**                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------- | -------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Traveling Partners                      | Text (free-form)     | No           | "solo" if traveling alone. For returning guests who are adding a companion, the system displays a list of past secondary guests associated with their profile. If they select an existing guest, the guest details are auto populated. If the companion is not in the list, the primary guest enters details manually as a new guest. |
| Dietary Requirements                    | Text (free-form)     | No           | Stored on Guest on trip (ToT).                                                                                                                                                                                                                                                                                                        |
| Where did you FIRST hear about Detours? | Dropdown + free text | No           | Dropdown options: Search engine / Social media / Friend / Travel agent / Other. Free text for detail. Stored on guest profile as How Did You Hear.                                                                                                                                                                                    |
| Comments                                | Text (free-form)     | No           | General open comments. Stored on Guest on trip (ToT).                                                                                                                                                                                                                                                                                 |

2.8 Terms & Conditions

**User Story | Guest**

As a Guest, I want to review and accept the operator's terms and conditions before proceeding so that I understand the booking rules before committing.

**Acceptance Criteria:**

- Checkbox is required before proceeding to Step 2.
- Label links to the operator's Terms & Conditions page and Booking Conditions page as separate links. These URLs are configured by the operator in platform settings.
- The form cannot be submitted with this checkbox unchecked.
- Agreed to terms status is stored on the Guest on trip (ToT).

2.9 Returning Guest Detection

**User Story | System / Guest**

As a System, when a guest enters an email address at Step 1 that matches an existing guest profile, I want to prompt them to log in before continuing, so that their booking is linked to their existing account and their profile data is pre-filled.

**Context:** Guests cannot create their own profile. Profiles are created automatically upon first registration. If a returning guest begins a new registration without logging in, the system detects their email on Step 1 and prompts them to log in before proceeding.

**Acceptance Criteria:**

- When the guest clicks Continue at Step 1, the system checks whether the email address entered matches an existing guest profile.
- If no match is found, the guest proceeds to Step 2 as normal (new guest flow).
- If a match is found, the guest is shown a prompt: "It looks like you already have an account. Please log in to continue your registration."
- The prompt includes a Log In button. The guest is not able to proceed to Step 2 without logging in.
- When the guest clicks Log In, they are directed to the login page. All fields they have already filled in on Step 1 are saved in the session.
- After logging in, the guest is redirected back to Step 1 of the registration form. All fields they had filled in are retained - they do not need to re-enter any information.
- The guest continues from Step 1 through the rest of the registration as a logged-in returning guest.

**3\. STEP 2 - ADDITIONAL GUEST**

3.1 Additional Guest Prompt

**User Story | Guest**

As a Guest, I want to be clearly invited to add a traveling companion so that I can include their details in the same booking without a separate registration.

**Acceptance Criteria:**

- Section heading: "Additional Guest."
- Helper text: "Traveling with a partner or another guest? Add their details here to book together!"
- The number of Secondary Guest panels available is determined by the maximum guests per booking setting for this departure (brand default, overridable at trip and departure level). For Detours the default is 2 total guests, so Step 2 allows one Secondary Guest panel only.
- An expandable traveler details panel is shown with a close (x) button to dismiss it if traveling alone.
- If the guest closes the panel, no additional guest is added to the booking.

3.2 Additional Guest Fields

**User Story | Guest**

As a Guest, I want to enter my Secondary Guest's details in the same flow so that all travelers on the booking are formally recorded.

**Acceptance Criteria:**

| **Field**                           | **Type**             | **Required**          | **Notes**                                                                                     |
| ----------------------------------- | -------------------- | --------------------- | --------------------------------------------------------------------------------------------- |
| Email Address                       | Text (email)         | Yes                   | Used to link the companion to their own guest profile for future direct bookings.             |
| Primary Phone Number                | Text (phone)         | Yes                   |                                                                                               |
| First Name                          | Text                 | Yes                   | Passport match note displayed.                                                                |
| Middle Name                         | Text                 | No                    |                                                                                               |
| Last Name                           | Text                 | Yes                   | Passport match note displayed.                                                                |
| Preferred First Name                | Text                 | No                    |                                                                                               |
| Citizenship                         | Dropdown             | Yes                   |                                                                                               |
| Date of Birth                       | Date                 | Yes                   | Format: YYYY-MM-DD.                                                                           |
| Gender                              | Radio                | Yes                   | Male / Female / X / Other.                                                                    |
| Street Address (Line 1)             | Text                 | Yes                   |                                                                                               |
| Street Address (Line 2)             | Text                 | No                    |                                                                                               |
| City                                | Text                 | Yes                   |                                                                                               |
| State / Province                    | Text                 | No                    |                                                                                               |
| Zip / Postal Code                   | Text                 | Yes                   |                                                                                               |
| Country                             | Dropdown             | Yes                   |                                                                                               |
| Room selection / Rooming Preference | Radio or Room picker | Yes                   | Same as primary guest - room selection if inventory is configured, rooming preference if not. |
| Bed Type Preference                 | Radio                | Yes (preference-only) | King/Double Bed / Two Beds. Only shown when no inventory is configured.                       |
| Traveling Partners                  | Text (free-form)     | No                    |                                                                                               |
| Dietary Requirements                | Text (free-form)     | No                    |                                                                                               |
| Inbound Flight Number               | Text                 | No                    |                                                                                               |
| Inbound Flight Arrival Date         | Date                 | No                    |                                                                                               |
| Inbound Flight Arrival Time         | Time                 | No                    |                                                                                               |
| Return Flight Number                | Text                 | No                    |                                                                                               |
| Return Flight Departure Date        | Date                 | No                    |                                                                                               |
| Return Flight Departure Time        | Time                 | No                    |                                                                                               |

- Flight booking preference, travel agent email, referral/coupon code, "where did you hear about us," and comments are not collected for the additional guest.
- The Secondary Guest's email is stored and used to automatically link future direct bookings to their own guest profile.

3.3 Real-Time Total Update

**User Story | Guest / System**

As a Guest, I want the booking total to update in real time when I add or remove an additional guest so that I always see an accurate total before paying.

**Acceptance Criteria:**

- Booking total recalculates immediately when a guest is added or removed, and when a room is selected or changed.
- When room inventory is configured, the booking total reflects the sum of each guest's selected room price. When no inventory is configured, the total is based on the base trip price per guest.
- Both USD and secondary currency equivalent amounts update accordingly.
- **Scope for Detours onboarding: total updates driven by guest count and room selection only. Add-ons and extensions will trigger total updates in a later phase once those features are automated.**

**4\. STEP 3 - PAY DEPOSIT**

4.1 Booking Summary at Payment Step

**User Story | Guest**

As a Guest, I want to see a full summary of my booking before paying so that I can confirm everything is correct before committing funds.

**Acceptance Criteria:**

| **Element**                              | **Behaviour**                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trip image, name, dates, and cities      | Full trip summary shown.                                                                                                                                                                                                                                                                                                                             |
| Total price (USD and secondary currency) | Updated to reflect the number of travelers.                                                                                                                                                                                                                                                                                                          |
| Number of adults                         | Displayed as: X Adults.                                                                                                                                                                                                                                                                                                                              |
| Traveler summary list                    | Each registered traveler shown as: \[First Name\] \[Last Name\] - \[Room Number or Rooming Preference\]. Read-only at this stage.                                                                                                                                                                                                                    |
| Deposit amount                           | Format: Format: "A \$\[X\].00 USD deposit (approx. \[X\] EUR) is required to confirm your space on the trip." \[X\] is the per-guest deposit amount multiplied by the number of guests on this registration - e.g. two guests at a \$500 per-guest deposit shows as a single \$1,000 figure here, per Payment Processing & Transactions Section 1.3. |
| Currency disclaimer                      | "All charges made in USD. Local currency provided only as an estimate."                                                                                                                                                                                                                                                                              |

4.2 Payment Option 1 - Credit Card via Stripe

**User Story | Guest**

As a Guest, I want to pay my deposit by credit or debit card via a secure Stripe checkout so that I can confirm my booking immediately.

**Acceptance Criteria:**

- Clicking Pay with Card redirects the guest to a Stripe-hosted checkout page under the merchant name "Detours and Mawari."
- The guest can choose to pay in USD or the secondary currency. The live exchange rate is displayed.
- Supported payment methods: Card (Visa, Mastercard, Amex, JCB) and Stripe Link.

| **Stripe Checkout Field**     | **Type**        | **Required** | **Notes**                                                                                             |
| ----------------------------- | --------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| Currency selector             | Toggle          | Yes          | USD or secondary currency at live rate.                                                               |
| Email                         | Pre-filled text | Yes          | Pre-populated from registration email. Editable.                                                      |
| Card number                   | Stripe hosted   | Yes          |                                                                                                       |
| Expiry (MM/YY)                | Stripe hosted   | Yes          |                                                                                                       |
| CVC                           | Stripe hosted   | Yes          |                                                                                                       |
| Cardholder name               | Text            | Yes          |                                                                                                       |
| Country or region             | Dropdown        | Yes          | Pre-populated from registration country.                                                              |
| Save info for faster checkout | Checkbox        | No           | Stripe Link. Card is saved automatically for future trip balance charges regardless of this checkbox. |

**Note:** Regardless of the Stripe Link checkbox, the card is saved for automatic future balance charges. Consent disclosure text must be displayed as per the Stripe checkout screens. Confirm with Dilip that automatic card save is intentional and legally sufficient before build.

4.3 Payment Option 2 - ACH Bank Transfer with \$50 Discount

**User Story | Guest**

As a Guest, I want the option to pay by bank transfer in full for a discount, or a partial amount without one so that I have flexibility without losing the incentive for paying in full.

**Acceptance Criteria:**

- Option 2 displayed with heading: OPTION 2 - BANK TRANSFER (ACH).
- Full balance displayed in USD and secondary currency equivalent. (Note: secondary-currency figures are display estimates only - see Payment Processing & Transactions Section 1.6 for the authoritative exchange-rate handling.)
- An Amount field is offered, the same as for credit card payments (Section 4.2): it defaults to the full outstanding balance but is directly editable down to a partial amount, per Payment Processing & Transactions Section 2.3.
- If the guest submits the full outstanding balance as a single ACH transaction, the configured discount is displayed and applied once the payment settles: e.g. "Pay your full remaining balance by bank transfer and save \$50." If the guest edits the amount down - for example to pay the deposit and balance as separate ACH payments - the payment is processed the same way but without the discount, per Payment Processing & Transactions Sections 1.4 and 2.3.
- The balance (excluding the deposit) remains refundable until 90 days prior to departure, regardless of whether it was paid in full or in installments. Works with US and UK banks.
- The CTA triggers the ACH flow via Stripe/Plaid (Payment Processing & Transactions Section 1.2) for whatever amount is entered.
- When an ACH payment brings Balance Remaining to \$0 - whether in one full payment or as the last of several partial payments - the booking is marked as Fully Paid. A partial ACH payment that does not fully settle the balance leaves the booking in its current stage with a reduced Remaining Balance.
- The \$50 ACH discount is configured as a reward rule in the Kapuli Configurable Rewards Program - not hardcoded. Payment method trigger: ACH; reward type: flat \$50 discount; condition: full outstanding balance paid in a single transaction. See Payment Processing & Transactions Section 1.4 and Credits & Rewards Management Section 2.6 for the full rule definition.

**5\. STEP 4 - CONFIRMATION**

5.1 Sub-90-Day Warning (Repeated)

The sub-90-day availability warning from Step 1 is displayed again at the top of the confirmation page for near-term departures.

**Acceptance Criteria:**

- Same banner and text as Steps 1 and 3. Shown only when departure is within 90 days of today.

5.2 Confirmation Messaging - New vs Returning Guest

**User Story | Guest / System**

As a Guest, I want to see a confirmation message relevant to whether I am new or returning so that I know exactly what to expect next.

**Detours Input:** Detours confirmation currently shows: "First trip with us? Check your inbox for an email containing your login information for your 'Your Trip' page." and "Returning traveler? Welcome back! Head over to your 'Your Trip' page to access your account using your existing login details."

**6\. GUEST ON TRIP (TOT)S (Traveler on Trip)**

**Context:** A Guest on trip (ToT) is created per individual guest on a booking. The Primary Guest has a full profile and account - their Guest on trip (ToT) is linked to their profile and includes their statement of account. Secondary Guests also have their own Guest Account. The same account type as a Primary Guest, per Guest Profiles & Traveler Portal Section 1.4 - but no portal login, no independent payment history, and no account or booking communications. Primary and Secondary are roles recorded on the Guest on trip (ToT), not different kinds of account. The sections below cover the full Guest on trip (ToT) structure for both primary and secondary guests, and how operators manage them from Kapuli.

6.1 Automatic Creation

**User Story | System**

As a System, I want to create one Guest on trip (ToT) per individual guest when a booking is confirmed so that every guest on the booking has their own complete record in the platform.

**Acceptance Criteria:**

- On booking confirmation, one Guest on trip (ToT) is created for the Primary Guest and one for each Secondary Guest registered under the booking.
- A booking for two guests creates two Guest on trip (ToT)s - both linked to the same parent booking reference.
- The Primary Guest's Guest on trip (ToT) is linked to their full guest profile. If no existing profile is found for the primary guest's email, a new guest profile is created automatically.
- **Secondary Guest on trip (ToT)s are linked to a Guest Account. The same account type used for any guest, not a distinct "Secondary Guest Account" entity and is created at the time of registration.**
- Each Guest on trip (ToT) is linked to the departure.
- Pre-trip requirements configured for the trip and departure are automatically assigned to each Guest on trip (ToT) individually. The primary guest completes requirements for secondary guests from their own portal on their behalf.

6.2 Guest on trip (ToT) - Field Reference

The following fields are maintained on each Guest on trip (ToT) in the Kapuli Platform. These reflect the existing data structure in Salesforce and Django.

Trip & Booking Details

| **Field**              | **Source**                | **Notes**                                                                                     |
| ---------------------- | ------------------------- | --------------------------------------------------------------------------------------------- |
| Trip name              | From departure            | The name of the trip this traveler is registered on.                                          |
| Trip code              | From departure            | The departure code. e.g. ASSE-DEC-1.                                                          |
| Departure start date   | From departure            |                                                                                               |
| Departure end date     | From departure            |                                                                                               |
| Booking reference      | From booking              | The parent booking reference. Links back to the booking record.                               |
| Brand                  | From trip                 | Detours or Mawari.                                                                            |
| Stage                  | System-managed            | Tracks the traveler's lifecycle stage. See Section 6.3.                                       |
| Referral / Coupon Code | From booking registration | The code entered at registration (if any). Used for agency tracking and discount application. |
| Commission Amount      | Calculated                | Commission payable for agency bookings where a coupon code was applied.                       |

Traveler Personal Details

| **Field**                       | **Source**                         | **Notes**                                                                 |
| ------------------------------- | ---------------------------------- | ------------------------------------------------------------------------- |
| First Name (Given Name)         | From registration                  |                                                                           |
| Middle Name                     | From registration                  |                                                                           |
| Last Name (Family Name)         | From registration                  |                                                                           |
| Preferred First Name (Nickname) | From registration                  | Name used by the trip leader and in communications.                       |
| Email Address                   | From registration                  |                                                                           |
| Primary Phone Number            | From registration                  |                                                                           |
| Secondary Phone Number          | From registration                  |                                                                           |
| Date of Birth                   | From registration                  |                                                                           |
| Age                             | Calculated                         | Calculated from date of birth. Read-only.                                 |
| Gender                          | From registration                  |                                                                           |
| Citizenship                     | From registration                  |                                                                           |
| Street Address                  | From registration                  | Full address including line 1, line 2, city, state, country, postal code. |
| Passport Number                 | From guest profile or direct entry | Editable by operator.                                                     |
| Passport Expiry Date            | From guest profile or direct entry | Editable by operator.                                                     |

Trip Preferences & Additional Details

| **Field**                           | **Source**        | **Notes**                                                                                                                                                                                                              |
| ----------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Room selection / Rooming Preference | From registration | If inventory was configured: the specific room number selected by the guest. If no inventory: the rooming preference stated (One bed with partner / One bed solo / Two beds with friend / Two beds pairing requested). |
| Bed Type Preference                 | From registration | King/Double Bed or Two Beds.                                                                                                                                                                                           |
| Traveling Partners                  | From registration | Name(s) of travelers they want to be grouped with.                                                                                                                                                                     |
| Dietary Requirements                | From registration | Communicated to trip leader and accommodation providers.                                                                                                                                                               |
| Comments                            | From registration | General comments entered at registration.                                                                                                                                                                              |
| Agreed to Terms                     | From registration | Yes / No. Captured at Step 1 of registration.                                                                                                                                                                          |

Emergency & Health Details

| **Field**               | **Source**                         | **Notes**                              |
| ----------------------- | ---------------------------------- | -------------------------------------- |
| Emergency Contact Name  | From guest profile or direct entry | Editable by operator and by guest      |
| Emergency Contact Phone | From guest profile or direct entry | Editable by operator and by guest      |
| Insurance Provider      | Direct entry by operator or guest  | Name of the travel insurance provider. |
| Insurance Policy Number | Direct entry by operator or guest  | Policy reference number.               |

Flight Details

| **Field**                    | **Source**        | **Notes**                                                                                                |
| ---------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------- |
| Flight Booking Flag          | From registration | Indicates the guest has opted for Detours to arrange their flight for an additional \$50 fee.            |
| Flight Booked                | Operator-updated  | Indicates whether the flight has been arranged by Detours. Only editable when Flight Booking Flag is on. |
| Inbound Flight Number        | From registration | Guest's self-arranged inbound flight.                                                                    |
| Inbound Flight Arrival Date  | From registration |                                                                                                          |
| Inbound Flight Arrival Time  | From registration |                                                                                                          |
| Return Flight Number         | From registration | Guest's self-arranged return flight.                                                                     |
| Return Flight Departure Date | From registration |                                                                                                          |
| Return Flight Departure Time | From registration |                                                                                                          |

Financial Summary

**Note:** Only the Primary Guest can make a payment, and only the Primary Guest can view the consolidated statement of account for the whole booking. That said, every Guest on trip (ToT) Primary or Secondary carries its own payment transactions and its own running balance for its own attributed cost (e.g. its own room price), the same way each guest's own pre-trip requirements are tracked individually even though the Primary Guest manages them all. A Secondary Guest on trip (ToT) is updated with Payment transactions reflecting its own deposit and balance being paid, even though the Secondary Guest never initiates the payment and never sees a statement of account of their own. See Payment Processing & Transactions Section 3.3 for the full allocation mechanics. From the operator view in Kapuli and from the Primary Guest's traveler portal, both the per-guest breakdown and the consolidated total are visible.

| **Field**                | **Applies To**        | **Notes**                                                                                                                                                                                                                                                                                                  |
| ------------------------ | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Subtotal                 | Primary and Secondary | Base trip cost plus any additional costs attributed to this guest (e.g. room price).                                                                                                                                                                                                                       |
| Commission Amount        | Primary and Secondary | Commission for agency bookings. Default: \$0.00.                                                                                                                                                                                                                                                           |
| Total                    | Primary and Secondary | Subtotal minus commission (primary) or just subtotal (secondary).                                                                                                                                                                                                                                          |
| Total Paid               | Primary and Secondary | Sum of all confirmed payments allocated to this specific Guest on trip (ToT), regardless of which guest's cost they were paying toward - the Primary Guest always initiates the payment, but the amount is recorded against whichever guest it was for. See Payment Processing & Transactions Section 3.3. |
| Pending Payment Amount   | Primary and Secondary | Amount due but not yet received, for this guest's own Deposit and/or Balance.                                                                                                                                                                                                                              |
| Balance Remaining        | Primary and Secondary | This guest's Total minus this guest's Total Paid. Read-only. The booking-level Balance Remaining shown to operators and the Primary Guest is the sum of every guest's own Balance Remaining.                                                                                                               |
| Balance Payment Due Date | Primary and Secondary | The date by which the full balance must be paid.                                                                                                                                                                                                                                                           |
| Pending Refund           | Primary and Secondary | Amount in a pending refund state, against this guest's own prior payments.                                                                                                                                                                                                                                 |
| Refunded Amount          | Primary and Secondary | Total amount refunded to date against this guest's own prior payments.                                                                                                                                                                                                                                     |

Operator Flags & Notes

| **Field**      | **Source**   | **Notes**                                                                          |
| -------------- | ------------ | ---------------------------------------------------------------------------------- |
| Internal Notes | Operator-set | General internal notes about this traveler on this trip. Not visible to the guest. |

6.3 Guest on trip (ToT) Stages

**User Story | System / Owner or Operator**

As an Owner or Operator, I want each Guest on trip (ToT) to have a clear stage indicating where that traveler sits in the booking lifecycle so that I can manage departures accurately.

| **Stage**       | **Description**                                                               |
| --------------- | ----------------------------------------------------------------------------- |
| Pending Payment | Registration completed. Deposit not yet received. 7-day hold active.          |
| Reserved        | Deposit received and confirmed. Traveler's space is secured on the departure. |
| Fully Paid      | Full balance received.                                                        |
| Cancelled       | Traveler has been cancelled from the departure. Space released.               |
| Closed          | Trip has been completed and the guest on trip (ToT) is closed.                |

- Stage transitions are driven by payment events and operator actions - they are not manually editable fields.
- When an operator marks a departure as Completed, all Guest on trip (ToT)s in Reserved or Fully Paid stage on that departure are automatically moved to Closed.

6.4 Transactions

**User Story | Owner or Operator / System**

As an Owner or Operator, I want to see a complete transaction history on each Guest on trip (ToT) so that I have a full financial audit trail per traveler.

**Acceptance Criteria:**

| **Transaction Type**  | **Description**                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------- |
| Base Trip Cost        | The base cost of the trip. Added automatically when the Guest on trip (ToT) is created.     |
| Additional Cost       | Any additional costs charged to this traveler. e.g. Solo Room supplement, post-trip charge. |
| Payment - Credit Card | A credit card payment received via Stripe.                                                  |
| Payment - ACH         | A bank transfer payment received via Stripe ACH.                                            |
| Payment - Offline     | A manually recorded payment (cash or direct bank transfer).                                 |
| Refund                | A refund issued to the traveler.                                                            |
| Credit Applied        | A loyalty, cancellation, or manual credit applied to reduce the amount owed.                |

- Each transaction entry shows: type, line item description, amount, date, and reference.
- Transaction history is read-only. Corrections require a new reversal or adjustment entry - existing entries cannot be edited or deleted.

6.6 Operator Actions on a Guest on trip (ToT)

**User Story | Owner or Operator**

As an Owner or Operator, I want to be able to take key actions directly from a Guest on trip (ToT) so that I can manage individual travelers without navigating away.

**Acceptance Criteria:**

- Add Transaction - manually record an additional cost, offline payment, or adjustment against this traveler.
- Collect Payment - generate a payment link for this traveler to pay an outstanding amount.
- Flag / Unflag - mark the traveler as flagged with a reason, or remove an existing flag.
- Cancel - initiate a cancellation for this traveler. Triggers the cancellation policy calculation and credit issuance flow.
- Mark Stage as Complete - available when the departure is being closed. Moves the Traveler on Trip to Closed stage.

**7\. POST-REGISTRATION SYSTEM BEHAVIOUR**

7.1 Guest Profile Creation or Update

**User Story | System**

As a System, I want to automatically create or update a guest profile on registration completion so that traveler details are immediately available in the platform.

**Acceptance Criteria:**

- Guests cannot create their own profile. Profiles are created automatically by the system upon first confirmed registration.
- On registration completion, the system checks whether a guest profile exists for the Primary Guest's email address.
- If no profile exists (new guest): a guest profile is created with all details captured at registration. The system sends a welcome email to the guest containing their email address and a temporary password, with a note that the same credentials work for both Detours and Mawari.
- If a profile exists (returning guest): the booking is linked to the existing profile. Profile fields are updated only where new information has been provided.
- The guest account is shared across Detours and Mawari and the same login credentials and account work on both platforms, since there is a single Guest Account per person rather than a separate record per brand (Guest Profiles & Traveler Portal Section 1.1). This does not mean bookings are merged: each brand's portal shows only that brand's bookings, Guest on trip (ToT)s, and attached pre-trip requirements but the available credit balance is the one exception, always shown as the account's combined total (Guest Profiles & Traveler Portal Section 3.3).
- **A Guest Account is created for the secondary guest at registration. Their Guest on trip (ToT) is linked to this account. Portal access for secondary guests is deferred to Phase 2.**
- The "How did you hear" type and detail are stored on the guest profile.

**Cross-Reference:** Full guest profile fields and management requirements are covered in the Guest Profiles & Operator Guest Management modules.

7.2 Booking Record Creation

**User Story | System**

As a System, I want a booking record to be created immediately on registration completion so that the operator can see the new booking in the platform without delay.

**Acceptance Criteria:**

- Booking record is created with a unique booking reference.
- Booking status: Pending Payment (if deposit not yet paid) or Confirmed (if deposit paid via Stripe at Step 3).
- The referral/coupon code entered at registration is stored on the booking record.
- One Guest on trip (ToT) (Traveler on Trip) is created per individual guest on the booking - one for the Primary Guest and one per Secondary Guest. See Section 6.1.
- If room inventory was configured and a room was selected during registration, the selected room and its locked price are stored on each Guest on trip (ToT) on confirmation.
- Departure occupancy is updated automatically - one space per Guest on trip (ToT) created.

7.3 7-Day Deposit Hold

**User Story | Guest / System**

As a Guest, if I complete registration without paying my deposit, I want to know my space is held for 7 days so that I have time to arrange payment without losing my spot.

**Acceptance Criteria:**

- When registration is completed without a deposit, Guest on trip (ToT)s are created for all guests on the booking with stage Pending Payment. A 7-day hold is placed on the departure occupancy for the full number of guests on the booking (one space per Guest on trip (ToT)). The 7-day hold is tied to the primary guest's booking.
- If no deposit is received within 7 days, the booking is automatically cancelled and the held spaces are released back to the departure.

7.4 Post-Registration Email Triggers

**User Story | System**

As a System, I want the correct emails to be sent automatically on registration completion so that both the guest and operator are informed without manual intervention.

| **Email**                            | **Trigger**                                                         | **Recipient**                                                                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Welcome Email with Login Credentials | Registration complete + no existing profile found for Primary Guest | Primary Guest only and secondary guests hold a Guest Account but have no portal login access, so they do not receive login credentials or any other account/booking communication |
| Welcome Email (booking confirmed)    | Deposit payment confirmed                                           | Primary Guest only - the primary guest manages the booking for all guests                                                                                                         |
| New Registration Notification        | Registration complete                                               | Detours internal team                                                                                                                                                             |

**Cross-Reference:** Full email template and automation requirements are covered in the Email Management module.

**8\. BOOKING MANAGEMENT**

8.1 Booking Statuses

| **Status**              | **When Applied**                                                     |
| ----------------------- | -------------------------------------------------------------------- |
| Pending Payment         | Registration completed. Deposit not yet received. 7-day hold active. |
| Confirmed               | Deposit received.                                                    |
| Fully Paid              | Full balance received.                                               |
| Cancelled - Guest       | Guest-initiated cancellation, processed by operator.                 |
| Cancelled - Operator    | Operator-initiated cancellation.                                     |
| Cancelled - Non-Payment | Auto-cancelled after 7-day non-payment window.                       |
| Completed               | Departure marked as Completed by operator.                           |

8.1.1 Duplicate Booking Prevention

**User Story | System**

As a System, I want to prevent a guest from registering for a departure they are already booked on, so that duplicate bookings do not occur.

**Acceptance Criteria:**

- When a logged-in guest navigates to a trip page, the system checks whether they already have a confirmed booking on any of the listed departures.
- If a confirmed booking exists for a departure, that departure shows a 'Already Booked' indicator on the trip page itself - before the guest clicks Register Now.
- If a guest attempts to register for a departure they are already booked on, the registration is blocked with a clear message directing them to their existing booking.

8.2 Operator Booking Administration

**User Story | Owner or Operator**

As an Owner or Operator, I want to manage booking records from the platform so that I can maintain accurate records and provide good service to guests.

**Acceptance Criteria:**

- Operator can search for a booking by guest name, email, booking reference, or trip name.
- Operator can view the full booking record including: all Guest on trip (ToT)s, payment summary, referral/coupon code, and booking timeline.
- Operator can manually update booking status (e.g. confirm an offline payment, cancel).
- Operator can record an offline payment against the booking.
- Operator can add internal notes to the booking. Notes are not visible to guests.
- Operator can view the full booking event timeline: registration, payments received, emails sent, status changes.

8.3 Changes, Cancellations & Trip Switching

**User Story | Owner or Operator**

As an Owner or Operator, I want to process booking changes and cancellations from the platform with the correct policy applied automatically so that staff can handle these consistently.

| **Timing**                      | **Cancellation Outcome**                             | **Self-Service?**                                                                                    |
| ------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 180+ days before departure      | Full deposit retained as credit for future trips     | Yes - guest can cancel from their portal. System applies policy automatically.                       |
| 120-179 days before departure   | 50% forfeited; 50% retained as credit                | Yes - guest can cancel from their portal. System shows outcome and guest confirms before processing. |
| Under 120 days before departure | Full deposit and balance forfeited                   | Yes - guest can cancel from their portal. System shows outcome and guest confirms before processing. |
| Operator-initiated cancellation | 100% of payments refunded or credited with no expiry | Operator processes from the platform.                                                                |

- Guests can initiate a cancellation from their traveler portal. The system checks the cancellation policy configured in Brand Settings and applies the correct outcome automatically.
- Before the cancellation is processed, the guest is shown the policy outcome (amount forfeited, amount credited) and must confirm before the cancellation takes effect.
- On confirmation, the system cancels the booking, issues the correct credit or forfeiture, releases the departure spaces, and sends cancellation and credit emails automatically.
- The cancellation policy thresholds and credit percentages are configurable per brand in Brand Settings.
- The operator is notified when a guest self-cancels a booking.

8.4 Balance Payment & Automatic Charge

**User Story | Guest / System**

As a Guest, I want my outstanding balance to be charged to my card on file at the correct deadline so that my booking is settled without me needing to take any action.

**Acceptance Criteria:**

- The balance payment deadline is calculated as departure date minus the configured deadline days (90 days for Detours, 120 days for Mawari).
- On the balance payment deadline, the system automatically charges the outstanding balance to the card saved on file.
- Charge successful: Guest stage updates to Fully Paid. Guest receives a payment confirmation email.
- Charge failed: Operator notified immediately. Guest receives a payment failure notification with a direct payment link.

8.5 Post-Trip Charges

**User Story | Owner or Operator**

As an Owner or Operator, I want to raise post-trip charges against individual Guest on trip (ToT)s so that unexpected costs can be formally billed to the correct travelers.

**Acceptance Criteria:**

- Operator can raise a post-trip charge from the Guest on trip (ToT) after the departure is marked as Completed.
- Charge requires: description and amount.
- Guest receives an itemised notification with a direct payment link.
- Post-trip charge appears as an Additional Cost transaction on the Guest on trip (ToT) and in financial reports.

**9\. CONNECTION TO OTHER MODULES**

| **Module**                                                                                                                                 | **Connection**                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Trip Management](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQC0qZUmorufRaTcsVo2Of--AYqj2hSIZuaAD1JbO7spnEQ?e=ejVJTq)                  | Departure must be published and Open for Booking before registration is available. Deposit amount, balance deadline, and brand defaults are configured on the departure record. Occupancy updates when Guest on trip (ToT)s are created or cancelled.                                                                                   |
| [Pre-Trip Requirements Management](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQBQpQYcIxRmQqJKZvXzgj5CARwmTFfKGH1Xels_mt4Vkyc?e=H5Mc2W) | Pre-trip requirements configured on the trip and departure are automatically assigned to each Guest on trip (ToT) on creation. Compliance tracking is per Guest on trip (ToT).                                                                                                                                                          |
| Guest Profiles & Traveler Portal                                                                                                           | Guest profile is created or updated on registration. Guest on trip (ToT)s are accessible from the guest profile. The traveler portal shows the guest their bookings, Guest on trip (ToT) details, requirements, and payment history - filtered to the brand the guest is logged into, per Guest Profiles & Traveler Portal Section 1.1. |
| Operator Guest Management                                                                                                                  | Operators view and manage Guest on trip (ToT)s from the guest profile in the platform. Booking history, flags, and notes are all accessible from the operator guest view.                                                                                                                                                               |
| [Credits & Rewards](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQBSNHjQ-nKpRJvsPGkbRlnBAXvue_9JGn-IZb7iwnie0L0?e=kcBEaj)                | When a departure is Completed, loyalty and milestone credits are automatically issued to all travelers in Closed stage on that departure. When a booking is cancelled, cancellation credits are issued per the configured policy.                                                                                                       |
| Email Management                                                                                                                           | Post-registration emails, balance due reminders, payment confirmations, and cancellation notifications are all triggered by booking lifecycle events. Full email requirements are in the Email Management module.                                                                                                                       |

Attachements:  
<br/>1\. Detours booking conditions: <https://www.detourstravel.com/booking-conditions>  
2\. Detours loyalty and referral programs: <https://www.detourstravel.com/loyalty-referral-program>

3\. Mawari booking conditions: <https://mawaritravel.com/booking-conditions>

4\. Traveler on Trip Record in Django: [Traveler on Trip Record in Django.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQBlCq6jjHDBQru50cCQEaxJAYfYnpyUUJ4drJkE4-psfxU?e=9Nj8Nx)

5\. Traveler on Trip Record in Salesforce: [Traveler on trip record in SF.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQC9ycdrkYNzSZCTuc8skpMGAdEhWeDVxt8TOQebkaTqfOI?e=o5daYm)

7\. Traveler Account in Salesforce: [Traveler Account in SF.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQBeen5eVQ-QTL42mVgwt3APAQt_k_F0HpRM_XM-aTbWxDA?e=55bNlu)  
8\. Traveler Account in Django: [Traveler Account in Django.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQBlVlFvgkltR6azRalWdxmmASg1i2ujWWcz_cZh46ZnECc?e=QbeMc8)

9\. Booking Record in Salesforce: [Booking Record in SF.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQBedUCRG1Q2SYXvGtV6z1IjAXps_HRF4_vYxbrrSwXTDoo?e=rfs8R5)

10\. Booking Record in Django: [Booking Record in Django.png](https://nimidev-my.sharepoint.com/:i:/p/dilip/IQAESRROk46vR5pGFX3-f7HoARycXTMjH1xDd1xFnVsp-TA?e=57WNyF)