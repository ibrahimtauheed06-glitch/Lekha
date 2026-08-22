import { useState } from "react";
import { Printer, CheckCircle2 } from "lucide-react";
import { PageShell, Button } from "./ui";

interface ThermalReceiptProps {
  member?: string;
  type?: string;
  amount?: number;
  txId?: string;
  balance?: number;
  date?: string;
  time?: string;
}

export default function ThermalReceipt({
  member = "Sunita Devi",
  type = "CONTRIBUTION",
  amount = 500,
  txId = "#1047",
  balance = 12500,
  date = "22 AUG 2026",
  time = "14:32",
}: ThermalReceiptProps) {
  const [printed, setPrinted] = useState(false);

  const handlePrint = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setPrinted(true);
    setTimeout(() => setPrinted(false), 3000);
  };

  const denom = amount >= 500 ? 500 : amount >= 200 ? 200 : amount >= 100 ? 100 : amount >= 50 ? 50 : amount >= 20 ? 20 : 10;
  const count = Math.floor(amount / denom);

  return (
    <PageShell>
      <div className="max-w-sm">
        <div className="mb-5">
          <h1 className="text-lg font-semibold text-[#111827]">Transaction Receipt</h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Preview before printing</p>
        </div>

        {/* Receipt */}
        <div className="bg-white border border-[#e5e7eb] rounded-[6px] overflow-hidden mb-4">
          {/* Printer indicator */}
          <div className="bg-[#f3f4f6] px-4 py-2 border-b border-[#e5e7eb] flex items-center gap-2">
            <Printer size={13} className="text-[#9ca3af]" />
            <span className="text-[10px] text-[#9ca3af] font-medium uppercase tracking-wider">Thermal receipt preview</span>
          </div>

          {/* Receipt body — monospace style */}
          <div className="px-6 py-5 font-mono text-[13px] text-[#111827] leading-relaxed">
            <div className="text-center mb-3">
              <div className="text-[15px] font-bold tracking-wider">MAA DURGA SHG</div>
              <div className="text-[11px] text-[#6b7280]">{date}</div>
            </div>

            <div className="border-t border-dashed border-[#d1d5db] my-3" />

            <div className="text-center mb-3">
              <div className="text-base font-bold">{member}</div>
            </div>

            <div className="text-center mb-3">
              <div className="text-[11px] uppercase tracking-widest text-[#6b7280]">{type}</div>
              <div className="text-2xl font-bold tabular-nums mt-0.5">₹{amount.toLocaleString("en-IN")}</div>
            </div>

            <div className="text-[11px] text-[#6b7280] mb-1 text-center">
              ₹{denom} × {count} {count === 1 ? "note" : "notes"}
            </div>

            <div className="border-t border-dashed border-[#d1d5db] my-3" />

            <div className="text-[11px] space-y-1">
              <div className="flex justify-between">
                <span className="text-[#6b7280]">Balance:</span>
                <span className="font-bold">₹{balance.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6b7280]">Transaction:</span>
                <span>{txId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6b7280]">Recorded:</span>
                <span>{time}</span>
              </div>
            </div>

            <div className="border-t border-dashed border-[#d1d5db] my-3" />

            {/* QR placeholder */}
            <div className="flex justify-center mb-2">
              <div className="w-16 h-16 bg-[#f3f4f6] border border-[#e5e7eb] rounded-[4px] flex items-center justify-center">
                <div className="grid grid-cols-3 gap-0.5 w-10 h-10">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-[1px] ${[0, 2, 4, 6, 8].includes(i) ? "bg-[#111827]" : "bg-[#f3f4f6]"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-[10px] text-center text-[#9ca3af]">Scan to verify transaction</div>

            <div className="border-t border-dashed border-[#d1d5db] mt-3" />
          </div>
        </div>

        {printed ? (
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-[6px] px-4 py-2.5 mb-3">
            <CheckCircle2 size={14} strokeWidth={2} />
            Receipt sent to printer
          </div>
        ) : null}

        <Button onClick={handlePrint} disabled={printed}>
          <Printer size={13} />
          {printed ? "Printing…" : "Print receipt"}
        </Button>
      </div>
    </PageShell>
  );
}
