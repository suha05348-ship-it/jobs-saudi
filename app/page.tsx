"use client";

import { useMemo, useState } from "react";

type Job = {
  id: number;
  title: string;
  company: string;
  city: string;
  salary: number;
  experience: number;
  type: string;
  gender: string;
  category: string;
  date: string;
};

const jobs: Job[] = [
  { id: 1, title: "موظف إداري", company: "شركة المشاريع الكبرى", city: "مكة المكرمة", salary: 6500, experience: 0, type: "دوام كامل", gender: "للجميع", category: "الإدارة", date: "اليوم" },
  { id: 2, title: "مصمم جرافيك", company: "شركة الإبداع الرقمي", city: "الرياض", salary: 7500, experience: 2, type: "دوام كامل", gender: "للجميع", category: "التسويق", date: "منذ يوم" },
  { id: 3, title: "أخصائي تسويق رقمي", company: "شركة التسويق الحديثة", city: "جدة", salary: 7000, experience: 1, type: "دوام كامل", gender: "للنساء", category: "التسويق", date: "منذ يومين" },
  { id: 4, title: "مهندس مدني", company: "شركة البناء المتطور", city: "مكة المكرمة", salary: 9000, experience: 3, type: "دوام كامل", gender: "للرجال", category: "الهندسة", date: "منذ 3 أيام" },
  { id: 5, title: "مساعد إداري موسمي", company: "مؤسسة الأعمال", city: "الدمام", salary: 5000, experience: 0, type: "موسمية", gender: "للجميع", category: "الإدارة", date: "منذ 4 أيام" },
  { id: 6, title: "ممرض عام", company: "مؤسسة الرعاية الصحية", city: "جدة", salary: 9000, experience: 2, type: "دوام كامل", gender: "للجميع", category: "الصحة", date: "منذ 5 أيام" },
  { id: 7, title: "معلم لغة عربية", company: "مدارس المستقبل", city: "الرياض", salary: 6000, experience: 1, type: "دوام كامل", gender: "للجميع", category: "التعليم", date: "منذ يومين" },
];

const categories = [
  { name: "الوظائف الإدارية", icon: "▦", value: "الإدارة" },
  { name: "المبيعات والتسويق", icon: "↗", value: "التسويق" },
  { name: "الهندسة", icon: "⌂", value: "الهندسة" },
  { name: "القطاع الصحي", icon: "✚", value: "الصحة" },
  { name: "التعليم والتدريب", icon: "◆", value: "التعليم" },
  { name: "جميع التخصصات", icon: "☷", value: "الكل" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("الكل");
  const [salary, setSalary] = useState("0");
  const [experience, setExperience] = useState("الكل");
  const [gender, setGender] = useState("الكل");
  const [type, setType] = useState("الكل");
  const [selectedJob, setSelectedJob] = useState<number | null>(null);

  const filteredJobs = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const textMatch =
        !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword);

      const cityMatch = !city || job.city === city;
      const categoryMatch = category === "الكل" || job.category === category;
      const salaryMatch = job.salary >= Number(salary);

      const experienceMatch =
        experience === "الكل" ||
        (experience === "بدون خبرة" && job.experience === 0) ||
        (experience === "1-3 سنوات" && job.experience >= 1 && job.experience <= 3) ||
        (experience === "أكثر من 3 سنوات" && job.experience > 3);

      const genderMatch =
        gender === "الكل" || job.gender === gender || job.gender === "للجميع";

      const typeMatch = type === "الكل" || job.type === type;

      return textMatch && cityMatch && categoryMatch && salaryMatch &&
        experienceMatch && genderMatch && typeMatch;
    });
  }, [search, city, category, salary, experience, gender, type]);

  function resetFilters() {
    setSearch("");
    setCity("");
    setCategory("الكل");
    setSalary("0");
    setExperience("الكل");
    setGender("الكل");
    setType("الكل");
  }

  const activeJob = jobs.find((job) => job.id === selectedJob);

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#">
            <span className="brand-icon">▣</span>
            <span>
              <strong>وظائف السعودية</strong>
              <small>فرصتك لمستقبل أفضل</small>
            </span>
          </a>

          <nav className="main-nav">
            <a className="active" href="#">الرئيسية</a>
            <a href="#jobs">بحث عن وظائف</a>
            <a href="#about">عن المنصة</a>
            <a href="#tips">نصائح مهنية</a>
            <a href="#faq">الأسئلة الشائعة</a>
            <a href="#contact">تواصل معنا</a>
          </nav>

          <div className="header-actions">
            <button className="btn-outline">تسجيل الدخول</button>
            <button className="btn-primary">إنشاء حساب</button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-badge">✦ مستقبلك يبدأ من هنا</span>
          <h1>ابحث عن وظيفتك المناسبة<br />في المملكة العربية السعودية</h1>
          <p>منصة ذكية تجمع لك أحدث الوظائف من مختلف القطاعات</p>

          <div className="hero-search">
            <label className="search-field">
              <span>▣</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="المسمى الوظيفي أو اسم الشركة"
              />
            </label>

            <label className="search-field city-field">
              <span>⌖</span>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">جميع المدن</option>
                <option>الرياض</option>
                <option>جدة</option>
                <option>مكة المكرمة</option>
                <option>الدمام</option>
              </select>
            </label>

            <button
              className="search-button"
              onClick={() => document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span>⌕</span> ابحث عن الوظائف
            </button>
          </div>

          <div className="hero-note">
            فرص وظيفية في جميع مناطق المملكة العربية السعودية
          </div>
        </div>
      </section>

      <section className="categories-section page-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">اكتشف الفرص</span>
            <h2>تصفح الوظائف حسب التخصص</h2>
          </div>
          <span className="heading-note">اختر المجال المناسب لطموحك</span>
        </div>

        <div className="categories-grid">
          {categories.map((item) => (
            <button
              key={item.value}
              className={`category-card ${category === item.value ? "category-active" : ""}`}
              onClick={() => {
                setCategory(item.value);
                document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="category-icon">{item.icon}</span>
              <strong>{item.name}</strong>
              <small>استكشف الفرص ←</small>
            </button>
          ))}
        </div>
      </section>

      <section className="jobs-section page-container" id="jobs">
        <aside className="filters-panel">
          <div className="filter-heading">
            <span>☷</span>
            <h3>تصفية البحث</h3>
          </div>

          <div className="filter-body">
            <div className="filter-group">
              <label>الراتب الشهري</label>
              <select value={salary} onChange={(e) => setSalary(e.target.value)}>
                <option value="0">جميع الرواتب</option>
                <option value="5000">5,000 ريال فأكثر</option>
                <option value="7000">7,000 ريال فأكثر</option>
                <option value="9000">9,000 ريال فأكثر</option>
              </select>
            </div>

            <div className="filter-group">
              <label>سنوات الخبرة</label>
              <select value={experience} onChange={(e) => setExperience(e.target.value)}>
                <option>الكل</option>
                <option>بدون خبرة</option>
                <option>1-3 سنوات</option>
                <option>أكثر من 3 سنوات</option>
              </select>
            </div>

            <div className="filter-group">
              <label>الجنس</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option>الكل</option>
                <option>للرجال</option>
                <option>للنساء</option>
              </select>
            </div>

            <div className="filter-group">
              <label>نوع الوظيفة</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option>الكل</option>
                <option>دوام كامل</option>
                <option>موسمية</option>
              </select>
            </div>

            <button
              className="filter-apply"
              onClick={() => document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" })}
            >
              عرض النتائج ({filteredJobs.length})
            </button>

            <button className="filter-reset" onClick={resetFilters}>
              إعادة تعيين الفلاتر
            </button>
          </div>
        </aside>

        <div className="jobs-content">
          <div className="jobs-title-row">
            <div>
              <span className="eyebrow">فرص جديدة بانتظارك</span>
              <h2>
                أحدث الوظائف <span className="jobs-count">{filteredJobs.length}</span>
              </h2>
            </div>
            <span className="results-label">الوظائف المتاحة حالياً</span>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <div className="job-top">
                    <div className="company-symbol">▣</div>
                    <span className={`job-type ${job.type === "موسمية" ? "seasonal" : ""}`}>
                      {job.type}
                    </span>
                  </div>

                  <h3>{job.title}</h3>
                  <p className="company-name">{job.company}</p>

                  <div className="job-info">
                    <span>⌖ {job.city}</span>
                    <span>♙ {job.experience === 0 ? "بدون خبرة" : `${job.experience} سنوات خبرة`}</span>
                    <span>▤ {job.salary.toLocaleString("en-US")} ريال شهرياً</span>
                  </div>

                  <div className="job-bottom">
                    <small>{job.date}</small>
                    <button onClick={() => setSelectedJob(job.id)}>
                      عرض التفاصيل ←
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>⌕</span>
              <h3>لا توجد وظائف مطابقة</h3>
              <p>جرّبي تغيير كلمات البحث أو الفلاتر.</p>
              <button className="btn-primary" onClick={resetFilters}>
                عرض جميع الوظائف
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="features-section page-container" id="about">
        <div className="feature-card"><span>✦</span><strong>فرص أفضل لمستقبلك</strong><small>وظائف متنوعة في المملكة</small></div>
        <div className="feature-card"><span>ϟ</span><strong>بحث سريع وفعال</strong><small>اعثر على الوظيفة المناسبة</small></div>
        <div className="feature-card"><span>⬡</span><strong>بيانات آمنة وموثوقة</strong><small>خصوصية معلوماتك تهمنا</small></div>
        <div className="feature-card"><span>◉</span><strong>دعم فني ومساعدة</strong><small>نحن هنا لمساعدتك</small></div>
      </section>

      <section className="extra-section page-container" id="tips">
        <span className="eyebrow">خطوتك القادمة</span>
        <h2>كن مستعداً لفرصتك المهنية</h2>
        <p>جهّز سيرتك الذاتية، وطوّر مهاراتك، وتابع الفرص الجديدة باستمرار.</p>
      </section>

      <section className="faq-section page-container" id="faq">
        <h2>الأسئلة الشائعة</h2>
        <details>
          <summary>كيف أبحث عن وظيفة؟</summary>
          <p>اكتب المسمى الوظيفي واختر المدينة ثم استخدم الفلاتر لتضييق النتائج.</p>
        </details>
        <details>
          <summary>هل يمكنني البحث حسب الراتب؟</summary>
          <p>نعم، يمكنك تحديد الحد الأدنى للراتب من لوحة تصفية البحث.</p>
        </details>
        <details>
          <summary>هل الوظائف المعروضة حقيقية؟</summary>
          <p>الوظائف الحالية بيانات تجريبية لأغراض تصميم الموقع، وسيتم ربطه ببيانات فعلية لاحقاً.</p>
        </details>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>وظائف السعودية</strong>
            <p>فرصتك لمستقبل أفضل</p>
          </div>
          <div className="footer-links">
            <a href="#">الرئيسية</a>
            <a href="#about">عن المنصة</a>
            <a href="#faq">الأسئلة الشائعة</a>
            <a href="#contact">تواصل معنا</a>
          </div>
          <small>© 2026 وظائف السعودية. جميع الحقوق محفوظة.</small>
        </div>
      </footer>

      {activeJob && (
        <div className="modal-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="job-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedJob(null)}>×</button>
            <span className="eyebrow">تفاصيل الوظيفة</span>
            <h2>{activeJob.title}</h2>
            <p>{activeJob.company}</p>

            <div className="modal-details">
              <span>المدينة: {activeJob.city}</span>
              <span>الراتب: {activeJob.salary.toLocaleString("en-US")} ريال شهرياً</span>
              <span>الخبرة: {activeJob.experience === 0 ? "بدون خبرة" : `${activeJob.experience} سنوات`}</span>
              <span>نوع العمل: {activeJob.type}</span>
              <span>الفئة: {activeJob.category}</span>
            </div>

            <p className="demo-notice">
              هذه وظيفة تجريبية للعرض، والتقديم الإلكتروني سيُفعّل بعد ربط قاعدة البيانات.
            </p>

            <button className="filter-apply" onClick={() => setSelectedJob(null)}>
              إغلاق التفاصيل
            </button>
          </div>
        </div>
      )}
    </main>
  );
}