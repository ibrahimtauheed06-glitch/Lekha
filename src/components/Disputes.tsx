import { AlertTriangle, FileText, GitCompare, CheckCircle2 } from "lucide-react";
import { Badge, Button, HashDisplay, PageShell, Divider, Alert } from "./ui";
import type { Screen } from "../types";
import { useState } from "react";

interface DisputesProps {
  onNavigate: (s: Screen) => void;
}

export default function Disputes({ onNavigate }: DisputesProps) {
  const [resolved, setResolved] = useState(false);

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Disputes</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Contested transactions and integrity violations</p>
      </div>

      {resolved && (
        <div className="mb-4">
          <Alert variant="success" title="Dispute resolved">
            D-1047 has been resolved. Original records have been restored and noted in the audit log.
          </Alert>
        </div>
      )}

      {/* Active dispute */}
      {!resolved && (
        <div className="bg-white border border-red-200 rounded-[6px] mb-4">
          <div className="px-4 py-3 border-b border-red-200 bg-red-50 rounded-t-[6px] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-600" strokeWidth={1.75} />
              <span className="text-sm font-semibold text-red-800">Dispute #D-1047</span>
            </div>
            <Badge variant="review">Under review</Badge>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              {/* Dispute info */}
              <div className="space-y-3">
                <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] divide-y divide-[#e5e7eb]">
                  {[
                    ["Transaction", "TXN-1047"],
                    ["Reported by", "Lakshmi Nair (M-18)"],
                    ["Date reported", "22 Aug 2026, 15:05"],
                    ["Reason", '"I do not recognize this transaction."'],
                  ].map(([label, value]) => (
                    <div key={label} className="px-3 py-2 flex items-start justify-between gap-2">
                      <span className="text-xs text-[#6b7280] shrink-0">{label}</span>
                      <span className="text-xs text-[#111827] text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparison */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Amount discrepancy</div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-green-50 border border-green-200 rounded-[6px] px-3 py-2.5">
                    <div className="text-xs text-green-600 mb-0.5">Original recorded</div>
                    <div className="text-lg font-semibold text-green-800">₹5,000</div>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-[6px] px-3 py-2.5">
                    <div className="text-xs text-red-600 mb-0.5">Current (modified)</div>
                    <div className="text-lg font-semibold text-red-700">₹50,000</div>
                  </div>
                </div>
                <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] divide-y divide-[#e5e7eb]">
                  {[
                    ["Approval history", "Complete (3 of 3)"],
                    ["Integrity check", "Failed"],
                    ["Hash mismatch", "Yes"],
                    ["Downstream affected", "2 transactions"],
                  ].map(([label, value]) => (
                    <div key={label} className="px-3 py-2 flex items-center justify-between">
                      <span className="text-xs text-[#6b7280]">{label}</span>
                      <span className={`text-xs font-medium ${value.includes("Failed") || value.includes("Yes") ? "text-red-600" : "text-[#111827]"}`}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Divider className="mb-3" />

            <div className="flex gap-2 flex-wrap">
              <Button variant="outline" size="sm" onClick={() => onNavigate("transaction-details")}>
                <FileText size={12} />
                Review evidence
              </Button>
              <Button variant="outline" size="sm">
                <GitCompare size={12} />
                Compare versions
              </Button>
              <Button size="sm" onClick={() => setResolved(true)}>
                <CheckCircle2 size={12} />
                Resolve dispute
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Closed disputes */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
        <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Closed disputes</h3>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Dispute</th>
                <th>Transaction</th>
                <th>Reported by</th>
                <th>Date</th>
                <th>Resolution</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "D-1031", tx: "TXN-1031", by: "Priya Kumari", date: "10 Jul 2026", resolution: "Record corrected" },
                { id: "D-1018", tx: "TXN-1018", by: "Anita Sharma", date: "3 May 2026", resolution: "No tampering found" },
              ].map((d) => (
                <tr key={d.id}>
                  <td><code className="mono text-[#6b7280]">{d.id}</code></td>
                  <td><code className="mono text-[#3b4fd8]">{d.tx}</code></td>
                  <td>{d.by}</td>
                  <td className="text-[#6b7280]">{d.date}</td>
                  <td className="text-[#374151]">{d.resolution}</td>
                  <td><Badge variant="verified">Resolved</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}
