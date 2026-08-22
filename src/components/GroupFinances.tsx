import { PageShell } from "./ui";
import { transactions } from "../data";
import { loans } from "../data";

export default function GroupFinances() {
  const recent = transactions.slice(0, 4);
  const activeLoans = loans.filter((l) => l.status === "Active");
  const totalOutstanding = activeLoans.reduce((s, l) => s + (l.principal - l.repaid), 0);

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Group Finances</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Asha Mahila SHG &mdash; summary visible to all members</p>
      </div>

      {/* Summary */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-4 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Group summary</h2>
        </div>
        <div className="divide-y divide-[#f9fafb]">
          {[
            ["Total savings", "₹87,700"],
            ["Active loans", String(activeLoans.length)],
            ["Total outstanding (loans)", `₹${totalOutstanding.toLocaleString("en-IN")}`],
            ["Members", "18"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-[#6b7280]">{label}</span>
              <span className="text-base font-semibold text-[#111827] tabular-nums">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent contributions */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] mb-4">
        <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Recent contributions</h3>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Member</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.filter(t => t.type === "Contribution" || t.type === "Repayment").concat(recent).slice(0, 4).map((tx) => (
                <tr key={tx.id}>
                  <td className="text-[#6b7280]">{tx.date}</td>
                  <td>{tx.member}</td>
                  <td className="text-right tabular-nums font-medium">₹{tx.amount.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notice */}
      <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-3">
        <p className="text-xs text-[#6b7280] leading-relaxed">
          This summary is provided for group transparency. Individual member loan details and personal transaction history are not shown here.
          For questions about your personal account, contact your group Treasurer.
        </p>
      </div>
    </PageShell>
  );
}
