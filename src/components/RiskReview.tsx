import { AlertTriangle, AlertOctagon, Info, ArrowRight } from "lucide-react";
import { PageShell, Button } from "./ui";
import type { Screen } from "../types";

interface RiskReviewProps {
  onNavigate: (s: Screen) => void;
}

type AlertLevel = "critical" | "warning" | "review";

interface RiskAlert {
  id: string;
  level: AlertLevel;
  title: string;
  what: string;
  why: string;
  affected: string;
  action: string;
  actionScreen?: Screen;
}

const ALERTS: RiskAlert[] = [
  {
    id: "R-001",
    level: "critical",
    title: "Historical transaction integrity failure",
    what: "Transaction #1047 hash does not match the expected chain value.",
    why: "The ledger hash chain is verified on every read. A mismatch means the record was altered after it was signed.",
    affected: "Transactions #1047–#1049 (3 records)",
    action: "Review affected transactions",
    actionScreen: "verification",
  },
  {
    id: "R-002",
    level: "warning",
    title: "Office-bearer loan concentration is high",
    what: "2 of 3 active loans are held by the current President and Treasurer.",
    why: "SHG governance guidelines recommend office-bearer loan share below 40%. Current share: 67%.",
    affected: "Loans LN-003, LN-004",
    action: "Review loan distribution",
    actionScreen: "loans",
  },
  {
    id: "R-003",
    level: "review",
    title: "Cash remained unusually high across 3 consecutive meetings",
    what: "Cash on hand has exceeded ₹80,000 for meetings #46, #47, and #48 without a reconciliation note.",
    why: "Persistent high cash without corresponding bank deposits may indicate delayed banking or recording gaps.",
    affected: "Meetings #46–#48",
    action: "Review cash reconciliation records",
    actionScreen: "cash-reconciliation",
  },
  {
    id: "R-004",
    level: "review",
    title: "Leadership rotation overdue",
    what: "The current President has served for 28 months without a recorded rotation.",
    why: "Federation guidelines recommend leadership rotation every 12–18 months to ensure shared governance.",
    affected: "Group governance record",
    action: "Review members register",
    actionScreen: "members",
  },
];

const levelConfig: Record<AlertLevel, { icon: typeof AlertOctagon; label: string; labelColor: string; borderColor: string; bg: string; iconColor: string }> = {
  critical: {
    icon: AlertOctagon,
    label: "Critical",
    labelColor: "text-red-700",
    borderColor: "border-red-300",
    bg: "bg-red-50",
    iconColor: "text-red-600",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    labelColor: "text-amber-700",
    borderColor: "border-amber-300",
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  review: {
    icon: Info,
    label: "Review",
    labelColor: "text-blue-700",
    borderColor: "border-blue-200",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
};

export default function RiskReview({ onNavigate }: RiskReviewProps) {
  const criticalCount = ALERTS.filter((a) => a.level === "critical").length;
  const warningCount = ALERTS.filter((a) => a.level === "warning").length;

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Risk Review</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Rule-based anomaly alerts — Maa Durga SHG</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-[6px] px-4 py-3">
          <div className="text-xl font-bold text-red-700">{criticalCount}</div>
          <div className="text-xs text-red-600 mt-0.5">Critical</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-[6px] px-4 py-3">
          <div className="text-xl font-bold text-amber-700">{warningCount}</div>
          <div className="text-xs text-amber-600 mt-0.5">Warnings</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-[6px] px-4 py-3">
          <div className="text-xl font-bold text-blue-700">{ALERTS.length - criticalCount - warningCount}</div>
          <div className="text-xs text-blue-600 mt-0.5">For review</div>
        </div>
      </div>

      <div className="text-[11px] text-[#6b7280] mb-4 bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-2.5">
        These alerts are generated from transparent, rule-based checks. No unexplained scores are used.
        Every alert specifies what was observed, why it was flagged, and what action is recommended.
      </div>

      <div className="space-y-4">
        {ALERTS.map((alert) => {
          const cfg = levelConfig[alert.level];
          const Icon = cfg.icon;
          return (
            <div key={alert.id} className={`border-l-4 ${cfg.borderColor} ${cfg.bg} rounded-r-[6px] p-4`}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <Icon size={16} className={cfg.iconColor} strokeWidth={1.75} />
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${cfg.labelColor}`}>{cfg.label}</span>
                  <span className="text-[10px] text-[#9ca3af]">{alert.id}</span>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-[#111827] mb-3">{alert.title}</h3>

              <div className="space-y-2 mb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">What happened</span>
                  <p className="text-xs text-[#374151] mt-0.5">{alert.what}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">Why it was flagged</span>
                  <p className="text-xs text-[#374151] mt-0.5">{alert.why}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">Affected records</span>
                  <p className="text-xs text-[#374151] mt-0.5">{alert.affected}</p>
                </div>
              </div>

              {alert.actionScreen && (
                <button
                  onClick={() => onNavigate(alert.actionScreen!)}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#3b4fd8] hover:underline cursor-pointer"
                >
                  {alert.action} <ArrowRight size={11} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
