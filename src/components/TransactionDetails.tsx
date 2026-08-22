import { ChevronLeft, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { Badge, Button, HashDisplay, PageShell, Divider } from "./ui";
import type { Screen } from "../types";

interface TransactionDetailsProps {
  onNavigate: (s: Screen) => void;
}

export default function TransactionDetails({ onNavigate }: TransactionDetailsProps) {
  return (
    <PageShell>
      <button
        onClick={() => onNavigate("transactions")}
        className="flex items-center gap-1 text-sm text-[#6b7280] hover:text-[#111827] mb-5 cursor-pointer"
      >
        <ChevronLeft size={15} /> Transactions
      </button>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-xs text-[#6b7280] mb-1">
            <code className="mono">TXN-1047</code>
          </div>
          <div className="text-3xl font-semibold text-[#111827] tracking-tight">₹5,000</div>
          <div className="text-sm text-[#6b7280] mt-1">Loan repayment</div>
        </div>
        <div className="flex gap-2">
          <Badge variant="completed">Completed</Badge>
          <Badge variant="verified">Verified</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-4">
          {/* Transaction info */}
          <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
            <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Transaction information</h3>
            </div>
            <div className="divide-y divide-[#f3f4f6]">
              {[
                ["Transaction ID", "TXN-1047"],
                ["Created by", "Sunita Devi (M-02)"],
                ["Created", "22 August 2026, 14:32"],
                ["Type", "Repayment"],
                ["Description", "Monthly loan repayment"],
                ["Amount", "₹5,000"],
              ].map(([label, value]) => (
                <div key={label} className="px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs text-[#6b7280]">{label}</span>
                  <span className="text-sm text-[#111827]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Approval history */}
          <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
            <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Approval history</h3>
            </div>
            <div className="px-4 py-3 space-y-3">
              {[
                { actor: "Kamla Verma", role: "Group Leader", time: "14:35", approved: true },
                { actor: "Rekha Singh", role: "Auditor", time: "14:37", approved: true },
                { actor: "Sunita Devi", role: "Treasurer", time: "14:38", approved: true },
              ].map((a) => (
                <div key={a.actor} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-600 shrink-0" strokeWidth={1.75} />
                    <div>
                      <span className="text-sm font-medium">{a.actor}</span>
                      <span className="text-xs text-[#9ca3af] ml-1">({a.role})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-green-600 font-medium">Approved</span>
                    <span className="text-xs text-[#9ca3af]">{a.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Integrity panel */}
        <div className="space-y-4">
          <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
            <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Integrity</h3>
            </div>
            <div className="px-4 py-3 space-y-3">
              <HashDisplay label="Transaction hash" value="a3f8c2d1e4b9078f6a2c3d5e7f1a9b4c" />
              <HashDisplay label="Previous transaction" value="9b2e1d4c7a6f3e8b2c5d9f1a4e7c3b6a" />
              <Divider />
              <div>
                <div className="text-xs text-[#6b7280] mb-1">Integrity status</div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-green-600" strokeWidth={1.75} />
                  <span className="text-sm font-semibold text-green-700 uppercase tracking-wide">Verified</span>
                </div>
                <p className="text-xs text-[#6b7280] mt-1.5 leading-relaxed">
                  This transaction's hash matches the expected value. No modifications detected.
                </p>
              </div>
              <button
                onClick={() => onNavigate("verification")}
                className="text-xs text-[#3b4fd8] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View verification details <ExternalLink size={11} />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-[6px] px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2.5">Actions</div>
            <div className="space-y-1.5">
              <Button variant="outline" size="sm" className="w-full justify-center" onClick={() => onNavigate("audit-history")}>
                View audit history
              </Button>
              <Button variant="danger" size="sm" className="w-full justify-center" onClick={() => onNavigate("disputes")}>
                Open dispute
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
