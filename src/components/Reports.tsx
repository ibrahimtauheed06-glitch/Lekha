import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { PageShell, StatTile, Divider } from "./ui";

const contributionData = [
  { month: "Mar", amount: 18000 },
  { month: "Apr", amount: 20000 },
  { month: "May", amount: 21500 },
  { month: "Jun", amount: 19000 },
  { month: "Jul", amount: 22000 },
  { month: "Aug", amount: 24000 },
];

const loanData = [
  { month: "Mar", issued: 20000, repaid: 8000 },
  { month: "Apr", issued: 15000, repaid: 12000 },
  { month: "May", issued: 25000, repaid: 10000 },
  { month: "Jun", issued: 10000, repaid: 15000 },
  { month: "Jul", issued: 18000, repaid: 14000 },
  { month: "Aug", issued: 10000, repaid: 8500 },
];

const fmt = (v: number) => `₹${(v / 1000).toFixed(0)}k`;

export default function Reports() {
  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Reports</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Financial summary &mdash; Asha Mahila SHG &mdash; as of 22 Aug 2026</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatTile label="Current Balance" value="₹87,700" />
        <StatTile label="Total Contributions (YTD)" value="₹1,24,500" />
        <StatTile label="Outstanding Loans" value="₹30,000" />
        <StatTile label="Loans Issued (YTD)" value="₹98,000" />
        <StatTile label="Loan Repayments (YTD)" value="₹68,000" />
        <StatTile label="Expenses (YTD)" value="₹7,800" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Monthly contributions */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-4">Monthly contributions</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={contributionData} barSize={20}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, "Contributions"]} contentStyle={{ fontSize: 12, border: "1px solid #e5e7eb", borderRadius: 4 }} />
              <Bar dataKey="amount" fill="#3b4fd8" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Loan distribution */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-4">Loans issued vs. repaid</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={loanData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} contentStyle={{ fontSize: 12, border: "1px solid #e5e7eb", borderRadius: 4 }} />
              <Line type="monotone" dataKey="issued" stroke="#3b4fd8" strokeWidth={1.5} dot={{ r: 3 }} name="Issued" />
              <Line type="monotone" dataKey="repaid" stroke="#16a34a" strokeWidth={1.5} dot={{ r: 3 }} name="Repaid" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Loan distribution table */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
        <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Outstanding loans</h3>
        </div>
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Loan amount</th>
              <th className="text-right">Repaid</th>
              <th className="text-right">Outstanding</th>
              <th>Issued</th>
            </tr>
          </thead>
          <tbody>
            {[
              { member: "Meera Patel", total: 15000, repaid: 5000, date: "20 Aug 2026" },
              { member: "Savita Yadav", total: 10000, repaid: 0, date: "22 Aug 2026" },
              { member: "Geeta Mishra", total: 8000, repaid: 3000, date: "14 Jul 2026" },
            ].map((l) => (
              <tr key={l.member}>
                <td>{l.member}</td>
                <td className="tabular-nums">₹{l.total.toLocaleString("en-IN")}</td>
                <td className="text-right tabular-nums text-green-600">₹{l.repaid.toLocaleString("en-IN")}</td>
                <td className="text-right tabular-nums font-medium">₹{(l.total - l.repaid).toLocaleString("en-IN")}</td>
                <td className="text-[#6b7280]">{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
