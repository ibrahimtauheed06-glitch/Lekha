import { useState } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { Button, Input, Field } from "./ui";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("rekha.singh@asha-shg.in");
  const [password, setPassword] = useState("••••••••");

  return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-[#3b4fd8] rounded-[8px] mb-4">
            <ShieldCheck size={22} className="text-white" strokeWidth={1.75} />
          </div>
          <h1 className="text-xl font-semibold text-[#111827] mb-1">SHG Digital Ledger</h1>
          <p className="text-sm text-[#6b7280]">Secure financial records with verifiable transaction history.</p>
        </div>

        {/* Form */}
        <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onLogin();
            }}
          >
            <div className="space-y-4">
              <Field label="Email or phone">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="member@shg.in"
                  required
                />
              </Field>
              <Field label="Password / PIN">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </Field>
              <Button type="submit" size="lg" className="w-full justify-center mt-2">
                Sign in
              </Button>
            </div>
          </form>
        </div>

        {/* Security note */}
        <div className="flex items-center gap-2 mt-4 text-[#6b7280]">
          <Lock size={12} strokeWidth={1.75} />
          <p className="text-xs">Tamper-evident cryptographic ledger. Records cannot be silently altered.</p>
        </div>

        {/* Group info */}
        <div className="mt-3 text-center">
          <p className="text-xs text-[#9ca3af]">Asha Mahila Self-Help Group &middot; Varanasi, UP</p>
        </div>
      </div>
    </div>
  );
}
