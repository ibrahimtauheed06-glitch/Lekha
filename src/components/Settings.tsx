import { PageShell, Field, Input, Select, Button, Alert, Divider } from "./ui";

export default function Settings() {
  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Settings</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Group and account configuration</p>
      </div>

      <div className="max-w-xl space-y-5">
        {/* Group settings */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
          <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Group settings</h3>
          </div>
          <div className="p-4 space-y-4">
            <Field label="Group name">
              <Input defaultValue="Asha Mahila Self-Help Group" />
            </Field>
            <Field label="Location">
              <Input defaultValue="Varanasi, Uttar Pradesh" />
            </Field>
            <Field label="Registration number">
              <Input defaultValue="SHG-UP-2019-00481" />
            </Field>
            <Field label="Required approvals for transactions">
              <Select defaultValue="2">
                <option value="1">1 approval</option>
                <option value="2">2 approvals</option>
                <option value="3">3 approvals</option>
              </Select>
            </Field>
          </div>
        </div>

        {/* Account settings */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
          <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">My account</h3>
          </div>
          <div className="p-4 space-y-4">
            <Field label="Full name">
              <Input defaultValue="Rekha Singh" />
            </Field>
            <Field label="Email">
              <Input type="email" defaultValue="rekha.singh@asha-shg.in" />
            </Field>
            <Field label="Role">
              <Input defaultValue="Auditor" disabled className="opacity-60" />
            </Field>
            <Field label="Current password">
              <Input type="password" placeholder="Enter current password" />
            </Field>
            <Field label="New password">
              <Input type="password" placeholder="Enter new password" />
            </Field>
          </div>
        </div>

        {/* Verification info */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px]">
          <div className="px-4 py-2.5 border-b border-[#e5e7eb]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Ledger integrity</h3>
          </div>
          <div className="p-4">
            <p className="text-xs text-[#6b7280] leading-relaxed mb-3">
              Each transaction is linked to the previous transaction using a cryptographic fingerprint.
              If historical data is changed, the verification process can detect the mismatch.
              This is a tamper-evident cryptographic ledger.
            </p>
            <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-3 py-2 space-y-1">
              {[
                ["Hash algorithm", "SHA-256"],
                ["Chain root", "Genesis block — May 2019"],
                ["Last verified", "22 Aug 2026, 14:38"],
                ["Total entries", "247"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-xs text-[#6b7280]">{label}</span>
                  <span className="mono text-[11px] text-[#374151]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button>Save changes</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </div>
    </PageShell>
  );
}
