import { LayoutDashboard, List, CheckSquare, ShieldCheck, AlertTriangle, Users, BarChart2, Settings, LogOut, Home, PlusCircle, HandCoins, BookOpen, FileText, Search, Scale, CalendarDays, AlertOctagon, Activity, Wifi, CreditCard, Banknote, ScanLine } from "lucide-react";
import type { Screen, UserRole } from "../types";

// Nav definitions per role
const memberNav: { label: string; screen: Screen; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { label: "Home", screen: "member-home", icon: Home },
  { label: "Record", screen: "member-record", icon: PlusCircle },
  { label: "My Summary", screen: "member-summary", icon: BarChart2 },
  { label: "Transactions", screen: "member-transactions", icon: List },
  { label: "Loans", screen: "member-loans", icon: HandCoins },
  { label: "Group Finances", screen: "group-finances", icon: BookOpen },
  { label: "Passbook", screen: "nfc-passbook", icon: CreditCard },
];

const treasurerNav: { label: string; screen: Screen; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { label: "Overview", screen: "dashboard", icon: LayoutDashboard },
  { label: "Transactions", screen: "transactions", icon: List },
  { label: "Loans", screen: "loans", icon: HandCoins },
  { label: "Members", screen: "members", icon: Users },
  { label: "Approvals", screen: "approvals", icon: CheckSquare },
  { label: "Audit", screen: "audit-history", icon: ShieldCheck },
];

const auditorNav: { label: string; screen: Screen; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { label: "Audit Overview", screen: "fed-overview", icon: LayoutDashboard },
  { label: "Financial Records", screen: "fed-transactions", icon: Search },
  { label: "Ledger Verification", screen: "fed-verification", icon: ShieldCheck },
  { label: "Loans", screen: "loans", icon: HandCoins },
  { label: "Disputes", screen: "disputes", icon: AlertTriangle },
  { label: "Risk Review", screen: "risk-review", icon: AlertOctagon },
  { label: "Panchasutra", screen: "panchasutra", icon: Activity },
  { label: "Reports", screen: "fed-reports", icon: FileText },
];

const roleConfig: Record<UserRole, {
  nav: typeof memberNav;
  label: string;
  sublabel: string;
  name: string;
  roleTitle: string;
}> = {
  member: { nav: memberNav, label: "Member", sublabel: "Maa Durga SHG", name: "Sunita Devi", roleTitle: "Member" },
  treasurer: { nav: treasurerNav, label: "Treasurer", sublabel: "Maa Durga SHG", name: "Rekha Singh", roleTitle: "Treasurer" },
  auditor: { nav: auditorNav, label: "Auditor", sublabel: "Banapur Block Federation", name: "Priya Sharma", roleTitle: "Federation Auditor" },
};

interface SidebarProps {
  current: Screen;
  role: UserRole;
  onNavigate: (s: Screen) => void;
  onLogout: () => void;
  onRoleChange: (r: UserRole) => void;
}

export default function Sidebar({ current, role, onNavigate, onLogout, onRoleChange }: SidebarProps) {
  const { nav, sublabel, name, roleTitle } = roleConfig[role];

  return (
    <aside className="w-52 shrink-0 bg-[#111827] text-white flex flex-col h-full">
      {/* Product identity */}
      <div className="px-4 pt-5 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-[#3b4fd8] rounded flex items-center justify-center shrink-0">
            <ShieldCheck size={13} strokeWidth={2} className="text-white" />
          </div>
          <div className="text-sm font-semibold">SHG Ledger</div>
        </div>
        <div className="text-[10px] text-white/40 leading-tight">{sublabel}</div>
      </div>

      {/* Role switcher */}
      <div className="px-3 py-2 border-b border-white/10">
        <div className="text-[9px] text-white/30 uppercase tracking-widest mb-1.5">View as</div>
        <div className="flex rounded-[5px] overflow-hidden border border-white/10">
          {(["member", "treasurer", "auditor"] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => onRoleChange(r)}
              className={`flex-1 py-1 text-[9px] font-medium capitalize cursor-pointer transition-colors ${
                role === r ? "bg-white/15 text-white" : "text-white/40 hover:text-white/70 hover:bg-white/5"
              }`}
            >
              {r === "auditor" ? "Auditor" : r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto">
        {nav.map(({ label, screen, icon: Icon }) => {
          const active = current === screen;
          return (
            <button
              key={screen}
              onClick={() => onNavigate(screen)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[5px] text-sm mb-0.5 cursor-pointer transition-colors text-left
                ${active
                  ? "bg-white/10 text-white font-medium"
                  : "text-white/55 hover:text-white hover:bg-white/5"
                }`}
            >
              <Icon size={14} strokeWidth={1.75} />
              {label}
            </button>
          );
        })}

        {/* Secondary items for treasurer */}
        {role === "treasurer" && (
          <>
            <div className="my-2 border-t border-white/10" />
            {[
              { label: "Meeting", screen: "meeting" as Screen, icon: CalendarDays },
              { label: "Paper Import", screen: "paper-import" as Screen, icon: ScanLine },
              { label: "Cash Check", screen: "cash-reconciliation" as Screen, icon: Scale },
              { label: "Bank / Cash", screen: "bank-position" as Screen, icon: Banknote },
              { label: "Verification", screen: "verification" as Screen, icon: ShieldCheck },
              { label: "Disputes", screen: "disputes" as Screen, icon: AlertTriangle },
              { label: "Timeline", screen: "financial-timeline" as Screen, icon: List },
              { label: "Reports", screen: "reports" as Screen, icon: BarChart2 },
              { label: "Settings", screen: "settings" as Screen, icon: Settings },
            ].map(({ label, screen, icon: Icon }) => (
              <button
                key={screen}
                onClick={() => onNavigate(screen)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[5px] text-sm mb-0.5 cursor-pointer transition-colors text-left
                  ${current === screen
                    ? "bg-white/10 text-white font-medium"
                    : "text-white/40 hover:text-white/60 hover:bg-white/5"
                  }`}
              >
                <Icon size={14} strokeWidth={1.75} />
                {label}
              </button>
            ))}
          </>
        )}
      </nav>

      {/* User info */}
      <div className="px-4 py-3 border-t border-white/10">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-xs font-medium text-white/80">{name}</div>
            <div className="text-[10px] text-white/40">{roleTitle}</div>
          </div>
          <button onClick={onLogout} className="text-white/35 hover:text-white/65 transition-colors cursor-pointer" title="Sign out">
            <LogOut size={13} />
          </button>
        </div>
        <button
          onClick={() => onNavigate("demo-data" as Screen)}
          className="text-[9px] text-white/20 hover:text-white/45 transition-colors cursor-pointer w-full text-left"
        >
          PS-18 V2 · Demo reference
        </button>
      </div>
    </aside>
  );
}
