import { LayoutDashboard, List, CheckSquare, ShieldCheck, AlertTriangle, Users, BarChart2, Settings, LogOut } from "lucide-react";
import type { Screen } from "../types";

const navItems: { label: string; screen: Screen; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { label: "Overview", screen: "dashboard", icon: LayoutDashboard },
  { label: "Transactions", screen: "transactions", icon: List },
  { label: "Approvals", screen: "approvals", icon: CheckSquare },
  { label: "Verification", screen: "verification", icon: ShieldCheck },
  { label: "Disputes", screen: "disputes", icon: AlertTriangle },
  { label: "Members", screen: "members", icon: Users },
  { label: "Reports", screen: "reports", icon: BarChart2 },
  { label: "Settings", screen: "settings", icon: Settings },
];

interface SidebarProps {
  current: Screen;
  onNavigate: (s: Screen) => void;
  onLogout: () => void;
}

export default function Sidebar({ current, onNavigate, onLogout }: SidebarProps) {
  return (
    <aside className="w-56 shrink-0 bg-[#111827] text-white flex flex-col h-full">
      {/* Product identity */}
      <div className="px-4 pt-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 bg-[#3b4fd8] rounded flex items-center justify-center shrink-0">
            <ShieldCheck size={15} strokeWidth={2} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight">SHG Ledger</div>
            <div className="text-[10px] text-white/50 leading-tight">Digital Financial Records</div>
          </div>
        </div>
        <div className="text-[11px] text-white/40 mt-1 leading-tight">Asha Mahila SHG</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto">
        {navItems.map(({ label, screen, icon: Icon }) => {
          const active = current === screen;
          return (
            <button
              key={screen}
              onClick={() => onNavigate(screen)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[5px] text-sm mb-0.5 cursor-pointer transition-colors text-left
                ${active
                  ? "bg-white/10 text-white font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
            >
              <Icon size={15} strokeWidth={1.75} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* User info */}
      <div className="px-4 py-3 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-white/80">Rekha Singh</div>
            <div className="text-[10px] text-white/40">Auditor</div>
          </div>
          <button
            onClick={onLogout}
            className="text-white/40 hover:text-white/70 transition-colors cursor-pointer"
            title="Sign out"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
