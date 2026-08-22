import { useState } from "react";
import { Plus, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge, StatusDot, Button, SectionHeader, PageShell, Input, Select } from "./ui";
import { transactions } from "../data";
import type { Screen } from "../types";

interface TransactionsProps {
  onNavigate: (s: Screen) => void;
}

export default function Transactions({ onNavigate }: TransactionsProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = transactions.filter((tx) => {
    const matchSearch = tx.member.toLowerCase().includes(search.toLowerCase()) || tx.id.toLowerCase().includes(search.toLowerCase()) || tx.description.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || tx.type === typeFilter;
    const matchStatus = statusFilter === "All" || tx.verification === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <PageShell>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-semibold text-[#111827]">Transactions</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">{transactions.length} ledger entries</p>
        </div>
        <Button onClick={() => onNavigate("create-transaction")}>
          <Plus size={13} strokeWidth={2} />
          New transaction
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="pl-8"
          />
        </div>
        <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-36">
          <option value="All">All types</option>
          <option value="Contribution">Contribution</option>
          <option value="Loan">Loan</option>
          <option value="Repayment">Repayment</option>
          <option value="Expense">Expense</option>
          <option value="Withdrawal">Withdrawal</option>
        </Select>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-36">
          <option value="All">All status</option>
          <option value="Verified">Verified</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] overflow-hidden">
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Member</th>
                <th>Type</th>
                <th>Description</th>
                <th className="text-right">Amount</th>
                <th>Approval</th>
                <th>Integrity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr
                  key={tx.id}
                  className="cursor-pointer"
                  onClick={() => onNavigate("transaction-details")}
                >
                  <td>
                    <code className="mono text-[#3b4fd8]">{tx.id}</code>
                  </td>
                  <td className="text-[#6b7280] whitespace-nowrap">{tx.date}</td>
                  <td className="whitespace-nowrap">{tx.member}</td>
                  <td className="whitespace-nowrap">
                    <span className="text-[#6b7280]">{tx.type}</span>
                  </td>
                  <td className="max-w-[180px] truncate text-[#374151]">{tx.description}</td>
                  <td className="text-right font-medium tabular-nums whitespace-nowrap">
                    ₹{tx.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="whitespace-nowrap">
                    <span className="text-xs text-[#6b7280]">
                      {tx.approvalCount}/{tx.requiredApprovals}
                    </span>
                    {tx.approvalCount >= tx.requiredApprovals && (
                      <span className="ml-1 text-xs text-green-600">Approved</span>
                    )}
                  </td>
                  <td>
                    <Badge variant={tx.verification === "Verified" ? "verified" : tx.verification === "Pending" ? "pending" : "failed"}>
                      <StatusDot variant={tx.verification === "Verified" ? "verified" : tx.verification === "Pending" ? "pending" : "failed"} />
                      {tx.verification}
                    </Badge>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center text-[#9ca3af] py-8">
                    No transactions match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-2.5 border-t border-[#e5e7eb] flex items-center justify-between">
          <span className="text-xs text-[#6b7280]">Showing {filtered.length} of {transactions.length} entries</span>
          <div className="flex items-center gap-1">
            <button className="p-1 rounded text-[#6b7280] hover:bg-[#f3f4f6] cursor-pointer">
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs px-2 py-0.5 bg-[#3b4fd8] text-white rounded">1</span>
            <button className="text-xs px-2 py-0.5 hover:bg-[#f3f4f6] rounded text-[#6b7280] cursor-pointer">2</button>
            <button className="text-xs px-2 py-0.5 hover:bg-[#f3f4f6] rounded text-[#6b7280] cursor-pointer">3</button>
            <button className="p-1 rounded text-[#6b7280] hover:bg-[#f3f4f6] cursor-pointer">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
