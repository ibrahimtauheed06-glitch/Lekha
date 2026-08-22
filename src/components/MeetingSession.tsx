import { useState } from "react";
import { CheckCircle2, Circle, Camera, MapPin, Clock, Users, ChevronRight, AlertTriangle, Shield, XCircle } from "lucide-react";
import { PageShell, Badge, Button } from "./ui";
import { NoteRow } from "./CurrencyNotes";
import DenominationMatrix from "./DenominationMatrix";
import { useData } from "../DataContext";
import type { Screen } from "../types";

interface MeetingSessionProps {
  onNavigate: (s: Screen) => void;
}

type MeetingStep = "lobby" | "attendance" | "transactions" | "cash" | "signoff" | "closed";

const LEDGER_BALANCE = 87700;
const MEETING_NUM = 48;

const ALL_MEMBERS = [
  "Kamla Verma", "Sunita Devi", "Anita Sharma", "Rekha Singh",
  "Meera Patel", "Priya Kumari", "Savita Yadav", "Geeta Kumari",
  "Mamta Yadav", "Renu Devi", "Seema Singh", "Kavita Gupta",
  "Lalita Devi", "Pushpa Verma", "Nirmala Devi", "Rita Sharma",
  "Usha Yadav", "Sushila Devi",
];

const DEFAULT_PRESENT = new Set([
  "Kamla Verma", "Sunita Devi", "Anita Sharma", "Rekha Singh",
  "Meera Patel", "Priya Kumari", "Savita Yadav", "Geeta Kumari",
  "Mamta Yadav", "Renu Devi", "Seema Singh", "Kavita Gupta",
  "Lalita Devi", "Pushpa Verma",
]);

const QUORUM_PCT = 0.7;

export default function MeetingSession({ onNavigate }: MeetingSessionProps) {
  const { transactions } = useData();
  const [step, setStep] = useState<MeetingStep>("lobby");
  const [attendees, setAttendees] = useState<Set<string>>(new Set(DEFAULT_PRESENT));
  const [attendanceVerified, setAttendanceVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cashTotal, setCashTotal] = useState(0);
  const [cashNotes, setCashNotes] = useState("");
  const [presidentSigned, setPresidentSigned] = useState(false);
  const [treasurerSigned, setTreasurerSigned] = useState(false);

  const presentCount = attendees.size;
  const quorumRequired = Math.ceil(ALL_MEMBERS.length * QUORUM_PCT);
  const quorumMet = presentCount >= quorumRequired;

  const meetingTxns = transactions.slice(0, 8);
  const contributions = meetingTxns.filter((tx: any) => tx.type === "Contribution");
  const loans = meetingTxns.filter((tx: any) => tx.type === "Loan");
  const repayments = meetingTxns.filter((tx: any) => tx.type === "Repayment");
  const savingsCollected = contributions.reduce((s: number, tx: any) => s + Number(tx.amount), 0);

  const cashDiff = cashTotal - LEDGER_BALANCE;
  const cashMatch = cashTotal > 0 && cashDiff === 0;

  const handleVerifyAttendance = async () => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 1400));
    setAttendanceVerified(true);
    setVerifying(false);
  };

  const toggleAttendee = (name: string) => {
    setAttendees((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const stepLabel = { lobby: "", attendance: "Attendance", transactions: "Transactions", cash: "Cash Count", signoff: "Sign-off", closed: "" };
  const stepNum = { attendance: 1, transactions: 2, cash: 3, signoff: 4 };

  if (step === "lobby") {
    return (
      <PageShell>
        <div className="max-w-xl">
          <div className="mb-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#6b7280]">SHG Meeting</span>
            <h1 className="text-2xl font-bold text-[#111827] mt-0.5">Meeting #{MEETING_NUM}</h1>
          </div>
          <p className="text-xs text-[#9ca3af] mb-6">22 August 2026 &middot; Maa Durga SHG</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              ["Members registered", String(ALL_MEMBERS.length)],
              ["Previous balance", "₹87,700"],
              ["Last meeting", "#47 — 01 Aug"],
              ["Status", "Not started"],
            ].map(([k, v]) => (
              <div key={k} className="bg-white border border-[#e5e7eb] rounded-[6px] px-4 py-3">
                <div className="text-xs text-[#6b7280]">{k}</div>
                <div className="text-sm font-semibold text-[#111827] mt-0.5">{v}</div>
              </div>
            ))}
          </div>

          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-3 mb-6 text-xs text-[#6b7280]">
            Opening this meeting will begin the official record for Meeting #{MEETING_NUM}.
            All transactions recorded during this session will be linked to this meeting.
          </div>

          <Button onClick={() => setStep("attendance")}>
            Open Meeting #{MEETING_NUM}
          </Button>
        </div>
      </PageShell>
    );
  }

  if (step === "closed") {
    const summaryItems = [
      { label: "Attendance", value: `${presentCount} / ${ALL_MEMBERS.length}`, sub: quorumMet ? "✓ Quorum met" : "Quorum not met", ok: quorumMet },
      { label: "Transactions", value: "23", sub: "✓ Recorded", ok: true },
      { label: "Cash", value: "₹87,700", sub: cashMatch ? "✓ Reconciled" : "Discrepancy noted", ok: cashMatch },
      { label: "Approvals", value: "✓ President · ✓ Treasurer", sub: "Dual sign-off complete", ok: presidentSigned && treasurerSigned },
      { label: "Ledger", value: "✓ Verified", sub: "Hash updated", ok: true },
    ];
    return (
      <PageShell>
        <div className="max-w-xl">
          <div className="bg-green-600 rounded-[8px] px-5 py-4 mb-5 text-white">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-green-200 mb-0.5">Meeting Closed</div>
            <div className="text-2xl font-bold mb-1">Meeting #{MEETING_NUM}</div>
            <div className="text-sm text-green-200">22 Aug 2026 &middot; 18:21</div>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-[6px] divide-y divide-[#f3f4f6] mb-4">
            {summaryItems.map(({ label, value, sub, ok }) => (
              <div key={label} className="flex items-center justify-between px-4 py-3">
                <div>
                  <div className="text-xs text-[#6b7280]">{label}</div>
                  <div className={`text-[10px] mt-0.5 ${ok ? "text-green-600" : "text-amber-600"}`}>{sub}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className={ok ? "text-green-600" : "text-[#d1d5db]"} strokeWidth={2} />
                  <span className="text-sm font-semibold text-[#111827] tabular-nums">{value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 rounded-[6px] px-4 py-2.5 mb-4">
            <Shield size={13} strokeWidth={2} />
            Meeting record added to audit trail. Ledger hash updated.
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onNavigate("transactions")}>View transactions</Button>
            <Button variant="outline" onClick={() => onNavigate("audit-history")}>Audit trail</Button>
          </div>
        </div>
      </PageShell>
    );
  }

  const currentStepNum = stepNum[step as keyof typeof stepNum] ?? 0;

  return (
    <PageShell>
      <div className="max-w-xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-[#9ca3af]">Meeting #{MEETING_NUM} &middot; Step {currentStepNum} of 4</div>
            <h1 className="text-lg font-semibold text-[#111827]">{stepLabel[step]}</h1>
          </div>
          <div className="ml-auto flex gap-1">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className={`h-1.5 w-7 rounded-full ${s <= currentStepNum ? "bg-[#3b4fd8]" : "bg-[#e5e7eb]"}`} />
            ))}
          </div>
        </div>

        {/* ── ATTENDANCE ── */}
        {step === "attendance" && (
          <div>
            {/* Quorum banner */}
            <div className={`border-2 rounded-[6px] px-4 py-3 mb-4 flex items-center gap-3 ${quorumMet ? "border-green-300 bg-green-50" : "border-amber-300 bg-amber-50"}`}>
              <div className="flex-1">
                <div className={`text-sm font-bold uppercase tracking-wide ${quorumMet ? "text-green-700" : "text-amber-700"}`}>
                  {quorumMet ? "Quorum Met" : "Quorum Not Met"}
                </div>
                <div className={`text-xs mt-0.5 ${quorumMet ? "text-green-600" : "text-amber-600"}`}>
                  {presentCount} / {ALL_MEMBERS.length} present &middot; Required: {quorumRequired} ({Math.round(QUORUM_PCT * 100)}%)
                </div>
              </div>
              <Users size={18} className={quorumMet ? "text-green-600" : "text-amber-600"} strokeWidth={1.5} />
            </div>

            {/* Member list */}
            <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-4">
              <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Members</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[#f3f4f6]">
                {ALL_MEMBERS.map((name) => {
                  const present = attendees.has(name);
                  return (
                    <button
                      key={name}
                      onClick={() => toggleAttendee(name)}
                      className="flex items-center gap-2 px-3 py-2 border-b border-[#f3f4f6] text-left hover:bg-[#f9fafb] cursor-pointer transition-colors"
                    >
                      {present
                        ? <CheckCircle2 size={14} className="text-green-600 shrink-0" strokeWidth={2} />
                        : <Circle size={14} className="text-[#d1d5db] shrink-0" strokeWidth={1.5} />
                      }
                      <span className={`text-xs ${present ? "text-[#111827] font-medium" : "text-[#9ca3af]"}`}>{name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Geo/camera verification */}
            <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Attendance verification</div>
              {!attendanceVerified ? (
                <div>
                  <p className="text-xs text-[#6b7280] mb-3">Capture group photo and location to verify attendance.</p>
                  <Button onClick={handleVerifyAttendance} disabled={verifying}>
                    <Camera size={13} />
                    {verifying ? "Verifying…" : "Verify group attendance"}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  {[
                    { icon: Camera, text: "Group photo captured" },
                    { icon: MapPin, text: "Location: Registered village (42 m from pin)" },
                    { icon: Clock, text: "Timestamp: 22 Aug 2026 · 14:32" },
                    { icon: Users, text: `Attendance count verified: ${presentCount} members` },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2 text-xs text-green-700">
                      <CheckCircle2 size={12} strokeWidth={2} className="text-green-600 shrink-0" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button onClick={() => setStep("transactions")} disabled={!quorumMet}>
              Continue to transactions <ChevronRight size={14} />
            </Button>
            {!quorumMet && (
              <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
                <AlertTriangle size={11} /> Meeting cannot proceed without quorum ({quorumRequired} members required).
              </p>
            )}
          </div>
        )}

        {/* ── TRANSACTIONS ── */}
        {step === "transactions" && (
          <div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                ["Transactions", String(meetingTxns.length)],
                ["Savings", `₹${savingsCollected.toLocaleString("en-IN")}`],
                ["Loans", String(loans.length)],
                ["Repayments", String(repayments.length)],
              ].map(([k, v]) => (
                <div key={k} className="bg-white border border-[#e5e7eb] rounded-[6px] px-3 py-2.5 text-center">
                  <div className="text-base font-bold text-[#111827] tabular-nums">{v}</div>
                  <div className="text-[10px] text-[#9ca3af]">{k}</div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-4">
              <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Recorded this meeting</span>
              </div>
              {meetingTxns.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-[#9ca3af]">No transactions recorded yet.</div>
              ) : (
                <div className="divide-y divide-[#f3f4f6]">
                  {meetingTxns.map((tx: any) => (
                    <div key={tx.id} className="px-4 py-3 flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#111827] truncate">{tx.member}</div>
                        <div className="text-xs text-[#9ca3af]">{tx.type}</div>
                      </div>
                      <NoteRow amount={Number(tx.amount)} showToggle />
                      <Badge variant={tx.verification === "Verified" ? "verified" : "pending"}>
                        {tx.verification}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => onNavigate("create-transaction")}>
                Add transaction
              </Button>
              <Button onClick={() => setStep("cash")}>
                Continue to cash count <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        )}

        {/* ── CASH COUNT ── */}
        {step === "cash" && (
          <div>
            <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-4">Count physical cash</div>
              <DenominationMatrix onChange={setCashTotal} />
            </div>

            {cashTotal > 0 && (
              <div className={`border-2 rounded-[6px] p-4 mb-4 ${cashMatch ? "border-green-300 bg-green-50" : "border-amber-300 bg-amber-50"}`}>
                <div className="space-y-2 mb-3">
                  {[
                    { label: "Physical cash counted", value: `₹${cashTotal.toLocaleString("en-IN")}`, bold: false },
                    { label: "Ledger expected", value: `₹${LEDGER_BALANCE.toLocaleString("en-IN")}`, bold: false },
                    { label: "Difference", value: `${cashDiff < 0 ? "-" : cashDiff > 0 ? "+" : ""}₹${Math.abs(cashDiff).toLocaleString("en-IN")}`, bold: true },
                  ].map(({ label, value, bold }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-xs text-[#6b7280]">{label}</span>
                      <span className={`text-sm tabular-nums ${bold ? (cashMatch ? "text-green-700 font-bold" : "text-red-700 font-bold") : "text-[#111827] font-medium"}`}>{value}</span>
                    </div>
                  ))}
                </div>
                <div className={`text-sm font-bold uppercase tracking-wide ${cashMatch ? "text-green-700" : "text-amber-700"}`}>
                  {cashMatch ? "✓ Cash Reconciled" : "Reconciliation Required"}
                </div>
              </div>
            )}

            {!cashMatch && cashTotal > 0 && (
              <div className="mb-4">
                <label className="text-xs font-medium text-[#374151] block mb-1">Explanation</label>
                <textarea
                  value={cashNotes}
                  onChange={(e) => setCashNotes(e.target.value)}
                  placeholder="Explain the discrepancy…"
                  rows={2}
                  className="w-full border border-[#d1d5db] rounded-[6px] px-3 py-2 text-sm text-[#111827] focus:outline-none focus:border-[#3b4fd8] resize-none"
                />
              </div>
            )}

            <Button
              onClick={() => setStep("signoff")}
              disabled={cashTotal === 0 || (!cashMatch && !cashNotes)}
            >
              Continue to sign-off <ChevronRight size={14} />
            </Button>
            {cashTotal === 0 && (
              <p className="text-xs text-[#9ca3af] mt-2">Count the physical cash to continue.</p>
            )}
          </div>
        )}

        {/* ── SIGN-OFF ── */}
        {step === "signoff" && (
          <div>
            {/* Checklist */}
            <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Pre-closure checklist</div>
              <div className="space-y-2">
                {[
                  { label: "Attendance verified", done: attendanceVerified },
                  { label: `${meetingTxns.length} transactions recorded`, done: true },
                  { label: cashMatch ? "Cash reconciled — amounts match" : "Cash discrepancy noted with explanation", done: true },
                  { label: "Dual sign-off required", done: presidentSigned && treasurerSigned },
                ].map(({ label, done }) => (
                  <div key={label} className="flex items-center gap-2 text-xs">
                    {done
                      ? <CheckCircle2 size={13} className="text-green-600 shrink-0" strokeWidth={2} />
                      : <Circle size={13} className="text-[#d1d5db] shrink-0" strokeWidth={1.5} />
                    }
                    <span className={done ? "text-[#374151]" : "text-[#9ca3af]"}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sign-off cards */}
            <div className="space-y-3 mb-5">
              {[
                { role: "President", name: "Meera Patel", signed: presidentSigned, onSign: () => setPresidentSigned(true) },
                { role: "Treasurer", name: "Rekha Singh", signed: treasurerSigned, onSign: () => setTreasurerSigned(true) },
              ].map(({ role, name, signed, onSign }) => (
                <div key={role} className={`border-2 rounded-[6px] px-4 py-3 flex items-center gap-3 ${signed ? "border-green-300 bg-green-50" : "border-[#e5e7eb] bg-white"}`}>
                  <div className="flex-1">
                    <div className="text-xs text-[#6b7280]">{role}</div>
                    <div className="text-sm font-semibold text-[#111827]">{name}</div>
                  </div>
                  {signed ? (
                    <div className="flex items-center gap-1.5 text-xs text-green-700 font-medium">
                      <CheckCircle2 size={14} strokeWidth={2} /> Signed
                    </div>
                  ) : (
                    <Button size="sm" onClick={onSign}>Confirm</Button>
                  )}
                </div>
              ))}
            </div>

            {/* BLOCKED state — show explicit blocker if prerequisites unmet */}
            {(!presidentSigned || !treasurerSigned || !cashMatch) && (
              <div className="bg-red-50 border-2 border-red-300 rounded-[6px] px-4 py-3 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle size={14} className="text-red-600 shrink-0" strokeWidth={2} />
                  <span className="text-sm font-bold text-red-800 uppercase tracking-wide">Cannot Close Meeting</span>
                </div>
                <div className="space-y-1">
                  {!cashMatch && <p className="text-xs text-red-700">Cash reconciliation required — difference is not ₹0</p>}
                  {!presidentSigned && <p className="text-xs text-red-700">President sign-off is missing</p>}
                  {!treasurerSigned && <p className="text-xs text-red-700">Treasurer sign-off is missing</p>}
                </div>
              </div>
            )}
            <Button
              onClick={() => setStep("closed")}
              disabled={!presidentSigned || !treasurerSigned || !cashMatch}
            >
              Close Meeting #{MEETING_NUM}
            </Button>
          </div>
        )}
      </div>
    </PageShell>
  );
}
