import { useState } from "react";
import { Mic, MicOff, PlusCircle, HandCoins, RefreshCw, ShoppingBag, ChevronLeft, CheckCircle2, AlertTriangle, Volume2, RotateCcw } from "lucide-react";
import { CurrencyNotes } from "./CurrencyNotes";
import { useData } from "../DataContext";
import type { Screen } from "../types";

interface VoiceEntryProps {
  onNavigate: (s: Screen) => void;
}

type Step = 1 | 2 | 3 | "member-confirm" | "done";
type TxType = "Contribution" | "Loan" | "Repayment" | "Expense";
type InputMode = "voice" | "manual";
type VoicePhase = "idle" | "listening" | "parsed";

const typeConfig: Record<TxType, { icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; color: string; bg: string }> = {
  Contribution: { icon: PlusCircle, color: "text-[#3b4fd8]", bg: "bg-blue-50 border-blue-100" },
  Loan: { icon: HandCoins, color: "text-amber-600", bg: "bg-amber-50 border-amber-100" },
  Repayment: { icon: RefreshCw, color: "text-green-600", bg: "bg-green-50 border-green-100" },
  Expense: { icon: ShoppingBag, color: "text-[#6b7280]", bg: "bg-[#f9fafb] border-[#e5e7eb]" },
};

export default function VoiceEntry({ onNavigate }: VoiceEntryProps) {
  const { createTransaction } = useData();
  const [step, setStep] = useState<Step>(1);
  const [selectedType, setSelectedType] = useState<TxType>("Contribution");
  const [inputMode, setInputMode] = useState<InputMode>("voice");
  const [voicePhase, setVoicePhase] = useState<VoicePhase>("idle");
  const [manualMember, setManualMember] = useState("");
  const [manualAmount, setManualAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [language, setLanguage] = useState("हिन्दी");
  const [announcing, setAnnouncing] = useState(false);

  const LANGUAGES = ["हिन्दी", "বাংলা", "मराठी", "ଓଡ଼ିଆ", "తెలుగు", "ಕನ್ನಡ", "मैथिली", "भोजपुरी"];

  const startListening = () => {
    setVoicePhase("listening");
    setTimeout(() => setVoicePhase("parsed"), 1800);
  };

  const resolvedAmount = inputMode === "voice" ? 500 : Number(manualAmount || 500);
  const resolvedMember = inputMode === "voice" ? "Sunita Devi" : manualMember || "Sunita Devi";

  const announcementText = `${resolvedMember} deposited ${resolvedAmount === 500 ? "five hundred" : resolvedAmount.toLocaleString("en-IN")} rupees.`;

  const playAnnouncement = () => {
    setAnnouncing(true);
    setTimeout(() => setAnnouncing(false), 2000);
  };

  // Member confirmation step
  if (step === "member-confirm") {
    return (
      <div className="min-h-screen bg-[#f9fafb] flex flex-col max-w-md mx-auto px-4 pt-8">
        <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-5">
          <h2 className="text-base font-semibold text-[#111827] mb-1 uppercase tracking-wide">Did you make this payment?</h2>
          <p className="text-xs text-[#9ca3af] mb-4">Please confirm before this transaction is recorded.</p>
          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] divide-y divide-[#f3f4f6] mb-4">
            {[["Type", selectedType], ["Member", resolvedMember], ["Amount", `₹${resolvedAmount.toLocaleString("en-IN")}`], ["Date", "22 August 2026"]].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between px-3 py-2.5">
                <span className="text-xs text-[#6b7280]">{k}</span>
                <span className="text-sm font-semibold text-[#111827]">{v}</span>
              </div>
            ))}
          </div>
          <div className="mb-4">
            <CurrencyNotes amount={resolvedAmount} size="md" />
          </div>
          <div className="flex gap-3">
            <button
              disabled={submitting}
              onClick={async () => {
                setSubmitting(true);
                try {
                  await createTransaction({
                    date: "22 August 2026",
                    member: resolvedMember,
                    type: selectedType,
                    description: `${selectedType} — ${resolvedMember}`,
                    amount: resolvedAmount,
                    status: "Pending",
                    verification: "Pending",
                    approvalCount: 0,
                    requiredApprovals: 2,
                  });
                } catch (_) {
                  // continue to done state even if network fails
                }
                setSubmitting(false);
                setStep("done");
              }}
              className="flex-1 bg-[#3b4fd8] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#3244c0] cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Recording…" : "Confirm"}
            </button>
            <button
              onClick={() => onNavigate("disputes")}
              className="flex-1 border-2 border-red-200 text-red-600 rounded-[8px] py-3 text-sm font-medium hover:bg-red-50 cursor-pointer flex items-center justify-center gap-1"
            >
              <AlertTriangle size={13} strokeWidth={2} />
              Report a Problem
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="min-h-screen bg-[#f9fafb] flex flex-col items-center justify-center px-6 max-w-md mx-auto">
        <CheckCircle2 size={52} className="text-green-600 mb-4" strokeWidth={1.25} />
        <h2 className="text-lg font-semibold text-[#111827] mb-1">Transaction recorded</h2>
        <p className="text-sm text-[#6b7280] text-center mb-1">Recorded and added to the ledger.</p>
        <div className="flex flex-col gap-1.5 mb-5 text-left w-full max-w-xs">
          {["Added to ledger", "Timestamped", "Ready for verification"].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <CheckCircle2 size={13} className="text-green-600 shrink-0" strokeWidth={2} />
              <span className="text-sm text-[#374151]">{t}</span>
            </div>
          ))}
        </div>
        <div className="mb-5">
          <CurrencyNotes amount={resolvedAmount} size="md" />
        </div>

        {/* Audio announcement */}
        <div className="w-full max-w-xs bg-white border border-[#e5e7eb] rounded-[8px] p-4 mb-5 text-left">
          <div className="flex items-center gap-2 mb-2">
            <Volume2 size={14} className={`text-[#3b4fd8] ${announcing ? "animate-pulse" : ""}`} strokeWidth={1.75} />
            <span className="text-xs font-semibold text-[#374151] uppercase tracking-wide">Audio announcement</span>
          </div>
          <p className="text-sm text-[#111827] italic mb-3">"{announcementText}"</p>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#9ca3af]">{announcing ? "Playing aloud…" : "Audible to the group"}</span>
            <button
              onClick={playAnnouncement}
              className="flex items-center gap-1 text-xs text-[#3b4fd8] hover:underline cursor-pointer"
            >
              <RotateCcw size={11} />
              Replay
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => { setStep(1); setVoicePhase("idle"); }} className="border border-[#d1d5db] rounded-[6px] px-4 py-2 text-sm text-[#374151] hover:bg-[#f9fafb] cursor-pointer">
            Record another
          </button>
          <button onClick={() => onNavigate("member-home")} className="bg-[#3b4fd8] text-white rounded-[6px] px-4 py-2 text-sm font-medium hover:bg-[#3244c0] cursor-pointer">
            Go home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-[#e5e7eb] px-4 py-3 flex items-center gap-3">
        <button onClick={() => step === 1 ? onNavigate("member-home") : setStep((s) => (s as number) - 1 as Step)} className="text-[#6b7280] hover:text-[#111827] cursor-pointer">
          <ChevronLeft size={20} />
        </button>
        <div className="flex-1">
          <div className="text-sm font-semibold text-[#111827]">Record transaction</div>
          <div className="text-xs text-[#9ca3af]">Step {step} of 3</div>
        </div>
        {/* Step indicator */}
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 w-5 rounded-full ${s <= step ? "bg-[#3b4fd8]" : "bg-[#e5e7eb]"}`} />
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 pt-5">

        {/* Step 1 — What are you recording? */}
        {step === 1 && (
          <div>
            <h2 className="text-base font-semibold text-[#111827] mb-1">What are you recording?</h2>
            <p className="text-xs text-[#9ca3af] mb-5">Choose one</p>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(typeConfig) as TxType[]).map((type) => {
                const { icon: Icon, color, bg } = typeConfig[type];
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`border-2 rounded-[10px] px-3 py-5 flex flex-col items-center gap-2.5 cursor-pointer transition-all ${
                      active ? "border-[#3b4fd8] bg-blue-50" : `${bg} border-transparent`
                    }`}
                  >
                    <Icon size={30} strokeWidth={1.25} className={active ? "text-[#3b4fd8]" : color} />
                    <span className="text-sm font-medium text-[#374151]">{type}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full mt-5 bg-[#3b4fd8] text-white rounded-[8px] py-3 text-sm font-medium hover:bg-[#3244c0] cursor-pointer"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2 — Voice or manual entry */}
        {step === 2 && (
          <div>
            <div className="flex items-center gap-2 mb-1">
              {(() => { const { icon: Icon, color } = typeConfig[selectedType]; return <Icon size={16} strokeWidth={1.75} className={color} />; })()}
              <h2 className="text-base font-semibold text-[#111827]">{selectedType}</h2>
            </div>
            <p className="text-xs text-[#9ca3af] mb-5">Enter the details</p>

            {/* Language selector */}
            <div className="mb-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Language</div>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 rounded-[4px] text-xs cursor-pointer transition-colors border ${
                      language === lang
                        ? "bg-[#3b4fd8] text-white border-[#3b4fd8]"
                        : "border-[#d1d5db] text-[#374151] hover:border-[#3b4fd8] hover:text-[#3b4fd8]"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode toggle */}
            <div className="flex bg-[#f3f4f6] rounded-[6px] p-0.5 mb-4">
              {(["voice", "manual"] as InputMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setInputMode(mode)}
                  className={`flex-1 py-1.5 rounded-[5px] text-xs font-medium cursor-pointer transition-colors ${
                    inputMode === mode ? "bg-white shadow-sm text-[#111827]" : "text-[#6b7280] hover:text-[#374151]"
                  }`}
                >
                  {mode === "voice" ? "By voice" : "By text"}
                </button>
              ))}
            </div>

            {inputMode === "voice" && (
              <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-4">
                {voicePhase === "idle" && (
                  <div className="text-center">
                    <p className="text-xs text-[#6b7280] mb-4">Say the member name and amount clearly.</p>
                    <button
                      onClick={startListening}
                      className="w-16 h-16 rounded-full bg-[#3b4fd8] flex items-center justify-center text-white mx-auto hover:bg-[#3244c0] cursor-pointer transition-colors"
                    >
                      <Mic size={24} strokeWidth={1.5} />
                    </button>
                    <p className="text-[11px] text-[#9ca3af] mt-3">Tap to speak</p>
                  </div>
                )}
                {voicePhase === "listening" && (
                  <div className="text-center">
                    <div className="text-xs text-[#3b4fd8] font-medium mb-3 animate-pulse">Listening…</div>
                    <div className="flex justify-center gap-0.5 mb-3">
                      {[...Array(18)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-[#3b4fd8] rounded-full animate-pulse"
                          style={{ height: `${10 + (i % 5) * 6}px`, animationDelay: `${i * 60}ms` }}
                        />
                      ))}
                    </div>
                    <button onClick={() => setVoicePhase("idle")} className="text-xs text-red-600 hover:underline cursor-pointer flex items-center gap-1 mx-auto">
                      <MicOff size={12} /> Cancel
                    </button>
                  </div>
                )}
                {voicePhase === "parsed" && (
                  <div>
                    <div className="text-xs text-[#9ca3af] italic mb-3">"Sunita paid five hundred rupees."</div>
                    <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] divide-y divide-[#f3f4f6] mb-3">
                      {[["Member", "Sunita Devi"], ["Amount", "₹500"], ["Type", selectedType]].map(([k, v]) => (
                        <div key={k} className="flex justify-between px-3 py-2">
                          <span className="text-xs text-[#6b7280]">{k}</span>
                          <span className="text-xs font-medium text-[#111827]">{v}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setStep(3)}
                      className="w-full bg-[#3b4fd8] text-white rounded-[6px] py-2.5 text-sm font-medium hover:bg-[#3244c0] cursor-pointer"
                    >
                      Continue to confirm
                    </button>
                  </div>
                )}
              </div>
            )}

            {inputMode === "manual" && (
              <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-4 space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#374151] block mb-1">Member</label>
                  <select
                    value={manualMember}
                    onChange={(e) => setManualMember(e.target.value)}
                    className="w-full border border-[#d1d5db] rounded-[6px] px-3 py-2.5 text-sm text-[#111827] bg-white focus:outline-none focus:border-[#3b4fd8]"
                  >
                    <option value="">Select member</option>
                    {["Kamla Verma", "Sunita Devi", "Anita Sharma", "Rekha Singh", "Meera Patel", "Priya Kumari", "Savita Yadav"].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#374151] block mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    value={manualAmount}
                    onChange={(e) => setManualAmount(e.target.value)}
                    placeholder="0"
                    className="w-full border border-[#d1d5db] rounded-[6px] px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#3b4fd8]"
                  />
                </div>
                <button
                  onClick={() => setStep(3)}
                  disabled={!manualMember || !manualAmount}
                  className="w-full bg-[#3b4fd8] text-white rounded-[6px] py-2.5 text-sm font-medium hover:bg-[#3244c0] cursor-pointer disabled:opacity-50"
                >
                  Continue to confirm
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 3 — Confirmation */}
        {step === 3 && (
          <div>
            <h2 className="text-base font-semibold text-[#111827] mb-1">Confirm transaction</h2>
            <p className="text-xs text-[#9ca3af] mb-4">Review before recording</p>

            <div className="bg-white border border-[#e5e7eb] rounded-[8px] divide-y divide-[#f3f4f6] mb-4">
              {[
                ["Type", selectedType],
                ["Member", resolvedMember],
                ["Amount", `₹${resolvedAmount.toLocaleString("en-IN")}`],
                ["Date", "22 August 2026"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-[#6b7280]">{k}</span>
                  <span className="text-sm font-semibold text-[#111827]">{v}</span>
                </div>
              ))}
            </div>

            {/* Currency notes preview */}
            <div className="bg-white border border-[#e5e7eb] rounded-[8px] px-4 py-3 mb-4">
              <div className="text-xs text-[#6b7280] mb-2">Payment in notes</div>
              <CurrencyNotes amount={resolvedAmount} size="md" />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 border border-[#d1d5db] rounded-[8px] py-3 text-sm text-[#374151] hover:bg-[#f9fafb] cursor-pointer">
                Edit
              </button>
              <button onClick={() => setStep("member-confirm")} className="flex-1 bg-[#3b4fd8] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#3244c0] cursor-pointer">
                Confirm Transaction
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
