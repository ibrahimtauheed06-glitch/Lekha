import { useState } from "react";
import { CheckCircle2, XCircle, Clock, ChevronRight } from "lucide-react";
import { Badge, Button, Alert, PageShell } from "./ui";
import type { Screen } from "../types";

interface ApprovalsProps {
  onNavigate: (s: Screen) => void;
}

type ApprovalState = "pending" | "approved" | "rejected";

export default function Approvals({ onNavigate }: ApprovalsProps) {
  const [state, setState] = useState<ApprovalState>("pending");

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Approvals</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Transactions pending financial authorization</p>
      </div>

      {state === "approved" && (
        <div className="mb-4">
          <Alert variant="success" title="Transaction approved">
            TXN-1048 has been approved and added to the ledger. Hash chain updated.
          </Alert>
        </div>
      )}
      {state === "rejected" && (
        <div className="mb-4">
          <Alert variant="warning" title="Transaction rejected">
            TXN-1048 has been rejected and returned to the requester with a reason.
          </Alert>
        </div>
      )}

      {/* Pending item */}
      {state === "pending" && (
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-4">
          <div className="px-4 py-3 border-b border-[#e5e7eb] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-amber-500" />
              <span className="text-sm font-medium">Pending approval</span>
            </div>
            <Badge variant="pending">Awaiting</Badge>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs text-[#6b7280] mb-0.5">
                  <code className="mono">TXN-1048</code> &mdash; Emergency medical loan
                </div>
                <div className="text-2xl font-semibold text-[#111827] tracking-tight">₹10,000</div>
                <div className="text-sm text-[#6b7280] mt-0.5">Requested by Savita Yadav &mdash; 22 Aug 2026, 09:14</div>
              </div>
              <button
                onClick={() => onNavigate("transaction-details")}
                className="text-xs text-[#3b4fd8] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View details <ChevronRight size={11} />
              </button>
            </div>

            {/* Approval requirements */}
            <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] p-3 mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2.5">Approval requirements</div>
              <div className="space-y-2">
                {[
                  { role: "Group Leader", approver: "Kamla Verma", status: "approved" },
                  { role: "Treasurer", approver: "—", status: "pending" },
                ].map((item) => (
                  <div key={item.role} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.status === "approved" ? (
                        <CheckCircle2 size={14} className="text-green-600" strokeWidth={1.75} />
                      ) : (
                        <Clock size={14} className="text-amber-500" strokeWidth={1.75} />
                      )}
                      <span className="text-sm">{item.role}</span>
                      {item.approver !== "—" && (
                        <span className="text-xs text-[#9ca3af]">({item.approver})</span>
                      )}
                    </div>
                    <Badge variant={item.status === "approved" ? "verified" : "pending"}>
                      {item.status === "approved" ? "Approved" : "Pending"}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#e5e7eb] text-xs text-[#6b7280]">
                Required: <span className="font-medium text-[#374151]">2 of 2</span> approvals &mdash; 1 of 2 received
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={() => setState("approved")}>
                <CheckCircle2 size={13} strokeWidth={2} />
                Approve
              </Button>
              <Button variant="danger" onClick={() => setState("rejected")}>
                <XCircle size={13} strokeWidth={2} />
                Reject
              </Button>
              <Button variant="outline" onClick={() => onNavigate("transaction-details")}>
                View details
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Completed approvals */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
        <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Recently completed</h3>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Member</th>
                <th className="text-right">Amount</th>
                <th>Approved by</th>
                <th>Date</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "TXN-1047", desc: "Loan repayment", member: "Sunita Devi", amount: 5000, by: "Rekha Singh", date: "22 Aug 14:37" },
                { id: "TXN-1046", desc: "Contribution", member: "Anita Sharma", amount: 2000, by: "Kamla Verma", date: "22 Aug 11:12" },
                { id: "TXN-1045", desc: "Group expense", member: "Rekha Singh", amount: 1200, by: "Kamla Verma", date: "21 Aug 16:04" },
              ].map((tx) => (
                <tr key={tx.id} className="cursor-pointer" onClick={() => onNavigate("transaction-details")}>
                  <td>
                    <code className="mono text-[#3b4fd8]">{tx.id}</code>
                    <span className="ml-1.5 text-xs text-[#6b7280]">{tx.desc}</span>
                  </td>
                  <td>{tx.member}</td>
                  <td className="text-right tabular-nums font-medium">₹{tx.amount.toLocaleString("en-IN")}</td>
                  <td className="text-[#6b7280]">{tx.by}</td>
                  <td className="text-[#6b7280] whitespace-nowrap">{tx.date}</td>
                  <td><Badge variant="verified">Approved</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}
