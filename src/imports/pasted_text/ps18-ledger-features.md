Update the existing PS-18 SHG Digital Ledger prototype with the following features.

Do NOT redesign or regenerate the existing application.
Preserve the current navigation, screens, components, typography, colors, spacing, and overall visual language.

The new features should feel native to the existing product.

==================================================
1. PHYSICAL INDIAN CURRENCY NOTE REPRESENTATION
==================================================

Add a visual way to represent transaction amounts using Indian currency denominations.

Use realistic representations of Indian banknotes:
₹10
₹20
₹50
₹100
₹200
₹500

The currency notes are functional visual aids, not decoration.

Examples:

₹500
→ show one ₹500 note

₹750
→ ₹500 + ₹200 + ₹50

₹1,500
→ ₹500 + ₹500 + ₹500

₹2,000
→ ₹500 × 4

₹5,000
→ ₹500 × 10

For large amounts, do NOT fill the interface with dozens of notes.

Instead show:

₹25,000
₹500 × 50 notes

Allow users to switch between:

Numeric View
Currency View

The numeric amount must always remain clearly visible.

Use the currency-note representation primarily on:
- transaction confirmation
- transaction details
- contribution history
- loan repayment confirmation
- member financial summary

Do not use banknotes as background decoration.

==================================================
2. TRANSACTION CONFIRMATION
==================================================

After a member records a contribution or repayment, show a confirmation screen.

Example:

CONTRIBUTION

₹1,500

[₹500] [₹500] [₹500]

Member:
Sunita Devi

Date:
22 August 2026

Status:
Ready to record

Actions:

Edit
Confirm Transaction

After confirmation:

TRANSACTION RECORDED

₹1,500

✓ Added to ledger
✓ Timestamped
✓ Ready for verification

Keep the language extremely simple.

==================================================
3. MEMBER CONTRIBUTION HISTORY
==================================================

Add a contribution history section for every member.

Example:

SUNlTA DEVI

Total contributed
₹12,500

Recent contributions:

22 Aug
₹500
[₹500]

15 Aug
₹500
[₹500]

08 Aug
₹1,000
[₹500] [₹500]

01 Aug
₹500
[₹500]

Allow switching between:

Numeric
Currency notes

Keep the history chronological and easy to scan.

==================================================
4. GROUP SAVINGS PROGRESS
==================================================

Add a simple group savings overview.

Example:

GROUP SAVINGS

₹87,700

Goal
₹1,00,000

₹12,300 remaining

Use a restrained progress indicator.

Do not turn this into a decorative dashboard graphic.

==================================================
5. INTERNAL LOAN REPAYMENT PROGRESS
==================================================

Improve the existing loan tracker.

For each active loan show:

Borrower:
Sunita Devi

Original loan:
₹10,000

Repaid:
₹4,000

Outstanding:
₹6,000

Next repayment:
₹1,000
28 August

Show a simple repayment progress indicator.

Also show the repayment history:

22 Aug
₹1,000
[₹500] [₹500]

15 Aug
₹1,000
[₹500] [₹500]

08 Aug
₹1,000
[₹500] [₹500]

01 Aug
₹1,000
[₹500] [₹500]

Make the outstanding amount visually prominent.

==================================================
6. PHYSICAL CASH RECONCILIATION
==================================================

Add a Treasurer-only feature called:

PHYSICAL CASH CHECK

The purpose is to compare the amount that SHOULD physically exist with the amount actually counted.

Screen:

Expected ledger balance

₹87,700

Physical cash counted

₹86,700

Difference

-₹1,000

Show:

RECONCILIATION REQUIRED

Allow the treasurer to enter:

Physical cash counted
Date
Person performing the count
Explanation / notes

Example:

"₹1,000 expense was recorded but receipt has not yet been entered."

Actions:

Save Reconciliation
Review Transactions

If the amounts match:

LEDGER RECONCILED

Expected:
₹87,700

Counted:
₹87,700

Difference:
₹0

✓ No discrepancy detected

Every reconciliation should appear in the audit history.

==================================================
7. MEMBER TRANSACTION CONFIRMATION
==================================================

After a transaction has been entered, provide an optional member confirmation step.

Example:

DID YOU MAKE THIS PAYMENT?

Contribution

₹500

[₹500]

Sunita Devi

22 August 2026

Actions:

Confirm
Report a Problem

If confirmed:

✓ Member confirmed transaction

If the member reports a problem:

Open Dispute

Do not make this process complicated.

==================================================
8. TRANSACTION REVIEW FLAGS
==================================================

Add a restrained "Review Recommended" state for transactions requiring attention.

Possible reasons:

Large transaction
Missing approval
Repeated correction
Cash mismatch
Unexpected transaction
Incomplete information

Example:

REVIEW RECOMMENDED

Transaction #1047

₹50,000

Reason:
Amount differs significantly from previous recorded transactions.

Actions:

Review Transaction
Open Dispute

Never display an unexplained AI-generated fraud score.

Always tell the user WHY the transaction was flagged.

==================================================
9. GROUP FINANCIAL TIMELINE
==================================================

Add a simple chronological financial timeline.

Example:

22 AUG
Sunita Devi
Contribution
₹500
✓ Verified

21 AUG
Anita Sharma
Repayment
₹1,000
✓ Verified

20 AUG
Rekha Singh
Internal Loan
₹10,000
✓ Verified

19 AUG
Group Expense
₹1,200
✓ Verified

Keep this highly readable.

==================================================
10. MEMBER FINANCIAL SUMMARY
==================================================

Create a simple member-facing financial summary.

Show:

Group savings
₹87,700

My contribution
₹12,500

My active loan
₹10,000

My outstanding balance
₹6,000

Recent activity

Do not expose unnecessary personal information about other members.

==================================================
11. ACCESSIBILITY
==================================================

These features must support the low-digital-literacy requirement.

Use:

Large touch targets
Short labels
Clear numeric amounts
Simple language
Pictorial currency representations
Obvious confirmation states
Minimal typing

Do not rely on color alone.

Every important state should have a text label:

Verified
Pending
Disputed
Review required
Reconciled
Reconciliation required

==================================================
12. IMPORTANT VISUAL RULE
==================================================

The existing design language must remain restrained and professional.

Do NOT add:

gradients
neon colors
rainbow palettes
glassmorphism
liquid glass
decorative orbs
dot grids
sparkles
emojis
excessive cards
giant rounded containers
marketing-style sections
pricing tables
fake testimonials
decorative animations
terminal windows
AI-looking illustrations

The currency notes themselves provide the visual richness.

The product should feel like a real SHG financial system designed around physical money, not a generic banking SaaS template.

==================================================
13. PRIMARY UPDATED DEMO FLOW
==================================================

Make the prototype demonstrate this sequence:

Member Home
→ Record Contribution
→ Select Contribution
→ Enter ₹500
→ Show ₹500 currency note
→ Confirm Transaction
→ Transaction appears in Ledger
→ Member Confirmation
→ Transaction Verified

Then:

Treasurer
→ Loan Tracker
→ Open Sunita's ₹10,000 loan
→ View ₹4,000 repaid
→ Record ₹1,000 repayment
→ Show physical currency representation
→ Outstanding becomes ₹5,000

Then:

Treasurer
→ Physical Cash Check
→ Expected ₹87,700
→ Counted ₹86,700
→ Difference -₹1,000
→ Reconciliation Required
→ Review Transactions

Then:

Federation Auditor
→ Audit Overview
→ Review reconciliation
→ Verify Ledger
→ Review transaction history
→ Generate Federation Report

Keep every transition clickable and coherent.