import { PageShell } from "./ui";
import { useData } from "../DataContext";

export default function BankPosition() {
  const { stats } = useData();
  const total = stats?.balance ?? 87700;
  const cash = 7860;
  const bank = 79840;

  const cashPct = Math.round((cash / total) * 100);
  const bankPct = 100 - cashPct;

  return (
    <PageShell>
      <div className="max-w-lg">
        <div className="mb-5">
          <h1 className="text-lg font-semibold text-[#111827]">Financial Position</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Maa Durga SHG &mdash; 22 August 2026</p>
        </div>

        {/* Total corpus */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] px-5 py-4 mb-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1">Total corpus</div>
          <div className="text-3xl font-bold text-[#111827] tabular-nums">₹{total.toLocaleString("en-IN")}</div>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white border border-[#e5e7eb] rounded-[6px] px-4 py-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280] mb-1">Cash in hand</div>
            <div className="text-2xl font-bold text-[#111827] tabular-nums">₹{cash.toLocaleString("en-IN")}</div>
            <div className="text-xs text-[#9ca3af] mt-0.5">{cashPct}% of total corpus</div>
          </div>
          <div className="bg-white border border-[#e5e7eb] rounded-[6px] px-4 py-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280] mb-1">Bank balance</div>
            <div className="text-2xl font-bold text-[#111827] tabular-nums">₹{bank.toLocaleString("en-IN")}</div>
            <div className="text-xs text-[#9ca3af] mt-0.5">{bankPct}% of total corpus</div>
          </div>
        </div>

        {/* Visual bar */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Corpus composition</div>
          <div className="flex rounded-[4px] overflow-hidden h-6 mb-2">
            <div
              className="bg-[#3b4fd8] flex items-center justify-center"
              style={{ width: `${cashPct}%` }}
              title={`Cash: ${cashPct}%`}
            >
              <span className="text-[9px] text-white font-semibold">{cashPct}%</span>
            </div>
            <div
              className="bg-green-600 flex items-center justify-center"
              style={{ width: `${bankPct}%` }}
              title={`Bank: ${bankPct}%`}
            >
              <span className="text-[9px] text-white font-semibold">{bankPct}%</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-[2px] bg-[#3b4fd8]" />
              <span className="text-xs text-[#6b7280]">Cash in hand</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-[2px] bg-green-600" />
              <span className="text-xs text-[#6b7280]">Bank balance</span>
            </div>
          </div>
        </div>

        <div className="text-xs text-[#9ca3af] bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-2.5">
          Bank account details are not displayed here. Contact the treasurer for account information.
        </div>
      </div>
    </PageShell>
  );
}
