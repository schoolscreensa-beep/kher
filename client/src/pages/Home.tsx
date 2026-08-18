/* KHER Visual Direction — الطبيعة المصقولة: editorial Saudi food, calm premium, RTL-first. */
import { ArrowLeft, ArrowUpLeft, Leaf, Menu, MoveDown, ShieldCheck, Sparkles } from "lucide-react";

const heroImage = "/manus-storage/kher-hero-farm-light_3467d163.jpg";
const foodImage = "/manus-storage/kher-food-editorial_16626696.jpg";
const productionImage = "/manus-storage/kher-food-quality-editorial_afd3911c.jpg";
const tableImage = "/manus-storage/kher-saudifood-table_a00774d0.jpg";
const logo = "/manus-storage/kher-official-lockup_9d1a01e3.png";

const navItems = ["الرؤية", "الجودة", "المجال", "تواصل"];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-line" />{children}</div>;
}

export default function Home() {
  return (
    <main dir="rtl" className="kher-page">
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="KHER">
          <img src={logo} alt="شعار KHER الرسمي" />
        </a>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {navItems.map((item) => <a key={item} href={`#${item}`}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="language-switch" type="button">EN <span>↗</span></button>
          <button className="menu-button" type="button" aria-label="فتح القائمة"><Menu size={21} /></button>
        </div>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <SectionEyebrow>غذاء سعودي · جودة موثوقة</SectionEyebrow>
          <h1>من الطبيعة<br /><em>تبدأ الجودة.</em></h1>
          <p>حضور غذائي سعودي يضع النضارة، العناية، والوضوح في قلب التجربة.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#vision">اكتشف الرؤية <ArrowLeft size={18} /></a>
            <a className="text-link" href="#direction">شاهد الاتجاه <ArrowUpLeft size={16} /></a>
          </div>
        </div>
        <div className="hero-visual">
          <img src={heroImage} alt="تفاصيل نباتية بإضاءة طبيعية" />
          <div className="hero-stamp"><span>طبيعة</span><span>جودة</span><span>ثقة</span></div>
          <div className="hero-caption"><span>01</span><span>Saudi food / quality</span></div>
        </div>
        <div className="hero-scroll"><MoveDown size={16} /><span>مرّر للاستكشاف</span></div>
      </section>

      <section id="vision" className="statement-section section-pad">
        <div className="statement-index">01 / 04</div>
        <div className="statement-content">
          <SectionEyebrow>اتجاه العلامة</SectionEyebrow>
          <h2>حضور سعودي<br /><span>بمدى عالمي.</span></h2>
        </div>
        <div className="statement-note">
          <p>هنا يبدأ حضور KHER: أخضر مؤسسي، خامات طبيعية، وصور تضع جودة الغذاء قبل أي وعد.</p>
          <a className="text-link" href="#direction">اقرأ الاتجاه <ArrowLeft size={16} /></a>
        </div>
      </section>

      <section id="direction" className="story-section">
        <div className="story-image story-image-main"><img src={foodImage} alt="تكوين غذائي تحريري بخامات طبيعية" /><span className="image-label">FOOD QUALITY / 02</span></div>
        <div className="story-copy">
          <SectionEyebrow>الطبيعة المصقولة</SectionEyebrow>
          <h2>هدوءٌ يُرى.<br />وتفاصيل <em>تُصدّق.</em></h2>
          <p>لا تحتاج الجودة إلى ضجيج. نترك للصورة، للمادة، وللمساحة أن تبني إحساسًا ناضجًا بالثقة — دون صور نمطية أو وعود غير موثقة.</p>
          <div className="values-row">
            <div><Leaf size={20} /><span>طبيعي</span></div>
            <div><ShieldCheck size={20} /><span>واضح</span></div>
            <div><Sparkles size={20} /><span>مصقول</span></div>
          </div>
        </div>
      </section>

      <section id="الجودة" className="quality-section section-pad">
        <div className="quality-head">
          <SectionEyebrow>لغة الجودة</SectionEyebrow>
          <h2>مكونات بصرية<br /><em>تعمل بهدوء.</em></h2>
        </div>
        <div className="quality-grid">
          <article className="quality-card quality-card-dark"><span className="card-number">01</span><h3>أخضر مؤسسي</h3><p>لون يحمل الطبيعة والثقة، محاط بمحايدات دافئة تمنحه حضورًا راقيًا.</p></article>
          <article className="quality-card quality-card-image"><img src={productionImage} alt="تفصيل عام من عملية فحص غذائي" /><span className="card-number">02</span><div><h3>عناية غذائية</h3><p>صور قريبة، إضاءة طبيعية، وتفاصيل تعكس العناية دون ادعاء منشأة أو رقم.</p></div></article>
          <article className="quality-card quality-card-light"><span className="card-number">03</span><h3>مساحة للثقة</h3><p>واجهة لا تزدحم بالبطاقات أو الادعاءات. كل عنصر له سبب ومكان.</p></article>
        </div>
      </section>

      <section className="table-section">
        <div className="table-image"><img src={tableImage} alt="طاولة غذائية سعودية معاصرة بخامات طبيعية" /><div className="table-note">Saudi food / visual reference</div></div>
        <div className="table-copy"><span className="giant-quote">“</span><p>تجربة غذائية تبدأ من الإحساس، وتصل إلى المعلومة بوضوح.</p><a className="button button-dark" href="#contact">تواصل مع KHER <ArrowLeft size={18} /></a></div>
      </section>

      <section id="contact" className="cta-section">
        <div><SectionEyebrow>الخطوة التالية</SectionEyebrow><h2>لنصنع حضورًا<br /><em>يُشبه KHER.</em></h2></div>
        <a className="circle-cta" href="#top" aria-label="العودة إلى الأعلى"><ArrowUpLeft size={28} /></a>
      </section>

      <footer className="site-footer">
        <img src={logo} alt="شعار KHER الرسمي" />
        <span>تصور اتجاهي · المحتوى المؤسسي قيد الاعتماد</span>
        <a href="#top">العودة إلى الأعلى ↑</a>
      </footer>
    </main>
  );
}
