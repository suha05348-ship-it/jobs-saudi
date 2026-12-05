"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase/client";

export default function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [experience, setExperience] = useState("0");
  const [type, setType] = useState("دوام كامل");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  async function addJob(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("جارٍ التحقق من الصلاحيات...");

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("يجب تسجيل الدخول أولًا.");
      return;
    }

    setMessage(
      "لم نفعّل الحفظ بعد. نحتاج أولًا إلى حماية صلاحيات لوحة الإدارة."
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-2 text-2xl font-extrabold text-slate-900">
          لوحة إدارة الوظائف
        </h1>

        <p className="mb-8 text-slate-500">
          إضافة وظيفة جديدة إلى منصة وظائف السعودية
        </p>

        <form onSubmit={addJob} className="grid gap-5 md:grid-cols-2">
          <input required value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder="المسمى الوظيفي" className="rounded-lg border p-3" />

          <input required value={company} onChange={(e) => setCompany(e.target.value)}
            placeholder="اسم الشركة" className="rounded-lg border p-3" />

          <input required value={location} onChange={(e) => setLocation(e.target.value)}
            placeholder="المدينة" className="rounded-lg border p-3" />

          <input type="number" min="0" value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="الراتب بالريال" className="rounded-lg border p-3" />

          <input type="number" min="0" value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="سنوات الخبرة" className="rounded-lg border p-3" />

          <select value={type} onChange={(e) => setType(e.target.value)}
            className="rounded-lg border bg-white p-3">
            <option value="دوام كامل">دوام كامل</option>
            <option value="دوام جزئي">دوام جزئي</option>
            <option value="عن بعد">عن بعد</option>
            <option value="موسمي">موسمي</option>
          </select>

          <input required value={category} onChange={(e) => setCategory(e.target.value)}
            placeholder="التخصص" className="rounded-lg border p-3 md:col-span-2" />

          <textarea required value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="وصف الوظيفة" rows={5}
            className="rounded-lg border p-3 md:col-span-2" />

          <button type="submit"
            className="rounded-lg bg-blue-700 p-4 font-bold text-white md:col-span-2">
            إضافة الوظيفة
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-lg bg-blue-50 p-4 text-blue-800">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}