import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { api } from "./api";
import { transactions as fallbackTxns, members as fallbackMembers, loans as fallbackLoans, auditEvents as fallbackAudit } from "./data";

interface Stats {
  memberCount: number;
  transactionCount: number;
  totalContributions: number;
  balance: number;
  activeLoans: number;
  outstandingLoans: number;
  verifiedCount: number;
  openDisputes: number;
  integrityViolations: number;
}

interface DataContextValue {
  transactions: any[];
  members: any[];
  loans: any[];
  disputes: any[];
  auditEvents: any[];
  stats: Stats | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
  createTransaction: (body: object) => Promise<void>;
  approveTransaction: (id: string) => Promise<void>;
  rejectTransaction: (id: string) => Promise<void>;
  createLoan: (body: object) => Promise<void>;
  addRepayment: (loanId: string, amount: number) => Promise<void>;
  createDispute: (body: object) => Promise<void>;
  resolveDispute: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [loans, setLoans] = useState<any[]>([]);
  const [disputes, setDisputes] = useState<any[]>([]);
  const [auditEvents, setAuditEvents] = useState<any[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Seed on first load (server is idempotent)
      await api.seed();
      const [txns, mems, ls, disps, evts, st] = await Promise.all([
        api.transactions.list(),
        api.members.list(),
        api.loans.list(),
        api.disputes.list(),
        api.auditEvents.list(),
        api.stats(),
      ]);
      setTransactions(txns);
      setMembers(mems);
      setLoans(ls);
      setDisputes(disps);
      setAuditEvents(evts);
      setStats(st);
    } catch (e: any) {
      setError(e.message ?? "Failed to load data");
      // Fall back to static data
      setTransactions(fallbackTxns as any);
      setMembers(fallbackMembers as any);
      setLoans(fallbackLoans as any);
      setAuditEvents(fallbackAudit as any);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const createTransaction = async (body: object) => {
    await api.transactions.create(body);
    await loadAll();
  };

  const approveTransaction = async (id: string) => {
    await api.transactions.approve(id, "Rekha Singh", "Auditor");
    await loadAll();
  };

  const rejectTransaction = async (id: string) => {
    await api.transactions.reject(id);
    await loadAll();
  };

  const createLoan = async (body: object) => {
    await api.loans.create(body);
    await loadAll();
  };

  const addRepayment = async (loanId: string, amount: number) => {
    await api.loans.repayment(loanId, amount);
    await loadAll();
  };

  const createDispute = async (body: object) => {
    await api.disputes.create(body);
    await loadAll();
  };

  const resolveDispute = async (id: string) => {
    await api.disputes.resolve(id);
    await loadAll();
  };

  return (
    <DataContext.Provider value={{
      transactions, members, loans, disputes, auditEvents, stats,
      loading, error, refresh: loadAll,
      createTransaction, approveTransaction, rejectTransaction,
      createLoan, addRepayment, createDispute, resolveDispute,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
}
