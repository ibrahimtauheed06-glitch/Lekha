import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const PREFIX = "/make-server-2f910efb";

app.use("*", logger(console.log));
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

app.get(`${PREFIX}/health`, (c) => c.json({ status: "ok" }));

// ─── Seed ────────────────────────────────────────────────────────────────────

app.post(`${PREFIX}/seed`, async (c) => {
  const existing = await kv.get("meta:seeded");
  if (existing) return c.json({ seeded: false, message: "Already seeded" });

  const members = [
    { id: "M-01", name: "Kamla Verma", role: "Group Leader", status: "Active", transactions: 48, approvals: 212, lastActivity: "22 Aug 2026" },
    { id: "M-02", name: "Sunita Devi", role: "Treasurer", status: "Active", transactions: 62, approvals: 198, lastActivity: "22 Aug 2026" },
    { id: "M-03", name: "Anita Sharma", role: "Member", status: "Active", transactions: 31, approvals: 0, lastActivity: "22 Aug 2026" },
    { id: "M-04", name: "Rekha Singh", role: "Auditor", status: "Active", transactions: 27, approvals: 156, lastActivity: "21 Aug 2026" },
    { id: "M-05", name: "Meera Patel", role: "Member", status: "Active", transactions: 19, approvals: 0, lastActivity: "20 Aug 2026" },
    { id: "M-06", name: "Priya Kumari", role: "Member", status: "Active", transactions: 22, approvals: 0, lastActivity: "19 Aug 2026" },
    { id: "M-07", name: "Savita Yadav", role: "Member", status: "Active", transactions: 14, approvals: 0, lastActivity: "22 Aug 2026" },
    { id: "M-08", name: "Geeta Mishra", role: "Member", status: "Active", transactions: 18, approvals: 0, lastActivity: "18 Aug 2026" },
    { id: "M-18", name: "Lakshmi Nair", role: "Member", status: "Active", transactions: 11, approvals: 0, lastActivity: "22 Aug 2026" },
  ];

  const transactions = [
    { id: "TXN-1047", date: "22 Aug 2026", member: "Sunita Devi", type: "Repayment", description: "Monthly loan repayment", amount: 5000, status: "Completed", verification: "Verified", approvalCount: 2, requiredApprovals: 2, hash: "a3f8c2d1e4b9078f6a2c3d5e7f1a9b4c", prevHash: "9b2e1d4c7a6f3e8b2c5d9f1a4e7c3b6a" },
    { id: "TXN-1046", date: "22 Aug 2026", member: "Anita Sharma", type: "Contribution", description: "Monthly savings contribution", amount: 2000, status: "Completed", verification: "Verified", approvalCount: 2, requiredApprovals: 2, hash: "7c4a1d9e3b6f2a8c5d7e1f4b9c2a6d3e", prevHash: "a3f8c2d1e4b9078f6a2c3d5e7f1a9b4c" },
    { id: "TXN-1045", date: "21 Aug 2026", member: "Rekha Singh", type: "Expense", description: "Group meeting refreshments", amount: 1200, status: "Completed", verification: "Verified", approvalCount: 2, requiredApprovals: 2, hash: "2d9e7f1a4c8b3e6a9d2c5f8b1e4a7c3d", prevHash: "7c4a1d9e3b6f2a8c5d7e1f4b9c2a6d3e" },
    { id: "TXN-1044", date: "20 Aug 2026", member: "Meera Patel", type: "Loan", description: "Business expansion loan", amount: 15000, status: "Completed", verification: "Verified", approvalCount: 2, requiredApprovals: 2, hash: "6f3b8d2a5c9e1f4a7b3d6c9e2a5f8b1d", prevHash: "2d9e7f1a4c8b3e6a9d2c5f8b1e4a7c3d" },
    { id: "TXN-1043", date: "19 Aug 2026", member: "Priya Kumari", type: "Repayment", description: "Partial loan repayment", amount: 3500, status: "Completed", verification: "Verified", approvalCount: 2, requiredApprovals: 2, hash: "1e5a9c3d7f2b6e8a4c7d1f3b9e2a5c8d", prevHash: "6f3b8d2a5c9e1f4a7b3d6c9e2a5f8b1d" },
    { id: "TXN-1048", date: "22 Aug 2026", member: "Savita Yadav", type: "Loan", description: "Emergency medical loan", amount: 10000, status: "Pending", verification: "Pending", approvalCount: 1, requiredApprovals: 2, hash: "", prevHash: "1e5a9c3d7f2b6e8a4c7d1f3b9e2a5c8d" },
  ];

  const loans = [
    { id: "LN-0031", member: "Sunita Devi", principal: 10000, repaid: 4000, termsMonths: 10, startDate: "01 May 2026", status: "Active", notes: "Business — provisions shop", repayments: [{ date: "22 Aug 2026", amount: 1000 }, { date: "15 Aug 2026", amount: 1000 }, { date: "08 Aug 2026", amount: 1000 }, { date: "01 Aug 2026", amount: 1000 }] },
    { id: "LN-0028", member: "Anita Sharma", principal: 5000, repaid: 5000, termsMonths: 5, startDate: "01 Mar 2026", status: "Cleared", repayments: [{ date: "01 Jul 2026", amount: 1000 }, { date: "01 Jun 2026", amount: 1000 }, { date: "01 May 2026", amount: 1000 }, { date: "01 Apr 2026", amount: 1000 }, { date: "01 Mar 2026", amount: 1000 }] },
    { id: "LN-0033", member: "Meera Patel", principal: 15000, repaid: 5000, termsMonths: 12, startDate: "20 Aug 2026", status: "Active", notes: "Business expansion", repayments: [{ date: "20 Aug 2026", amount: 5000 }] },
    { id: "LN-0034", member: "Savita Yadav", principal: 10000, repaid: 0, termsMonths: 10, startDate: "22 Aug 2026", status: "Active", notes: "Emergency medical", repayments: [] },
    { id: "LN-0029", member: "Geeta Mishra", principal: 8000, repaid: 3000, termsMonths: 8, startDate: "14 Jul 2026", status: "Active", repayments: [{ date: "14 Aug 2026", amount: 1000 }, { date: "14 Jul 2026", amount: 1000 }, { date: "01 Aug 2026", amount: 1000 }] },
  ];

  const disputes = [
    { id: "D-1047", txId: "TXN-1047", reportedBy: "Lakshmi Nair", reason: "I do not recognize this transaction.", status: "Under Review", originalAmount: 5000, currentAmount: 50000, date: "22 Aug 2026, 15:05" },
  ];

  const auditEvents = [
    { id: "AE-001", actor: "Savita Yadav", action: "Created transaction TXN-1048 (Loan ₹10,000)", timestamp: "22 Aug 2026, 09:14", type: "created", txId: "TXN-1048" },
    { id: "AE-002", actor: "System", action: "Approval requested for TXN-1048", timestamp: "22 Aug 2026, 09:14", type: "approval", txId: "TXN-1048" },
    { id: "AE-003", actor: "Kamla Verma", action: "Approved TXN-1048 (Group Leader)", timestamp: "22 Aug 2026, 09:22", type: "approval", txId: "TXN-1048" },
    { id: "AE-004", actor: "Sunita Devi", action: "Created transaction TXN-1047 (Repayment ₹5,000)", timestamp: "22 Aug 2026, 14:32", type: "created", txId: "TXN-1047" },
    { id: "AE-005", actor: "Kamla Verma", action: "Approved TXN-1047 (Group Leader)", timestamp: "22 Aug 2026, 14:35", type: "approval", txId: "TXN-1047" },
    { id: "AE-006", actor: "Rekha Singh", action: "Approved TXN-1047 (Auditor)", timestamp: "22 Aug 2026, 14:37", type: "approval", txId: "TXN-1047" },
    { id: "AE-007", actor: "System", action: "TXN-1047 verified — hash chain intact", timestamp: "22 Aug 2026, 14:38", type: "verified", txId: "TXN-1047" },
    { id: "AE-008", actor: "System", action: "Integrity violation detected: TXN-1047 amount modified (₹5,000 → ₹50,000)", timestamp: "22 Aug 2026, 15:01", type: "modified", txId: "TXN-1047" },
    { id: "AE-009", actor: "Lakshmi Nair", action: "Opened dispute D-1047 — unrecognized transaction", timestamp: "22 Aug 2026, 15:05", type: "dispute", txId: "TXN-1047" },
    { id: "AE-010", actor: "Rekha Singh", action: "Reviewed evidence for D-1047", timestamp: "22 Aug 2026, 15:30", type: "dispute", txId: "TXN-1047" },
    { id: "AE-011", actor: "Kamla Verma", action: "Dispute D-1047 resolved — original record restored", timestamp: "22 Aug 2026, 16:00", type: "resolved", txId: "TXN-1047" },
  ];

  // Store all collections
  await kv.set("members", members);
  await kv.set("transactions", transactions);
  await kv.set("loans", loans);
  await kv.set("disputes", disputes);
  await kv.set("audit_events", auditEvents);
  await kv.set("meta:seeded", true);

  return c.json({ seeded: true });
});

// ─── Members ─────────────────────────────────────────────────────────────────

app.get(`${PREFIX}/members`, async (c) => {
  const members = await kv.get("members") ?? [];
  return c.json(members);
});

app.post(`${PREFIX}/members`, async (c) => {
  const body = await c.req.json();
  const members = await kv.get("members") ?? [];
  const newMember = { ...body, id: `M-${String(members.length + 1).padStart(2, "0")}`, status: "Active", transactions: 0, approvals: 0, lastActivity: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) };
  await kv.set("members", [...members, newMember]);
  return c.json(newMember, 201);
});

// ─── Transactions ─────────────────────────────────────────────────────────────

app.get(`${PREFIX}/transactions`, async (c) => {
  const txns = await kv.get("transactions") ?? [];
  return c.json(txns);
});

app.post(`${PREFIX}/transactions`, async (c) => {
  const body = await c.req.json();
  const txns = await kv.get("transactions") ?? [];
  const maxId = txns.reduce((m: number, t: any) => {
    const n = parseInt(t.id.replace("TXN-", ""));
    return n > m ? n : m;
  }, 1048);
  const newTx = {
    id: `TXN-${maxId + 1}`,
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    status: "Pending",
    verification: "Pending",
    approvalCount: 0,
    requiredApprovals: 2,
    hash: "",
    prevHash: txns[0]?.hash ?? "",
    ...body,
  };
  await kv.set("transactions", [newTx, ...txns]);

  // Add audit event
  const auditEvents = await kv.get("audit_events") ?? [];
  auditEvents.unshift({ id: `AE-${Date.now()}`, actor: body.member, action: `Created transaction ${newTx.id} (${body.type} ₹${body.amount})`, timestamp: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }), type: "created", txId: newTx.id });
  await kv.set("audit_events", auditEvents);

  return c.json(newTx, 201);
});

app.put(`${PREFIX}/transactions/:id/approve`, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  const txns = await kv.get("transactions") ?? [];
  const updated = txns.map((t: any) => {
    if (t.id !== id) return t;
    const newCount = t.approvalCount + 1;
    const approved = newCount >= t.requiredApprovals;
    return { ...t, approvalCount: newCount, status: approved ? "Completed" : "Pending", verification: approved ? "Verified" : "Pending", hash: approved ? `${Math.random().toString(36).substr(2, 16)}` : "" };
  });
  await kv.set("transactions", updated);

  const auditEvents = await kv.get("audit_events") ?? [];
  auditEvents.unshift({ id: `AE-${Date.now()}`, actor: body.approver, action: `Approved ${id} (${body.role})`, timestamp: new Date().toLocaleString("en-IN"), type: "approval", txId: id });
  await kv.set("audit_events", auditEvents);

  return c.json({ ok: true });
});

app.put(`${PREFIX}/transactions/:id/reject`, async (c) => {
  const id = c.req.param("id");
  const txns = await kv.get("transactions") ?? [];
  const updated = txns.map((t: any) => t.id === id ? { ...t, status: "Rejected" } : t);
  await kv.set("transactions", updated);
  return c.json({ ok: true });
});

// ─── Loans ────────────────────────────────────────────────────────────────────

app.get(`${PREFIX}/loans`, async (c) => {
  const loans = await kv.get("loans") ?? [];
  return c.json(loans);
});

app.post(`${PREFIX}/loans`, async (c) => {
  const body = await c.req.json();
  const loans = await kv.get("loans") ?? [];
  const newLoan = { id: `LN-${String(Date.now()).slice(-4)}`, status: "Active", repaid: 0, repayments: [], ...body };
  await kv.set("loans", [newLoan, ...loans]);
  return c.json(newLoan, 201);
});

app.post(`${PREFIX}/loans/:id/repayment`, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  const loans = await kv.get("loans") ?? [];
  const updated = loans.map((l: any) => {
    if (l.id !== id) return l;
    const newRepaid = l.repaid + body.amount;
    return { ...l, repaid: newRepaid, status: newRepaid >= l.principal ? "Cleared" : "Active", repayments: [{ date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), amount: body.amount }, ...l.repayments] };
  });
  await kv.set("loans", updated);
  return c.json({ ok: true });
});

// ─── Disputes ────────────────────────────────────────────────────────────────

app.get(`${PREFIX}/disputes`, async (c) => {
  const disputes = await kv.get("disputes") ?? [];
  return c.json(disputes);
});

app.post(`${PREFIX}/disputes`, async (c) => {
  const body = await c.req.json();
  const disputes = await kv.get("disputes") ?? [];
  const newDispute = { id: `D-${body.txId.replace("TXN-", "")}`, status: "Under Review", date: new Date().toLocaleString("en-IN"), ...body };
  await kv.set("disputes", [newDispute, ...disputes]);
  return c.json(newDispute, 201);
});

app.put(`${PREFIX}/disputes/:id/resolve`, async (c) => {
  const id = c.req.param("id");
  const disputes = await kv.get("disputes") ?? [];
  const updated = disputes.map((d: any) => d.id === id ? { ...d, status: "Resolved" } : d);
  await kv.set("disputes", updated);
  return c.json({ ok: true });
});

// ─── Audit events ─────────────────────────────────────────────────────────────

app.get(`${PREFIX}/audit-events`, async (c) => {
  const events = await kv.get("audit_events") ?? [];
  return c.json(events);
});

// ─── Stats ────────────────────────────────────────────────────────────────────

app.get(`${PREFIX}/stats`, async (c) => {
  const txns = await kv.get("transactions") ?? [];
  const loans = await kv.get("loans") ?? [];
  const disputes = await kv.get("disputes") ?? [];
  const members = await kv.get("members") ?? [];

  const contributions = txns.filter((t: any) => t.type === "Contribution").reduce((s: number, t: any) => s + t.amount, 0);
  const activeLoans = loans.filter((l: any) => l.status === "Active");
  const outstanding = activeLoans.reduce((s: number, l: any) => s + (l.principal - l.repaid), 0);
  const verified = txns.filter((t: any) => t.verification === "Verified").length;
  const openDisputes = disputes.filter((d: any) => d.status === "Under Review").length;

  return c.json({
    memberCount: members.length,
    transactionCount: txns.length,
    totalContributions: contributions,
    balance: 87700,
    activeLoans: activeLoans.length,
    outstandingLoans: outstanding,
    verifiedCount: verified,
    openDisputes,
    integrityViolations: 0,
  });
});

Deno.serve(app.fetch);
