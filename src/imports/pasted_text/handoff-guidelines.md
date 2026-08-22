FINAL FIGMA → IMPLEMENTATION HANDOFF PASS

Do not add major product features.
Do not redesign existing screens.
Do not change the existing visual language.

The prototype is now feature-complete.

This pass is ONLY for:
1. implementation readiness
2. interaction-state completeness
3. data/state definitions
4. component consistency
5. developer handoff clarity
6. prototype freeze

==================================================
1. FREEZE THE CURRENT PRODUCT STRUCTURE
==================================================

Do not create new major screens.

The current product structure is final:

MEMBER
- Home
- Transactions
- Loans
- Group Finances
- NFC Passbook
- Offline Sync
- Voice Entry
- Transaction Details
- Dispute Flow

TREASURER
- Dashboard
- Transactions
- Members
- Loans
- Meeting
- Cash Reconciliation
- Bank/Cash Position
- Paper Register Import
- Thermal Receipt

AUDITOR
- Federation Audit
- Ledger Verification
- Risk Review
- Panchasutra Health
- Disputes
- Audit History
- Reports

==================================================
2. CREATE A COMPONENT STATE INVENTORY
==================================================

For every interactive component, ensure the prototype has states for:

DEFAULT
HOVER
PRESSED
DISABLED
LOADING
SUCCESS
ERROR
OFFLINE
PENDING
VERIFIED
DISPUTED
REVIEW REQUIRED

Do not create unnecessary visual variants.

Use the existing visual system.

==================================================
3. TRANSACTION STATE MODEL
==================================================

Every transaction should conceptually support:

RECORDED
PENDING_VERIFICATION
VERIFIED
DISPUTED
UNDER_REVIEW
RESOLVED
INTEGRITY_COMPROMISED

Ensure the UI has a visually distinct state for each.

Example:

RECORDED
"Saved to ledger"

PENDING
"Waiting for verification"

VERIFIED
"Ledger verified"

DISPUTED
"Member reported a problem"

UNDER REVIEW
"Auditor is reviewing this transaction"

RESOLVED
"Dispute resolved"

INTEGRITY COMPROMISED
"Recorded amount no longer matches verified ledger history"

==================================================
4. LOAN STATE MODEL
==================================================

Ensure the UI supports:

PENDING_APPROVAL
ACTIVE
PARTIALLY_REPAID
OVERDUE
CLOSED
DISPUTED

The existing loan screens should use the same terminology consistently.

==================================================
5. MEETING STATE MODEL
==================================================

The Meeting workflow should support:

OPEN
ATTENDANCE_CHECK
TRANSACTION_ENTRY
CASH_RECONCILIATION
SIGN_OFF
CLOSED
BLOCKED

A meeting must visually become BLOCKED if:

- quorum is not met
- cash difference is not zero
- required approval is missing
- ledger verification fails

Example:

CANNOT CLOSE MEETING

Reason:
Cash reconciliation required

Difference:
-₹500

==================================================
6. OFFLINE STATE MODEL
==================================================

Ensure the UI supports:

ONLINE
OFFLINE
LOCAL_SAVE
WAITING_FOR_SYNC
SYNCING
SYNCED
SYNC_ERROR

Important principle:

OFFLINE must NOT mean unusable.

A transaction can be recorded offline.

Example:

OFFLINE

₹500 contribution

✓ Saved on this phone

Will sync when connection returns.

==================================================
7. CASH RECONCILIATION STATE MODEL
==================================================

Support:

NOT_STARTED
COUNTING
MATCHED
MISMATCH
REVIEW_REQUIRED
RECONCILED

Example:

MATCHED

Expected:
₹87,700

Counted:
₹87,700

Difference:
₹0

✓ CASH RECONCILED

Mismatch:

Expected:
₹87,700

Counted:
₹86,700

Difference:
-₹1,000

RECONCILIATION REQUIRED

==================================================
8. AUDIT STATE MODEL
==================================================

Support:

VERIFIED
WARNING
REVIEW
CRITICAL

Each anomaly must contain:

WHAT HAPPENED
WHY IT WAS FLAGGED
AFFECTED RECORDS
RECOMMENDED ACTION

Never display an unexplained numerical fraud score.

==================================================
9. DEFINE THE DEMO DATA MODEL VISUALLY
==================================================

Create a hidden/reference page called:

DEMO DATA

Do not expose this page in normal navigation.

Use the following consistent records:

GROUP:

Maa Durga SHG

Total Savings:
₹87,700

Cash:
₹7,860

Bank:
₹79,840

Active Loans:
7

Outstanding:
₹31,500

MEMBER:

Sunita Devi

Savings:
₹12,500

Outstanding Loan:
₹6,000

TRANSACTION:

ID:
#1047

Type:
Contribution

Amount:
₹500

Date:
22 Aug 2026

Time:
14:32

Status:
Verified

TAMPER DEMO:

Original:
₹5,000

Modified:
₹50,000

Status:
Integrity Compromised

LOAN:

Principal:
₹10,000

Repaid:
₹4,000

Outstanding:
₹6,000

Repayment:
₹1,000

MEETING:

Meeting:
#48

Date:
22 Aug 2026

Attendance:
14 / 18

Transactions:
23

Cash:
₹87,700

Status:
Closed

==================================================
10. DATA RELATIONSHIPS
==================================================

Ensure the prototype logically represents:

Group
→ Members

Group
→ Meetings

Meeting
→ Transactions

Member
→ Transactions

Member
→ Loans

Loan
→ Repayment Schedule

Transaction
→ Audit History

Transaction
→ Dispute

Meeting
→ Cash Reconciliation

Meeting
→ Sign-offs

Group
→ Federation

Do not create isolated fake data between screens.

==================================================
11. CURRENCY FORMATTING
==================================================

Use Indian numbering consistently.

Correct:

₹500
₹1,000
₹5,000
₹31,500
₹87,700
₹1,00,000

Do not use:

₹1000
₹31500
₹87700
₹100000

All monetary values should conceptually represent integer paise in the eventual implementation, even though the UI displays rupees.

==================================================
12. DEVELOPER HANDOFF ANNOTATIONS
==================================================

Add implementation annotations to important prototype screens.

For each major interaction specify:

TRIGGER
STATE CHANGE
DATA REQUIRED
SUCCESS STATE
ERROR STATE

Example:

Record Contribution

Trigger:
Confirm Transaction

Input:
member_id
amount_paise
transaction_type
timestamp
meeting_id

Success:
Transaction Recorded

Failure:
Transaction Not Saved

Offline:
Save Locally → Pending Sync

Do this for:

- contribution
- repayment
- loan creation
- meeting closure
- cash reconciliation
- dispute submission
- paper import
- NFC passbook update
- offline sync
- ledger verification

==================================================
13. VALIDATION RULES
==================================================

Add implementation notes for these rules.

Contribution:

amount > 0

Loan:

principal > 0

Repayment:

repayment <= outstanding balance

Cash:

physical_cash - expected_cash == 0

Meeting:

quorum >= required quorum

Meeting closure:

cash_delta == 0
AND quorum_met
AND required_signoffs_complete
AND ledger_valid

Tamper detection:

current_hash == expected_hash

Dispute:

transaction must exist

Do not allow invalid states to appear as successful states.

==================================================
14. ACCESS CONTROL
==================================================

Annotate role-specific actions.

MEMBER:

Can:
- record contribution
- record repayment
- view own finances
- view group finances
- report transaction problem
- use passbook
- view sync status

Cannot:
- close meeting
- approve loans
- modify ledger
- resolve disputes

TREASURER:

Can:
- record transactions
- manage loans
- perform reconciliation
- manage meetings
- print receipts
- import paper records

Cannot:
- silently delete transactions
- remove audit history

AUDITOR:

Can:
- inspect records
- verify integrity
- review anomalies
- review disputes
- generate reports

Cannot:
- silently modify historical financial records

==================================================
15. AUDITABILITY REQUIREMENT
==================================================

Any action affecting financial state should conceptually generate:

Actor
Action
Timestamp
Affected record
Previous state
New state

Example:

Treasurer
Recorded contribution
22 Aug 2026 · 14:32
Transaction #1047

Then:

President
Approved transaction
22 Aug 2026 · 14:35

Keep this visible in the Audit History.

==================================================
16. NFC HANDOFF
==================================================

Keep the existing NFC Passbook UI.

Add implementation annotations:

WRITE:

Member ID
Group ID
Savings
Loan balance
Next installment
Recent transactions
Integrity signature

READ:

Validate format
Validate integrity
Display passbook information

Error states:

INVALID CARD
INVALID SIGNATURE
UNSUPPORTED VERSION
READ FAILED

Do not add technical complexity to the member-facing UI.

==================================================
17. VOICE HANDOFF
==================================================

Keep existing Voice Entry.

Define:

INPUT
Voice recording

PROCESSING
Speech recognition

CONFIRMATION
Parsed transaction

COMMIT
Transaction recorded

ERROR:

Could not understand.
Please try again.

Never commit directly from speech recognition.

==================================================
18. PAPER REGISTER HANDOFF
==================================================

Keep the existing four-stage flow:

PHOTO
↓
SCAN
↓
REVIEW
↓
IMPORT

Important:

OCR output is NEVER automatically trusted.

Every imported transaction requires confirmation before entering the ledger.

==================================================
19. PROTOTYPE QA
==================================================

Check every clickable interaction.

No dead buttons.

No dead links.

No screen should lead to an impossible state.

Verify:

Member contribution
Member repayment
Member dispute
Offline recording
Sync
Meeting closure
Cash mismatch
Cash reconciliation
Loan repayment
Paper import
NFC update
Tamper detection
Auditor review
Report generation

==================================================
20. DEMO PATH
==================================================

The prototype must support this exact 4–5 minute demonstration:

1. MEMBER

Record ₹500 contribution.

2. OFFLINE

Turn connectivity off.

Record another transaction.

Show:

✓ Saved locally

3. SYNC

Restore connection.

Show:

3 records uploaded
3 verified
0 conflicts

4. TREASURER

Open meeting.

Show attendance.

Count physical cash.

Show:

Difference ₹0

Complete dual sign-off.

Close meeting.

5. AUDITOR

Open SHG.

Show:

₹87,700 group savings
₹31,500 outstanding loans

Open Risk Review.

Open ledger verification.

6. SECURITY MOMENT

Open transaction #1047.

Demonstrate:

₹5,000 → ₹50,000

Run verification.

Show:

INTEGRITY COMPROMISED

7. MEMBER PROTECTION

Open dispute.

Submit:

"I don't recognize this transaction."

Show:

Dispute D-1047
Under Review

8. PAPER MIGRATION

Briefly show:

Paper register
→ scan
→ review
→ import

9. END

Show Federation Report.

==================================================
21. FINAL FREEZE
==================================================

After completing this pass:

DO NOT add further features.

DO NOT create additional screens.

DO NOT redesign existing screens.

Mark the current prototype:

PS-18 V2 — IMPLEMENTATION READY

The next stage is no longer Figma design.

The next stage is:

FIGMA
→
IMPLEMENTATION
→
REAL DATA
→
TESTING
→
DEMO

Optimize the current prototype for reliable implementation rather than visual expansion.