import { useState } from "react";
import { Camera, CheckCircle2, Trash2, Edit3, X } from "lucide-react";
import { PageShell, Button } from "./ui";

type ImportStep = "photo" | "scanning" | "review" | "imported";

interface ExtractedRecord {
  id: number;
  date: string;
  member: string;
  amount: string;
  type: string;
  confirmed: boolean;
  editing: boolean;
}

const INITIAL_RECORDS: ExtractedRecord[] = [
  { id: 1, date: "22 Aug", member: "Sunita Devi", amount: "500", type: "Contribution", confirmed: true, editing: false },
  { id: 2, date: "21 Aug", member: "Anita Sharma", amount: "1000", type: "Repayment", confirmed: true, editing: false },
  { id: 3, date: "20 Aug", member: "Rekha Singh", amount: "500", type: "Contribution", confirmed: true, editing: false },
];

export default function PaperImport() {
  const [step, setStep] = useState<ImportStep>("photo");
  const [records, setRecords] = useState<ExtractedRecord[]>(INITIAL_RECORDS);

  const startScan = async () => {
    setStep("scanning");
    await new Promise((r) => setTimeout(r, 2000));
    setStep("review");
  };

  const toggleConfirmed = (id: number) => {
    setRecords((prev) => prev.map((r) => r.id === id ? { ...r, confirmed: !r.confirmed } : r));
  };

  const removeRecord = (id: number) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const toggleEditing = (id: number) => {
    setRecords((prev) => prev.map((r) => r.id === id ? { ...r, editing: !r.editing } : r));
  };

  const updateField = (id: number, field: keyof ExtractedRecord, value: string) => {
    setRecords((prev) => prev.map((r) => r.id === id ? { ...r, [field]: value } : r));
  };

  const confirmedCount = records.filter((r) => r.confirmed).length;

  if (step === "photo") {
    return (
      <PageShell>
        <div className="max-w-lg">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Import Paper Register</h1>
            <p className="text-xs text-[#6b7280] mt-0.5">Migrate handwritten records into the digital ledger</p>
          </div>

          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-[6px] px-4 py-3 mb-5 text-xs text-[#6b7280] leading-relaxed">
            Take a photo of your existing handwritten register. Records will be extracted for your review before import.
            Nothing is added to the ledger until you confirm each entry.
          </div>

          {/* Register preview placeholder */}
          <div className="bg-white border-2 border-dashed border-[#d1d5db] rounded-[6px] mb-5 overflow-hidden">
            <div className="px-4 py-3 border-b border-[#e5e7eb] bg-[#fafafa]">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">Register preview</span>
            </div>
            {/* Simulated handwritten register lines */}
            <div className="px-5 py-4 font-mono text-[12px] text-[#374151] space-y-2 leading-relaxed">
              <div className="flex justify-between border-b border-[#f3f4f6] pb-1 text-[10px] text-[#9ca3af] uppercase tracking-wider">
                <span>Date</span><span>Name</span><span>Amount</span><span>Type</span>
              </div>
              {[
                ["22/08", "Sunita Devi", "500", "Contrib."],
                ["21/08", "Anita Sharma", "1000", "Repay."],
                ["20/08", "Rekha Singh", "500", "Contrib."],
              ].map(([date, name, amt, type], i) => (
                <div key={i} className="flex justify-between gap-4" style={{ fontFamily: "serif", letterSpacing: "0.02em" }}>
                  <span className="text-[#374151] w-12">{date}</span>
                  <span className="text-[#111827] flex-1">{name}</span>
                  <span className="text-[#111827] w-12 text-right">₹{amt}</span>
                  <span className="text-[#6b7280] w-16">{type}</span>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={startScan}>
            <Camera size={14} />
            Scan register
          </Button>
        </div>
      </PageShell>
    );
  }

  if (step === "scanning") {
    return (
      <PageShell>
        <div className="max-w-lg flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-14 h-14 border-2 border-[#3b4fd8] border-t-transparent rounded-full animate-spin mb-5" />
          <div className="text-sm font-semibold text-[#374151] mb-1">Scanning register…</div>
          <p className="text-xs text-[#9ca3af] text-center max-w-xs">
            Extracting records from handwriting. This may take a moment.
          </p>
        </div>
      </PageShell>
    );
  }

  if (step === "imported") {
    return (
      <PageShell>
        <div className="max-w-lg">
          <div className="mb-5">
            <h1 className="text-lg font-semibold text-[#111827]">Import Complete</h1>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-[6px] p-5 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={18} className="text-green-600" strokeWidth={1.5} />
              <span className="text-sm font-semibold text-green-800">{confirmedCount} records imported</span>
            </div>
            <div className="space-y-2">
              {[
                `${confirmedCount} record${confirmedCount !== 1 ? "s" : ""} added to ledger`,
                "Timestamps recorded",
                "Ready for verification",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 text-xs text-green-700">
                  <CheckCircle2 size={11} strokeWidth={2} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <Button onClick={() => { setStep("photo"); setRecords(INITIAL_RECORDS); }}>
            Import another register
          </Button>
        </div>
      </PageShell>
    );
  }

  // Review step
  return (
    <PageShell>
      <div className="max-w-lg">
        <div className="mb-4">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#6b7280] mb-0.5">Step 3 of 4</div>
          <h1 className="text-lg font-semibold text-[#111827]">Review Before Import</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">{records.length} records extracted — confirm each before adding to ledger</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-[6px] px-4 py-3 mb-4 text-xs text-amber-700">
          Nothing is added to the ledger until you confirm each entry. Edit or remove records that look wrong.
        </div>

        <div className="space-y-2 mb-5">
          {records.map((record) => (
            <div key={record.id} className={`bg-white border rounded-[6px] overflow-hidden ${record.confirmed ? "border-[#e5e7eb]" : "border-red-200 bg-red-50 opacity-60"}`}>
              {record.editing ? (
                <div className="p-3 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    {(["date", "member", "amount", "type"] as const).map((field) => (
                      <div key={field}>
                        <label className="text-[10px] uppercase tracking-wider text-[#6b7280] block mb-0.5 capitalize">{field}</label>
                        <input
                          value={String(record[field])}
                          onChange={(e) => updateField(record.id, field, e.target.value)}
                          className="w-full border border-[#d1d5db] rounded-[4px] px-2 py-1.5 text-xs focus:outline-none focus:border-[#3b4fd8]"
                        />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => toggleEditing(record.id)} className="text-xs text-[#3b4fd8] hover:underline cursor-pointer">
                    Done editing
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs text-[#9ca3af]">{record.date}</span>
                      <span className="text-sm font-medium text-[#111827]">{record.member}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold tabular-nums">₹{Number(record.amount).toLocaleString("en-IN")}</span>
                      <span className="text-xs text-[#6b7280]">{record.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button onClick={() => toggleEditing(record.id)} className="p-1.5 text-[#6b7280] hover:text-[#374151] cursor-pointer" title="Edit">
                      <Edit3 size={13} />
                    </button>
                    <button onClick={() => removeRecord(record.id)} className="p-1.5 text-[#9ca3af] hover:text-red-600 cursor-pointer" title="Remove">
                      <Trash2 size={13} />
                    </button>
                    <button
                      onClick={() => toggleConfirmed(record.id)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-xs font-medium cursor-pointer transition-colors ${
                        record.confirmed
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-[#f3f4f6] text-[#9ca3af] hover:bg-[#e5e7eb]"
                      }`}
                    >
                      {record.confirmed ? <><CheckCircle2 size={11} strokeWidth={2} /> Confirmed</> : <><X size={11} /> Skipped</>}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {records.length === 0 && (
            <div className="bg-white border border-[#e5e7eb] rounded-[6px] px-4 py-6 text-center text-xs text-[#9ca3af]">
              All records removed. Nothing will be imported.
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-[#6b7280]">{confirmedCount} of {records.length} records will be imported</span>
          <Button onClick={() => setStep("imported")} disabled={confirmedCount === 0}>
            Confirm import
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
