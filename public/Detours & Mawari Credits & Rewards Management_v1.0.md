**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Credit & Rewards Management Module - v1.0

Context: A credit is money a guest can put toward a future booking, issued automatically by a configurable rule (loyalty, milestone, referral, cancellation) or manually by an operator. Every guest's credit balance lives on their single Guest Account (Guest Profiles & Traveler Portal Section 1.1) and, for the Detours/Mawari Unified Guest Account family, is shown as one combined total regardless of which brand it was earned on. This module defines how that balance is built up, spent, and expired.

**1\. REWARD RULE ENGINE**

**1.1 Reward Rule Structure**

**_User Story | Owner_**

_As an Owner, I want every credit and_ _discount on the platform issues to be built from the same configurable rule structure, so that adding or adjusting a reward doesn't require custom development each time._

**Acceptance Criteria:**

| **Rule Component** | **Description**                                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Trigger            | The event that causes the rule to be evaluated. e.g. Departure marked Completed, Booking cancelled, Referred guest's booking reaches Fully Paid, Payment submitted.                                                      |
| Condition          | An optional additional filter evaluated at the time of the trigger. e.g. payment method = ACH and amount = full outstanding balance; guest's completed-trip count = 5; days before departure falls in a configured band. |
| Reward Type        | Credit (added to the guest's redeemable balance) or Discount (reduces the amount owed on the triggering transaction immediately - see Section 2.6).                                                                      |
| Reward Amount      | A flat dollar amount or a percentage of a reference amount (e.g. 50% of deposit). Configured per rule.                                                                                                                   |
| Expiry             | None, or a configured number of days/months from issuance. Applies to Reward Type = Credit only; a Discount has nothing to expire since it is consumed immediately.                                                      |
| Brand Scope        | Which brand(s) the rule applies to, and - where relevant - the Redemption Scope for any Credit it issues (Section 3.2).                                                                                                  |

- Owner can create, edit, enable, and disable reward rules from Settings → Cancellation & Credits (Brand & Global Settings Section 8)
- Each of the credit types in Section 2 ships as a pre-configured rule using this structure, with the defaults already documented in Brand & Global Settings Sections 8.1-8.2 and Trip Management Section 10.2. Owners are not required to build these from scratch - they can adjust the pre-built rules.

**1.2 Rule Evaluation & Idempotency**

**_User Story | System_**

_As a System, I want each reward rule to fire exactly once per qualifying event, so that guests are never issued a duplicate credit for the same trip, referral, or payment._

**Acceptance Criteria:**

- Each rule evaluation is tied to a unique context - e.g. (rule, Guest on trip (ToT), departure) for loyalty/milestone, or (rule, booking, payment transaction ID) for the ACH discount - so re-processing the same event (e.g. a webhook retry, or an operator re-opening and re-closing a departure) cannot issue the reward twice.
- If a rule's configuration changes after it has already fired for a given context, the change applies only to future evaluations - already-issued credits and discounts are never retroactively adjusted.

**2\. CREDIT TYPES & ISSUANCE POLICY**

**2.1 Loyalty Credit**

**_User Story | System_**

_As a System, I want to automatically issue a loyalty credit to a guest after each trip they take, so that repeat travelers are rewarded without operator effort._

**Acceptance Criteria:**

- Default rule: Trigger = Departure marked Completed; Condition = the Primary Guest's own Guest on trip (ToT) on that departure is in Closed stage and this is not a milestone trip (Section 2.2); Reward = \$100 Credit to the Primary Guest; Expiry = none by default. Brand-configurable per Brand & Global Settings Section 8.2.
- Issued to the Primary Guest of the booking only - the person who made the booking and holds the payment relationship (Booking Lifecycle Term table). Companions on the same booking do not receive a separate credit for that trip, even though each has their own Guest Account and their own completed-trip count shown for reference (Guest Profiles & Traveler Portal Section 3.1).

**2.2 Milestone Credit**

**_User Story | System_**

_As a System, I want to issue a larger milestone credit instead of the standard loyalty credit when a guest reaches a milestone trip count, so that our most loyal travelers are recognised._

| **Milestone**                                              | **Reward**     | **Notes**                                                        |
| ---------------------------------------------------------- | -------------- | ---------------------------------------------------------------- |
| 5th completed trip                                         | \$500 Credit   | Replaces the standard \$100 loyalty credit for that trip only.   |
| 10th, 15th, 20th completed trip (and every 5th thereafter) | \$1,000 Credit | Replaces the standard \$100 loyalty credit for those trips only. |

**Acceptance Criteria:**

- Default rule: same Trigger as Loyalty Credit (Section 2.1); Condition = the Primary Guest's completed-trip count for this brand, including the departure just completed, equals a configured milestone number. Counted separately per brand - a guest's Detours and Mawari trip counts do not combine toward the same milestone.

**2.3 Referral Credit**

**_User Story | System_**

_As a System, I want to issue a referral credit to a guest when someone they referred completes a qualifying booking, so that guests are rewarded for bringing in new travelers._

**Acceptance Criteria:**

- Default rule: Trigger = the referred guest's own departure is marked Completed, for a first booking made using the referring guest's unique referral link (Guest Profiles & Traveler Portal Section 3.4); Condition = it is the referred guest's first booking; Reward = \$100 Credit to the referring guest (the owner of the referral code); Expiry = none by default.
- No cap is currently defined on the number of referral credits a single guest can earn. Default assumption: unlimited, consistent with there being no stated limit on the live loyalty program page.

**2.4 Cancellation Credit**

**_User Story | System_**

_As a System, I want to issue the correct credit or forfeiture automatically whenever a booking is cancelled, so that the outcome always matches the configured policy without manual calculation._

This is the same tiered policy already introduced in Brand & Global Settings Section 8.1, Booking Lifecycle Section 8.3, and Trip Management Section 10.1. See Section 7 of this document for the full engine.

**2.5 Manual / Goodwill Credit**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to issue a one-off credit to a guest at my discretion, so that I can make things right after a service issue without it being tied to a fixed rule._

**Acceptance Criteria:**

- An Issue Credit action is available from the guest's account view.
- The operator enters: amount, a required reason (free text), and an optional expiry date. There is no trigger or condition - this is a direct, one-off issuance, not a reward rule.
- The reason and issuing operator are recorded and visible to other operators (consistent with the Internal Notes visibility model, Operator Guest Management Section 5.1) but not shown to the guest beyond the credit itself appearing on their Credits & Rewards balance.
- Manual credits post to the guest's own Guest Account, the same as any other credit - they are not tied to a specific booking at the point of issuance, only at the point of redemption (Section 4).

**2.6 ACH Full-Balance Discount**

**_User Story | System_**

_As a System, I want the ACH full-balance discount to behave as an immediate discount rather than a saved credit, so that it's consumed at the moment it's earned and doesn't add complexity to the guest's ongoing credit balance._

**Acceptance Criteria:**

- Default rule: Trigger = ACH payment settles (Payment Processing & Transactions Section 1.2); Condition = the settled amount equals the full outstanding balance at the time the payment was submitted; Reward Type = Discount (not Credit); Reward = \$50 flat, per Booking Lifecycle Section 4.3.
- Although it is recorded as a Credit Applied transaction for consistency with how any reduction to the amount owed is logged and it is never added to the guest's redeemable Credit Balance, cannot be saved, and applies only to the booking that earned it.

**3\. CREDIT BALANCE & POOLING**

**3.1 Guest Credit Balance**

**_User Story | Primary Guest_**

_As a Primary Guest, I want to see my total available credit and where each credit came from, so that I understand what I can use toward my next trip._

**Acceptance Criteria:**

- The guest-facing Credits & Rewards balance, list, and history (Guest Profiles & Traveler Portal Section 3.3) is populated from the credits issued under Section 2 of this document, plus their redemption status.
- Each credit shown to the guest includes: type (Loyalty / Milestone / Referral / Cancellation / Goodwill), amount, date issued, expiry date (if any), and - once redeemed - which booking it was applied to.
- The ACH discount (Section 2.6) is never shown in this list, since it is a Discount, not a Credit - it appears only in the statement of account for the booking it applied to (Payment Processing & Transactions Section 3.4).

**3.2 Cross-Brand Pooling & Redemption Scope**

**_User Story | Owner_**

_As an Owner, I want to control whether a guest's credits can be redeemed against any brand in the family or only the brand they were earned on, so that this can be adjusted as our multi-brand strategy evolves._

**Acceptance Criteria:**

- Redemption Scope is a brand-family-level setting with two options: Full Pool (a credit earned on either brand can be redeemed against a booking on either brand) or Earned-Brand-Only (a credit can only be redeemed against a booking on the brand it was earned on, even though the balance is displayed combined).

**4\. REDEMPTION**

**4.1 Applying a Credit to a Booking**

**_User Story | Primary Guest_**

_As a Primary Guest, I want to apply my available credit toward a specific guest's outstanding balance, or a combined amount, so that I can reduce what I owe without needing to contact the operator._

**Acceptance Criteria:**

- When the Primary Guest has an available credit balance greater than \$0, an Apply Credit option is shown on the Make Payment page (Payment Processing & Transactions Section 2.2), alongside Credit Card, ACH, and any enabled offline methods.
- If applying credit brings a Guest on trip (ToT)'s Balance Remaining to \$0, and every other guest on the booking is also fully paid, the booking's stage updates to Fully Paid
- An operator can also apply a guest's credit to a booking on their behalf, using the same mechanics, from the booking or Guest on trip (ToT) view (Operator Guest Management Section 3.3).

**4.2 Redemption Rules & Restrictions**

**_User Story | System_**

_As a System, I want to enforce where and how a credit can be used, so that redemption always matches the operator's policy._

**4.3 Partial Redemption & Remaining Balance**

**_User Story | Primary Guest_**

_As a Primary Guest, I want to apply only part of a credit if that's all I need, so that I don't lose the remainder._

**Acceptance Criteria:**

- A credit can be partially redeemed. If a \$500 credit is applied to a \$300 balance, \$300 is redeemed and \$200 remains available on the guest's balance for a future booking.
- Where a guest has multiple available credits, the platform applies them oldest-issued-first by default when a guest applies a lump amount, so that credits closer to expiry (Section 5) are used before ones with more time remaining.
- Where a combined credit redemption spans more than one Guest on trip (ToT) on the same booking (Section 4.1), the platform allocates it in the same guest order which is Primary first, then companions in the order they were added

**5\. EXPIRY & LIFECYCLE**

**5.1 Credit Expiry Configuration**

**_User Story | Owner_**

_As an Owner, I want to configure whether each credit type expires and after how long, so that our policy can evolve without engineering involvement._

**Acceptance Criteria:**

- Expiry is configured per reward rule (Section 1.1): None, or a fixed number of days/months from the date of issuance.
- Current default for every credit type in this document (Loyalty, Milestone, Referral, and the 180+/120-179-day tiers of Cancellation Credit): No expiry, consistent with nothing to the contrary being stated on the live Detours pages reviewed for this document.
- An expired credit is automatically removed from the guest's available balance on its expiry date and is not available for redemption from that point, but remains visible in the guest's credit history marked as Expired rather than being deleted.

**5.2 Expiry Notifications**

**_User Story | Guest / System_**

_As a Guest, I want to be reminded before a credit expires so that I have a chance to use it._

**Acceptance Criteria:**

- Where a credit has a configured expiry, the platform sends a reminder email a configurable number of days before expiry (default: 30 days). This requires a new entry in the Email Register alongside the existing entries defined in Trip Management Section 8.2 and Booking Lifecycle Section 7.4.
- No reminder is sent for credits configured with no expiry, which - per Section 5.1 - is every credit type by default today.

**5.3 Credit History & Audit Trail**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want a full history of every credit issued, redeemed, expired, or manually adjusted, so that I can answer a guest's question about their balance with confidence._

**Acceptance Criteria:**

- Every credit's lifecycle events - issued, redeemed (full or partial, with the booking reference), expired, or manually voided - are recorded with a timestamp and, where applicable, the operator responsible.
- This history is read-only, consistent with the transaction-history rule already established in Booking Lifecycle Section 6.4 - a correction is made with a new adjustment entry (Section 6.3), not by editing the original record.

**6\. OPERATOR CAPABILITIES**

**6.1 Viewing a Guest's Credit Balance & History**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to see a guest's full credit balance and history from their account, so that I can answer questions or make redemption decisions on their behalf._

**Acceptance Criteria:**

- The operator guest account view (Operator Guest Management Section 2.1) shows the same Credits & Rewards information the guest sees (Section 3.1), plus the full issuance/redemption audit trail from Section 5.3, which is not shown to the guest.

**6.2 Adjusting or Voiding a Credit**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to correct a credit that was issued in error, so that the guest's balance is accurate without deleting the record of what happened._

**Acceptance Criteria:**

- An operator can void an unredeemed credit, with a required reason. Voiding removes it from the guest's available balance immediately but keeps it visible in history as Voided
- A credit that has already been fully or partially redeemed cannot be voided outright - correcting it requires a manual adjustment credit or debit, following the same reversal-not-edit principle used for transactions.

**7\. CANCELLATION POLICY & CREDIT ISSUANCE**

This section is the full engine behind the tiered table already introduced in Brand & Global Settings Section 8.1, Booking Lifecycle Section 8.3, and Trip Management Section 10.1, aligned with the live detourstravel.com booking conditions quoted in Section 7.2.

**7.1 Cancellation Credit Tiers**

| **Timing (days before departure)** | **Deposit Treatment**                                       | **Balance (if paid)**                   |
| ---------------------------------- | ----------------------------------------------------------- | --------------------------------------- |
| 180+ days (6+ months)              | 100% deposit converted to cancellation credit               | Fully refunded                          |
| 120-179 days (4-6 months)          | 50% deposit converted to cancellation credit; 50% forfeited | Fully refunded                          |
| 90-119 days (3-4 months)           | 100% deposit forfeited; no credit issued                    | Fully refunded                          |
| 0-89 days (less than 3 months)     | 100% forfeited, non-refundable; no credit issued            | Non-refundable (all payments forfeited) |

**7.2 Cancellation Credit Rule Mechanics**

**_User Story | System_**

_As a System, I want to calculate and issue the correct cancellation credit automatically the moment a cancellation is confirmed, so that guests see the right outcome immediately and operators never have to calculate it by hand._

**Acceptance Criteria:**

- The guest is shown the calculated outcome and must confirm before the cancellation is processed, per Guest Profiles & Traveler Portal Section 4.3 and Booking Lifecycle Section 8.3 - this document does not change that guest-facing flow, only the policy the calculation is based on.
- For an operator-initiated cancellation, the default remains 100% refunded or credited with no expiry, per Section 7.1; the operator can adjust the outcome before confirming (Operator Guest Management Section 3.6).

**8\. CONNECTION TO OTHER MODULES**

| **Module**                        | **Connection**                                                                                                                                                                                                                                                                                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand & Global Settings           | Sections 8.1 (Cancellation Policy) and 8.2 (Loyalty & Milestone Credit Policy) provide the brand-level configuration surface for the reward rules defined in Section 1 of this document.                                                                                                                             |
| Booking Lifecycle                 | The Credit Applied transaction type (Section 6.4), the per-guest Financial Summary (Section 6.2, v1.3), the cancellation policy table (Section 8.3), and the departure-Completed trigger for loyalty/milestone issuance (Section 9 connections table) are all governed by this module.                               |
| Trip Management                   | Section 10.1 (Changes, Cancellations & Trip Switching) and Section 10.2 (Loyalty & Milestone Credits) mirror the policy this module now owns; Section 7.3 (Post-Trip Charges) are Additional Cost transactions that credits cannot be redeemed against (Section 4.2).                                                |
| Guest Profiles & Traveler Portal  | Section 3.3 (Credits & Rewards) and Section 3.4 (Referral Link) are the guest-facing surfaces this module's credit balances and history populate. Section 7.1's cross-brand redemption question is resolved in Section 3.2 of this document (Full Pool, confirmed).                                                  |
| Operator Guest Management         | Section 2.1 (Guest Account Overview) and Section 3.6 (Cancel a Guest on trip (ToT)) surface the credit balance, history, and cancellation-credit outcomes this module defines.                                                                                                                                       |
| Payment Processing & Transactions | Owns the Credit Applied transaction mechanics and propagation (Section 3, v1.2) that this module's redemption (Section 4) now mirrors exactly - including the per-guest allocation order (Section 3.3) and the Apply Credit action (Section 2.2), both referenced directly rather than flagged as pending additions. |