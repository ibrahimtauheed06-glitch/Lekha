import { useState } from "react";
import { WifiOff, Wifi, RefreshCw, CheckCircle2, Shield } from "lucide-react";
import { PageShell, Button } from "./ui";
import { CurrencyNotes } from "./CurrencyNotes";

type Journey = "offline" | "recorded" | "syncing" | "synced";

export default function OfflineSync() {
  const [journey, setJourney] = useState<Journey>("offline");
  const [recorded, setRecorded] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const handleRecord = () => {
    setRecorded(true);
    setTimeout(() => setJourney("recorded"), 400);
  };

  const handleSync = async () => {
    setJourney("syncing");
    setSyncProgress(0);
    for (let i = 1; i <= 3; i++) {
      await new Promise((r) => setTimeout(r, 700));
      setSyncProgress(i);
    }
    await new Promise((r) => setTimeout(r, 400));
    setJourney("synced");
  };

  // ── State 1: Offline ──────────────────────────────────────────────────────
  if (journey === "offline") {
    return (
      <PageShell>
        <div className="max-w-sm mx-auto">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Offline Mode</h1>
            <p className="text-xs text-[#6b7280] mt-0.5">Transactions continue without internet</p>
          </div>

          {/* Offline banner */}
          <div className="bg-[#f9fafb] border-2 border-[#d1d5db] rounded-[6px] px-4 py-3 mb-5 flex items-center gap-3">
            <WifiOff size={18} className="text-[#6b7280] shrink-0" strokeWidth={1.75} />
            <div>
              <div className="text-sm font-semibold text-[#374151]">No internet connection</div>
              <div className="text-xs text-[#9ca3af] mt-0.5">Records will be saved on this phone and synced when connection returns</div>
            </div>
          </div>

          {/* Record a transaction offline */}
          <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Record a transaction</div>
            {!recorded ? (
              <div>
                <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] divide-y divide-[#f3f4f6] mb-3">
                  {[["Member", "Sunita Devi"], ["Type", "Contribution"], ["Amount", "₹500"], ["Date", "22 August 2026"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between px-3 py-2">
                      <span className="text-xs text-[#6b7280]">{k}</span>
                      <span className="text-xs font-semibold text-[#111827]">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="mb-3">
                  <CurrencyNotes amount={500} size="sm" />
                </div>
                <Button onClick={handleRecord}>
                  Confirm transaction
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-green-700 font-medium">
                <CheckCircle2 size={15} strokeWidth={2} />
                Saved securely on this phone
              </div>
            )}
          </div>

        </div>
      </PageShell>
    );
  }

  // ── State 2: Syncing ──────────────────────────────────────────────────────
  if (journey === "syncing") {
    return (
      <PageShell>
        <div className="max-w-sm mx-auto">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Syncing…</h1>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-[6px] px-4 py-3 mb-5 flex items-center gap-3">
            <Wifi size={18} className="text-[#3b4fd8] shrink-0" strokeWidth={1.75} />
            <div>
              <div className="text-sm font-semibold text-blue-700">Connection restored</div>
              <div className="text-xs text-blue-600 mt-0.5">Uploading local records…</div>
            </div>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Upload progress</div>
            <div className="space-y-2.5">
              {[1, 2, 3].map((i) => {
                const done = syncProgress >= i;
                const active = syncProgress === i - 1;
                return (
                  <div key={i} className="flex items-center gap-3">
                    {done
                      ? <CheckCircle2 size={14} className="text-green-600 shrink-0" strokeWidth={2} />
                      : <div className={`w-3.5 h-3.5 rounded-full border-2 shrink-0 ${active ? "border-[#3b4fd8] border-t-transparent animate-spin" : "border-[#d1d5db]"}`} />
                    }
                    <span className={`text-sm ${done ? "text-[#374151]" : "text-[#9ca3af]"}`}>
                      Record {i} / 3 {done ? "uploaded" : active ? "uploading…" : "waiting"}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 w-full bg-[#f3f4f6] rounded-full h-1.5">
              <div
                className="bg-[#3b4fd8] h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${(syncProgress / 3) * 100}%` }}
              />
            </div>
            <div className="text-[10px] text-[#9ca3af] mt-1 tabular-nums">{syncProgress} / 3 records</div>
          </div>
        </div>
      </PageShell>
    );
  }

  // ── State 3: Synced ───────────────────────────────────────────────────────
  if (journey === "synced") {
    return (
      <PageShell>
        <div className="max-w-sm mx-auto">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Sync Complete</h1>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-[6px] px-4 py-3 mb-5 flex items-center gap-3">
            <Wifi size={18} className="text-green-600 shrink-0" strokeWidth={1.75} />
            <div>
              <div className="text-sm font-semibold text-green-700">All records synced</div>
              <div className="text-xs text-green-600 mt-0.5">Last synchronized: 22 Aug · 18:42</div>
            </div>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-3">Sync summary</div>
            <div className="space-y-2">
              {[
                { label: "Records uploaded", value: "3", color: "text-[#111827]" },
                { label: "Records verified", value: "3", color: "text-green-700" },
                { label: "Conflicts", value: "0", color: "text-[#111827]" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between py-1.5 border-b border-[#f3f4f6] last:border-0">
                  <span className="text-xs text-[#6b7280]">{label}</span>
                  <span className={`text-sm font-semibold tabular-nums ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-5">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={14} className="text-green-600" strokeWidth={1.75} />
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">Ledger Verified</span>
            </div>
            <div className="space-y-1.5">
              {[
                "3 new records added to ledger",
                "Chain integrity confirmed",
                "All records timestamped",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 text-xs text-[#374151]">
                  <CheckCircle2 size={11} className="text-green-600 shrink-0" strokeWidth={2} />
                  {t}
                </div>
              ))}
            </div>
          </div>

          <Button variant="outline" onClick={() => { setJourney("offline"); setRecorded(false); setSyncProgress(0); }}>
            Reset demo
          </Button>
        </div>
      </PageShell>
    );
  }

  // ── "recorded" state — still in offline view with pending badge ───────────
  return (
    <PageShell>
      <div className="max-w-sm mx-auto">
        <div className="mb-5">
          <h1 className="text-lg font-semibold text-[#111827]">Offline Mode</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Transactions continue without internet</p>
        </div>

        <div className="bg-[#f9fafb] border-2 border-[#d1d5db] rounded-[6px] px-4 py-3 mb-4 flex items-center gap-3">
          <WifiOff size={18} className="text-[#6b7280] shrink-0" strokeWidth={1.75} />
          <div>
            <div className="text-sm font-semibold text-[#374151]">No internet connection</div>
            <div className="text-xs text-[#9ca3af] mt-0.5">Records saved on this phone</div>
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-4 mb-4">
          <div className="flex items-center gap-2 mb-1 text-sm text-green-700 font-medium">
            <CheckCircle2 size={14} strokeWidth={2} /> Saved securely on this phone
          </div>
          <div className="text-xs text-[#6b7280]">₹500 contribution — Sunita Devi</div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-[6px] px-4 py-3 mb-5 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
          <div className="text-xs text-amber-700 font-medium">3 records waiting to sync</div>
        </div>

        <Button onClick={handleSync}>
          <RefreshCw size={13} />
          Simulate connection restored
        </Button>
      </div>
    </PageShell>
  );
}
