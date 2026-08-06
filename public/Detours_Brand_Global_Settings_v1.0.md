**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Brand & Global Settings Module - v1.0

**Context:** This document covers all settings that need to be configured in the Kapuli Platform - both at the tenant level (applied once across the entire operator account) and at the brand level (configured separately for Detours and Mawari). Settings defined here provide the defaults that flow down to trips, departures, bookings, and guest communications.

**1\. BRAND WORKSPACE**

# **1.1 Brand Workspace Overview**

The Kapuli Platform supports multiple brand workspaces within a single operator account. Detours and Mawari each have their own independent workspace. All settings, trips, guests, and reports are scoped to the active workspace.

**User Story | Owner or Operator**

As an Owner or Operator, I want to switch between brand workspaces in Kapuli so that I can manage Detours and Mawari independently from the same platform.

**Acceptance Criteria:**

- A brand selector is always visible in the platform header showing the currently active workspace.
- Switching workspace immediately filters all views trips, departures, guests, bookings, reports to the selected brand.
- All content created while in a workspace is automatically scoped to that brand.
- Operators with access to multiple brands can switch between them without logging out.

**2\. TEAM MANAGEMENT & ACCESS**

**Context:** Team management is a tenant-level function. Users are added at the tenant level and have the same access across all areas of the platform. There is no role-based access restriction - all users on a tenant share full access. This section covers how users are invited and managed.

**Future Enhancement:** Role-based access control is not required at this stage but must be kept in mind for a future phase. When introduced, roles will restrict which areas of the platform each user can access. Additionally, team management is currently at the tenant level and in a future phase this should be supported at the brand level, allowing access to be managed per brand independently.

# **2.1 Inviting Team Members**

**User Story | Owner**

As an Owner, I want to invite team members to the Kapuli Platform so that they can access and manage the platform alongside me.

**Acceptance Criteria:**

- Owner can invite users from Settings → Team & Access → Invite User.
- Invitation form requires: first name, last name, and email address.
- ~~The Kapuli Platform sends an invitation email to the team member with a temporary password and a prompt to reset it on first login.~~
- Authentication method on first login depends on the operator's configured login method: if Google SSO (e.g. Detours): the invitation email directs the team member to sign in with their existing Google Workspace account. No temporary password is issued or required. Google manages all credential handling. If Email/password (if preferred): the invitation email contains a temporary password and a prompt to reset it on first login. This path remains available to all operators, including those with Google SSO configured.
- Invitations expire after 7 days. The Owner can resend from the Team & Access page.
- The Owner can view all pending invitations and cancel them before they are accepted.
- Multiple users can be invited sequentially.

**Note:** At this stage all invited users also have access to Tenant Settings. A note for the development team: consider whether the ability to invite new users can be restricted to the Owner only - so that while everyone has full operational access, only the Owner can add or remove team members.

**Detours Note:** For Detours onboarding: the Kapuli Admin will invite Daniel only (Path A - Daniel then invites his team) See Operator Onboarding Requirements module.

# **2.2 Managing Users**

**User Story | Owner**

As an Owner, I want to manage my team's accounts from one place so that I can keep access up to date as my team changes.

**Acceptance Criteria:**

- The Team & Access page shows all active users with: name, email, and last login date.
- Owner can deactivate a user. A deactivated user cannot log in. Their records and history are retained.
- Owner can reactivate a deactivated user at any time.
- A user cannot deactivate their own account.
- There must always be at least one active Owner on the account. The system prevents the last Owner from being deactivated.

**3\. PAYMENT INTEGRATION**

# **3.1 Stripe Integration**

**User Story | Owner**

As an Owner, I want to connect the Kapuli Platform to our Stripe account so that all payments, deposits, balance charges, and refunds flow directly to our business.

**Acceptance Criteria:**

- Owner can connect a Stripe account from Settings → Payments → Stripe Integration.
- Connection is established via Stripe's OAuth flow - the Owner authorises Kapuli to connect to their existing Stripe account.
- Once connected, all booking payments, automatic balance charges, and payment link transactions flow through the connected Stripe account.
- The Owner can disconnect and reconnect a Stripe account from the same settings page.
- A connection status indicator shows whether Stripe is connected and active.

# **3.2 ACH / Bank Transfer**

**User Story | Owner**

As an Owner, I want to enable ACH bank transfer as a payment option so that guests can pay by bank transfer and receive the associated discount.

**Acceptance Criteria:**

- ACH payments are processed through the connected Stripe/Plaid account.
- Owner can enable or disable ACH as a payment option from Settings → Payments.
- When enabled, the ACH option appears at Step 3 of the guest registration flow alongside the credit card option.

**4\. PLATFORM PREFERENCES**

# **4.1 Notification Preferences**

**User Story | Owner**

As an Owner, I want to configure which platform notifications are sent to the operator team so that the right people are alerted for the right events.

| **Notification**                | **Default Recipient** | **Configurable?**                   |
| ------------------------------- | --------------------- | ----------------------------------- |
| New booking received            | Admin email address   | Yes - can add additional recipients |
| Booking cancelled               | Admin email address   | Yes - can add additional recipients |
| Payment failed (balance charge) | Admin email address   | Yes - can add additional recipients |
| Waitlist spot notification sent | Admin email address   | Yes - can add additional recipients |
| New support case submitted      | Admin email address   | Yes - can add additional recipients |
| Departure flagged as At Risk    | Admin email address   | Yes - can add additional recipients |

# **4.2 Session & Security**

**User Story | Owner**

As an Owner, I want to configure basic security settings for the platform so that unauthorised access is minimised.

**Acceptance Criteria:**

- Sessions expire after 8 hours of inactivity. Users are prompted to log in again.
- Failed login attempts are limited to 5 consecutive attempts. After 5 failures, the account is temporarily locked for 15 minutes.
- Password reset links expire after 60 minutes.

**5\. BRAND PROFILE**

# **5.1 Brand Details**

**User Story | Owner**

As an Owner, I want to configure the core details for each brand so that all guest-facing communications, documents, and website content use the correct brand identity.

**Acceptance Criteria:**

| **Field**               | **Type**     | **Required** | **Notes**                                                                          |
| ----------------------- | ------------ | ------------ | ---------------------------------------------------------------------------------- |
| Brand name              | Text         | Yes          | Public-facing brand name. e.g. Detours Travel, Mawari Travel.                      |
| Brand website URL       | Text         | Yes          | Root URL for this brand's website. e.g. detourstravel.com.                         |
| Admin email address     | Text (email) | Yes          | Primary email for all operator-side system notifications for this brand.           |
| Support / contact email | Text (email) | No           | Email displayed to guests for support enquiries. Defaults to admin email if blank. |
| Phone number            | Text         | No           | Brand's primary business phone number.                                             |
| Logo                    | Image upload | No           | Brand logo used in guest-facing emails and documents.                              |

- Changes to brand details take effect immediately for all subsequent communications. Existing records are not retroactively updated.

# **5.2 Localisation**

**User Story | Owner**

As an Owner, I want to configure localisation settings for each brand so that currency, date formats, and timezones are correct for this brand's operations.

| **Field**     | **Type** | **Required** | **Notes**                                                                                                                                  |
| ------------- | -------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Base currency | Dropdown | Yes          | Currency in which all trip prices, payments, and credits are denominated. e.g. USD. Cannot be changed after the first booking is recorded. |
| Date format   | Dropdown | Yes          | DD/MM/YYYY / MM/DD/YYYY / YYYY-MM-DD.                                                                                                      |
| Timezone      | Dropdown | Yes          | Used for all scheduled events, notifications, and timestamps for this brand.                                                               |

- Base currency cannot be changed after the first booking is recorded for that brand.

**6\. TRIP & DEPARTURE DEFAULT**

**Context:** These settings define the default values applied to new trips and departures created in this brand's workspace. All defaults can be overridden at the individual trip or departure level.

# **6.1 Payment Schedule Defaults**

**User Story | Owner**

As an Owner, I want to set the default balance payment deadline and deposit hold window for this brand so that new departures are configured correctly without manual entry each time.

| **Setting**                      | **Detours Default**      | **Mawari Default**        |
| -------------------------------- | ------------------------ | ------------------------- |
| Balance payment deadline         | 90 days before departure | 120 days before departure |
| Deposit auto-cancellation window | 7 days from registration | 7 days from registration  |

# **6.2 Pre-Trip Email Schedule Defaults**

**User Story | Owner**

As an Owner, I want to set the default schedule for pre-trip reminder emails for this brand so that guests receive reminders at the right intervals relative to their departure.

| **Reminder**             | **Detours Default**      | **Mawari Default**        |
| ------------------------ | ------------------------ | ------------------------- |
| First pre-trip reminder  | 90 days before departure | 120 days before departure |
| Second pre-trip reminder | 30 days before departure | 30 days before departure  |
| Third pre-trip reminder  | 10 days before departure | 10 days before departure  |

# **6.3 Near-Departure Warning Threshold**

**User Story | Owner**

As an Owner, I want to configure the number of days before departure at which the registration flow displays a near-departure availability warning.

| **Setting**                      | **Detours Default** | **Mawari Default** | **Configurable?** |
| -------------------------------- | ------------------- | ------------------ | ----------------- |
| Near-departure warning threshold | 90 days             | 90 days            | Yes - per brand   |

**7\. BOOKING RULES**

# **7.1 Global Booking Rules**

**User Story | Owner**

As an Owner, I want to configure global booking rules for this brand so that the platform enforces business policies automatically across all trips.

| **Setting**                          | **Default** | **Notes**                                                                                                                           |
| ------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Unpaid reservation auto-cancellation | 7 days      | Bookings with no deposit received are automatically cancelled after this many days.                                                 |
| Minimum lead time before departure   | 0 days      | Bookings cannot be made within this many days of departure. Detours uses a warning (not a hard block) - see Section 6.3.            |
| Maximum guests per booking           | 2 guests    | Maximum number of guests that can be registered under a single booking Ex: if 2 (One primary guest and one secondary guest maximum) |
| Deposit required to confirm booking  | Yes         | When on, bookings stay in Pending Payment until deposit is received.                                                                |

**8\. CANCELLATION & CREDIT POLICY**

# **8.1 Cancellation Policy**

**User Story | Owner**

As an Owner, I want to configure the cancellation policy for this brand so that the platform automatically calculates the correct credit or forfeiture amount when a booking is cancelled.

| **Timing (days before departure)** | **Deposit Treatment**                                       | **Balance (if paid)**                   |
| ---------------------------------- | ----------------------------------------------------------- | --------------------------------------- |
| 180+ days (6+ months)              | 100% deposit converted to cancellation credit               | Fully refunded                          |
| 120-179 days (4-6 months)          | 50% deposit converted to cancellation credit; 50% forfeited | Fully refunded                          |
| 90-119 days (3-4 months)           | 100% deposit forfeited; no credit issued                    | Fully refunded                          |
| 0-89 days (less than 3 months)     | 100% forfeited, non-refundable; no credit issued            | Non-refundable (all payments forfeited) |

- Policy changes apply to new cancellation events only.
- Trip-level overrides are available for special trips with different cancellation rules.

**Cross-Reference:** Full cancellation credit issuance and redemption requirements are in the Credits & Rewards Management module.

# **8.2 Loyalty & Milestone Credit Policy**

**User Story | Owner**

As an Owner, I want to configure the loyalty and milestone credit amounts for this brand so that the platform issues the correct rewards automatically when guests complete trips.

| **Credit Type**                                         | **Detours Default** | **Configurable?** | **Notes**                                                                   |
| ------------------------------------------------------- | ------------------- | ----------------- | --------------------------------------------------------------------------- |
| Standard loyalty credit (per completed trip)            | \$100               | Yes               | Issued to each traveler when a departure is marked Completed.               |
| Milestone - 5th trip                                    | \$500               | Yes               | Replaces the standard loyalty credit for that trip.                         |
| Milestone - 10th, 15th, 20th (and every 5th thereafter) | \$1,000             | Yes               | Replaces the standard loyalty credit for those trips.                       |
| Referral credit                                         | \$100               | Yes               | Issued to the referring traveler when their referred friend pays a deposit. |

**Cross-Reference:** Full credit management requirements are in the Credits & Rewards Management module.

**9\. WAITLIST RULES**

# **9.1 Waitlist Configuration**

**User Story | Owner**

As an Owner, I want to configure the default waitlist rules for this brand so that waitlist notifications and booking link expiry windows are applied consistently.

| **Setting**                                   | **Default**                | **Configurable?** | **Notes**                                                                                                              |
| --------------------------------------------- | -------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Waitlist enabled by default on new departures | Off                        | Yes - per brand   | When on, waitlist is automatically enabled on all new departures.                                                      |
| Booking link expiry window                    | 48 hours                   | Yes - per brand   | Time a waitlisted guest has to complete their booking after receiving the notification link.                           |
| Waitlist promotion order                      | FIFO (first in, first out) | No                | Waitlist promotion is fully automatic in submission order. Operators cannot manually reorder or override the waitlist. |

**10\. SETTINGS NAVIGATION REFERENCE**

The table below maps every settings area its location in the Kapuli Platform, and the module where full requirements are documented.

| **Settings Area**                              | **Platform Location**                   | **Requirements Module**                                                                                                                           |
| ---------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand workspace switching                      | Platform header - brand selector        | This document - Section 1                                                                                                                         |
| Team members - invite and manage               | Brand Settings → Team & Access          | This document - Section 2                                                                                                                         |
| Access level (unified - no role restrictions)  | Brand Settings → Team & Access          | This document - Section 2.3                                                                                                                       |
| Stripe payment integration                     | Brand Settings → Payments → Stripe      | This document - Section 3                                                                                                                         |
| ACH / bank transfer                            | Barnd Settings → Payments → ACH         | This document - Section 3.2                                                                                                                       |
| Platform notifications                         | Brand Settings → Notifications          | This document - Section 4.1                                                                                                                       |
| Session & security settings                    | Brand Settings → Security               | This document - Section 4.2                                                                                                                       |
| Brand profile (name, logo, contact)            | Brand Settings → Profile                | This document - Section 5.1                                                                                                                       |
| Localisation (currency, timezone, date format) | Brand Settings → Localisation           | This document - Section 5.2                                                                                                                       |
| Terms & conditions URLs                        | Brand Settings → Profile → Policies     | This document - Section 5.3                                                                                                                       |
| Payment schedule defaults                      | Brand Settings → Trip Defaults          | This document - Section 6.1                                                                                                                       |
| Pre-trip email schedule defaults               | Brand Settings → Trip Defaults          | This document - Section 6.2                                                                                                                       |
| Near-departure warning threshold               | Brand Settings → Trip Defaults          | This document - Section 6.3                                                                                                                       |
| Global booking rules                           | Brand Settings → Booking Rules          | This document - Section 7                                                                                                                         |
| Cancellation policy                            | Brand Settings → Cancellation & Credits | This document - Section 8.1                                                                                                                       |
| Loyalty & milestone credit policy              | Brand Settings → Cancellation & Credits | This document - Section 8.2                                                                                                                       |
| Waitlist rules                                 | Brand Settings → Booking Rules          | This document - Section 9                                                                                                                         |
| Email templates (LCM)                          | Brand Settings → Email                  | LCM (Lifecycle Marketing) module                                                                                                                  |
| Credit Management                              | Brand Settings → Cancellation & Credits | [Credits & Rewards Management module](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQBSNHjQ-nKpRJvsPGkbRlnBAXvue_9JGn-IZb7iwnie0L0?e=RTh7Kx)     |
| Pre-trip requirements library                  | Brand Settings → Pre-Trip Requirements  | [Pre-Trip Requirements Management module](https://nimidev-my.sharepoint.com/:w:/p/dilip/IQBQpQYcIxRmQqJKZvXzgj5CARwmTFfKGH1Xels_mt4Vkyc?e=CP8SML) |