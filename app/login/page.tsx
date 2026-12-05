"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase/client";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

        if (error) {
          setMessage("تعذر إنشاء الحساب: " + error.message);
        } else if (data.session) {
          setMessage("تم إنشاء حسابك وتسجيل دخولك بنجاح.");
        } else {
          setMessage("تم إنشاء الحساب. راجعي بريدك الإلكتروني لتأكيده.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
  setMessage("خطأ تسجيل الدخول: " + error.message);
}else {
          window.location.href = "/";
        }
      }
    } catch {
      setMessage("حدث خطأ في الاتصال. حاولي مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg space-y-5">
        <h1 className="text-2xl font-extrabold text-center text-slate-900">
          وظائف السعودية
        </h1>

        <h2 className="text-center text-lg font-bold text-blue-700">
          {isSignup ? "إنشاء حساب جديد" : "تسجيل الدخول"}
        </h2>

        {isSignup && (
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="الاسم الكامل"
            className="w-full rounded-lg border p-3"
          />
        )}

        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="البريد الإلكتروني"
          className="w-full rounded-lg border p-3"
        />

        <div className="relative">
  <input
    required
    type={showPassword ? "text" : "password"}
    minLength={6}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="كلمة المرور (6 أحرف على الأقل)"
    className="w-full rounded-lg border p-3 pl-12"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
  >
    {showPassword ? "🙈" : "👁️"}
  </button>
</div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-700 p-3 font-bold text-white disabled:opacity-50"
        >
          {loading ? "يرجى الانتظار..." : isSignup ? "إنشاء حساب" : "دخول"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignup(!isSignup);
            setMessage("");
          }}
          className="w-full text-blue-700 font-medium"
        >
          {isSignup ? "لديك حساب؟ سجلي الدخول" : "ليس لديك حساب؟ أنشئي حسابًا"}
        </button>

        {message && (
          <p className="rounded-lg bg-blue-50 p-3 text-center text-sm text-blue-800">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}