**KAPULI PLATFORM**

**Operator Onboarding Requirements**

v1.0 - June 2026

**Context:** This document covers how Kapuli Admin provisions operator tenants on the Kapuli Platform and how operators are onboarded to their workspace. The approach is tenant-based - Kapuli Admin creates the operator's tenant and manages initial access. For Detours and Mawari, two onboarding paths are supported depending on operator preference.

**1\. OVERVIEW**

**Context:** Operator onboarding follows a two-phase approach: (1) Kapuli Admin provisions the tenant and sets up initial access, (2) the operator takes ownership of their workspace. Kapuli Admin account is removed from the tenant once the handover is complete.

| **Onboarding Path** | **Description**                                                                                                                                                 | **When to use**                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Path A - Owner-led  | Kapuli Admin provisions the tenant and invites only the Super Admin (Owner). The Owner then invites the rest of their team and configures access independently. | Operator is confident managing user setup themselves. Preferred default for most operators. |

**2\. NIMI CORE - TENANT PROVISIONING**

# **2.1 Nimi Super Admin Accounts**

**User Story** | **Kapuli Platform Setup**

As a Kapuli Platform, I want to provision dedicated super admin accounts for the three named Nimi staff members so that they have secure, auditable access to the admin backend at all times.

**Acceptance Criteria:**

- Three Nimi super admin accounts are created during initial platform setup: Dilip Ramachandran, Rayan Wijayasundara, and Tharindi Jayasooriya.
- These accounts use email/password authentication only. Google SSO is not used for Nimi super admin accounts.
- Nimi super admin accounts are not associated with any specific operator tenant - they have access to all tenants via the Kapuli admin backend.
- Nimi super admin accounts are managed independently of the operator invitation flow and cannot be created through the standard invitation process.
- Password requirements for Nimi super admin accounts: minimum 12 characters, at least one uppercase letter, one number, and one special character.
- Nimi super admin accounts are the only accounts that can access the Kapuli admin backend. Operator accounts cannot access the admin backend.

# **2.2 Create Operator Tenant**

**User Story | Kapuli Admin**

As a Kapuli Admin, I want to provision a new operator tenant on the Kapuli Platform so that the operator has an isolated workspace ready for their team to use.

**Acceptance Criteria:**

- Kapuli Admin creates the operator tenant from the Kapuli admin backend, specifying: operator name, email, brand(s) (e.g. Detours, Mawari), and tier (Boutique or Enterprise).
- On tenant creation, the Kapuli Platform automatically sends a Welcome Email to the Owner's email address.
- A tenant is created with all brand workspaces configured and isolated from other operators on the platform.
- The Kapuli Admin account is added to the tenant with Owner-level access for the duration of the onboarding period.
- No guests or booking data are accessible across tenants - each operator's data is fully isolated.

# **2.3 Invite Super Admin (Path A - Owner-Led)**

**User Story | Kapuli Admin**

As a Kapuli Admin, I want to invite the operator's Super Admin (Owner) to their tenant so that they can log in, configure their workspace, and invite the rest of their team.

**Acceptance Criteria:**

- Kapuli Admin sends a platform invitation to the Owner's email address from the Kapuli admin backend.
- Authentication method depends on operator setup: (a) Google SSO - if the operator's domain is Google Workspace, the invitation directs the Owner to authenticate via Google (no temporary password issued); (b) Email/password - invitation email contains platform login URL, username (email), and temporary password with prompt to reset on first login

**3\. OPERATOR - FIRST LOGIN & ACCOUNT SETUP**

# **3.1 First Login & Authentication**

**User Story | Owner**

As a user, I want to sign in to the Kapuli Platform with my email address so that the platform routes me to the correct authentication method without me needing to choose.

**Acceptance Criteria:**

- The sign-in screen shows a single email address field and a Continue button. No password field is shown on the initial screen.
- When the user submits their email, the platform checks the account's configured authentication method.

**If the account uses Google SSO:**

- The platform redirects the user to Google's authentication flow.
- The user authenticates via their Google Workspace account. On success, they are redirected to the Kapuli Platform dashboard.
- No password field is shown at any point.

**If the account uses email/password:**

- A password field appears below the email field on the same screen.
- The user enters their password and submits to authenticate.
- On first login with a temporary password, the platform immediately presents a mandatory password reset screen that cannot be skipped.
- New password requirements: minimum 8 characters, at least one uppercase letter, one number, and one special character.
- On successful reset, the temporary password is immediately invalidated.
- After reset, the user is redirected to the Kapuli Platform dashboard.

**If the email is not found:**

- The platform shows an error: 'No account found for this email address. Please contact your administrator.'
- The platform does not offer a sign-up option. There is no self-registration path.

# **3.2 Invite Team Members (Path A Only)**

**User Story | Owner**

As an Owner, I want to invite my team members to the platform so that they can access and manage the platform alongside me.

**Acceptance Criteria:**

- Owner can invite users from Tenant Settings → Team & Access → Invite User.
- Invitation requires: first name, last name, and email address.
- The Kapuli Platform sends an invitation email to the team member with a temporary password and a prompt to reset it on first login.
- Invitations expire after 7 days. The Owner can resend from the Team & Access page.
- The Owner can view all pending invitations and cancel them before they are accepted.

**Cross-Reference:** All users on a Kapuli tenant share the same full access level - there are no role-based restrictions. Team management user stories are in the Brand & Global Settings module - Section 2.

**4\. SIGN-UP PAGE**

# **4.1 Sign-In Page Design**

**User Story | Any User**

As a user visiting the Kapuli Platform login page, I want to understand how to access the platform and what to do if I don't have an account yet.

**Acceptance Criteria:**

- The sign-in page shows a single email field and a Continue button as the primary action.
- There is no Sign Up button, registration form, or self-service account creation flow anywhere on the sign-in page or the platform.
- Below the sign-in form, a secondary message is displayed to direct new operators: e.g. 'Don't have an account? Contact us to get started.' with a link to the Nimi/Kapuli contact page.
- The 'Contact us to get started' link opens the Kapuli contact or enquiry page in a new tab.