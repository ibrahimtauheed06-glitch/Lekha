export type Screen =
  | "login"
  | "dashboard"
  | "transactions"
  | "create-transaction"
  | "transaction-details"
  | "approvals"
  | "verification"
  | "disputes"
  | "members"
  | "reports"
  | "settings"
  | "audit-history";

export type TransactionType = "Contribution" | "Loan" | "Repayment" | "Expense" | "Withdrawal" | "Other";
export type TransactionStatus = "Completed" | "Pending" | "Rejected" | "Under Review";
export type VerificationStatus = "Verified" | "Pending" | "Failed";
export type Role = "Member" | "Treasurer" | "Group Leader" | "Auditor";

export interface Transaction {
  id: string;
  date: string;
  member: string;
  type: TransactionType;
  description: string;
  amount: number;
  status: TransactionStatus;
  verification: VerificationStatus;
  approvalCount: number;
  requiredApprovals: number;
  hash: string;
  prevHash: string;
}

export interface Member {
  id: string;
  name: string;
  role: Role;
  status: "Active" | "Inactive";
  transactions: number;
  approvals: number;
  lastActivity: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  timestamp: string;
  type: "created" | "approval" | "verified" | "modified" | "dispute" | "resolved";
  txId?: string;
}
