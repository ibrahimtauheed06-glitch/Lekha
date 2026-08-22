Design a complete, high-fidelity web application for **PS-18: SHG Digital Ledger — Tamper-Evident Financial Logs**.

The product is a serious financial record and accountability platform for Self-Help Groups (SHGs). Its primary purpose is to let members record transactions, approve financial activity, independently verify historical records, and identify tampering or disputed transactions.

## CORE DESIGN PRINCIPLE

The interface must look like **real financial infrastructure**, not a startup landing page, AI concept, crypto product, or generic generated dashboard.

Prioritize:
- trust
- clarity
- auditability
- information density
- accessibility
- professional financial software conventions
- obvious hierarchy
- fast navigation

The interface should feel comparable in seriousness to modern banking, accounting, auditing, or administrative software.

## STRICTLY AVOID

Do NOT use:
- gradients
- rainbow colors
- neon colors
- purple/black startup aesthetic
- glassmorphism
- liquid glass
- decorative radial orbs
- dot grids
- sparkles
- emojis
- excessive illustrations
- excessive decorative icons
- giant bento layouts
- excessive rounded cards
- giant feature cards
- fake testimonials
- pricing tiers
- marketing-style hero sections
- "It's not X, it's Y" copywriting
- excessive checkmark lists
- decorative dashes
- terminal-window aesthetics
- excessive animations
- flashy hover effects
- skeleton loaders
- fake urgency
- unnecessary legal/marketing pages

Do not make every section a floating card.

## VISUAL SYSTEM

Use:
- white and very light neutral backgrounds
- near-black primary text
- muted grey secondary text
- thin light-grey borders
- restrained shadows
- small to medium corner radii, approximately 6–10px
- one restrained accent color such as muted indigo/blue
- muted green for verified/success
- muted amber for pending/warning
- muted red for errors/disputes

Use typography similar to Inter or Geist.

Typography should be clean and highly readable.

Use Lucide-style functional icons sparingly where they improve comprehension.

Do not use icons simply for decoration.

## APPLICATION STRUCTURE

Create a desktop-first responsive web application with:

1. Authentication
2. Member dashboard
3. Transaction ledger
4. Create transaction
5. Transaction details
6. Approval workflow
7. Ledger verification
8. Dispute resolution
9. Audit history
10. Group members
11. Financial overview
12. Settings

Use a consistent left navigation/sidebar.

Navigation should contain:

- Overview
- Transactions
- Approvals
- Verification
- Disputes
- Members
- Reports
- Settings

Include the current SHG/group name and logged-in user's role in the sidebar.

## 1. LOGIN

Create a minimal professional login screen.

Include:
- product name
- short functional description
- email/phone field
- password/PIN field
- Sign in button
- simple security reassurance

Avoid marketing copy.

Example:

"Secure financial records with verifiable transaction history."

## 2. MEMBER DASHBOARD

Create an information-dense dashboard.

Top section:

Current Balance
₹87,700

Total Contributions
₹24,000

Outstanding Loans
₹30,000

Transactions
247

Below this, show:

### Recent Transactions

Use a real table rather than cards.

Columns:
- Date
- Transaction
- Member
- Type
- Amount
- Status
- Verification

Example rows:

22 Aug | Loan repayment | Sunita Devi | Repayment | ₹5,000 | Completed | Verified
22 Aug | Contribution | Anita Sharma | Contribution | ₹2,000 | Completed | Verified
21 Aug | Group expense | Rekha Singh | Expense | ₹1,200 | Completed | Verified

Use subtle status indicators.

## 3. TRANSACTION LEDGER

Create the main ledger screen.

Use a professional accounting-style table.

Columns:

Transaction ID
Date
Member
Type
Description
Amount
Approval
Integrity

Provide:
- search
- date filter
- transaction type filter
- member filter
- verification status filter

Do not turn every filter into a giant colorful pill.

Include pagination.

## 4. CREATE TRANSACTION

Create a clean form.

Fields:

Transaction type:
- Contribution
- Loan
- Repayment
- Expense
- Withdrawal
- Other

Member
Amount
Date
Description
Supporting document/photo

Show a clear review step before submission.

After submission:

"Transaction created. Approval required."

Do not automatically mark it as verified.

## 5. TRANSACTION DETAILS

Create a detailed transaction page.

Header:

Transaction #1047

₹5,000

Loan repayment

Then show:

### Transaction information

Created by
Member 08

Created
22 August 2026, 14:32

Description
Monthly loan repayment

### Approval history

Member 02 — Approved — 14:35
Member 05 — Approved — 14:37
Member 08 — Approved — 14:38

### Integrity

Transaction hash
[truncated hash]

Previous transaction hash
[truncated hash]

Integrity status
VERIFIED

Make the cryptographic information understandable rather than overwhelming.

Include a "View verification details" action.

## 6. APPROVAL WORKFLOW

Create an Approvals screen.

Show pending financial actions:

Loan request
₹10,000
Requested by Member 18

Approval requirements:

Treasurer
Pending

Group Leader
Approved

Required approvals:
2 of 2

Actions:

Approve
Reject
View details

Show a clear audit trail after approval.

## 7. LEDGER VERIFICATION

This is one of the most important screens.

Title:

Ledger Verification

Subtitle:

"Verify that recorded transactions have not been altered."

Primary action:

Verify Ledger

When verification is successful, show:

LEDGER VERIFIED

247 transactions checked
247 valid
0 integrity violations

Show a simple chronological verification result.

Do not use flashy animations.

Use a clean green verification state.

## 8. TAMPER DETECTION DEMO

Create a dedicated prototype state demonstrating what happens when a historical transaction is modified.

Normal state:

Transaction #1047
₹5,000
Integrity: Verified

Then create a second state where the amount has been changed to:

₹50,000

Show:

LEDGER INTEGRITY COMPROMISED

Transaction #1047 has been modified.

Original amount:
₹5,000

Current amount:
₹50,000

Hash verification:
Failed

Downstream records affected:
2

Make this visually prominent through typography, borders, and restrained red/error treatment.

Do NOT use neon, glow effects, explosions, or flashy animations.

Include:

View original record
Review affected transactions
Open dispute

## 9. DISPUTE RESOLUTION

Create a Disputes page.

Example:

Dispute #D-1047

Transaction:
#1047

Amount:
₹50,000

Reported by:
Member 18

Reason:
"I do not recognize this transaction."

Status:
Under review

Show:

Original recorded amount
₹5,000

Current amount
₹50,000

Approval history
Complete

Integrity check
Failed

Provide actions:

Review evidence
Compare versions
Resolve dispute

## 10. AUDIT HISTORY

Create an audit timeline showing:

Transaction created
Approval requested
Approval granted
Transaction verified
Modification detected
Dispute opened
Dispute resolved

Every event should show:
- actor
- action
- timestamp

Keep it chronological and easy to scan.

## 11. MEMBERS

Create a simple member-management screen.

Columns:

Member
Role
Status
Transactions
Approvals
Last activity

Roles:

Member
Treasurer
Group Leader
Auditor

Do not expose unnecessary personal information.

## 12. REPORTS

Create a professional financial reporting screen.

Include:

Monthly contributions
Loan distribution
Loan repayment
Expenses
Outstanding loans
Current balance

Use restrained charts only where they genuinely communicate information.

Avoid decorative graphs.

## 13. SECURITY / VERIFICATION EXPLANATION

Create a small informational section explaining the mechanism in plain language.

Example:

"Each transaction is linked to the previous transaction using a cryptographic fingerprint. If historical data is changed, the verification process can detect the mismatch."

Do not describe this as a cryptocurrency.

Do not use blockchain buzzwords unless technically necessary.

Call it:

"Tamper-evident cryptographic ledger."

## 14. DEMO FLOW

Make the prototype clickable.

The primary judging flow should be:

Dashboard
→ Create transaction
→ Submit for approval
→ Approval
→ Transaction verified
→ Transaction details
→ Modify historical transaction in demo state
→ Run verification
→ Tamper detected
→ Open dispute
→ Review audit history

Every important button must have a working prototype connection.

## 15. DESIGN LANGUAGE

The product should feel calm and trustworthy.

Information should be prioritized over decoration.

Use whitespace strategically but do not create huge empty marketing sections.

Prefer:
tables over cards when displaying records,
timelines over decorative illustrations,
labels over icons,
numbers over abstract graphics,
evidence over marketing claims.

The final result should look like a serious product that could realistically be used by an SHG, NGO, auditor, or government program.

The UI should communicate:

"These records can be checked."

Not:

"Look how futuristic this application is."

Create all required screens as a coherent design system with reusable components, consistent spacing, typography, states, buttons, tables, forms, alerts, and navigation.