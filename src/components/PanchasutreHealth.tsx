import { CheckCircle2, AlertTriangle, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PageShell } from "./ui";

type IndicatorStatus = "healthy" | "review" | "critical";

interface Indicator {
  label: string;
  description: string;
  status: IndicatorStatus;
  score: number;
  maxScore: number;
  detail: string;
  basis: string;
}

const INDICATORS: Indicator[] = [
  {
    label: "Regular Meetings",
    description: "Group meets at scheduled intervals",
    status: "healthy",
    score: 20,
    maxScore: 20,
    detail: "12 of 12 scheduled meetings held in the past year. No gaps exceeding 45 days.",
    basis: "Based on meeting records. Score requires ≥10/12 meetings and no gap >60 days.",
  },
  {
    label: "Regular Savings",
    description: "All members contribute consistently",
    status: "healthy",
    score: 18,
    maxScore: 20,
    detail: "16 of 18 members contributed in all 12 meetings. 2 members missed 1 meeting each.",
    basis: "Score requires ≥85% members contributing in ≥10/12 meetings.",
  },
  {
    label: "Internal Lending",
    description: "Group actively uses savings for internal loans",
    status: "healthy",
    score: 18,
    maxScore: 20,
    detail: "4 loans issued this year. Loan utilization ratio: 62%. Corpus-to-loan ratio healthy.",
    basis: "Score considers: loans issued, loan demand vs corpus, diversity of borrowers.",
  },
  {
    label: "Timely Repayment",
    description: "Borrowers repay on schedule",
    status: "review",
    score: 12,
    maxScore: 20,
    detail: "1 of 4 loans is 3 weeks behind schedule (Sunita Devi, LN-003). No defaults in the past 24 months.",
    basis: "Score requires <5% overdue by amount. Current overdue: 8% of outstanding principal.",
  },
  {
    label: "Up-to-Date Bookkeeping",
    description: "Ledger is current, verified, and dual-signed",
    status: "healthy",
    score: 14,
    maxScore: 20,
    detail: "Last meeting records entered within 2 days. Dual sign-off complete for meetings #42–#47. Meeting #48 sign-off pending.",
    basis: "Score requires entries within 7 days of meeting, dual sign-off complete for all finalized meetings.",
  },
];

const statusConfig: Record<IndicatorStatus, { icon: typeof CheckCircle2; label: string; labelColor: string; dotColor: string }> = {
  healthy: { icon: CheckCircle2, label: "Healthy", labelColor: "text-green-700", dotColor: "bg-green-500" },
  review: { icon: AlertTriangle, label: "Review", labelColor: "text-amber-700", dotColor: "bg-amber-400" },
  critical: { icon: AlertTriangle, label: "Critical", labelColor: "text-red-700", dotColor: "bg-red-500" },
};

export default function PanchasutreHealth() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const totalScore = INDICATORS.reduce((s, i) => s + i.score, 0);
  const maxScore = INDICATORS.reduce((s, i) => s + i.maxScore, 0);
  const pct = Math.round((totalScore / maxScore) * 100);

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Panchasutra Health</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Five core SHG health indicators — Maa Durga SHG</p>
      </div>

      {/* Score summary */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-5 mb-5">
        <div className="flex items-end justify-between mb-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-[#6b7280] mb-1">Panchasutra Score</div>
            <div className="text-4xl font-bold text-[#111827] tabular-nums">{pct}</div>
            <div className="text-xs text-[#9ca3af]">out of 100</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-[#374151]">{totalScore} / {maxScore}</div>
            <div className="text-xs text-[#9ca3af]">points</div>
          </div>
        </div>
        <div className="w-full bg-[#f3f4f6] rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full ${pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-amber-400" : "bg-red-500"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] text-[#9ca3af]">Score basis is transparent and rule-based — tap any indicator to see how it is calculated</span>
        </div>
      </div>

      {/* Indicators */}
      <div className="space-y-2">
        {INDICATORS.map((ind) => {
          const cfg = statusConfig[ind.status];
          const StatusIcon = cfg.icon;
          const isOpen = expanded === ind.label;
          const indPct = Math.round((ind.score / ind.maxScore) * 100);

          return (
            <div key={ind.label} className="bg-white border border-[#e5e7eb] rounded-[6px] overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : ind.label)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left cursor-pointer hover:bg-[#fafafa] transition-colors"
              >
                <StatusIcon size={16} strokeWidth={1.75} className={cfg.labelColor} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#111827]">{ind.label}</div>
                  <div className="text-xs text-[#9ca3af]">{ind.description}</div>
                </div>
                <div className="text-right mr-2">
                  <span className={`text-xs font-semibold ${cfg.labelColor}`}>{cfg.label}</span>
                  <div className="text-[10px] text-[#9ca3af] tabular-nums">{ind.score}/{ind.maxScore} pts</div>
                </div>
                {isOpen ? <ChevronDown size={14} className="text-[#9ca3af]" /> : <ChevronRight size={14} className="text-[#9ca3af]" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 border-t border-[#f3f4f6]">
                  <div className="pt-3">
                    <div className="w-full bg-[#f3f4f6] rounded-full h-1.5 mb-3">
                      <div
                        className={`h-1.5 rounded-full ${indPct >= 80 ? "bg-green-500" : indPct >= 60 ? "bg-amber-400" : "bg-red-500"}`}
                        style={{ width: `${indPct}%` }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">Current status</div>
                        <p className="text-xs text-[#374151] mt-0.5">{ind.detail}</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">How this score is calculated</div>
                        <p className="text-xs text-[#374151] mt-0.5">{ind.basis}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
