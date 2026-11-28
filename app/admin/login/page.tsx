"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";
import { Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/admin/dashboard");
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#082C63] flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#082C63]">Admin Portal</h1>
          <p className="text-[#64748B] text-sm mt-1">Alexis &amp; Co · Casa Haven</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#D1E4F5] shadow-sm p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[#14243D]">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="w-full h-11 px-4 rounded-xl border border-[#D1E4F5] text-sm text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1]" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[#14243D]">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                className="w-full h-11 px-4 rounded-xl border border-[#D1E4F5] text-sm text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1]" />
            </div>
            {error && <p className="text-sm text-red-500 bg-red-50 px-4 py-2 rounded-lg">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full h-11 bg-[#082C63] rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#0878D1] transition-colors disabled:opacity-60"
              style={{ color: "#ffffff" }}>
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : "Sign In"}
            </button>
          </form>
        </div>
        <p className="text-center text-xs text-[#64748B] mt-6">
          Use your Supabase Auth credentials. Create an admin account via Supabase Dashboard → Authentication → Users.
        </p>
      </div>
    </div>
  );
}
