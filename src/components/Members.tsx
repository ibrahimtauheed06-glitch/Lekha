import { useState } from "react";
import { UserPlus, Search } from "lucide-react";
import { Badge, Button, Input, PageShell } from "./ui";
import { useData } from "../DataContext";

export default function Members() {
  const { members, loading } = useData();
  const [search, setSearch] = useState("");

  const filtered = members.filter((m: any) => m.name?.toLowerCase().includes(search.toLowerCase()) || m.role?.toLowerCase().includes(search.toLowerCase()));

  const roleBadge = (role: string) => {
    if (role === "Group Leader") return <Badge variant="completed">{role}</Badge>;
    if (role === "Treasurer") return <Badge variant="pending">{role}</Badge>;
    if (role === "Auditor") return <Badge variant="review">{role}</Badge>;
    return <span className="text-xs text-[#6b7280]">{role}</span>;
  };

  return (
    <PageShell>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-semibold text-[#111827]">Members</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Asha Mahila SHG &mdash; {members.length} registered members</p>
        </div>
        <Button><UserPlus size={13} /> Add member</Button>
      </div>
      <div className="relative mb-4 max-w-xs">
        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search members…" className="pl-8" />
      </div>
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] overflow-hidden">
        {loading ? (
          <div className="px-4 py-8 text-center text-xs text-[#9ca3af]">Loading members…</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Member</th>
                <th>Role</th>
                <th>Status</th>
                <th className="text-right">Transactions</th>
                <th className="text-right">Approvals</th>
                <th>Last activity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m: any) => (
                <tr key={m.id}>
                  <td><code className="mono text-[#9ca3af]">{m.id}</code></td>
                  <td className="font-medium">{m.name}</td>
                  <td>{roleBadge(m.role)}</td>
                  <td><Badge variant={m.status === "Active" ? "verified" : "pending"}>{m.status}</Badge></td>
                  <td className="text-right tabular-nums text-[#374151]">{m.transactions}</td>
                  <td className="text-right tabular-nums text-[#374151]">{m.approvals > 0 ? m.approvals : "—"}</td>
                  <td className="text-[#6b7280]">{m.lastActivity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </PageShell>
  );
}
