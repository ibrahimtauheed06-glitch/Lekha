import { projectId } from "../utils/supabase/info";

const BASE = `https://${projectId}.supabase.co/functions/v1/make-server-2f910efb`;

async function req<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json();
}

export const api = {
  seed: () => req("/seed", { method: "POST" }),

  stats: () => req<{
    memberCount: number;
    transactionCount: number;
    totalContributions: number;
    balance: number;
    activeLoans: number;
    outstandingLoans: number;
    verifiedCount: number;
    openDisputes: number;
    integrityViolations: number;
  }>("/stats"),

  members: {
    list: () => req<any[]>("/members"),
    create: (body: object) => req("/members", { method: "POST", body: JSON.stringify(body) }),
  },

  transactions: {
    list: () => req<any[]>("/transactions"),
    create: (body: object) => req("/transactions", { method: "POST", body: JSON.stringify(body) }),
    approve: (id: string, approver: string, role: string) =>
      req(`/transactions/${id}/approve`, { method: "PUT", body: JSON.stringify({ approver, role }) }),
    reject: (id: string) =>
      req(`/transactions/${id}/reject`, { method: "PUT", body: JSON.stringify({}) }),
  },

  loans: {
    list: () => req<any[]>("/loans"),
    create: (body: object) => req("/loans", { method: "POST", body: JSON.stringify(body) }),
    repayment: (id: string, amount: number) =>
      req(`/loans/${id}/repayment`, { method: "POST", body: JSON.stringify({ amount }) }),
  },

  disputes: {
    list: () => req<any[]>("/disputes"),
    create: (body: object) => req("/disputes", { method: "POST", body: JSON.stringify(body) }),
    resolve: (id: string) =>
      req(`/disputes/${id}/resolve`, { method: "PUT", body: JSON.stringify({}) }),
  },

  auditEvents: {
    list: () => req<any[]>("/audit-events"),
  },
};
