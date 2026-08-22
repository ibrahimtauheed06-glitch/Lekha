import { useState } from "react";
import type { Screen } from "./types";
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

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [screen, setScreen] = useState<Screen>("dashboard");

  if (!authed) {
    return <Login onLogin={() => setAuthed(true)} />;
  }

  const nav = (s: Screen) => setScreen(s);

  const renderScreen = () => {
    switch (screen) {
      case "dashboard": return <Dashboard onNavigate={nav} />;
      case "transactions": return <Transactions onNavigate={nav} />;
      case "create-transaction": return <CreateTransaction onNavigate={nav} />;
      case "transaction-details": return <TransactionDetails onNavigate={nav} />;
      case "approvals": return <Approvals onNavigate={nav} />;
      case "verification": return <Verification onNavigate={nav} />;
      case "disputes": return <Disputes onNavigate={nav} />;
      case "members": return <Members />;
      case "reports": return <Reports />;
      case "audit-history": return <AuditHistory />;
      case "settings": return <Settings />;
      default: return <Dashboard onNavigate={nav} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb]">
      <Sidebar current={screen} onNavigate={nav} onLogout={() => setAuthed(false)} />
      <main className="flex-1 overflow-y-auto">
        {renderScreen()}
      </main>
    </div>
  );
}
