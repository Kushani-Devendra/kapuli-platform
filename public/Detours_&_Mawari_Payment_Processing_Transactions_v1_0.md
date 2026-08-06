**DETOURS & MAWARI TRAVEL**

**Kapuli Operator Experience Requirements**

Payment Processing & Transactions Module - v1.0

**1\. GLOBAL & BRAND PAYMENT SETTINGS**

**1.1 Stripe Integration (Brand Level)**

**_User Story | Owner / System_**

_As an Owner, I want Kapuli to stay in sync with our connected Stripe account automatically, so that every credit card payment is reflected in the platform without manual entry._

**Acceptance Criteria:**

- Stripe connection setup is defined in Brand & Global Settings, Section 3.1. This section covers what Kapuli does with that connection once established.
- Kapuli subscribes to Stripe webhook events for the connected account, including at minimum: payment_intent.succeeded, payment_intent.payment_failed, charge.refunded, and charge.dispute.created.
- Each incoming webhook event is matched to a booking via the Stripe Checkout Session or Payment Link metadata, which Kapuli sets to include the booking reference and Guest on trip (ToT) ID at the time the checkout session or payment link is created.
- Webhook processing is idempotent: if Stripe retries a webhook (e.g. after a timeout), Kapuli recognises the Stripe event ID and does not create a duplicate transaction.
- If a webhook event cannot be matched to a booking (e.g. metadata missing or corrupted), the payment is held in an Unmatched Payments queue and the operator is notified to reconcile it manually.
- The guest's Stripe customer ID and saved payment method are stored against their Guest Account (Guest Profiles & Traveler Portal Section 3.2) the first time they pay, and reused for automatic balance charges (Section 2 of this document) and future bookings.

**1.2 Plaid / ACH Integration (Brand Level)**

**_User Story | Owner / System_**

_As an Owner, I want ACH bank transfers to be verified and processed reliably through Plaid and Stripe, so that guests can pay by bank transfer with the same confidence as a card payment._

**Acceptance Criteria:**

- ~~ACH payments use Stripe's ACH Direct Debit, with bank account verification handled via Plaid through Stripe's hosted Financial Connections flow - the guest links their bank account by logging into their bank through Plaid's interface, not by entering routing/account numbers manually.~~
- Once a bank account is linked and verified, Stripe initiates the ACH debit. Settlement typically takes 3-5 business days; the transaction is recorded in Kapuli in a Processing state until Stripe confirms settlement.
- Kapuli subscribes to the corresponding Stripe ACH webhook events (payment_intent.processing, payment_intent.succeeded, payment_intent.payment_failed) to move the transaction from Processing to Confirmed or Failed.
- If an ACH payment fails after initially processing (e.g. insufficient funds, returned by the bank), the transaction is marked Failed, any stage change that had been provisionally applied is reversed, and the operator and guest are notified - mirroring the Payment Option 2 email pair already defined in Trip Management Section 8.2 (ACH Payment Processing Email, ACH Payment Confirmed Email); a corresponding failure email is required and should be added to that register.
- Owner can enable or disable ACH as a payment option per brand from Settings → Payments, per Brand & Global Settings Section 3.2.

**1.3 Deposit Requirement Configuration (Brand Level)**

**_User Story | Owner_**

_As an Owner, I want_ _deposit collection to be enforced automatically according to our brand's policy, so that every booking follows the same rule without staff needing to check manually._

**Acceptance Criteria:**

- Whether a deposit is required at all to confirm a booking is a brand-level setting: Deposit required to confirm booking (Brand & Global Settings Section 7.1). For Detours and Mawari this is set to Yes.
- The deposit amount configured per departure is a per-guest figure, not a flat per-booking figure consistent with the live Detours booking conditions (\$500 deposit per person). The total deposit due on a booking is that per-guest amount multiplied by the number of Guest on trip (ToT)s being registered.
- When deposit is required, a booking remains in Pending Payment, with a 7-day hold on the guest's spaces, until the full deposit amount for that departure has been received. See Booking Lifecycle Sections 7.3 and 8.1.
- If Deposit required is set to No for a brand, the first payment of any amount and by any method moves the booking to Reserved / Confirmed, and the remaining balance follows the same balance-payment rules as any other booking.
- Each individual Guest on trip (ToT) Primary or companion has its own required deposit equal to the per-guest amount. See Section 3.3 for how a single combined payment is allocated across multiple guests' deposit obligations.

**1.4 ACH Full-Balance Discount Configuration (Brand Level)**

**_User Story | Owner_**

_As an Owner, I want to configure the discount that applies when a guest pays their full balance via ACH in one transaction, so that we can reward full up-front payment without hardcoding the amount._

**Acceptance Criteria:**

- The ACH full-balance discount is configured as a reward rule in the Kapuli Configurable Rewards Program (Credits & Rewards Management module), per Booking Lifecycle Section 4.3. Default for Detours: flat \$50.
- The rule's condition is: payment method is ACH, and the payment amount is equal to the full outstanding balance at the time of payment, submitted as a single transaction.
- This section only defines where the condition is evaluated (Section 2.3); the reward configuration screen itself (amount, on/off, condition builder) belongs to the Credits & Rewards Management module.

**1.5 Offline Payment Methods Configuration (Brand Level)**

**_User Story | Owner_**

_As an Owner, I want to configure which offline payment methods are offered on our brand's Make Payment page and with what instructions, so that guests who prefer to pay outside Stripe or Plaid have accurate information._

**DETOURS INPUT - current Make Payment page**

The live Detours Make Payment page currently offers four options: **Option 1 - Credit Card** (amount field, defaults to remaining balance but editable, "Pay with Card"); **Option 2 - Mailed Cheque** ("Please address cheque / money orders to Detours Travel Inc., 15388 24th Ave, Unit 202, Surrey, BC, V4A 2J2, Canada"); **Option 3 - Bank Wire Transfer** ("Please contact us for wire transfer account details"); and **Option 4 - Interac e-transfer (Canada Only)** ("Canadian travelers can e-mail e-transfers to <travel@detourstravel.com>. Please note, payments received in non-USD currency will be converted to USD using current market rates available at <www.xe.com> on date of receipt.").

**Acceptance Criteria:**

| **Method**         | **Configurable Fields**                                                                                                                                          | **Notes**                                                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mailed Cheque      | On/off; mailing address (payee name, street, city, region, postal code, country)                                                                                 | Purely informational - no online confirmation. Operator must record receipt manually (Section 4).                                                                                                                |
| Bank Wire Transfer | On/off; contact link/email shown to the guest. Inline bank-detail display is not supported - confirmed as intentional (Section 8.2).                             | Matches current Detours practice.                                                                                                                                                                                |
| Interac e-transfer | On/off (flagged Canada-only by default, but not hard-restricted to Canadian brands); recipient email address; non-USD conversion disclosure text and rate source | Rate source remains a manually referenced rate (e.g. xe.com) entered by the operator as a USD-equivalent amount when recording the payment (Section 4.1) - confirmed unchanged; see Section 1.6 and Section 8.3. |

- Each offline method can be turned on or off independently per brand. Disabled methods do not appear on the Make Payment page or at Step 3 of registration.
- Offline method instructions support the same dynamic content approach as email templates (Trip Management Section 8.1) - e.g. the mailing address and e-transfer email are stored once and rendered wherever payment instructions are shown.

**2\. GUEST-FACING PAYMENT FLOWS**

**2.1 Deposit Payment at Registration**

**_User Story | Guest_**

_As a Guest, I want to be prompted to pay my deposit as part of registration so that my space is confirmed without a separate step._

**Acceptance Criteria:**

- At Step 3 of registration (Booking Lifecycle Section 4), the guest is always prompted to pay the total deposit for everyone being registered; the per-guest deposit amount configured for the departure, multiplied by the number of guests on the booking - provided the brand requires a deposit (Section 1.3). Registering a primary guest plus one companion means the Step 3 deposit is double the per-guest amount.
- The guest can pay the deposit by Credit Card (Section 4.2 of Booking Lifecycle) or, where enabled, ACH (Section 2.3 of this document). Offline methods are not offered at Step 3 - they are available only afterward, from the Make Payment page, since they cannot be confirmed in real time and would leave the booking in an unclear state during registration.
- The amount due at Step 3 is set to the deposit amount by default but the guest can edit it upward at this stage.
- This single Step 3 payment is then allocated across each guest's individual deposit obligation once the registration completes and the Guest on trip (ToT) records are created - see Section 3.3 for how that allocation works.

**2.2 Making a Payment from the Traveler Portal**

**_User Story | Primary Guest_**

_As a Primary Guest, I want to make a payment toward my balance at any time, for any amount I choose, so that I can pay off my trip on my own schedule rather than in one lump sum._

**Acceptance Criteria:**

- The Make Payment page is accessible from the traveler portal navigation (alongside Profile, Pre-Trip Requirements, Statement of Account, and Forums) once a booking exists.
- The page shows a combined Remaining Balance across the whole booking (USD and secondary currency), the deposit due date, and the final balance payment due date (Brand & Global Settings Section 6.1), plus a per-guest breakdown listing each Guest on trip (ToT) on the booking with their individual outstanding amount - the same pattern already used for listing pre-trip requirements per guest (Guest Profiles & Traveler Portal Section 5.1).
- Only the Primary Guest can access Make Payment and initiate a payment. This holds whether the payment is for their own cost, a companion's cost consistent with the Booking Lifecycle Term table: all payments and the statement of account belong to the Primary Guest's booking.
- The Primary Guest can choose to pay toward a specific Guest on trip (ToT) - their own or a companion's - using that guest's individual outstanding amount as the default, editable, Amount; or they can pay a combined amount across the whole booking, which the platform allocates automatically (Section 3.3).
- The Amount field defaults to the current Remaining Balance but is editable. The guest can enter any amount from \$0.01 up to the Remaining Balance to make a partial payment
- Clicking Pay with Card redirects to Stripe Checkout for the entered amount, using the same flow as the deposit payment (Booking Lifecycle Section 4.2).
- Each payment - whether it covers the full remaining balance or only part of it - is recorded as its own Payment - Credit Card transaction for the amount actually paid

**2.3 ACH Payment - Full Balance (Discounted) vs. Partial Amount**

**_User Story | Guest / System_**

_As a Guest, I want the option to pay my full balance by ACH for a discount, or to pay a partial amount by ACH without the discount, so that I have flexibility without losing the incentive for paying in full._

**Acceptance Criteria:**

- When ACH is enabled for the brand (Section 1.2), the guest is offered the same Amount field behaviour as credit card: it defaults to the full Remaining Balance but is editable down to a partial amount.
- If the guest submits an ACH payment equal to the full Remaining Balance at the time of submission, the configured ACH discount (Section 1.4) is applied automatically once the payment settles, and the booking moves to Fully Paid.
- If the guest edits the amount to less than the full Remaining Balance, the payment is processed as a standard partial ACH payment: no discount is applied, and the booking remains in its current stage (Reserved) with a reduced Remaining Balance once the payment settles.
- The discount, when earned, is applied as a Credit Applied transaction once the ACH payment settles - not before - since ACH payments can still fail during the 3-5 day settlement window (Section 1.2).
- The guest-facing copy on the ACH option makes the condition for the discount explicit, e.g.: "Pay your full remaining balance by bank transfer and save \$50. Paying a partial amount by bank transfer is also available, without the discount."

**2.4 Offline Payment Instructions**

**_User Story | Guest_**

_As a Guest, I want to see clear instructions for paying by cheque, wire transfer, or Interac e-transfer so that I can pay using my preferred method if I don't want to pay online._

**Acceptance Criteria:**

- Any offline method enabled for the brand (Section 1.5) is displayed on the Make Payment page below the online options, using the configured instructions for that method.
- Offline payment sections are informational only. No amount field, button, or online confirmation is shown - the guest sends payment outside the platform and Kapuli has no visibility into it until an operator records it (Section 4).
- The Remaining Balance and due dates shown at the top of the Make Payment page apply regardless of which method the guest ultimately uses.

**3\. TRANSACTION RECORDING & PROPAGATION**

**3.1 Transaction Creation on Payment Event**

**_User Story | System_**

_As a System, I want every successful payment event from Stripe or Plaid to create exactly one transaction record in Kapuli so that the platform's financial data always matches what was actually paid._

**Acceptance Criteria:**

- A Stripe payment for a credit card payment creates a Payment - Credit Card transaction for the settled amount, per Booking Lifecycle Section 6.4.
- A settled ACH payment creates a Payment - ACH transaction for the settled amount. If the full-balance discount condition was met (Section 2.3), a separate Credit Applied transaction is created immediately after, for the configured discount amount.
- A transaction is timestamped to when the payment settled (for ACH) or succeeded (for credit card) - not to when the guest initiated it - so that the transaction date always reflects confirmed funds.
- Every transaction records: type, amount, date, payment method, and a reference back to the originating Stripe/Plaid object (payment intent ID or charge ID) for reconciliation.

**3.2 Transaction Type Reference**

Extends the transaction types already defined in Booking Lifecycle Section 6.4, with offline payments broken out by method for reporting purposes.

| **Transaction Type**                  | **Description**                                                                                                                                                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base Trip Cost                        | The base cost of the trip. Added automatically when the Guest on trip (ToT) is created.                                                                                                                                                       |
| Additional Cost                       | Any additional cost charged to a guest - e.g. a room supplement or post-trip charge.                                                                                                                                                          |
| Payment - Credit Card                 | A credit card payment received via Stripe. Created from a Stripe webhook (Section 3.1).                                                                                                                                                       |
| Payment - ACH                         | A bank transfer payment received via Stripe/Plaid ACH. Created once the payment settles (Section 1.2).                                                                                                                                        |
| Payment - Offline: Cheque             | A mailed cheque, recorded manually by an operator once received and cleared (Section 4).                                                                                                                                                      |
| Payment - Offline: Wire Transfer      | A bank wire transfer, recorded manually by an operator once received (Section 4).                                                                                                                                                             |
| Payment - Offline: Interac e-transfer | An Interac e-transfer, recorded manually by an operator once received (Section 4).                                                                                                                                                            |
| Refund                                | A refund issued to the guest, whether system-triggered (cancellation policy) or operator-initiated.                                                                                                                                           |
| Credit Applied                        | A loyalty, milestone, referral, cancellation, or ACH-discount credit applied to reduce the amount owed. Issuance rules live in the Credits & Rewards Management module; this transaction type is how a credit's application is recorded here. |

**3.3 Payment Allocation to Guest on trip (ToT) and Booking**

**_User Story | System_**

_As a System, I want every payment to update the correct Guest on trip (ToT) automatically even a companion's so that each guest's own record accurately reflects what has and hasn't been paid on their behalf, without operators needing to reconcile manually._

**Acceptance Criteria:**

- Every Guest on trip (ToT) on a booking - Primary or companion - has its own required Deposit and its own Balance, derived from its own Subtotal. Each tracks its own Total Paid, Pending Payment Amount, and Balance Remaining, independent of the others.
- Only the Primary Guest can initiate a payment, and only from their own Guest Account and this is unchanged. What differs is where the money is recorded once paid.
- When the Primary Guest pays toward a specific Guest on trip (ToT) (their own or a companion's, a Payment transaction for the paid amount is recorded directly against that guest's own Guest on trip (ToT), reducing that guest's own Balance Remaining.
- A companion's Guest on trip (ToT) therefore carries a complete, accurate record of its own Deposit and Balance transactions, even though the companion never logs in, never initiates a payment, and never sees a Statement of Account of their own - the same relationship already established for pre-trip requirement completion (the Primary completes them, but each guest's own Guest on trip (ToT) reflects their own status).
- The Primary Guest's Statement of Account consolidates every transaction across every Guest on trip (ToT) on the booking into one view
- The Booking record's operator-facing payment summary (Operator Guest Management Section 6.2) aggregates the same per-guest transactions for the same reason - it is a consolidated view built from records that live on each individual Guest on trip (ToT), not a separate ledger of its own.

**3.4 Propagation & Visibility Summary**

The table below summarises where a transaction is written and where it becomes visible, for both online and offline payments.

| **Event**                                               | **Written To**                                                                | **Visible From**                                                                                                                                                    |
| ------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stripe / Plaid payment settles                          | Primary Guest on trip (ToT) transaction list                                  | Booking record (operator), Primary Guest's Statement of Account (guest portal, Guest Profiles & Traveler Portal Section 4.4), Operator Guest Management Section 3.3 |
| Operator records an offline payment                     | Primary Guest on trip (ToT) transaction list (same as above)                  | Same as above - no distinction in visibility between online and offline once recorded                                                                               |
| ACH full-balance discount applied                       | Primary Guest on trip (ToT), as a Credit Applied transaction                  | Statement of Account; Credits & Rewards section of the Guest Account (Guest Profiles & Traveler Portal Section 3.3)                                                 |
| Refund issued                                           | Primary Guest on trip (ToT) transaction list                                  | Statement of Account; Booking record                                                                                                                                |
| Companion's attributed cost changes (e.g. room upgrade) | Companion's own Guest on trip (ToT) Subtotal - reference only, no transaction | Booking detail view; Primary Guest's portal booking detail (Guest Profiles & Traveler Portal Section 4.2)                                                           |

**4\. OPERATOR-RECORDED OFFLINE PAYMENTS**

**4.1 Recording an Offline Payment**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to record a payment we received outside Stripe or Plaid so that the booking's balance and stage stay accurate even when a guest pays by cheque, wire, or e-transfer._

**Acceptance Criteria:**

- The Add Transaction action includes a Payment - Offline type. Selecting it requires the operator to choose a method: Cheque, Wire Transfer, Interac e-transfer, or Other.
- The operator enters: amount, date received, method (as above), and an optional reference note (e.g. cheque number, wire confirmation ID).
- On save, the platform creates the corresponding Payment - Offline: \[Method\] transaction (Section 3.2), applying the same propagation rules as any other payment (Section 3.3).
- If the payment was received in a non-USD currency (e.g. a CAD Interac e-transfer), the operator enters the USD-equivalent amount actually credited; the conversion itself happens outside Kapuli today (Section 1.5), consistent with current Detours practice.

**4.2 Where Offline Payments Can Be Recorded From**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to record an offline payment from wherever I'm already looking at the booking, so that I don't have to navigate elsewhere to complete a simple task._

**Acceptance Criteria:**

- An offline payment can be recorded from the Booking record or from any Guest on trip (ToT) record

**4.3 Stage & Status Updates on Recording**

**_User Story | System_**

_As a System, I want recording an offline payment to update the booking's stage automatically, the same way an online payment would, so that operators don't need a separate manual step to move the booking forward._

**Acceptance Criteria:**

- If the booking is in Pending Payment and the offline payment recorded is greater than or equal to the departure's configured deposit amount, the booking moves to Reserved / Confirmed,
- If the offline payment brings Balance Remaining to \$0, the booking moves to Fully Paid
- These stage transitions happen automatically on save - the operator does not need to separately update the booking status after recording the payment.

**5\. REFUNDS & ADJUSTMENTS**

**5.1 Refund Processing**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want refunds to be recorded consistently regardless of what triggered them, so that the statement of account always reflects the true amount paid._

**Acceptance Criteria:**

- A Refund transaction can be created two ways: automatically, as part of the cancellation policy outcome, or manually, when an operator issues a refund outside a cancellation (e.g. correcting an overcharge).
- A refund against a Stripe or Plaid payment is processed back through the original payment method via Stripe's refund API where possible. A refund against an offline payment is recorded as a Refund transaction with a note on how it was actually returned to the guest (e.g. mailed cheque) - Kapuli does not move money for offline refunds.
- Refund transactions follow the same read-only, no-edit-or-delete rule as all other a mistaken refund is corrected with a new adjustment entry, not by editing the original.

**5.2 Adjustments and Post-Trip Charges**

**_User Story | Owner or Operator_**

_As an Owner or Operator, I want to add an additional charge to a guest's booking after the fact - for example a room supplement, an add-on, or a post-trip charge - and have it collected the right way whether or not the guest's balance payment date has already passed._

**Acceptance Criteria:**

- An operator can add an Additional Cost transaction to any Guest on trip (ToT), using the Additional Cost type already defined in Section 3.2. This increases that guest's Balance Remaining by the amount of the charge.
- If the final balance payment due date (Brand & Global Settings Section 6.1) has not yet passed, the Additional Cost is simply added to the guest's Remaining Balance. The guest pays it the same way as the rest of their balance, through the Make Payment page (Section 2.2) or an automatic balance charge, with no separate action needed from the operator.
- If the final balance payment due date has already passed, the Additional Cost is not collected automatically. The operator must manually send the guest a payment reminder containing the relevant payment link for the additional amount.
- Once the guest pays, the operator confirms the funds have actually been received before doing anything else - the booking is not marked as paid on the strength of a link having been sent, only once the money has landed.
- After confirming receipt, the operator manually records the payment against the correct Guest on trip (ToT) (Section 4.1) and marks the Additional Cost as paid, using the same Add Transaction action as any other operator-recorded payment (Section 4).
- The guest's Statement of Account and the operator's booking payment summary both reflect the Additional Cost as soon as it's added, and update again once the payment is recorded, with a clear description of what the charge is for.
- Additional Cost transactions follow the same propagation rules as any other transaction (Section 3.3, 3.4) - recorded against the specific Guest on trip (To_T) it applies to, and visible on that guest's own record as well as the consolidated Primary Guest view._

**6\. CONNECTION TO OTHER MODULES**

| **Module**                       | **Connection**                                                                                                                                                                                                                                                                                                 |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand & Global Settings          | Stripe connection (Section 3.1) and ACH enablement (Section 3.2) are tenant/brand settings this module builds on. Deposit requirement (Section 7.1) and balance payment deadlines (Section 6.1) are configured there and enforced here.                                                                        |
| Booking Lifecycle                | Deposit collection at Step 3 (Section 4), the Guest on trip (ToT) financial summary and transaction list (Section 6.2, 6.4), and the cancellation policy that can trigger a refund or credit (Section 8.3) are all defined there; this module details how the underlying payment methods and propagation work. |
| Trip Management                  | Deposit amount and balance payment deadline are configured per departure (Section 4.1, 4.2). Post-trip charges (Section 7.3) become Additional Cost transactions collected via this module's payment mechanisms.                                                                                               |
| Guest Profiles & Traveler Portal | The Make Payment page, saved payment methods, and Statement of Account (Sections 3.2, 4.3, 4.4) are the guest-facing surfaces this module's transactions populate.                                                                                                                                             |
| Operator Guest Management        | The Add Transaction, Collect Payment, and booking payment summary actions (Sections 3.3, 3.4, 6.2) are the operator-facing surfaces this module's transactions populate.                                                                                                                                       |
| Credits & Rewards Management     | Owns credit issuance policy (amounts, triggers, expiry, redemption rules), the Discount vs. Credit distinction, and the Apply Credit redemption actions                                                                                                                                                        |