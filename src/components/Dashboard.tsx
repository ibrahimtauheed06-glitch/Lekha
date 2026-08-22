import { Plus, ArrowRight } from "lucide-react";
import { StatTile, Badge, StatusDot, Button, SectionHeader, PageShell } from "./ui";
import { transactions } from "../data";
import type { Screen } from "../types";

interface DashboardProps {
  onNavigate: (s: Screen) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const recent = transactions.slice(0, 6);

  return (
    <PageShell>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-semibold text-[#111827]">Overview</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Asha Mahila SHG &mdash; 22 August 2026</p>
        </div>
        <Button onClick={() => onNavigate("create-transaction")}>
          <Plus size={13} strokeWidth={2} />
          New transaction
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatTile label="Current Balance" value="₹87,700" sub="As of today" />
        <StatTile label="Total Contributions" value="₹24,000" sub="This month" />
        <StatTile label="Outstanding Loans" value="₹30,000" sub="Across 4 members" />
        <StatTile label="Total Transactions" value="247" sub="Ledger entries" />
      </div>

      {/* Recent transactions */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
        <div className="px-4 py-3 border-b border-[#e5e7eb] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#111827]">Recent Transactions</h3>
          </div>
          <button
            onClick={() => onNavigate("transactions")}
            className="text-xs text-[#3b4fd8] hover:underline flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight size={11} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Transaction</th>
                <th>Member</th>
                <th>Type</th>
                <th className="text-right">Amount</th>
                <th>Status</th>
                <th>Verification</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((tx) => (
                <tr
                  key={tx.id}
                  className="cursor-pointer"
                  onClick={() => onNavigate("transaction-details")}
                >
                  <td className="text-[#6b7280]">{tx.date.slice(0, 6)}</td>
                  <td>
                    <span className="font-medium">{tx.description}</span>
                    <span className="text-[#9ca3af] ml-1.5 text-xs">{tx.id}</span>
                  </td>
                  <td>{tx.member}</td>
                  <td>
                    <span className="text-[#6b7280]">{tx.type}</span>
                  </td>
                  <td className="text-right font-medium tabular-nums">₹{tx.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <Badge variant={tx.status === "Completed" ? "completed" : tx.status === "Pending" ? "pending" : "rejected"}>
                      <StatusDot variant={tx.status === "Completed" ? "completed" : tx.status === "Pending" ? "pending" : "rejected"} />
                      {tx.status}
                    </Badge>
                  </td>
                  <td>
                    <Badge variant={tx.verification === "Verified" ? "verified" : tx.verification === "Pending" ? "pending" : "failed"}>
                      {tx.verification}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <button
          onClick={() => onNavigate("approvals")}
          className="bg-amber-50 border border-amber-100 rounded-[6px] px-4 py-3 text-left hover:bg-amber-100 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-amber-800">1 Pending Approval</div>
          <div className="text-xs text-amber-600 mt-0.5">TXN-1048 requires review</div>
        </button>
        <button
          onClick={() => onNavigate("verification")}
          className="bg-green-50 border border-green-100 rounded-[6px] px-4 py-3 text-left hover:bg-green-100 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-green-800">Ledger Verified</div>
          <div className="text-xs text-green-600 mt-0.5">246 transactions checked</div>
        </button>
        <button
          onClick={() => onNavigate("disputes")}
          className="bg-red-50 border border-red-100 rounded-[6px] px-4 py-3 text-left hover:bg-red-100 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-red-800">1 Active Dispute</div>
          <div className="text-xs text-red-600 mt-0.5">D-1047 under review</div>
        </button>
      </div>
    </PageShell>
  );
}
