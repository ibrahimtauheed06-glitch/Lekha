Create the next version of our **PS-18 SHG Digital Ledger — Tamper-Evident Financial Logs** product.

This is a serious financial-management and audit platform designed specifically for **Self-Help Groups (SHGs)**.

The problem we are solving:

India has over a crore Self-Help Groups managing collective savings and internal lending, while many still rely on handwritten registers. This creates vulnerability to bookkeeping errors, disputes over balances, and potentially undetected manipulation or embezzlement.

The product must therefore make SHG finances:
- simple to record
- easy for members to understand
- difficult to manipulate silently
- easy to audit remotely
- transparent enough for members to independently verify

The four core expected features MUST be clearly represented in the product:

1. Voice/Icon-Based Entry
2. Tamper-Evident Transaction Log
3. Internal Loan Tracker
4. Federation Audit View

Do not treat these as optional features.

# DESIGN DIRECTION

The interface should look like serious, trustworthy financial infrastructure designed for real SHG usage.

Prioritize:
- simplicity
- accessibility
- trust
- transparency
- financial clarity
- low digital literacy
- auditability

Use:
- white/light neutral backgrounds
- near-black typography
- restrained single accent color
- muted green for verified states
- muted amber for pending states
- muted red for disputes/errors
- thin borders
- subtle shadows
- 6–10px corner radius
- Inter or Geist typography
- Lucide-style functional icons
- generous but practical spacing

Avoid:
- gradients
- neon
- rainbow colors
- purple/black startup aesthetic
- glassmorphism
- liquid glass
- radial orbs
- dot grids
- sparkles
- emojis
- decorative illustrations
- excessive rounded cards
- excessive bento layouts
- pricing tiers
- testimonials
- marketing-style hero sections
- terminal windows
- excessive animations
- excessive hover effects
- fake statistics
- fake user testimonials
- "It's not X, it's Y" marketing copy
- unnecessary legal/marketing pages
- skeleton loaders

Do not make every element a floating card.

Prefer tables, lists, forms, timelines, and clear information hierarchy.

# APPLICATION ROLES

Design the system around three practical user perspectives:

### SHG Member
Needs extremely simple interaction.

Can:
- record contribution
- record repayment
- view personal transactions
- view personal loan balance
- review group financial information permitted to members
- raise a dispute

### SHG Treasurer / Office-Bearer
Can:
- record transactions
- manage contributions
- manage internal loans
- record repayments
- submit transactions for approval
- view group finances
- handle operational bookkeeping

### Federation Auditor
Represents block/district-level federation auditing.

Can:
- remotely review SHG financial records
- verify ledger integrity
- inspect transactions
- inspect loan balances
- review disputes
- generate standardized audit reports

# GLOBAL NAVIGATION

For SHG members, use a simplified navigation:

Home
Record
Transactions
Loans

For Treasurer:

Overview
Transactions
Loans
Members
Approvals
Audit

For Federation Auditor:

Audit Overview
Financial Records
Ledger Verification
Loans
Disputes
Reports

Do not overload the member interface with administrative options.

# 1. MEMBER HOME

Create a simple, low-literacy-friendly home screen.

Show:

Group name
Current group savings
Member's personal contribution
Member's outstanding loan, if applicable

Most prominent area:

## "What would you like to record?"

Use large pictorial/icon-based actions:

+ Contribution
+ Loan Repayment
+ Other Transaction

The actions should be understandable without reading long descriptions.

Include a clearly visible voice-entry option:

### Record by Voice

Example interaction:

"Sunita paid five hundred rupees."

Convert the voice input into a structured confirmation:

Member:
Sunita Devi

Transaction:
Contribution

Amount:
₹500

Date:
22 August 2026

Then:

Confirm Transaction

Do not imply that speech recognition has magically completed the transaction without confirmation.

# 2. VOICE / ICON TRANSACTION ENTRY

Create a dedicated transaction-entry flow.

Step 1:

"What are you recording?"

Large icons:
- Contribution
- Loan
- Repayment
- Expense

Step 2:

Allow either:

Voice input

or

Simple visual/text entry.

Step 3:

Show a confirmation screen before committing the transaction.

Example:

Contribution

Sunita Devi

₹500

22 Aug 2026

[Edit] [Confirm]

After confirmation:

Transaction recorded.

Show a subtle verification state:

"Recorded and added to the ledger."

Keep the language extremely simple.

# 3. TAMper-EVIDENT TRANSACTION LEDGER

Create the central ledger screen.

Use a professional table.

Columns:

Transaction ID
Date
Member
Type
Amount
Status
Integrity

Example:

#1047
22 Aug
Sunita Devi
Contribution
₹500
Recorded
Verified

#1048
22 Aug
Anita Sharma
Repayment
₹1,000
Approved
Verified

#1049
21 Aug
Rekha Singh
Loan
₹10,000
Approved
Verified

Add:

Search
Date filter
Member filter
Transaction type filter
Integrity filter

Avoid excessive colored pills.

# 4. TRANSACTION DETAILS

Clicking a transaction should open a complete record.

Show:

Transaction #1047

₹5,000

Loan repayment

Created by:
Sunita Devi

Date:
22 August 2026 · 14:32

Description:
Monthly loan repayment

Then show:

## Approval History

Treasurer
Approved · 14:35

Group Leader
Approved · 14:37

## Ledger Integrity

Transaction status:
VERIFIED

Recorded timestamp:
22 Aug 2026 · 14:32

Previous record:
Verified

Cryptographic fingerprint:
[shortened hash]

Provide:

View Verification Details

The cryptographic information should be understandable and secondary to the actual financial information.

# 5. TAMPER DETECTION

Create two prototype states.

### VERIFIED STATE

Transaction #1047

₹5,000

Integrity:
VERIFIED

"Transaction matches the recorded ledger history."

### MODIFIED STATE

Change the amount in the demonstration state to:

₹50,000

Then display:

## LEDGER INTEGRITY COMPROMISED

Original amount:
₹5,000

Current amount:
₹50,000

Integrity check:
FAILED

Modification detected:
Yes

Affected downstream records:
2

Actions:

Review Change
View Original
Open Dispute

Use restrained red/error styling.

Do not use flashy animations.

# 6. INTERNAL LOAN TRACKER

Create a dedicated Loans section.

This is a major product feature, not a secondary table.

Show:

Total active loans
Total outstanding
Total repayments this month

Then a loan table:

Member
Principal
Repaid
Outstanding
Terms
Status

Example:

Sunita Devi
₹10,000
₹4,000
₹6,000
10 months
Active

Anita Sharma
₹5,000
₹5,000
₹0
5 months
Cleared

Clicking a loan opens:

## Loan Details

Borrower:
Sunita Devi

Principal:
₹10,000

Amount repaid:
₹4,000

Outstanding:
₹6,000

Repayment history:

22 Aug — ₹1,000
15 Aug — ₹1,000
08 Aug — ₹1,000
01 Aug — ₹1,000

Show the remaining balance clearly.

# 7. LOAN CREATION

Create a simple loan-entry workflow.

Fields:

Borrower
Loan amount
Repayment terms
Repayment frequency
Start date
Notes

Before submission:

## Review Loan

Borrower:
Sunita Devi

Amount:
₹10,000

Terms:
10 monthly repayments

Then:

Submit for Approval

Do not allow a loan to silently become finalized without the required approval workflow.

# 8. APPROVAL WORKFLOW

Create an approval screen for office-bearers.

Example:

Loan request

Sunita Devi

₹10,000

Requested:
22 Aug 2026 · 14:21

Required approvals:

Treasurer
Approved

Group Leader
Pending

Actions:

Approve
Reject
View Details

After all required approvals:

Status:
APPROVED

Record the approval event in the audit history.

# 9. FEDERATION AUDIT VIEW

Create a dedicated auditor interface.

This should feel distinct from the member interface but use the same design system.

Header:

SHG Audit

Maa Durga Self-Help Group

Block:
[Block]

District:
[District]

Show:

Members
18

Total Savings
₹87,700

Active Loans
7

Outstanding Loans
₹31,500

Ledger Records
247

Verified Records
247

Disputed Records
1

Integrity Violations
0

The numbers should be presented as information, not decorative dashboard cards.

# 10. FEDERATION AUDIT — TRANSACTION REVIEW

Allow an auditor to inspect:

- transaction history
- member contributions
- loans
- repayments
- expenses
- disputed records
- integrity status

Provide filters for:

Date
Transaction type
Member
Loan status
Integrity status

# 11. FEDERATION AUDIT — LEDGER VERIFICATION

Create a verification screen.

Primary action:

Verify Ledger

After verification:

247 transactions checked

247 valid

0 integrity violations

Last verified:
22 Aug 2026 · 18:21

If there is a problem:

1 integrity violation detected

Transaction:
#1047

Modification:
Detected

Open Investigation

# 12. DISPUTE RESOLUTION

Allow a member or authorized auditor to raise a dispute.

Example:

Dispute #D-1047

Transaction:
#1047

Current amount:
₹50,000

Reported by:
Member 18

Reason:
"I do not recognize this transaction."

Show evidence:

Original transaction
Approval history
Timestamp
Integrity verification
Audit events

Status:

Under Review

Actions for authorized users:

Review
Resolve
Reject

# 13. AUDIT HISTORY

Create a chronological audit trail.

Example:

14:32
Transaction created

14:35
Treasurer approved

14:37
Group Leader approved

14:38
Transaction verified

15:12
Transaction accessed by Auditor

16:05
Dispute opened

Every event should show:

Actor
Action
Timestamp

This should answer:

Who did what?
When?
To which transaction?

# 14. REPORT GENERATION

Create a Federation Report screen.

Button:

Generate Audit Report

The report preview should contain:

SHG identification
Reporting period
Total savings
Contributions
Loans issued
Repayments
Outstanding loans
Expenses
Transaction count
Integrity verification
Disputes
Audit history

Include:

Export Report

The report should be designed as a standardized, printable document rather than a marketing page.

# 15. TRANSPARENCY FOR MEMBERS

Create a simple "Group Finances" view where permitted members can see summarized information.

Show:

Total savings
Active loans
Outstanding amount
Recent contributions
Recent repayments

Do not expose unnecessary personal information.

The purpose is to reduce dependence on a single office-bearer for financial visibility.

# 16. ACCESSIBILITY / LOW-LITERACY DESIGN

This is a core requirement.

Use:
- large touch targets
- recognizable icons
- short labels
- plain language
- minimal typing
- visual confirmation
- voice-assisted input
- clear numeric formatting

Avoid:
- dense paragraphs
- complicated terminology
- tiny controls
- icon-only controls without context
- unnecessary technical terminology

The interface should remain understandable to someone who is not comfortable with conventional banking software.

# 17. MOBILE MEMBER EXPERIENCE

Create mobile-sized screens specifically for SHG members.

The member experience should be optimized for quick entry.

Primary actions should be reachable without navigating complex menus.

The auditor and treasurer interfaces can remain desktop-oriented.

# 18. SECURITY / TRUST CENTER

Create a simple section explaining the product's trust mechanism.

Title:

Ledger Integrity

Show:

Transactions recorded
247

Transactions verified
247

Open disputes
1

Integrity violations
0

Last verification
22 Aug 2026 · 18:21

Explain in plain language:

"Each recorded transaction is linked to the previous ledger record. If an earlier record is changed, the verification process can detect the mismatch."

Do not market this as cryptocurrency.

Use the term:

Tamper-evident ledger.

# 19. EMPTY AND ERROR STATES

Create realistic states for:

No pending approvals
No disputes
No active loans
No transactions found
Verification failed
Transaction not found
Insufficient permissions
Unable to synchronize

Do not use skeleton loaders.

# 20. PRIMARY PROTOTYPE FLOW

Make the Figma prototype fully clickable around one coherent story:

Member Home
→ Record by Voice/Icon
→ Confirm ₹500 contribution
→ Transaction recorded
→ View Ledger
→ Open Transaction
→ View Integrity

Then:

Treasurer
→ Loan Request
→ Approve Loan
→ Loan appears in Loan Tracker

Then:

Federation Auditor
→ Open SHG
→ Review Financial Summary
→ Verify Ledger
→ Review Loan Report
→ Generate Audit Report

Finally demonstrate:

Transaction #1047
→ Original ₹5,000
→ Demonstration modification to ₹50,000
→ Run Verification
→ Integrity Compromised
→ Open Dispute
→ Review Audit History

# FINAL PRODUCT PRINCIPLE

The application should communicate one clear idea:

"Every member can understand the money.
Every transaction has a history.
Every authorized auditor can verify the records."

Do not make the product look futuristic for the sake of appearance.

Make it look trustworthy enough that a real SHG member, treasurer, or federation auditor could imagine using it.