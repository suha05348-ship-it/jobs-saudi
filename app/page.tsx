"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/utils/supabase/client";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: number;
  experience: number;
  type: string;
  category: string;
  description: string;
};

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [maxSalary, setMaxSalary] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadJobs() {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setJobs(data || []);
      }

      setLoading(false);
    }

    loadJobs();
  }, []);

  const cities = Array.from(
    new Set(jobs.map((job) => job.location).filter(Boolean))
  );

  const categories = Array.from(
    new Set(jobs.map((job) => job.category).filter(Boolean))
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        !keyword ||
        job.title?.toLowerCase().includes(keyword) ||
        job.company?.toLowerCase().includes(keyword);

      const matchesCity = !city || job.location === city;
      const matchesCategory = !category || job.category === category;
      const matchesType = !type || job.type === type;
      const matchesSalary =
        !maxSalary || Number(job.salary) <= Number(maxSalary);

      return (
        matchesSearch &&
        matchesCity &&
        matchesCategory &&
        matchesType &&
        matchesSalary
      );
    });
  }, [jobs, search, city, category, type, maxSalary]);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">

      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-xl font-bold text-white">
              و
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                وظائف السعودية
              </h1>
              <p className="text-xs text-slate-500">
                فرصتك تبدأ من هنا
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#home" className="text-blue-700">الرئيسية</a>
            <a href="#jobs" className="hover:text-blue-700">الوظائف</a>
            <a href="#about" className="hover:text-blue-700">عن المنصة</a>
          </div>

          <div className="flex gap-2">
            <button className="rounded-lg border border-blue-700 px-4 py-2 text-sm font-bold text-blue-700">
              دخول
            </button>
            <button className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-bold text-white">
              إنشاء حساب
            </button>
          </div>
        </div>
      </nav>

      <section id="home" className="bg-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
              منصة التوظيف السعودية
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
              ابحث عن فرصتك
              <span className="block text-blue-400">وابدأ مستقبلك المهني</span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              اكتشف فرص العمل المناسبة لمهاراتك وطموحاتك في مختلف مناطق المملكة.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#jobs" className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-500">
                استكشف الوظائف
              </a>
              <a href="#about" className="rounded-xl border border-slate-600 px-7 py-4 font-bold text-white hover:bg-slate-800">
                تعرف على المنصة
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <div className="text-3xl">??</div>
              <p className="mt-5 text-3xl font-extrabold text-white">
                {jobs.length}
              </p>
              <p className="mt-2 text-sm text-slate-300">وظيفة معروضة</p>
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-blue-600 p-7">
              <div className="text-3xl">??</div>
              <p className="mt-5 text-3xl font-extrabold text-white">
                {cities.length}
              </p>
              <p className="mt-2 text-sm text-blue-100">مدن متاحة</p>
            </div>

            <div className="col-span-2 rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-lg font-bold text-white">
                مستقبلك المهني يبدأ بخطوة
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                ابحث، قارن، واكتشف الفرصة المناسبة لك.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto -mt-1 max-w-7xl px-6 py-10">
        <div className="rounded-2xl border bg-white p-6 shadow-lg">
          <h3 className="mb-5 text-xl font-extrabold">
            ابحث عن وظيفتك المناسبة
          </h3>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="المسمى الوظيفي أو الشركة"
              className="rounded-xl border p-4 outline-none focus:border-blue-600"
            />

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border bg-white p-4"
            >
              <option value="">كل المدن</option>
              {cities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border bg-white p-4"
            >
              <option value="">كل التخصصات</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-xl border bg-white p-4"
            >
              <option value="">كل أنواع الدوام</option>
              <option value="دوام كامل">دوام كامل</option>
              <option value="دوام جزئي">دوام جزئي</option>
              <option value="عن بعد">عن بعد</option>
              <option value="موسمي">موسمي</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <select
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
              className="rounded-xl border bg-white p-3 text-sm"
            >
              <option value="">كل الرواتب</option>
              <option value="4000">حتى 4,000 ريال</option>
              <option value="6000">حتى 6,000 ريال</option>
              <option value="8000">حتى 8,000 ريال</option>
              <option value="10000">حتى 10,000 ريال</option>
            </select>

            <button
              onClick={() => {
                setSearch("");
                setCity("");
                setCategory("");
                setType("");
                setMaxSalary("");
              }}
              className="text-sm font-bold text-blue-700"
            >
              إعادة ضبط البحث
            </button>
          </div>
        </div>
      </section>

      <section id="jobs" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-bold text-blue-700">اكتشف الفرص</p>
            <h2 className="mt-2 text-3xl font-extrabold">
              أحدث الوظائف
            </h2>
            <p className="mt-2 text-slate-500">
              فرص وظيفية من مختلف القطاعات
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700">
            {filteredJobs.length} وظيفة
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center">
            جاري تحميل الوظائف...
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-2xl border bg-white p-12 text-center">
            <p className="text-xl font-bold">لا توجد وظائف مطابقة</p>
            <p className="mt-3 text-slate-500">
              جربي تغيير خيارات البحث.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    ??
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                    متاحة
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold">
                  {job.title}
                </h3>

                <p className="mt-2 font-semibold text-slate-500">
                  {job.company}
                </p>

                <div className="mt-5 space-y-3 border-t pt-5 text-sm text-slate-600">
                  <p>?? {job.location}</p>
                  <p>?? {job.salary ? `${job.salary.toLocaleString("en-US")} ريال` : "الراتب غير محدد"}</p>
                  <p>?? {job.type || "نوع الدوام غير محدد"}</p>
                  <p>?? {job.category || "تخصص عام"}</p>
                </div>

                <p className="mt-5 line-clamp-2 leading-7 text-slate-500">
                  {job.description || "لا يوجد وصف للوظيفة."}
                </p>

                <button
                  onClick={() =>
                    alert("سيتم تفعيل التقديم الإلكتروني في المرحلة التالية.")
                  }
                  className="mt-6 w-full rounded-xl bg-blue-700 py-3 font-bold text-white transition hover:bg-blue-800"
                >
                  عرض تفاصيل الوظيفة
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="about" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h2 className="text-3xl font-extrabold">وظائف السعودية</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-500">
            منصة تساعد الباحثين عن العمل على اكتشاف الفرص الوظيفية
            والوصول إلى الشركات في مختلف مناطق المملكة.
          </p>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-slate-300">
        <p className="font-bold text-white">وظائف السعودية</p>
        <p className="mt-2 text-sm">© 2026 جميع الحقوق محفوظة</p>
      </footer>
    </main>
  );
}