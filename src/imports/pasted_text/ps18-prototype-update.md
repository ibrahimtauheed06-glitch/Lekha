Update the existing PS-18 SHG Digital Ledger prototype.

Do NOT redesign the existing screens.
Do NOT create another visual design system.
Do NOT add generic dashboard features.

The current prototype already contains:
- Meeting workflow
- Risk Review
- Panchasutra Health
- Offline Sync
- NFC Passbook
- Bank / Cash Position
- Thermal Receipt
- Cash Reconciliation
- Voice Entry
- Internal Loan Tracker
- Federation Audit
- Transaction Ledger

This update should ONLY add the following five missing product flows.

==================================================
1. MEMBER TRANSPARENCY — GROUP FINANCES
==================================================

Create a new Member-facing screen called:

GROUP FINANCES

The purpose is to reduce dependence on a single office-bearer for financial information.

Show:

TOTAL GROUP SAVINGS
₹87,700

CASH IN HAND
₹7,860

BANK BALANCE
₹79,840

ACTIVE LOANS
7

OUTSTANDING LOANS
₹31,500

THIS MONTH

Contributions
₹7,200

Repayments
₹4,800

Then show:

RECENT GROUP ACTIVITY

22 Aug
Sunita Devi
Contribution
₹500
✓ Verified

21 Aug
Anita Sharma
Loan Repayment
₹1,000
✓ Verified

20 Aug
Rekha Singh
Internal Loan
₹10,000
✓ Verified

Allow the member to open a transaction and see its verification status.

Do NOT expose sensitive personal information unnecessarily.

The purpose of this screen is transparency, not administration.

==================================================
2. EXPLICIT TAMPER BEFORE/AFTER COMPARISON
==================================================

Improve the existing tamper-detection experience.

Create a clear comparison screen:

TRANSACTION #1047

ORIGINAL RECORD              CURRENT RECORD

₹5,000                       ₹50,000

22 Aug · 14:32               22 Aug · 14:32

Original hash                Current hash

✓ VALID                       ✕ MISMATCH

Then visually connect the two states with:

DATA CHANGED
        ↓
LEDGER INTEGRITY COMPROMISED

Show:

Original amount
₹5,000

Current amount
₹50,000

Integrity check
FAILED

Affected downstream records
2

Actions:

VIEW ORIGINAL
VIEW AUDIT TRAIL
OPEN DISPUTE

Use restrained red styling for the failed state.

Do NOT use:
- neon
- glow
- hacker graphics
- terminal windows
- dramatic animations

This screen should communicate the problem in under five seconds.

==================================================
3. PAPER REGISTER → DIGITAL MIGRATION
==================================================

Create a new Treasurer feature:

IMPORT PAPER REGISTER

The purpose is to help SHGs transition from handwritten registers rather than forcing immediate replacement.

Step 1:

TAKE PHOTO OF REGISTER

Show a realistic photographed handwritten register preview.

Step 2:

SCANNING REGISTER...

Show a processing state.

Step 3:

EXTRACTED RECORDS

Example:

22 Aug
Sunita Devi
₹500
Contribution

21 Aug
Anita Sharma
₹1,000
Repayment

20 Aug
Rekha Singh
₹500
Contribution

Show a clear warning:

REVIEW BEFORE IMPORT

Do NOT automatically import the records.

Allow each extracted record to be:

Confirmed
Edited
Removed

Then:

CONFIRM IMPORT

After confirmation:

3 records imported
✓ Added to ledger
✓ Ready for verification

The design should make it obvious that OCR suggestions require human confirmation.

==================================================
4. MEMBER DISPUTE FLOW
==================================================

Create a simple member-facing dispute flow.

From Transaction Details, add:

REPORT A PROBLEM

When selected:

DO YOU RECOGNIZE THIS TRANSACTION?

Transaction:

Loan Repayment

₹5,000

22 Aug 2026

Actions:

YES, THIS IS MINE

NO, REPORT A PROBLEM

If the member selects Report a Problem:

OPEN DISPUTE

Why are you reporting this?

○ I didn't make this payment

○ The amount is incorrect

○ I don't recognize this transaction

○ Other

Optional:

Add a short explanation

Then:

SUBMIT DISPUTE

After submission:

DISPUTE OPENED

Dispute ID:
D-1047

Status:
Under Review

The member should be able to see:

Submitted
22 Aug · 18:21

Being reviewed
Pending

Do not make the member understand cryptography or audit terminology.

==================================================
5. OFFLINE → SYNC → VERIFICATION JOURNEY
==================================================

Upgrade the existing Offline Sync screen into an actual user journey.

STATE 1 — NO INTERNET

Show:

NO INTERNET CONNECTION

But allow the member to continue working.

Record:

₹500 contribution

After confirmation:

✓ Saved securely on this phone

3 records waiting to sync

Do not block transaction entry.

STATE 2 — CONNECTION RESTORED

Show:

CONNECTION RESTORED

SYNCING...

3 / 3 records uploaded

STATE 3 — SYNC COMPLETE

Show:

SYNC COMPLETE

3 records uploaded
3 records verified
0 conflicts

Then:

LEDGER VERIFIED

Last synchronized:
22 Aug · 18:42

The three states should be connected in the clickable prototype.

Do NOT use skeleton loaders.

==================================================
6. CONNECT THESE FLOWS TO EXISTING SCREENS
==================================================

Do not leave the new screens isolated.

Connect:

Member Home
→ Group Finances

Transaction Details
→ Report a Problem
→ Open Dispute

Treasurer
→ Import Paper Register

Offline State
→ Record Transaction
→ Sync
→ Verification

Transaction Details
→ Tamper Comparison

Auditor
→ Dispute
→ Transaction
→ Audit Trail

==================================================
7. UPDATED PRIMARY DEMO FLOW
==================================================

The final prototype should now support this coherent judging story:

MEMBER

Home
→ Record ₹500 contribution
→ Voice/Icon entry
→ Confirm
→ Transaction recorded
→ Group Finances updates

OFFLINE

Internet unavailable
→ Record another transaction
→ Saved locally
→ Connection restored
→ Sync
→ Verification

TREASURER

Meeting
→ Count physical currency
→ Reconcile cash
→ Close meeting

PAPER MIGRATION

Import Paper Register
→ Scan
→ Review extracted records
→ Confirm import
→ Records enter ledger

AUDITOR

Audit Overview
→ Verify Ledger
→ Review loans
→ Review Risk Review
→ Review cash reconciliation
→ Generate report

SECURITY DEMO

Transaction #1047
→ Show original ₹5,000
→ Demonstration modified to ₹50,000
→ Run verification
→ Hash mismatch
→ Integrity compromised
→ Open dispute
→ Review audit history

==================================================
8. IMPORTANT SCOPE LIMIT
==================================================

Do NOT add:

- another dashboard
- pricing
- testimonials
- marketing landing pages
- extra analytics
- decorative feature cards
- additional AI features
- cryptocurrency features
- blockchain explorer
- generic chat assistant
- unnecessary settings
- additional gamification

The prototype already has enough screens.

The purpose of this update is to close functional UX gaps, not increase the screen count unnecessarily.

==================================================
FINAL UX PRINCIPLE
==================================================

The completed prototype should make these five things immediately obvious:

1. Members can see where the group's money is.

2. Members can challenge transactions they do not recognize.

3. Paper records can be migrated instead of discarded.

4. Transactions continue working without internet.

5. A tampered historical record can be demonstrated and detected.

Keep the existing restrained financial-infrastructure visual language.

Do not redesign existing screens.