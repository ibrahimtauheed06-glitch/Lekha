import { useState } from "react";
import type { Screen, UserRole } from "./types";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import CreateTransaction from "./components/CreateTransaction";
import TransactionDetails from "./components/TransactionDetails";
import Approvals from "./components/Approvals";
import Verification from "./components/Verification";
import Disputes from "./components/Disputes";
import Members from "./components/Members";
import Reports from "./components/Reports";
import AuditHistory from "./components/AuditHistory";
import Settings from "./components/Settings";
import MemberHome from "./components/MemberHome";
import VoiceEntry from "./components/VoiceEntry";
import Loans from "./components/Loans";
import LoanCreate from "./components/LoanCreate";
import FederationAudit from "./components/FederationAudit";
import GroupFinances from "./components/GroupFinances";
import CashReconciliation from "./components/CashReconciliation";
import FinancialTimeline from "./components/FinancialTimeline";
import MemberSummary from "./components/MemberSummary";
import MeetingSession from "./components/MeetingSession";
import PaperImport from "./components/PaperImport";
import RiskReview from "./components/RiskReview";
import PanchasutreHealth from "./components/PanchasutreHealth";
import OfflineSync from "./components/OfflineSync";
import NfcPassbook from "./components/NfcPassbook";
import BankPosition from "./components/BankPosition";
import ThermalReceipt from "./components/ThermalReceipt";
import DemoData from "./components/DemoData";

const roleDefaultScreen: Record<UserRole, Screen> = {
  member: "member-home",
  treasurer: "dashboard",
  auditor: "fed-overview",
};

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState<UserRole>("treasurer");
  const [screen, setScreen] = useState<Screen>("dashboard");

  if (!authed) {
    return <Login onLogin={() => setAuthed(true)} />;
  }

  const nav = (s: Screen) => setScreen(s);

  const handleRoleChange = (r: UserRole) => {
    setRole(r);
    setScreen(roleDefaultScreen[r]);
  };

  // Member views are mobile-width constrained; others use sidebar layout
  const isMemberView = role === "member";

  const renderScreen = () => {
    switch (screen) {
      // Member screens
      case "member-home": return <MemberHome onNavigate={nav} />;
      case "member-record": return <VoiceEntry onNavigate={nav} />;
      case "member-transactions": return <Transactions onNavigate={nav} />;
      case "member-loans": return <Loans onNavigate={nav} />;
      case "member-summary": return <MemberSummary />;
      case "group-finances": return <GroupFinances onNavigate={nav} />;

      // Treasurer screens
      case "dashboard": return <Dashboard onNavigate={nav} />;
      case "transactions": return <Transactions onNavigate={nav} />;
      case "create-transaction": return <CreateTransaction onNavigate={nav} />;
      case "transaction-details": return <TransactionDetails onNavigate={nav} />;
      case "approvals": return <Approvals onNavigate={nav} />;
      case "loans": return <Loans onNavigate={nav} />;
      case "loan-create": return <LoanCreate onNavigate={nav} />;
      case "verification": return <Verification onNavigate={nav} />;
      case "disputes": return <Disputes onNavigate={nav} />;
      case "members": return <Members />;
      case "reports": return <Reports />;
      case "settings": return <Settings />;
      case "audit-history": return <AuditHistory />;

      // New feature screens
      case "cash-reconciliation": return <CashReconciliation onNavigate={nav} />;
      case "meeting": return <MeetingSession onNavigate={nav} />;
      case "risk-review": return <RiskReview onNavigate={nav} />;
      case "panchasutra": return <PanchasutreHealth />;
      case "sync-center": return <OfflineSync />;
      case "thermal-receipt": return <ThermalReceipt />;
      case "nfc-passbook": return <NfcPassbook />;
      case "bank-position": return <BankPosition />;
      case "paper-import": return <PaperImport />;
      case "demo-data": return <DemoData />;
      case "financial-timeline": return (
        <div className="p-6 max-w-3xl">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Financial Timeline</h1>
            <p className="text-xs text-[#6b7280] mt-0.5">Chronological record of all group financial activity</p>
          </div>
          <FinancialTimeline onNavigate={nav} />
        </div>
      );

      // Federation Auditor screens
      case "fed-overview": return <FederationAudit screen="fed-overview" onNavigate={nav} />;
      case "fed-transactions": return <FederationAudit screen="fed-transactions" onNavigate={nav} />;
      case "fed-verification": return <FederationAudit screen="fed-verification" onNavigate={nav} />;
      case "fed-reports": return <FederationAudit screen="fed-reports" onNavigate={nav} />;

      default: return <Dashboard onNavigate={nav} />;
    }
  };

  if (isMemberView) {
    return (
      <div className="flex h-screen overflow-hidden bg-[#f3f4f6]">
        {/* Thin sidebar for member with just role switcher */}
        <aside className="w-36 shrink-0 bg-[#111827] text-white flex flex-col h-full">
          <div className="px-3 pt-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-5 h-5 bg-[#3b4fd8] rounded flex items-center justify-center shrink-0">
                <span className="text-white text-[9px] font-bold">SHG</span>
              </div>
              <div className="text-xs font-semibold">Ledger</div>
            </div>
            <div className="text-[9px] text-white/35">Maa Durga SHG</div>
          </div>
          <div className="px-2 py-2 border-b border-white/10">
            <div className="text-[8px] text-white/25 uppercase tracking-widest mb-1">View as</div>
            <div className="flex flex-col gap-0.5">
              {(["member", "treasurer", "auditor"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => handleRoleChange(r)}
                  className={`w-full py-1 text-[9px] font-medium capitalize cursor-pointer rounded transition-colors text-left px-2 ${
                    role === r ? "bg-white/15 text-white" : "text-white/40 hover:text-white/65"
                  }`}
                >
                  {r === "auditor" ? "Auditor" : r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <nav className="flex-1 px-2 py-2">
            {[
              { label: "Home", screen: "member-home" as Screen },
              { label: "Record", screen: "member-record" as Screen },
              { label: "My Summary", screen: "member-summary" as Screen },
              { label: "Transactions", screen: "member-transactions" as Screen },
              { label: "Loans", screen: "member-loans" as Screen },
              { label: "Group Finances", screen: "group-finances" as Screen },
              { label: "Passbook", screen: "nfc-passbook" as Screen },
              { label: "Sync", screen: "sync-center" as Screen },
            ].map(({ label, screen: s }) => (
              <button
                key={s}
                onClick={() => nav(s)}
                className={`w-full text-left py-1.5 px-2 rounded text-[10px] mb-0.5 cursor-pointer ${
                  screen === s ? "bg-white/10 text-white font-medium" : "text-white/45 hover:text-white/70"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="px-3 py-2 border-t border-white/10">
            <div className="text-[10px] text-white/60">Sunita Devi</div>
            <button onClick={() => setAuthed(false)} className="text-[9px] text-white/30 hover:text-white/55 cursor-pointer mt-0.5">Sign out</button>
          </div>
        </aside>

        {/* Mobile-width member content */}
        <main className="flex-1 overflow-y-auto bg-[#f3f4f6] flex justify-center">
          <div className="w-full max-w-sm">
            {renderScreen()}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb]">
      <Sidebar current={screen} role={role} onNavigate={nav} onLogout={() => setAuthed(false)} onRoleChange={handleRoleChange} />
      <main className="flex-1 overflow-y-auto">
        {renderScreen()}
      </main>
    </div>
  );
}
