**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Guest Profiles & Traveler Portal - v1.0

**Context:** This document covers the guest-facing account experience on the Kapuli Platform - how guest profiles and Guest on trip (ToT)s are created, how guests access their account, and what they can see and do from the traveler portal. Both Primary and Secondary Guests have their own account and Guest on trip (ToT) on the platform. Portal login access covered in this document applies to Primary Guests only - Secondary Guest Accounts do not have portal login access for now; this is deferred to post-Detours onboarding. Note: Detours and Mawari each maintain a separate guest profile per brand for the same guest - see Section 1.1.

| **Term**            | **Definition**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary Guest       | The guest who owns the booking. Has a full guest profile (account) on Kapuli, and a Guest on trip (ToT) for each trip they are registered on. Logs in to the traveler portal to manage their profile, view bookings, make payments, and complete pre-trip requirements for themselves and secondary guests.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Secondary Guest     | The role held by an additional guest registered under someone else's booking, on that booking's Guest on trip (ToT). A Secondary Guest holds an ordinary Guest Account - the same account type as a Primary Guest - not a separate account type. Secondary is a role recorded on the Guest on trip (ToT) for that specific booking, not a property of the account itself.<br><br>A guest acting as Secondary does not have portal login access, and receives no account, welcome, or booking communications - these go to the Primary Guest only. If that same person later makes their own booking, they act as Primary Guest on it and receive the standard Primary Guest communications, using the same underlying account. See Section 1.4. |
| Guest Profile       | The guest's single account on the Kapuli Platform. There is one account per person, created automatically on their first confirmed registration with any brand, and reused for that same person across every brand in the tenant - Detours and Mawari do not each hold a separate account record for the same guest.<br><br>What is shown from the account is filtered by brand: bookings, Guest on trip (ToT)s, and pre-trip requirements displayed relate only to the brand currently being viewed (via the guest's login or the operator's active workspace). The available credit balance is the one exception, always shown as the account's combined total regardless of brand. See Sections 1.1 and 3.3.                                 |
| Guest on trip (ToT) | One record per individual guest per trip. Holds all trip-specific details. Every guest on a booking - primary or secondary - has their own Guest on trip (ToT), linked to their respective account (guest profile or Secondary Guest Account).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

**1\. ACCOUNT CREATION**

**Context:** Guests cannot create their own account. A guest profile is created automatically by the Kapuli Platform when a guest completes their first registration - this happens on registration completion, regardless of whether the deposit has been paid. The platform sends the guest a welcome email with their login credentials. From that point on the guest is an account owner and can log in to the traveler portal.

# **1.1 Automatic Profile Creation on First Registration**

**User Story | System**

As a System, I want to automatically create a guest profile the moment a new guest's first booking is registered whether the guest completes that registration themselves or an operator completes it on their behalf from Kapuli so that a guest account is created without requiring a separate signup step, regardless of channel.

**Acceptance Criteria:**

- When a new guest completes registration (completes Step 2 - Additional Guest) and no existing profile is found for their email address, the platform automatically creates a guest profile. Profile creation is tied to registration completion, not to deposit payment - a guest profile is created even if the deposit has not yet been paid and the booking is sitting in Pending Payment.
- When an operator manually registers a new guest directly from Kapuli (e.g. a phone or in-person booking) and no existing profile is found for their email address, the same automatic profile creation applies. The booking and Guest on trip record are created immediately on the guest's behalf; the guest's account is created with verification pending until the guest completes the emailed verification link and logs in for the first time.
- The profile is populated with all personal details the guest entered during registration: name, email, phone, date of birth, gender, citizenship, address, and how they heard about Detours.
- The platform generates a temporary password for the new account.
- There is a single Guest Account per person, shared across every brand in the tenant - Detours and Mawari do not each hold a separate account record for the same guest. The account is created once, on the guest's first confirmed registration with either brand. When the guest later interacts with the other brand - logging in, registering a trip, anything at all - the same account is used; no second account is ever created for them.
- What differs by brand is only what is shown when viewing the account: bookings, Guest on trip (ToT)s, and pre-trip requirements displayed relate only to the brand currently being accessed - see Section 2.1 for how this works on login, and Operator Guest Management Section 1.3 for the operator-side equivalent.
- Profile creation happens automatically. The guest does not need to take any action to set up their account.

# **1.2 Welcome Email with Login Credentials**

**User Story | System**

s a System, I want to send the new guest a welcome email with their login credentials immediately after their profile is created so that they can access their account straight away.

**Acceptance Criteria:**

- The welcome email is sent to the guest's registered email address as soon as the profile is created.
- The email contains: the guest's email address (their username), their temporary password, a link to the traveler portal login page, and a note that these credentials work for every brand in the tenant, since it is the same account regardless of which brand's site they use.
- The temporary password prompts the guest to set a new permanent password on first login.
- Only one welcome email is ever sent for the account, since there is only ever one account to create and not one per brand.
- This email is sent to the Primary Guest only. A companion (Secondary Guest) added to someone else's booking does not receive this email or any other account/booking communication - see Section 1.4.

**Cross-Reference:** Welcome email template and dynamic content requirements are in the LCM (Lifecycle Marketing) module. Note: this login-credentials email is separate from the booking-confirmed email triggered when the deposit is paid - that email is covered under the Booking Lifecycle module (Section 7.4) and does not carry login details.

# **1.3 First Login & Password Reset**

**User Story | Primary Guest**

As a Primary Guest, when I log in to the traveler portal for the first time using my temporary password, I want to be prompted to set a new permanent password so that my account is secured.

**Acceptance Criteria:**

- On first login with the temporary password, the portal immediately presents a mandatory password reset screen.
- The reset screen cannot be skipped.
- Password requirements: minimum 8 characters, at least one uppercase letter, one number, and one special character.
- On successful reset, the temporary password is immediately invalidated.
- After reset, the guest is directed to their traveler portal dashboard.

# **1.4 Guest Profile Creation for Companion (Secondary) Guests**

**User Story | System**

As a System, I want to create a standard Guest Account for each additional guest registered on someone else's booking so that their Guest on trip (ToT) is linked to an account of their own, without treating them as a different kind of account.

**Acceptance Criteria:**

- A companion added to a booking (Step 2 - Additional Guest) is given an ordinary Guest Profile the same account type used for a Primary Guest created at the time of registration, regardless of whether the primary guest's deposit has been paid. There is no separate 'Secondary Guest Account' entity in the data model; Primary and Secondary are roles recorded on the Guest on trip (ToT) for that booking, not different kinds of account.
- The companion's Guest on trip (ToT) is linked to their own Guest Account, in the same way the Primary Guest's Guest on trip (ToT) is linked to their own Guest Account and every person on a booking has their own account and their own Guest on trip (ToT).
- Guest Accounts of companions do not have portal login access.
- Companions do not receive a welcome email or login credentials while their account has no portal access.
- The Secondary Guest's email address is stored on their account and is used to automatically link any future booking they make directly as a Primary Guest on their own booking to this same account, so their trip history carries forward rather than starting a new profile.

**2\. ACCOUNT ACCESS & LOGIN**

# **2.1 Logging In**

**User Story | Primary Guest**

As a Guest, I want to log in to my account from the Detours or Mawari website so that I can access my bookings and profile.

**Acceptance Criteria:**

- The login page is accessible from both detourstravel.com and mawaritravel.com.
- The guest logs in with their email address and password. The same credentials work on both sites, since Kapuli recognises the guest as the same person across brands.
- After logging in on either site, the guest is directed to their traveler portal, showing the same underlying Guest Account not a separate profile per brand filtered to that brand's bookings, Guest on trip (ToT)s
- A guest can log in to a brand's site even if they have never made a booking with that brand, since their account already exists platform-wide from their first registration with any brand. In this case the portal simply shows an empty My Bookings view rather than an error.
- The portal shows only that brand's bookings and pre-trip requirements. A guest with bookings on both Detours and Mawari sees a different booking list depending on which brand's site they logged in from. This is a filtered view of the one account's data, not two merged accounts.
- The one exception is the available credit balance: since credits belong to the single account rather than to a brand, the same combined figure is shown regardless of which brand's portal the guest is viewing from.

# **2.2 Returning Guest - Booking Without Logging In**

**User Story | Primary Guest / System**

As a System, when a guest with an existing account begins a new registration without logging in, I want to detect their account and prompt them to log in so that the new booking is linked to their existing profile.

**Context:** If a returning guest starts a registration without logging in, they fill in Step 1 of the registration form as normal. When they try to proceed to Step 2, the system detects their email matches an existing account and prompts them to log in. All fields they already entered are retained.

**Acceptance Criteria:**

- When the guest clicks Continue at Step 1 of the registration form, the system checks whether the email address entered matches an existing guest profile.
- If a match is found, the guest is shown a message asking them to log in to continue their registration.
- The guest is not able to proceed to Step 2 without logging in.
- When the guest logs in, all fields they had already filled in on Step 1 are retained in the session - they do not need to re-enter any information.
- After logging in, the guest is redirected back to Step 1 of the registration form with all fields pre-filled. They continue from where they left off.
- The completed booking is linked to the guest's existing profile.

# **2.3 Password Reset**

**User Story | Primary Guest**

As a Primary Guest, I want to reset my password if I forget it so that I can regain access to my account.

**Acceptance Criteria:**

- A Forgot Password link is available on the login page.
- The guest enters their email address and the platform sends a password reset link.
- The reset link is valid for 60 minutes. After expiry the guest must request a new one.
- After resetting, the previous password is invalidated immediately.

**3\. GUEST PROFILE**

# **3.1 Profile Fields**

**User Story | Primary Guest / System**

As a Primary Guest, I want my profile to hold all my personal details so that I do not need to re-enter them on every booking.

| **Field**                         | **Source**                        | **Notes**                                                                                                                                                                                                                             |
| --------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email address                     | From registration                 | Primary identifier. Cannot be changed by the guest. Contact support to update.                                                                                                                                                        |
| First name (given name)           | From registration                 | Passport-matching name.                                                                                                                                                                                                               |
| Middle name                       | From registration                 |                                                                                                                                                                                                                                       |
| Last name (family name)           | From registration                 | Passport-matching name.                                                                                                                                                                                                               |
| Preferred name / nickname         | From registration                 | Name used in communications and by the trip leader.                                                                                                                                                                                   |
| Primary phone                     | From registration                 |                                                                                                                                                                                                                                       |
| Secondary phone                   | From registration                 |                                                                                                                                                                                                                                       |
| Date of birth                     | From registration                 |                                                                                                                                                                                                                                       |
| Gender                            | From registration                 |                                                                                                                                                                                                                                       |
| Citizenship                       | From registration                 |                                                                                                                                                                                                                                       |
| Passport number                   | From registration or direct entry | Editable by guest and operator.                                                                                                                                                                                                       |
| Passport expiry date              | From registration or direct entry | Editable by guest and operator.                                                                                                                                                                                                       |
| Street address                    | From registration                 |                                                                                                                                                                                                                                       |
| City, state, country, postal code | From registration                 |                                                                                                                                                                                                                                       |
| How did you hear about us         | From registration                 | Type and detail. Stored on profile.                                                                                                                                                                                                   |
| No. of completed trips            | Calculated                        | Count of departures marked Completed with a confirmed booking for this guest, on this brand only - trip counts do not combine across Detours and Mawari, since each brand holds a separate profile.                                   |
| Available rewards / credits       | Calculated                        | Total redeemable credit balance. Unlike trip history, this is pooled across both brands - e.g. \$200 Detours credit + \$300 Mawari credit shows as \$500 in both the Detours and Mawari profiles. Shown on profile and in the portal. |
| Unique referral link              | System-generated                  | Generated on profile creation. Guest shares this link to refer friends. A referral credit is issued when a referred guest pays their deposit.                                                                                         |

- Profile fields are pre-populated from registration data on account creation.
- Guests can update their personal details (name, phone, address, passport) from the profile settings section of the traveler portal.
- Email address cannot be changed by the guest - they must contact the operator or support team.
- Changes to profile fields take effect immediately and are visible to operators in the platform.

# **3.2 Saved Payment Methods**

**User Story | Primary Guest**

As a Primary Guest, I want to see my saved payment methods in my account so that I know which card will be used for automatic balance charges.

**Acceptance Criteria:**

- The guest can view saved cards from their profile. Each card shows: card type, last 4 digits, and expiry date.
- Cards are saved automatically by Stripe when the guest pays a deposit. The guest does not manually add cards.
- The guest can remove a saved card. If the card is the only one on file and a balance payment is pending, the guest is warned before removal.
- The guest can designate a default card for future automatic charges.

# **3.3 Credits & Rewards**

**User Story | Primary Guest**

As a Primary Guest, I want to see my loyalty credits, milestone credits, and cancellation credits in my account so that I know what I have available for future bookings.

**Acceptance Criteria:**

- The Credits & Rewards section of the profile shows: total available credit balance, a list of individual credits (type, amount, date issued, expiry if applicable), and a history of credits applied to past bookings.
- Credit types shown: Loyalty Credit, Milestone Credit, Cancellation Credit, Referral Credit.
- Although Detours and Mawari maintain separate guest profiles for the same guest, the available credit balance is pooled and shared across both brands - e.g. \$200 Detours credit + \$300 Mawari credit displays as a combined \$500 balance in both profiles.
- Credit is redeemable across either brand

# **3.4 Referral Link**

**User Story | Primary Guest**

As a Primary Guest, I want to see and share my unique referral link from my profile so that I can refer friends and earn referral credits.

**Acceptance Criteria:**

- A unique referral link is generated for each guest on profile creation.
- The link is displayed in the profile with a Copy Link button.
- When a referred guest uses the link during registration and pays their deposit, the referring guest receives a referral credit automatically.

# **3.5 Linked Travel Companions**

**User Story | Primary Guest / System**

As a Primary Guest, when I add an additional guest to a new booking, I want the system to recognise a companion I have traveled with before so that I do not have to re-enter their details.

**Acceptance Criteria:**

- The guest profile maintains a list of past secondary guests the primary guest has registered on previous bookings with this brand. Since Detours and Mawari maintain separate profiles per brand (see Section 1.1), this list does not include companions from bookings made with the other brand.
- When adding an additional guest at Step 2 of registration, the primary guest is shown this list of past traveling companions.
- If the primary guest selects an existing companion from the list, that companion's details are automatically populated into the Additional Guest fields.
- If the companion is not in the list, the primary guest enters their details manually and a new Secondary Guest Account is created for them (see Section 1.4).
- This list is populated from companions linked to the primary guest's own bookings only - it does not include companions from other guests' bookings.

**4\. TRAVELER PORTAL - MY BOOKINGS**

**Context:** The traveler portal is the guest-facing section of the Kapuli Platform where guests manage everything related to their bookings. It is accessible from the Detours website and the Mawari website after logging in. The same Guest Account either way showing that brand's bookings and pre-trip requirements only, except for the available credit balance, which is always shown as the account's combined total, regardless of which brand's portal is active.

# **4.1 Booking Overview**

**User Story | Primary Guest**

As a Primary Guest, I want to see all my upcoming and past bookings in one place so that I have a clear picture of my travel history and what's coming up.

**Acceptance Criteria:**

- The My Bookings section shows all of the guest's bookings with this brand - upcoming and past - in a single view. It does not include bookings held under the guest's profile with the other brand; those are only visible by logging in to that brand's own portal.
- Each booking entry shows: trip name, departure date, status, number of guests on the booking, and a link to view the booking details.
- Upcoming bookings are shown first. Past bookings are below with a completed or cancelled status.
- The guest can click into any booking to see the full booking detail

# **4.2 Booking Detail View**

**User Story | Primary Guest**

As a Primary Guest, I want to view the full details of a booking from my portal so that I have everything I need in one place.

**Acceptance Criteria:**

- The booking detail view shows: trip name, departure date, return date, departure city, end city, booking reference, booking status, and number of guests.
- Each guest on the booking is listed - primary guest and any other guests with their name, room selection (if applicable) or rooming preference, and pre-trip requirement completion status.
- The payment summary shows: trip total per guest, any room costs, total amount paid, outstanding balance, and balance payment due date.
- The primary guest can click into their own Guest on trip (ToT) to view and update their trip-specific details.
- The primary guest can click into an other guest's secondary Guest on trip (ToT) to view their details and complete pre-trip requirements on their behalf.

# **4.3 Cancelling a Booking**

**User Story | Primary Guest / System**

As a Primary Guest, I want to be able to cancel a booking from my portal so that I can manage my travel plans without having to contact the operator directly.

**Acceptance Criteria:**

- A Cancel Booking option is available on the booking detail view for any booking with a status of Confirmed or Fully Paid.
- When the guest initiates a cancellation, the system checks the cancellation policy configured in Brand Settings for that brand.
- If a cancellation policy applies based on the number of days to departure, the system displays the policy outcome to the guest before they confirm - showing how much will be forfeited and how much will be retained as credit. e.g. 'You are cancelling 95 days before departure. 50% of your deposit will be forfeited and 50% will be issued as credit for a future booking.'
- The guest must confirm the cancellation after seeing the policy outcome. The cancellation is not processed until they confirm.
- On confirmation, the system automatically processes the cancellation: updates the booking status to Cancelled, issues the correct credit or forfeiture per the policy, releases the guest's spaces on the departure, and sends the relevant cancellation and credit emails.
- If no cancellation policy applies (e.g. the operator has not configured a policy for the applicable time window), the guest can cancel freely with a full credit issued.
- A guest can cancel an individual secondary guest's Guest on trip (ToT) while keeping their own space on the trip - this does not cancel the whole booking. The secondary guest's space is released and the applicable cancellation policy is applied to that guest's portion only.
- A guest can also cancel the full booking, by cancelling every Guest on trip (ToT) on it and releases all spaces on the departure, as before.
- The primary guest cancels their own Guest on trip (ToT) while a secondary guest remains booked
- Cancelled bookings are shown in the guest's booking history with a Cancelled status. Any credits issued are visible in the Credits & Rewards section of the profile.
- The operator is notified when a guest self-cancels a booking.

# **4.3 Payment History & Statement of Account**

**User Story | Primary Guest**

As a Primary Guest, I want to see my full payment history for a booking so that I have a record of everything I have paid.

**Acceptance Criteria:**

- The statement of account shows all transactions for the booking: deposit payment, balance payment, any additional costs (e.g. room supplement), credits applied, and refunds.
- Each transaction shows: type, description, amount, date, and payment method.
- The cost breakdown per guest is visible - e.g. primary guest base cost + room price, secondary guest base cost + room price.
- The statement is read-only. The guest cannot edit or delete transactions.

**5\. TRAVELER PORTAL - PRE-TRIP REQUIREMENTS**

# **5.1 Viewing Requirements**

**User Story | Primary Guest**

As a Primary Guest, I want to see all pre-trip requirements for my upcoming booking so that I know what I need to complete before my departure.

**Acceptance Criteria:**

- The pre-trip requirements section of the booking detail view lists all requirements assigned to each guest on the booking.
- Requirements are shown per guest - primary guest requirements and secondary guest requirements are listed separately.
- Each requirement shows: name, description, due date, and current status (Not Started / Submitted / Approved / Not Required).
- Outstanding requirements are highlighted. Completed requirements are shown in a completed state.

# **5.2 Completing Requirements**

**User Story | Primary Guest**

As a Primary Guest, I want to complete pre-trip requirements for myself and for secondary guests on my booking from my portal so that everything is submitted in one place.

**Acceptance Criteria:**

- The primary guest can submit a response for any requirement on their own Guest on trip (ToT) directly from the portal.
- The primary guest can also submit responses for secondary guests on the same booking - they are presented with each secondary guest's requirement list and can complete them on their behalf.
- Input types supported: file upload, short text, long text, dropdown, checkbox (acknowledgement), and date.
- On submission, the requirement status updates to Submitted. If no operator review is required, it updates automatically to Approved.
- A previously submitted response can be updated by the guest up until the requirement deadline, unless it has already been approved by an operator.

**Cross-Reference:** Pre-trip requirement configuration, compliance tracking, and operator review are covered in the Pre-Trip Requirements Management module.

**6\. CONNECTION TO OTHER MODULES**

| **Module**                       | **Connection**                                                                                                                                                                                                                                                                                                                                                                                              |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Booking Lifecycle                | Guest profiles are created automatically on registration completion, regardless of deposit payment. Secondary Guest Accounts are created at Step 2 and linked to the same Guest on trip (ToT) architecture - see Sections 1.4 and 3.5 of this document. Returning guests are detected at Step 1 of the registration form and prompted to log in. See Booking Lifecycle module - Sections 2.7, 2.9, and 7.1. |
| Operator Guest Management        | Operators view and manage guest profiles from the Kapuli Platform. The Operator Guest Management module covers the operator-side view of the same profile data.                                                                                                                                                                                                                                             |
| Pre-Trip Requirements Management | Pre-trip requirements are completed by the primary guest from the traveler portal. Guest-side completion is covered in this document - Section 5. Full requirements are in the Pre-Trip Requirements Management module.                                                                                                                                                                                     |
| Credits & Rewards Management     | Credit balances, types, and redemption history are shown in the guest portal - Section 3.3. Full credit configuration is in the Credits & Rewards Management module and Brand & Global Settings.                                                                                                                                                                                                            |
| LCM (Lifecycle Marketing)        | The welcome email with login credentials (Section 1.2) is triggered by this module. Email template management is in the LCM module.                                                                                                                                                                                                                                                                         |

**7\. OPEN QUESTIONS**

# **7.1 Guest Profile Architecture Across Brands (Shared Login, Separate Profiles, Pooled Credit)**

Working understanding (Tharindi): Detours and Mawari each maintain a separate guest profile per brand, even for the same underlying guest. The guest can use the same login credentials to access both, since Kapuli recognises them as the same person, but the two profiles are not merged - booking history, Guest on trip (ToT)s, and pre-trip requirements shown in a profile relate to that brand only. The one shared element is the available credit balance, which is pooled across both brands and displayed as a single combined total in each profile (e.g. \$200 Detours credit + \$300 Mawari credit shows as \$500 in both). This has been reflected in Sections 1.1, 2.1, 3.1, 3.3, and 4.1 of this document as the working model, but needs to be confirmed with Daniel Naughton before being treated as final.

- Confirm the two-profiles-per-brand model is correct for Detours/Mawari onboarding, and whether this differs from how the current Salesforce/Django setup behaves today.
- Confirm whether a pooled credit balance is purely a display convenience (the guest sees \$500 combined but can still only redeem \$200 on Detours and \$300 on Mawari), or whether credits are genuinely interchangeable - e.g. a guest could redeem the full \$500 against a single Detours booking. This directly affects the existing acceptance criterion in Section 3.3 stating credits are redeemable only within the brand that issued them, which may need to be revised depending on the answer.
- Confirm whether guests should be able to see, from one brand's portal, that they also hold a profile with the other brand (e.g. a simple "you also have a Mawari account" prompt), or whether the two should remain entirely invisible to one another apart from the shared credit figure.
- Confirm how this affects the Referral Link and Credits & Rewards modules - e.g. does a referral credit earned via a Mawari referral link count toward the pooled balance immediately, or only once the referred guest's Mawari booking is confirmed?