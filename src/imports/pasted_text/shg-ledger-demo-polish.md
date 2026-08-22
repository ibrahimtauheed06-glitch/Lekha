Update the existing PS-18 SHG Digital Ledger prototype with a FINAL DEMO-READINESS AND CONSISTENCY PASS.

Do not add major new features.

Do not redesign the product.

Do not change the existing visual language.

The product already contains the required flows:
- Member Home
- Group Finances
- Voice/Icon Entry
- Transaction Ledger
- Transaction Details
- Tamper Before/After
- Member Dispute
- Meeting Workflow
- Cash Reconciliation
- Physical Currency Denomination Matrix
- Internal Loan Tracker
- Loan Approval
- Offline → Sync → Verified
- NFC Passbook
- Thermal Receipt
- Paper Register Import
- Risk Review
- Panchasutra Health
- Bank/Cash Position
- Federation Audit
- Audit History
- Federation Report

The goal now is to make every existing flow feel like one coherent, production-quality product.

==================================================
1. GLOBAL DATA CONSISTENCY
==================================================

Audit all screens for inconsistent values.

Use one consistent demo dataset throughout the entire prototype.

Primary demo SHG:

Maa Durga Self-Help Group

Example values:

Total Group Savings:
₹87,700

Cash in Hand:
₹7,860

Bank Balance:
₹79,840

Active Loans:
7

Outstanding Loans:
₹31,500

Primary member:

Sunita Devi

Personal Savings:
₹12,500

Outstanding Loan:
₹6,000

Example transaction:

Transaction #1047

Contribution:
₹500

Date:
22 Aug 2026

Time:
14:32

Example loan:

₹10,000

Repaid:
₹4,000

Outstanding:
₹6,000

Use these values consistently wherever the same records appear.

Do not create contradictory totals between screens.

==================================================
2. TRANSACTION STATE CONSISTENCY
==================================================

Every transaction should have a coherent lifecycle:

RECORDED
↓
PENDING VERIFICATION
↓
VERIFIED

For disputed records:

RECORDED
↓
DISPUTED
↓
UNDER REVIEW
↓
RESOLVED

For a tampered demonstration:

ORIGINAL
↓
MODIFIED
↓
INTEGRITY COMPROMISED

Make the same transaction display the same status everywhere.

==================================================
3. OFFLINE STATE CONSISTENCY
==================================================

Ensure the Offline → Sync → Verified flow is visually consistent with the rest of the application.

Use:

OFFLINE

Saved on device

3 records waiting to sync

Then:

SYNCING

1 / 3
2 / 3
3 / 3

Then:

SYNCED

3 records uploaded
3 records verified
0 conflicts

Then:

LEDGER VERIFIED

Make the verification state visually consistent with the main ledger's verification state.

==================================================
4. TAMPER DEMONSTRATION POLISH
==================================================

Make the tamper demonstration one of the strongest moments in the prototype.

Use:

ORIGINAL RECORD

₹5,000

✓ Valid

versus

CURRENT RECORD

₹50,000

✕ Mismatch

Then:

LEDGER INTEGRITY COMPROMISED

Hash verification:
FAILED

Affected downstream records:
2

Add a clear visual explanation:

"The recorded amount no longer matches the verified ledger history."

Avoid technical jargon unless the user is in the Auditor view.

The normal member should understand the problem immediately.

==================================================
5. PHYSICAL CASH EXPERIENCE
==================================================

Make the denomination matrix feel like a genuine real-world cash counting workflow.

Denominations:

₹500
₹200
₹100
₹50
₹20
₹10
₹5
₹2
₹1

Each denomination should have:

Note/coin representation
Quantity
+ button
− button
Subtotal

Show:

PHYSICAL CASH

₹87,700

EXPECTED LEDGER CASH

₹87,700

DIFFERENCE

₹0

Then:

✓ CASH RECONCILED

If difference exists:

RECONCILIATION REQUIRED

Do not allow the Meeting Closed state to appear while the difference is non-zero.

==================================================
6. MEETING CLOSURE
==================================================

The final meeting closure screen should summarize:

Meeting #48

Attendance
14 / 18
✓ Quorum met

Transactions
23
✓ Recorded

Cash
₹87,700
✓ Reconciled

Approvals
✓ President
✓ Treasurer

Ledger
✓ Verified

Then:

MEETING CLOSED

22 Aug 2026 · 18:21

This should feel like the culmination of the meeting workflow.

==================================================
7. VOICE FLOW POLISH
==================================================

Make the voice flow coherent:

LISTENING
↓
UNDERSTANDING
↓
CONFIRM TRANSACTION
↓
TRANSACTION RECORDED
↓
AUDIO ANNOUNCEMENT

Example:

"Sunita Devi deposited five hundred rupees."

Include:

Replay announcement

Keep the language selector for the existing eight Indic languages.

Do not add unnecessary voice settings.

==================================================
8. PAPER REGISTER FLOW POLISH
==================================================

Ensure the four states are visually distinct:

1. Photograph Register
2. Scanning
3. Review Extracted Records
4. Import Complete

The review screen must clearly state:

REVIEW BEFORE IMPORT

Each record:

✓ Confirm
Edit
Remove

After confirmation:

3 records imported

✓ Added to ledger

==================================================
9. MEMBER DISPUTE FLOW POLISH
==================================================

Ensure the flow is:

Transaction Details
↓
Report a Problem
↓
Do you recognize this transaction?
↓
No
↓
Reason
↓
Submit
↓
Dispute Opened

Use:

Dispute ID:
D-1047

Status:
Under Review

Show a simple timeline:

Submitted
✓

Under Review
Current

Resolved
Pending

==================================================
10. MEMBER GROUP FINANCES
==================================================

Make Group Finances easy to understand without accounting knowledge.

Use clear labels:

GROUP SAVINGS
₹87,700

CASH
₹7,860

BANK
₹79,840

ACTIVE LOANS
7

MONEY STILL OWED
₹31,500

Then:

THIS MONTH

Money saved
₹7,200

Money repaid
₹4,800

Avoid terms such as:
- assets
- liabilities
- current ratio
- ledger balance

unless inside the auditor interface.

==================================================
11. AUDITOR TECHNICAL DETAILS
==================================================

Keep advanced information available only where appropriate.

Auditor can see:

Transaction hash
Previous hash
Merkle root
Signature status
Audit events
Integrity verification
Anomaly rules

Member should primarily see:

Verified
Pending
Disputed
Review Required

Do not expose cryptographic implementation details throughout the application.

==================================================
12. NFC PASSBOOK POLISH
==================================================

Make the NFC flow:

NFC READY
↓
Tap Passbook
↓
Reading
↓
PASSBOOK UPDATED

Show:

Sunita Devi

Savings:
₹12,500

Loan:
₹6,000

Next installment:
₹1,000

Last transaction:
₹500

The physical card should look like a practical passbook card, not futuristic hardware.

==================================================
13. THERMAL RECEIPT POLISH
==================================================

Ensure the receipt looks printable.

Include:

MAA DURGA SHG
Date
Member
Transaction
Amount
Balance
Transaction ID
Verification reference

Keep the QR placeholder small and functional-looking.

==================================================
14. NAVIGATION AUDIT
==================================================

Check role-specific navigation.

MEMBER:

Home
Transactions
Loans
Passbook
Sync

TREASURER:

Overview
Transactions
Loans
Meeting
Bank/Cash
Paper Import
Receipt

AUDITOR:

Overview
Ledger
Risk Review
Panchasutra
Disputes
Audit
Reports

Do not expose unnecessary administrative functions to members.

==================================================
15. EMPTY / ERROR / SUCCESS STATES
==================================================

Ensure important screens have coherent states for:

Loading
Empty
Offline
Error
Success
Pending
Verified
Disputed
Critical

Do not use skeleton loaders.

Use concise messages.

Example:

NO TRANSACTIONS YET

Your group's recorded transactions will appear here.

==================================================
16. RESPONSIVE QUALITY
==================================================

Review all mobile screens for:

- no clipped text
- no overlapping elements
- no tiny buttons
- no horizontal scrolling
- consistent margins
- readable amounts
- adequate touch targets

Review desktop auditor screens for:

- aligned columns
- readable tables
- clear hierarchy
- sensible whitespace
- no unnecessary card repetition

==================================================
17. ACCESSIBILITY PASS
==================================================

Ensure important information is never communicated through color alone.

Example:

✓ VERIFIED
not merely green

✕ INTEGRITY COMPROMISED
not merely red

! REVIEW REQUIRED
not merely amber

Use icons + text.

Keep financial numbers large and highly readable.

==================================================
18. PROTOTYPE CLICK-THROUGH AUDIT
==================================================

Verify that the following exact flow is fully clickable:

FLOW A — MEMBER CONTRIBUTION

Home
→ Record
→ Contribution
→ ₹500
→ Confirm
→ Transaction Recorded
→ Group Finances

FLOW B — OFFLINE

Offline
→ Record ₹500
→ Saved Locally
→ Connection Restored
→ Syncing
→ Synced
→ Ledger Verified

FLOW C — MEETING

Meeting
→ Attendance
→ Quorum
→ Transactions
→ Cash Count
→ Reconciliation
→ Dual Sign-off
→ Meeting Closed

FLOW D — LOAN

Loans
→ Open Loan
→ Record Repayment
→ ₹1,000
→ Confirm
→ Outstanding Balance Updated

FLOW E — PAPER

Paper Import
→ Photograph
→ Scan
→ Review
→ Confirm
→ Imported

FLOW F — DISPUTE

Transaction
→ Report Problem
→ Reason
→ Submit
→ Dispute Opened

FLOW G — TAMPER DEMO

Transaction
→ Demo Tamper Scenario
→ ₹5,000 → ₹50,000
→ Verify
→ Integrity Compromised
→ Audit Trail
→ Dispute

FLOW H — AUDIT

Auditor
→ SHG
→ Financial Overview
→ Verify Ledger
→ Risk Review
→ Panchasutra
→ Report

==================================================
19. FINAL VISUAL QA
==================================================

Check every screen for:

- consistent typography
- consistent spacing
- consistent icon style
- consistent button hierarchy
- consistent status indicators
- consistent currency formatting
- consistent dates
- consistent member names
- consistent transaction IDs
- consistent terminology

Use Indian number formatting:

₹87,700
₹31,500
₹1,00,000

Do not use:

₹87700
₹31500
₹100000

==================================================
20. FINAL SCOPE RULE
==================================================

Do NOT add new major features.

Do NOT add:
- chatbots
- generic AI assistants
- blockchain marketing
- crypto wallets
- analytics dashboards
- pricing
- testimonials
- marketing pages
- unnecessary gamification
- decorative animations
- unnecessary settings

The product is now feature-complete for the prototype.

The goal of this pass is:

CONSISTENCY
CLARITY
ACCESSIBILITY
CLICKABILITY
DEMO RELIABILITY
VISUAL POLISH

After completing this pass, stop adding UI features.

The next stage will be implementation of the actual application backend and local/offline data architecture.