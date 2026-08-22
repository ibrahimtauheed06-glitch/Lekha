import { useState } from "react";
import { CreditCard, CheckCircle2, Wifi, XCircle, AlertTriangle } from "lucide-react";
import { PageShell, Button } from "./ui";
import { useData } from "../DataContext";

type NfcState = "ready" | "reading" | "updated" | "invalid-card" | "invalid-signature" | "unsupported" | "read-failed";

const NFC_ERROR_SCENARIOS: { state: NfcState; label: string; icon: string; message: string; sub: string }[] = [
  { state: "invalid-card",      label: "Invalid Card",       icon: "✕", message: "INVALID CARD",       sub: "This card is not a registered Maa Durga SHG passbook." },
  { state: "invalid-signature", label: "Invalid Signature",  icon: "✕", message: "INVALID SIGNATURE",   sub: "Card data does not match the stored integrity signature." },
  { state: "unsupported",       label: "Unsupported Version",icon: "!",  message: "UNSUPPORTED VERSION", sub: "This card uses an older format. Please contact your treasurer." },
  { state: "read-failed",       label: "Read Failed",        icon: "!",  message: "READ FAILED",         sub: "Could not read the card. Try again, holding the card steady." },
];

export default function NfcPassbook() {
  const { stats } = useData();
  const [nfcState, setNfcState] = useState<NfcState>("ready");

  const handleTap = async () => {
    setNfcState("reading");
    await new Promise((r) => setTimeout(r, 1400));
    setNfcState("updated");
  };

  const balance = stats?.balance ?? 87700;

  return (
    <PageShell>
      <div className="max-w-sm">
        <div className="mb-5">
          <h1 className="text-lg font-semibold text-[#111827]">Member Passbook</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Sunita Devi &mdash; Maa Durga SHG</p>
        </div>

        {nfcState === "ready" && (
          <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-6 text-center mb-4">
            <div className="w-16 h-16 bg-[#f3f4f6] rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard size={28} className="text-[#3b4fd8]" strokeWidth={1.25} />
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-[#9ca3af] mb-1">NFC Ready</div>
            <div className="text-sm font-medium text-[#374151] mb-1">Tap NFC card to phone</div>
            <p className="text-xs text-[#9ca3af] mb-5">Hold your passbook card near the back of this phone to update it.</p>
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#3b4fd8] mb-5">
              <Wifi size={13} strokeWidth={1.75} />
              <span>NFC antenna active</span>
            </div>
            <Button onClick={handleTap}>Simulate tap</Button>
            <div className="mt-5 pt-4 border-t border-[#f3f4f6]">
              <div className="text-[10px] text-[#9ca3af] uppercase tracking-wider mb-2">Demo error states</div>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {NFC_ERROR_SCENARIOS.map((s) => (
                  <button
                    key={s.state}
                    onClick={() => setNfcState(s.state)}
                    className="text-[10px] text-[#6b7280] border border-[#e5e7eb] rounded px-2 py-1 hover:bg-[#f9fafb] cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {nfcState === "reading" && (
          <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-6 text-center mb-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Wifi size={28} className="text-[#3b4fd8]" strokeWidth={1.25} />
            </div>
            <div className="text-sm font-medium text-[#374151] animate-pulse">Reading card…</div>
            <p className="text-xs text-[#9ca3af] mt-1">Keep card steady</p>
          </div>
        )}

        {/* NFC error states */}
        {(["invalid-card","invalid-signature","unsupported","read-failed"] as NfcState[]).includes(nfcState) && (() => {
          const scenario = NFC_ERROR_SCENARIOS.find(s => s.state === nfcState)!;
          const isCritical = nfcState === "invalid-card" || nfcState === "invalid-signature";
          return (
            <div className={`border-2 rounded-[8px] p-5 mb-4 ${isCritical ? "border-red-300 bg-red-50" : "border-amber-300 bg-amber-50"}`}>
              <div className="flex items-center gap-2 mb-3">
                {isCritical
                  ? <XCircle size={18} className="text-red-600 shrink-0" strokeWidth={1.75} />
                  : <AlertTriangle size={18} className="text-amber-600 shrink-0" strokeWidth={1.75} />
                }
                <span className={`text-sm font-bold uppercase tracking-wide ${isCritical ? "text-red-800" : "text-amber-800"}`}>
                  {scenario.message}
                </span>
              </div>
              <p className={`text-xs mb-4 ${isCritical ? "text-red-700" : "text-amber-700"}`}>{scenario.sub}</p>
              <Button variant="outline" size="sm" onClick={() => setNfcState("ready")}>Try again</Button>
            </div>
          );
        })()}

        {nfcState === "updated" && (
          <div>
            <div className="bg-green-50 border border-green-200 rounded-[8px] px-4 py-3 mb-4 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-600" strokeWidth={2} />
              <span className="text-sm font-semibold text-green-800">✓ Passbook Updated</span>
            </div>

            {/* Passbook card — practical ID-card style */}
            <div className="bg-[#1a2744] rounded-[10px] p-4 mb-4 text-white shadow-md">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-[9px] font-semibold uppercase tracking-widest text-white/50 mb-0.5">Maa Durga SHG</div>
                  <div className="text-base font-bold">Sunita Devi</div>
                  <div className="text-[10px] text-white/50 mt-0.5">Member ID: M-02</div>
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-[4px] flex items-center justify-center">
                  <CreditCard size={16} className="text-white/60" strokeWidth={1.5} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-white/10 rounded-[6px] px-3 py-2">
                  <div className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Savings</div>
                  <div className="text-base font-bold tabular-nums">₹12,500</div>
                </div>
                <div className="bg-white/10 rounded-[6px] px-3 py-2">
                  <div className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Loan balance</div>
                  <div className="text-base font-bold tabular-nums">₹6,000</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 rounded-[6px] px-3 py-2">
                  <div className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Next installment</div>
                  <div className="text-sm font-semibold tabular-nums">₹1,000</div>
                </div>
                <div className="bg-white/10 rounded-[6px] px-3 py-2">
                  <div className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Last transaction</div>
                  <div className="text-sm font-semibold">₹500 contribution</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                <div className="text-[9px] text-white/40">Updated: 22 Aug 2026 · 14:35</div>
                <div className="flex items-center gap-1 text-[9px] text-green-400">
                  <CheckCircle2 size={10} strokeWidth={2} /> Verified
                </div>
              </div>
            </div>

            <button
              onClick={() => setNfcState("ready")}
              className="text-xs text-[#3b4fd8] hover:underline cursor-pointer"
            >
              Update another card
            </button>
          </div>
        )}
      </div>
    </PageShell>
  );
}
