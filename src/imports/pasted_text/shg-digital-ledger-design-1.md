Create the next high-fidelity version of our SHG Digital Ledger platform based strictly on the following product architecture and requirements.

PRODUCT:
Tamper-Evident, Low-Literacy Digital Ledger Platform for Self-Help Groups (SHGs)

TARGET USERS:
- SHG members, including users with low digital literacy
- SHG Treasurer / Secretary / President
- Federation auditors at VO / CLF / Block / District levels

PRIMARY ENVIRONMENT:
- Low-cost Android smartphones
- Intermittent connectivity
- Weekly/monthly SHG meetings
- Offline-first operation
- Physical cash and handwritten registers remain part of the real-world workflow

CORE PRODUCT PROMISE:

Make SHG finances:
- easy to record
- understandable without advanced literacy
- transparent to members
- resistant to silent manipulation
- verifiable offline
- auditable remotely

The interface should make the physical-to-digital transition obvious.

==================================================
DESIGN DIRECTION
==================================================

Do NOT make this look like:
- a generic SaaS dashboard
- a cryptocurrency product
- a blockchain marketing website
- an AI startup landing page
- a futuristic cyber-security interface

Use a serious financial-infrastructure design language.

Visual system:
- white / warm off-white backgrounds
- near-black typography
- restrained indigo/blue accent
- muted green for verified
- muted amber for pending/review
- muted red for critical/disputed
- thin borders
- subtle shadows
- 6–10px corner radius
- Inter / Geist typography
- Lucide-style functional icons

Avoid:
- gradients
- neon
- rainbow palettes
- glassmorphism
- liquid glass
- decorative orbs
- dot grids
- sparkles
- emojis
- excessive illustrations
- giant bento layouts
- excessive floating cards
- fake testimonials
- pricing tiers
- marketing hero sections
- terminal windows
- excessive animation
- excessive pills
- decorative visual effects

The UI must prioritize information and usability over visual decoration.

==================================================
1. MEMBER HOME
==================================================

Create a mobile-first member home screen.

The primary question should be:

"What would you like to record?"

Large touch-friendly actions:

CONTRIBUTION
LOAN
REPAYMENT
EXPENSE

Use pictorial icons and very short labels.

Show a prominent:

RECORD BY VOICE

button.

Below this, show:

My Savings
₹12,500

My Active Loan
₹6,000

Next Repayment
₹1,000

Group Savings
₹87,700

Use very large readable numbers.

==================================================
2. VOICE ENTRY
==================================================

Create a voice-first transaction flow.

Screen:

LISTENING...

Show a microphone indicator.

Example spoken input:

"Sunita paid five hundred rupees."

Then convert it into a confirmation screen:

CONTRIBUTION

Sunita Devi

₹500

22 August 2026

Require explicit confirmation:

EDIT
CONFIRM TRANSACTION

Never silently submit a financial transaction based solely on voice input.

Include a language selector using plain language:

বাংলা
हिन्दी
मराठी
ଓଡ଼ିଆ
తెలుగు
ಕನ್ನಡ
मैथिली
भोजपुरी

Do not overwhelm the member with settings.

==================================================
3. AUDIO / COMMUNITY LOUDSPEAKER MODE
==================================================

Create a Meeting Mode designed for the entire SHG circle.

When a transaction occurs, display:

TRANSACTION RECORDED

Sunita Devi

Contribution
₹500

Then show:

AUDIO ANNOUNCEMENT
"Sunita Devi deposited five hundred rupees."

Include:

Replay announcement

The interface should clearly indicate the announcement is audible to the group.

Use simple language.

Do not make this look like a media player.

==================================================
4. VISUAL CURRENCY DENOMINATION MATRIX
==================================================

Create a physical-cash counting screen.

Represent real Indian currency denominations:

₹500
₹200
₹100
₹50
₹20
₹10
coins

Use realistic banknote visual representations.

The user should be able to tap denomination buttons to increment quantities.

Example:

₹500     10 notes
₹200      5 notes
₹100     20 notes
₹50       4 notes
₹20       3 notes
₹10       5 notes

Display:

PHYSICAL CASH
₹7,860

LEDGER EXPECTED
₹7,860

DIFFERENCE
₹0

When the values match:

CASH RECONCILED

✓ Physical cash matches ledger

When they differ:

RECONCILIATION REQUIRED

Physical:
₹7,360

Expected:
₹7,860

Difference:
-₹500

Do not allow a meeting to be visually finalized while the difference is non-zero.

==================================================
5. MEETING SESSION
==================================================

Create a complete SHG meeting workflow.

Meeting screen:

MEETING #48

22 August 2026

Members present:
14 / 18

Transactions:
23

Savings collected:
₹7,200

Loans:
2

Repayments:
8

Cash reconciliation:
✓ Matched

Then:

CLOSE MEETING

Before closure show:

Attendance verified
Cash reconciled
Transactions verified
Required sign-offs pending/completed

Do not use generic dashboard cards for everything.

==================================================
6. QUORUM VERIFICATION
==================================================

Create a meeting attendance verification screen.

Show:

MEMBERS PRESENT

14 / 18

Required quorum:
70%

Status:
QUORUM MET

Show a camera action:

VERIFY GROUP ATTENDANCE

The flow should visually represent:

Group photo captured
Location captured
Timestamp recorded
Attendance count verified

Do not expose technical computer-vision terminology to normal members.

For the auditor view, provide technical verification details.

If quorum fails:

QUORUM NOT MET

14 / 25

Required:
18

Meeting cannot be finalized.

==================================================
7. GEO-TAGGED MEETING
==================================================

During meeting verification show:

LOCATION VERIFIED

Meeting location:
Registered village

Distance from registered location:
42 m

Timestamp:
22 Aug 2026 · 14:32

If outside the allowed area:

LOCATION REQUIRES REVIEW

Distance:
724 m

Keep this information secondary for normal members.

==================================================
8. HIGH-VALUE LOAN CONSENT
==================================================

For high-value loans, create a collective consent screen.

Example:

LOAN REQUEST

Sunita Devi

₹20,000

Purpose:
Medical Emergency

Monthly interest:
1%

Tenure:
10 months

Then:

GROUP CONSENT

Record 10-second audio consent

Show a simple recording state:

RECORDING
00:10

After recording:

✓ Consent recorded

Consent timestamp
22 Aug 2026 · 15:14

Show:

Linked to transaction

Do not expose cryptographic implementation details to normal users.

==================================================
9. INTERNAL LOAN TRACKER
==================================================

Create:

ACTIVE LOANS

Member
Principal
Repaid
Outstanding
Status

Example:

Sunita Devi
₹10,000
₹4,000
₹6,000
Active

Show loan details with:

Purpose
Interest rate
Tenure
Repayment schedule
Total repaid
Outstanding principal
Outstanding interest
Next installment

Use actual Indian currency representations where appropriate.

==================================================
10. EMERGENCY LOAN PRIORITIZATION
==================================================

Create a transparent loan-request prioritization screen.

If available corpus is insufficient:

AVAILABLE CORPUS

₹20,000

REQUESTS

Medical Emergency
₹15,000

Education
₹10,000

Livelihood
₹8,000

Show:

PRIORITIZATION

Medical Emergency
Highest urgency

Education
High urgency

Livelihood
Normal urgency

Do NOT display a mysterious AI score.

Instead show the transparent factors:

Purpose urgency
Repayment history
Savings consistency
Time since previous loan

The user should understand why requests are ordered.

==================================================
11. TAMPER-EVIDENT LEDGER
==================================================

Create the main transaction ledger.

Show:

Transaction ID
Date
Member
Type
Amount
Integrity

Example:

#1047
22 Aug
Sunita Devi
Contribution
₹500
VERIFIED

#1048
22 Aug
Anita Sharma
Repayment
₹1,000
VERIFIED

#1049
21 Aug
Rekha Singh
Loan
₹10,000
VERIFIED

Include:

Search
Member filter
Transaction type
Date
Integrity status

==================================================
12. TAMPER DETECTION
==================================================

Create two states.

VERIFIED:

Transaction #1047
₹5,000

✓ Ledger integrity verified

Then a demonstration state:

Transaction #1047

Original:
₹5,000

Current:
₹50,000

LEDGER INTEGRITY COMPROMISED

Hash verification:
FAILED

Previous record:
Mismatch detected

Affected records:
2

Actions:

View Original
Review Audit Trail
Open Dispute

Use restrained red styling.

No neon or cyberpunk visuals.

==================================================
13. CRYPTOGRAPHIC VERIFICATION
==================================================

Create an auditor-facing verification screen.

Show:

LEDGER VERIFICATION

247 transactions checked

247 valid

0 integrity violations

Latest Merkle root:
[truncated hash]

Last verified:
22 Aug 2026 · 18:21

Dual sign-off:
President ✓
Treasurer ✓

Provide:

VERIFY AGAIN

Keep hashes secondary to financial information.

==================================================
14. MERKLE / MEETING INTEGRITY
==================================================

Create an auditor-only technical detail screen.

Show:

Meeting #48

Transactions:
23

Transaction chain:
VALID

Merkle root:
[truncated hash]

President signature:
VALID

Treasurer signature:
VALID

Session integrity:
VERIFIED

Do not expose this technical interface to normal members.

==================================================
15. NFC PASSBOOK
==================================================

Create an NFC Passbook feature.

Screen:

MEMBER PASSBOOK

Sunita Devi

Tap NFC card to phone

Show:

NFC READY

After tap:

PASSBOOK UPDATED

Savings:
₹12,500

Active Loan:
₹6,000

Next Installment:
₹1,000

Last transaction:
₹500 contribution

Include a simple NFC tap visual.

Do not make it futuristic.

==================================================
16. THERMAL RECEIPT
==================================================

Create a physical receipt preview.

Example:

--------------------------------
MAA DURGA SHG
22 AUG 2026

Sunita Devi

CONTRIBUTION
₹500

₹500 × 1

Balance:
₹12,500

Transaction:
#1047

Verification:
[QR CODE]

Recorded:
14:32
--------------------------------

Add:

PRINT RECEIPT

The QR code should represent a verification reference, not a decorative QR code.

==================================================
17. OFFLINE-FIRST STATE
==================================================

This is a critical part of the product.

Create clear connectivity states.

ONLINE

Synced

22 Aug · 14:32

OFFLINE

Saved on device

Will sync when connection returns

SYNCING

12 transactions remaining

SYNCED

All records up to date

The member must be able to record transactions while offline.

Do not use skeleton loaders.

==================================================
18. OFFLINE SYNC CENTER
==================================================

Create a sync status screen.

Show:

LOCAL RECORDS
247

SYNCED
231

WAITING TO SYNC
16

LAST SYNC
15 Aug 2026

When synchronization occurs:

16 records uploaded
16 verified
0 conflicts

Use simple status language.

==================================================
19. PEER BACKUP
==================================================

Create a simplified member-facing representation of local backup.

Example:

MEETING BACKUP

3 member devices connected

Ledger copy:
VERIFIED

Last backup:
22 Aug · 15:42

Do not expose BLE implementation details to ordinary members.

For technical/auditor views, show:

Primary device
Secondary device 1
Secondary device 2

Mirror status:
Verified

==================================================
20. PAPER REGISTER BRIDGE
==================================================

Create a screen:

IMPORT PAPER RECORD

Take photo of register

Then:

Scanning...

Show extracted entries:

22 Aug
Sunita
₹500
Contribution

21 Aug
Anita
₹1,000
Repayment

Require human confirmation before importing.

Show:

Review extracted records

Import confirmed entries

Do not claim OCR accuracy without confirmation.

==================================================
21. CASH RECONCILIATION
==================================================

Create a Treasurer feature:

PHYSICAL CASH CHECK

Expected:
₹87,700

Counted:
₹86,700

Difference:
-₹1,000

Status:

RECONCILIATION REQUIRED

Allow:

Record explanation
Review transactions
Save reconciliation

When zero:

LEDGER RECONCILED

Expected:
₹87,700

Counted:
₹87,700

Difference:
₹0

✓ Reconciled

==================================================
22. ANTI-EMBEZZLEMENT ALERTS
==================================================

Create an auditor-focused:

RISK REVIEW

Do NOT use unexplained AI scores.

Show transparent rule-based alerts.

Examples:

WARNING
Office-bearer loan concentration is high.

REVIEW
Cash has remained unusually high for multiple meetings.

CRITICAL
Historical transaction integrity failure detected.

REVIEW
Leadership rotation overdue.

Every alert must show:

What happened
Why it was flagged
What records are affected
Recommended action

==================================================
23. PANCHASUTRA HEALTH
==================================================

Create a federation-level SHG health screen.

Show five indicators:

Regular Meetings
Regular Savings
Regular Internal Lending
Timely Repayment
Up-to-Date Bookkeeping

Represent each with clear status.

Example:

Regular Meetings
✓ Healthy

Regular Savings
✓ Healthy

Internal Lending
✓ Healthy

Timely Repayment
Review

Bookkeeping
✓ Healthy

Then show:

Panchasutra Health
82 / 100

Do not make this look like an unexplained AI score.

Allow the auditor to see how the score is derived.

==================================================
24. FEDERATION AUDIT VIEW
==================================================

Create a desktop auditor dashboard.

Hierarchy:

SHG
↓
Village Organization
↓
Cluster Federation
↓
Block
↓
District

Auditor can select an SHG and view:

Members
Savings
Loans
Repayments
Cash
Bank balance
Ledger integrity
Meeting history
Disputes
Anomalies

Include:

Generate Federation Report

==================================================
25. AUDIT REPORT
==================================================

Create a standardized printable report.

Include:

SHG identification
Meeting period
Members
Savings
Loans
Repayments
Outstanding balances
Cash reconciliation
Bank balance
Ledger verification
Merkle root
Dual sign-off
Disputes
Anomalies
Panchasutra indicators

The report should look like an actual administrative document.

==================================================
26. BANK / CASH POSITION
==================================================

Create a simple financial position screen.

Cash in hand
₹7,860

Bank balance
₹79,840

Total corpus
₹87,700

Show the relationship clearly.

Do not expose bank account numbers.

==================================================
27. ENTERPRISE MODULE
==================================================

Create an optional federation/group module for SHG-owned enterprises.

Example:

DAIRY UNIT

Revenue:
₹42,000

Expenses:
₹18,000

Net:
₹24,000

Then show:

Member distribution

Do not make this a primary member feature.

==================================================
28. Lakhpati Didi INCOME VIEW
==================================================

Create an optional federation-level household livelihood view.

Show income streams:

Livestock
Kitchen garden
Handicrafts
Small business
DBT

Show:

Monthly income
Income sources
Trend

Keep this module secondary to the ledger.

==================================================
29. VO / CLF / BLOCK / DISTRICT CASCADE
==================================================

Create a federation hierarchy visualization.

SHG
↓
VO
↓
CLF
↓
Block
↓
District

Each level should show:

Groups
Members
Savings
Loans
Outstanding
Audit status

Keep the visualization simple and administrative.

==================================================
30. MEMBER TRANSPARENCY VIEW
==================================================

Members should be able to independently see:

Group savings
Recent contributions
Loans issued
Repayments
Cash reconciliation
Ledger verification status

The interface should reduce dependence on one office-bearer for financial information.

==================================================
31. ACCESSIBILITY
==================================================

For mobile member screens:

- minimum 64dp-equivalent touch targets
- large typography
- simple labels
- strong contrast
- minimal typing
- voice support
- pictorial interaction
- clear confirmation
- no unexplained financial jargon

Never rely on color alone.

Use both icon and text for states.

==================================================
32. IMPORTANT PRODUCT BOUNDARIES
==================================================

The following are technical architecture concepts and should NOT be unnecessarily exposed to ordinary users:

- SQLCipher
- PBKDF2
- Argon2id
- HMAC
- SHA-256
- Merkle trees
- vector clocks
- CRDTs
- BLE GATT
- protobuf
- Redis
- PostgreSQL internals
- Ed25519

Only show technical verification details in the auditor/security views where appropriate.

Normal users should see:

"Verified"
"Saved offline"
"Synced"
"Discrepancy detected"
"Review required"

==================================================
33. PRIMARY DEMO FLOW
==================================================

The prototype should support one coherent end-to-end demonstration:

MEMBER

Home
→ Record Contribution
→ Select ₹500
→ Show ₹500 physical note
→ Voice confirmation
→ Confirm
→ Audio announcement
→ Transaction recorded

MEETING

Open Meeting
→ Record multiple transactions
→ Count physical cash
→ Cash matches ledger
→ Verify quorum
→ Dual sign-off
→ Close meeting

OFFLINE

Disconnect
→ Record transaction
→ Saved locally
→ Reconnect
→ Sync
→ Verification successful

TREASURER

Open Loan
→ Review ₹10,000 loan
→ Record ₹1,000 repayment
→ Update outstanding balance

AUDITOR

Open SHG
→ Review finances
→ Verify ledger
→ Inspect Merkle/session integrity
→ Review anomalies
→ Generate federation report

SECURITY DEMO

Select historical transaction
→ Demonstration modification
→ Verify ledger
→ Integrity failure detected
→ Review affected transaction
→ Open dispute

==================================================
FINAL DESIGN PRINCIPLE
==================================================

This is not a generic accounting application.

It is a bridge between:

PHYSICAL CASH
+
PAPER RECORDS
+
LOW-LITERACY USERS
+
OFFLINE MOBILE DEVICES
+
DIGITAL FINANCIAL LEDGERS
+
FEDERATION AUDIT

The design must make that bridge visible.

The most important feeling should be:

"I can understand where the group's money went, even if I am not comfortable reading complex financial software."

Create all screens as a coherent reusable design system.

Keep the interface restrained, practical, accessible, and credible.