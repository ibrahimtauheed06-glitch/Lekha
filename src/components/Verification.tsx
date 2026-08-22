import { useState } from "react";
import { ShieldCheck, ShieldAlert, CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";
import { Button, HashDisplay, Alert, PageShell, Badge, Divider } from "./ui";
import type { Screen } from "../types";

interface VerificationProps {
  onNavigate: (s: Screen) => void;
}

type VerifyState = "idle" | "running" | "clean" | "tampered";

export default function Verification({ onNavigate }: VerificationProps) {
  const [verifyState, setVerifyState] = useState<VerifyState>("idle");
  const [tamperDemo, setTamperDemo] = useState(false);

  const runVerification = () => {
    setVerifyState("running");
    setTimeout(() => {
      setVerifyState(tamperDemo ? "tampered" : "clean");
    }, 900);
  };

  return (
    <PageShell>
      <div className="mb-5">
        <h1 className="text-lg font-semibold text-[#111827]">Ledger Verification</h1>
        <p className="text-xs text-[#6b7280] mt-0.5">Verify that recorded transactions have not been altered.</p>
      </div>

      {/* Explanation */}
      <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-3 mb-5">
        <p className="text-xs text-[#6b7280] leading-relaxed">
          Each transaction is linked to the previous transaction using a cryptographic fingerprint (hash).
          If any historical record is changed, the hash chain will not match and the verification process
          will detect the mismatch. This is a tamper-evident cryptographic ledger — not a blockchain.
        </p>
      </div>

      {/* Demo toggle */}
      <div className="bg-amber-50 border border-amber-200 rounded-[6px] px-4 py-3 mb-5 flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold text-amber-800">Prototype demo mode</div>
          <div className="text-xs text-amber-600 mt-0.5">
            {tamperDemo
              ? "TXN-1047 amount has been modified (₹5,000 → ₹50,000). Run verification to detect."
              : "All transactions are in their original state."}
          </div>
        </div>
        <button
          onClick={() => { setTamperDemo(!tamperDemo); setVerifyState("idle"); }}
          className="text-xs border border-amber-300 bg-white text-amber-700 px-2.5 py-1 rounded-[5px] hover:bg-amber-100 cursor-pointer font-medium"
        >
          {tamperDemo ? "Restore original" : "Simulate tampering"}
        </button>
      </div>

      {/* Verify action */}
      <div className="bg-white border border-[#e5e7eb] rounded-[6px] p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-medium text-[#111827]">Ledger integrity check</div>
            <div className="text-xs text-[#6b7280] mt-0.5">247 total transactions &mdash; Asha Mahila SHG</div>
          </div>
          <Button
            onClick={runVerification}
            disabled={verifyState === "running"}
            variant={verifyState === "idle" ? "primary" : "outline"}
          >
            {verifyState === "running" ? (
              <>
                <RotateCcw size={13} className="animate-spin" />
                Verifying…
              </>
            ) : (
              <>
                <ShieldCheck size={13} />
                Verify Ledger
              </>
            )}
          </Button>
        </div>

        {/* Result: clean */}
        {verifyState === "clean" && (
          <div className="border border-green-200 bg-green-50 rounded-[6px] p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={18} className="text-green-600" strokeWidth={1.75} />
              <span className="text-sm font-semibold text-green-800 uppercase tracking-wide">Ledger verified</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3 mb-3">
              {[
                ["Transactions checked", "247"],
                ["Valid", "247"],
                ["Integrity violations", "0"],
              ].map(([label, val]) => (
                <div key={label} className="bg-white border border-green-200 rounded-[5px] px-3 py-2">
                  <div className="text-lg font-semibold text-green-700">{val}</div>
                  <div className="text-xs text-green-600">{label}</div>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 mt-3">
              {[
                { id: "TXN-1043 – TXN-1047", result: "ok" },
                { id: "TXN-1038 – TXN-1042", result: "ok" },
                { id: "TXN-1001 – TXN-1037", result: "ok" },
              ].map((r) => (
                <div key={r.id} className="flex items-center gap-2">
                  <CheckCircle2 size={12} className="text-green-500" strokeWidth={2} />
                  <span className="mono text-[11px] text-[#6b7280]">{r.id}</span>
                  <span className="text-xs text-green-600">valid</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Result: tampered */}
        {verifyState === "tampered" && (
          <div className="border-2 border-red-300 bg-red-50 rounded-[6px] p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert size={18} className="text-red-600" strokeWidth={1.75} />
              <span className="text-sm font-semibold text-red-800 uppercase tracking-wide">Ledger integrity compromised</span>
            </div>
            <p className="text-xs text-red-700 mb-3">
              Hash verification failed. One or more records have been modified since they were last verified.
            </p>
            <div className="bg-white border border-red-200 rounded-[6px] p-3 mb-3">
              <div className="flex items-center gap-1.5 mb-2">
                <AlertTriangle size={13} className="text-red-500" strokeWidth={2} />
                <span className="text-xs font-semibold text-red-700">TXN-1047 has been modified</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <div className="text-xs text-[#6b7280]">Original amount</div>
                  <div className="text-sm font-medium text-[#111827]">₹5,000</div>
                </div>
                <div>
                  <div className="text-xs text-[#6b7280]">Current amount</div>
                  <div className="text-sm font-semibold text-red-700">₹50,000</div>
                </div>
              </div>
              <Divider className="mb-2" />
              <div className="space-y-1.5">
                <HashDisplay label="Expected hash" value="a3f8c2d1e4b9078f6a2c3d5e7f1a9b4c" />
                <HashDisplay label="Actual hash" value="f91b3a7e2d4c6810b3e5a7c9d1f2e4b8" />
              </div>
              <div className="mt-2.5 text-xs text-red-700 font-medium">
                Hash verification: Failed &mdash; Downstream records affected: 2
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => onNavigate("transaction-details")}>
                View original record
              </Button>
              <Button variant="outline" size="sm" onClick={() => onNavigate("transactions")}>
                Review affected transactions
              </Button>
              <Button variant="danger" size="sm" onClick={() => onNavigate("disputes")}>
                Open dispute
              </Button>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
