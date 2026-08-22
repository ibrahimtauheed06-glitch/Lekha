import { useState } from "react";
import { ShieldCheck, ShieldAlert, RotateCcw, CheckCircle2, AlertTriangle, FileText, Download } from "lucide-react";
import { Badge, Button, StatTile, PageShell, HashDisplay, Divider, Alert, Select, Input } from "./ui";
import { transactions } from "../data";
import type { Screen } from "../types";

interface FederationAuditProps {
  screen: "fed-overview" | "fed-transactions" | "fed-verification" | "fed-reports";
  onNavigate: (s: Screen) => void;
}

type VerifyState = "idle" | "running" | "clean" | "tampered";

export default function FederationAudit({ screen, onNavigate }: FederationAuditProps) {
  const [verifyState, setVerifyState] = useState<VerifyState>("idle");
  const [tamperDemo, setTamperDemo] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  const runVerify = () => {
    setVerifyState("running");
    setTimeout(() => setVerifyState(tamperDemo ? "tampered" : "clean"), 1000);
  };

  if (screen === "fed-overview") {
    return (
      <PageShell>
        {/* Auditor header */}
        <div className="mb-5">
          <div className="text-[11px] text-[#9ca3af] uppercase tracking-wider mb-1">Federation Audit</div>
          <h1 className="text-lg font-semibold text-[#111827]">Maa Durga Self-Help Group</h1>
          <div className="flex items-center gap-3 mt-1 text-xs text-[#6b7280]">
            <span>Block: Banapur</span>
            <span>&middot;</span>
            <span>District: Varanasi</span>
            <span>&middot;</span>
            <span>UP</span>
          </div>
        </div>

        {/* Status banner */}
        <div className="bg-green-50 border border-green-200 rounded-[6px] px-4 py-2.5 flex items-center gap-2 mb-5">
          <ShieldCheck size={14} className="text-green-600" strokeWidth={1.75} />
          <span className="text-xs text-green-700 font-medium">Ledger verified — 247 of 247 records intact. Last checked: 22 Aug 2026, 18:21</span>
        </div>

        {/* Stats grid — information-dense, not decorative */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-5 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Group summary</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y divide-[#f3f4f6]">
            {[
              { label: "Members", value: "18" },
              { label: "Total savings", value: "₹87,700" },
              { label: "Active loans", value: "7" },
              { label: "Outstanding loans", value: "₹31,500" },
              { label: "Ledger records", value: "247" },
              { label: "Verified records", value: "247" },
              { label: "Disputed records", value: "1" },
              { label: "Integrity violations", value: "0" },
            ].map(({ label, value }) => (
              <div key={label} className="px-4 py-3">
                <div className="text-xl font-semibold text-[#111827] tabular-nums">{value}</div>
                <div className="text-xs text-[#6b7280] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation shortcuts */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {[
            { label: "Financial Records", desc: "Transactions, contributions, loans", screen: "fed-transactions" as Screen },
            { label: "Ledger Verification", desc: "Verify hash chain integrity", screen: "fed-verification" as Screen },
            { label: "Loans", desc: "Active and cleared loans", screen: "loans" as Screen },
            { label: "Audit Report", desc: "Generate standardized report", screen: "fed-reports" as Screen },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.screen)}
              className="bg-white border border-[#e5e7eb] rounded-[6px] px-3 py-3 text-left hover:bg-[#f9fafb] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#111827]">{item.label}</div>
              <div className="text-[11px] text-[#9ca3af] mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>

        {/* Recent activity for auditor */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
          <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Recent transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Member</th>
                  <th>Type</th>
                  <th className="text-right">Amount</th>
                  <th>Status</th>
                  <th>Integrity</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 5).map((tx) => (
                  <tr key={tx.id} className="cursor-pointer" onClick={() => onNavigate("transaction-details")}>
                    <td><code className="mono text-[#9ca3af]">{tx.id}</code></td>
                    <td className="text-[#6b7280]">{tx.date}</td>
                    <td>{tx.member}</td>
                    <td className="text-[#6b7280]">{tx.type}</td>
                    <td className="text-right tabular-nums font-medium">₹{tx.amount.toLocaleString("en-IN")}</td>
                    <td><Badge variant={tx.status === "Completed" ? "completed" : "pending"}>{tx.status}</Badge></td>
                    <td><Badge variant={tx.verification === "Verified" ? "verified" : "pending"}>{tx.verification}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>
    );
  }

  if (screen === "fed-transactions") {
    return (
      <PageShell>
        <div className="mb-5">
          <div className="text-[11px] text-[#9ca3af] uppercase tracking-wider mb-0.5">Federation Audit</div>
          <h1 className="text-lg font-semibold text-[#111827]">Financial Records</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Maa Durga SHG &mdash; complete transaction history</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Input placeholder="Search transactions…" className="w-48" />
          <Select className="w-32"><option>All types</option><option>Contribution</option><option>Loan</option><option>Repayment</option><option>Expense</option></Select>
          <Select className="w-32"><option>All members</option>{["Kamla Verma", "Sunita Devi", "Anita Sharma"].map(m => <option key={m}>{m}</option>)}</Select>
          <Select className="w-32"><option>All integrity</option><option>Verified</option><option>Pending</option><option>Failed</option></Select>
          <Input type="date" defaultValue="2026-08-01" className="w-36" />
          <Input type="date" defaultValue="2026-08-22" className="w-36" />
        </div>

        <div className="bg-white border border-[#e5e7eb] rounded-[6px] overflow-hidden">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Member</th>
                <th>Type</th>
                <th>Description</th>
                <th className="text-right">Amount</th>
                <th>Integrity</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="cursor-pointer" onClick={() => onNavigate("transaction-details")}>
                  <td><code className="mono text-[#3b4fd8]">{tx.id}</code></td>
                  <td className="text-[#6b7280] whitespace-nowrap">{tx.date}</td>
                  <td>{tx.member}</td>
                  <td className="text-[#6b7280]">{tx.type}</td>
                  <td className="max-w-[160px] truncate text-[#374151]">{tx.description}</td>
                  <td className="text-right tabular-nums font-medium">₹{tx.amount.toLocaleString("en-IN")}</td>
                  <td><Badge variant={tx.verification === "Verified" ? "verified" : "pending"}>{tx.verification}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageShell>
    );
  }

  if (screen === "fed-verification") {
    return (
      <PageShell>
        <div className="mb-5">
          <div className="text-[11px] text-[#9ca3af] uppercase tracking-wider mb-0.5">Federation Audit</div>
          <h1 className="text-lg font-semibold text-[#111827]">Ledger Verification</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Verify that recorded transactions have not been altered.</p>
        </div>

        <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-3 mb-5">
          <p className="text-xs text-[#6b7280] leading-relaxed">
            Each transaction is linked to the previous transaction using a cryptographic fingerprint.
            If any historical record is changed, the hash chain will not match and verification will detect the mismatch.
            This is a tamper-evident ledger.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-[6px] px-4 py-2.5 mb-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-800">Demo: </span>
            <span className="text-xs text-amber-600">{tamperDemo ? "TXN-1047 has been modified (₹5,000 → ₹50,000)." : "All records in original state."}</span>
          </div>
          <button
            onClick={() => { setTamperDemo(!tamperDemo); setVerifyState("idle"); }}
            className="text-xs border border-amber-300 bg-white text-amber-700 px-2.5 py-1 rounded cursor-pointer hover:bg-amber-100 font-medium"
          >
            {tamperDemo ? "Restore" : "Simulate tampering"}
          </button>
        </div>

        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-5 max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-medium">Maa Durga SHG — 247 transactions</div>
              <div className="text-xs text-[#6b7280]">Audit initiated: 22 Aug 2026</div>
            </div>
            <Button onClick={runVerify} disabled={verifyState === "running"}>
              {verifyState === "running" ? <><RotateCcw size={13} className="animate-spin" /> Verifying…</> : <><ShieldCheck size={13} /> Verify Ledger</>}
            </Button>
          </div>

          {verifyState === "clean" && (
            <div className="border border-green-200 bg-green-50 rounded-[6px] p-4">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck size={18} className="text-green-600" strokeWidth={1.75} />
                <span className="text-sm font-semibold text-green-800 uppercase tracking-wide">Ledger verified</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[["Transactions checked", "247"], ["Valid", "247"], ["Violations", "0"]].map(([l, v]) => (
                  <div key={l} className="bg-white border border-green-200 rounded px-3 py-2">
                    <div className="text-lg font-semibold text-green-700">{v}</div>
                    <div className="text-[11px] text-green-600">{l}</div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-green-700">Last verified: 22 Aug 2026 · 18:21</div>
            </div>
          )}

          {verifyState === "tampered" && (
            <div className="border-2 border-red-300 bg-red-50 rounded-[6px] p-4">
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert size={18} className="text-red-600" strokeWidth={1.75} />
                <span className="text-sm font-semibold text-red-800 uppercase tracking-wide">1 integrity violation detected</span>
              </div>
              <p className="text-xs text-red-700 mb-3">Hash chain mismatch found. Immediate investigation required.</p>
              <div className="bg-white border border-red-200 rounded p-3 mb-3 space-y-2">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle size={12} className="text-red-500" />
                  <span className="text-xs font-semibold text-red-700">Transaction: TXN-1047</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[["Modification", "Detected"], ["Original amount", "₹5,000"], ["Current amount", "₹50,000"], ["Downstream affected", "2"]].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-[10px] text-[#9ca3af]">{k}</div>
                      <div className={`text-sm font-medium ${k === "Current amount" ? "text-red-600" : "text-[#111827]"}`}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="danger" size="sm" onClick={() => onNavigate("disputes")}>Open Investigation</Button>
            </div>
          )}
        </div>
      </PageShell>
    );
  }

  // fed-reports
  return (
    <PageShell>
      <div className="mb-5">
        <div className="text-[11px] text-[#9ca3af] uppercase tracking-wider mb-0.5">Federation Audit</div>
        <h1 className="text-lg font-semibold text-[#111827]">Audit Report</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Standardized report for block/district federation records</p>
      </div>

      {!reportGenerated ? (
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-5 max-w-lg">
          <div className="space-y-4 mb-5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[#374151] block mb-1">From date</label>
                <Input type="date" defaultValue="2026-01-01" />
              </div>
              <div>
                <label className="text-xs font-medium text-[#374151] block mb-1">To date</label>
                <Input type="date" defaultValue="2026-08-22" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] block mb-1">SHG</label>
              <Input defaultValue="Maa Durga Self-Help Group" readOnly />
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] block mb-1">Auditor name</label>
              <Input defaultValue="Rekha Singh" />
            </div>
          </div>
          <Button onClick={() => setReportGenerated(true)}>
            <FileText size={13} />
            Generate Audit Report
          </Button>
        </div>
      ) : (
        <div className="max-w-2xl">
          {/* Printable report */}
          <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-6 mb-4">
            {/* Report header */}
            <div className="border-b border-[#e5e7eb] pb-4 mb-4">
              <div className="text-[11px] text-[#9ca3af] uppercase tracking-wider">Federation Audit Report</div>
              <h2 className="text-base font-semibold text-[#111827] mt-1">Maa Durga Self-Help Group</h2>
              <div className="text-xs text-[#6b7280] mt-1">Block: Banapur &middot; District: Varanasi &middot; Uttar Pradesh</div>
              <div className="text-xs text-[#6b7280] mt-0.5">Reporting period: 1 January 2026 – 22 August 2026</div>
              <div className="text-xs text-[#6b7280] mt-0.5">Auditor: Priya Sharma &middot; Generated: 22 Aug 2026</div>
            </div>

            {/* Financial summary */}
            <div className="mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Financial summary</div>
              <div className="divide-y divide-[#f3f4f6]">
                {[
                  ["Total members", "18"],
                  ["Total savings (group)", "₹87,700"],
                  ["Total contributions (period)", "₹1,24,500"],
                  ["Loans issued (period)", "₹98,000"],
                  ["Loan repayments (period)", "₹68,000"],
                  ["Outstanding loans", "₹31,500"],
                  ["Expenses (period)", "₹7,800"],
                  ["Transaction count", "247"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-2">
                    <span className="text-xs text-[#6b7280]">{k}</span>
                    <span className="text-sm font-medium text-[#111827] tabular-nums">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <Divider className="mb-4" />

            {/* Integrity */}
            <div className="mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Ledger integrity</div>
              <div className="divide-y divide-[#f3f4f6]">
                {[
                  ["Records verified", "247 of 247"],
                  ["Integrity violations", "0"],
                  ["Open disputes", "1"],
                  ["Resolved disputes", "2"],
                  ["Last verification", "22 Aug 2026 · 18:21"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-2">
                    <span className="text-xs text-[#6b7280]">{k}</span>
                    <span className="text-sm font-medium text-[#111827]">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <Divider className="mb-4" />

            {/* Audit declaration */}
            <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded p-3">
              <p className="text-xs text-[#6b7280] leading-relaxed">
                This report has been generated from the tamper-evident digital ledger of Maa Durga Self-Help Group.
                All recorded transactions were verified against their cryptographic hash chain.
                No integrity violations were detected in the reporting period.
              </p>
              <div className="mt-3 text-xs text-[#374151]">
                Auditor signature: <span className="font-medium">Priya Sharma</span> &middot; <code className="mono">22-08-2026</code>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setReportGenerated(false)}>
              Regenerate
            </Button>
            <Button>
              <Download size={13} />
              Export Report
            </Button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
