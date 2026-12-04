import { useState, useEffect } from "react";
const trainerImg = "/trainer.png";
const lineQr = "/line-qr.png";
const tiktokQr = "/tiktok-qr.png";
const instagramQr = "/instagram-qr.png";

const T = {
  ja: {
    nav: ["事業内容", "トレーナー", "料金プラン", "アクセス", "お問い合わせ"],
    hero_sub: "完全個室・マンツーマン指導",
    hero_h1: "身体を変えることで\n人生が変わる",
    hero_p: "神戸を拠点とするパーソナルトレーニングジム。科学的根拠に基づいたトレーニングと食事指導で、あなたの理想の身体を実現します。",
    hero_cta: "無料体験を申し込む",
    hero_sub2: "料金を見る",
    stats: [
      { num: "1対1", label: "完全マンツーマン指導" },
      { num: "0円", label: "入会金・事務手数料" },
      { num: "完全", label: "個室プライベート空間" },
      { num: "神戸", label: "駅から徒歩4分" },
    ],
    about_label: "私たちについて",
    about_h2: "10.31 合同会社とは",
    about_p1: "私は医学的知識を持ち、フィットネスの世界で10年間研鑽を積んできました。身体の仕組みを深く理解した上で、お客様一人ひとりに最適なトレーニングと栄養指導を提供します。",
    about_p2: "科学と経験に裏打ちされた指導で、あなたの身体と人生を本物から変えていきます。",
    trainer_label: "トレーナー",
    trainer_h2: "トレーナー紹介",
    trainer_name: "BATTUR DASHNYAM",
    trainer_role: "パーソナルトレーナー・代表",
    trainer_msg: "身体を変えることで人生が変わると信じています。お客様一人ひとりに寄り添い、目標達成まで全力でサポートします。まずはお気軽にご相談ください。",
    service_label: "サービス",
    service_h2: "提供内容",
    services: [
      { icon: "◈", title: "パーソナルトレーニング", desc: "お客様の目標・体力・生活スタイルに合わせたオーダーメイドのトレーニングプログラム。完全個室で安心して取り組めます。" },
      { icon: "◉", title: "食事・栄養指導", desc: "LINEを通じた食事管理サポート。リバウンドしない食習慣を一緒に作ります。極端な制限ではなく、続けられる食事が基本。" },
      { icon: "◎", title: "体組成分析", desc: "最新の体組成計で現在の身体状態をデータ化。数値で変化を実感しながらモチベーションを維持できます。" },
      { icon: "◇", title: "オンラインサポート", desc: "トレーニング日以外もLINEでの質問対応。生活の中でのちょっとした疑問にもすぐ答えます。" },
    ],
    plan_label: "料金プラン",
    plan_h2: "コース詳細",
    plan_note: "入会金 0円 ／ 事務手数料 0円",
    plans: [
      { name: "初回体験", sessions: "カウンセリング", price: "無料", tax: "", tag: null },
      { name: "体験トレーニング", sessions: "1回 75分", price: "¥2,000", tax: "税別", tag: "初回限定" },
      { name: "月10回コース", sessions: "1ヶ月", price: "¥55,000", tax: "税込", tag: "人気" },
      { name: "月12回コース", sessions: "1ヶ月", price: "¥60,000", tax: "税込", tag: null },
    ],
    flow_label: "ご利用の流れ",
    flow_h2: "お申し込みから開始まで",
    flows: [
      { title: "お問い合わせ", desc: "フォーム・LINE・お電話にてご連絡ください。" },
      { title: "カウンセリング（無料）", desc: "現在のお悩みや目標をヒアリングします。料金・内容のご説明も行います。" },
      { title: "体験トレーニング", desc: "体組成測定後、実際のパーソナルトレーニングを体験いただきます（75分・¥2,000税別）。" },
      { title: "プラン決定・開始", desc: "体験後のフィードバックをもとに最適なプランをご提案。すぐに開始できます。" },
    ],
    access_label: "アクセス",
    access_h2: "店舗情報",
    access_info: [
      { label: "所在地", value: "神戸市中央区多聞通4丁目1番11号 岡田ビル2F" },
      { label: "アクセス", value: "JR神戸駅 徒歩4分 ／ 高速神戸駅（阪神・阪急）徒歩3分" },
      { label: "営業時間", value: "7:00 〜 22:00（予約制）" },
      { label: "定休日", value: "不定休" },
      { label: "電話", value: "090-8738-9899" },
    ],
    company_label: "会社概要",
    company: [
      { label: "会社名", value: "10.31 合同会社" },
      { label: "設立", value: "2026年2月24日" },
      { label: "代表社員", value: "BATTUR DASHNYAM" },
      { label: "所在地", value: "神戸市中央区多聞通4丁目1番11号 岡田ビル4F" },
      { label: "事業内容", value: "パーソナルトレーニングジムの運営" },
    ],
    contact_label: "お問い合わせ",
    contact_h2: "まずはお気軽に",
    contact_p: "初回カウンセリングは無料です。どんな些細なことでもご相談ください。",
    form_name: "お名前",
    form_email: "メールアドレス",
    form_tel: "電話番号",
    form_msg: "お問い合わせ内容",
    form_btn: "送信する",
    sent_title: "送信完了しました",
    sent_desc: "3営業日以内にご連絡いたします。",
    lang_toggle: "English",
  },
  en: {
    nav: ["Services", "Trainer", "Pricing", "Access", "Contact"],
    hero_sub: "Private Studio · One-on-One Training",
    hero_h1: "Transform Your Body,\nTransform Your Life",
    hero_p: "Personal training gym based in Kobe. Science-based training and nutrition guidance to help you achieve your ideal body.",
    hero_cta: "Book a Free Consultation",
    hero_sub2: "View Pricing",
    stats: [
      { num: "1:1", label: "Personal Training" },
      { num: "¥0", label: "No Enrollment Fee" },
      { num: "Private", label: "Exclusive Studio Space" },
      { num: "Kobe", label: "4 min from Station" },
    ],
    about_label: "About Us",
    about_h2: "About 10.31 LLC",
    about_p1: "With a background in medical science and 10 years of fitness experience, I provide training and nutrition guidance grounded in a deep understanding of the human body.",
    about_p2: "Through science-backed coaching, I help you achieve real, lasting transformation in both your body and your life.",
    trainer_label: "Trainer",
    trainer_h2: "Meet Your Trainer",
    trainer_name: "BATTUR DASHNYAM",
    trainer_role: "Personal Trainer · Representative",
    trainer_msg: "I believe that transforming your body transforms your life. I provide dedicated, personalized support for every client until they reach their goals. Feel free to reach out anytime.",
    service_label: "Services",
    service_h2: "What We Offer",
    services: [
      { icon: "◈", title: "Personal Training", desc: "Custom training programs tailored to your goals, fitness level, and lifestyle. Train in a fully private studio." },
      { icon: "◉", title: "Nutrition Guidance", desc: "Ongoing diet support via LINE. We build sustainable eating habits together — no extreme restrictions." },
      { icon: "◎", title: "Body Composition Analysis", desc: "Track your progress with detailed body composition data. Stay motivated by seeing real numbers change." },
      { icon: "◇", title: "Online Support", desc: "Got questions on non-training days? Reach out via LINE anytime and get quick answers." },
    ],
    plan_label: "Pricing",
    plan_h2: "Plans & Pricing",
    plan_note: "No enrollment fee ／ No admin fee",
    plans: [
      { name: "First Visit", sessions: "Consultation", price: "Free", tax: "", tag: null },
      { name: "Trial Session", sessions: "1 session · 75 min", price: "¥2,000", tax: "excl. tax", tag: "First time" },
      { name: "10 Sessions/Month", sessions: "1 month", price: "¥55,000", tax: "incl. tax", tag: "Popular" },
      { name: "12 Sessions/Month", sessions: "1 month", price: "¥60,000", tax: "incl. tax", tag: null },
    ],
    flow_label: "How It Works",
    flow_h2: "From Sign-Up to First Session",
    flows: [
      { title: "Contact Us", desc: "Reach out via form, LINE, or phone." },
      { title: "Free Consultation", desc: "We discuss your goals and concerns. Full explanation of pricing and program content." },
      { title: "Trial Session", desc: "After a body composition check, experience a real personal training session (75 min · ¥2,000 excl. tax)." },
      { title: "Choose Your Plan", desc: "We recommend the best plan based on your trial feedback. You can start right away." },
    ],
    access_label: "Access",
    access_h2: "Studio Info",
    access_info: [
      { label: "Address", value: "Okada Bldg. 2F, 4-1-11 Tamoncho, Chuo-ku, Kobe" },
      { label: "Access", value: "4 min walk from JR Kobe Station / 3 min from Kosoku Kobe Station" },
      { label: "Hours", value: "7:00 – 22:00 (by appointment)" },
      { label: "Closed", value: "Irregular" },
      { label: "Phone", value: "090-8738-9899" },
    ],
    company_label: "Company Info",
    company: [
      { label: "Company", value: "10.31 LLC (合同会社)" },
      { label: "Founded", value: "February 24, 2026" },
      { label: "Representative", value: "BATTUR DASHNYAM" },
      { label: "Address", value: "Okada Bldg. 4F, 4-1-11 Tamoncho, Chuo-ku, Kobe" },
      { label: "Business", value: "Personal training gym operations" },
    ],
    contact_label: "Contact",
    contact_h2: "Get in Touch",
    contact_p: "First consultation is free. Don't hesitate to reach out with any questions.",
    form_name: "Name",
    form_email: "Email",
    form_tel: "Phone",
    form_msg: "Message",
    form_btn: "Send",
    sent_title: "Message Sent!",
    sent_desc: "We'll get back to you within 3 business days.",
    lang_toggle: "日本語",
  },
};

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const peach = "#F7EBE1";
const cream = "#FAF3E6";
const ink = "#111";

// Line-art kettlebell + leaves (minimal, hand-drawn feel)
function LineArt() {
  const s = { fill: "none", stroke: ink, strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 320 460" style={{ width: "100%", height: "100%", maxHeight: 440 }}>
      <g {...s}>
        <path d="M160 40 C100 40 100 130 120 150" />
        <path d="M160 40 C220 40 220 130 200 150" />
        <path d="M138 70 C138 90 142 110 150 128" />
        <path d="M182 70 C182 90 178 110 170 128" />
        <circle cx="160" cy="250" r="95" />
        <circle cx="160" cy="250" r="78" strokeDasharray="2 5" />
        <path d="M110 215 C130 190 190 190 210 215" />
        <text x="160" y="262" textAnchor="middle" style={{ fontFamily: "Georgia,serif", fontSize: 30, fill: ink, stroke: "none", letterSpacing: 1 }}>10.31</text>
        <path d="M60 440 C60 380 70 340 90 310" />
        <path d="M90 310 C70 305 58 290 60 270 C80 272 92 290 90 310Z" />
        <path d="M76 360 C98 355 110 340 108 322 C88 326 76 342 76 360Z" />
        <path d="M66 400 C48 395 38 380 40 364 C58 368 68 384 66 400Z" />
        <path d="M262 440 C262 395 252 360 236 338" />
        <path d="M236 338 C256 334 268 318 266 300 C246 304 234 320 236 338Z" />
        <path d="M252 392 C232 388 224 374 226 360 C244 364 254 378 252 392Z" />
      </g>
    </svg>
  );
}

export default function Site1031() {
  const [lang, setLang] = useState("ja");
  const [form, setForm] = useState({ name: "", email: "", tel: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [menu, setMenu] = useState(false);
  const t = T[lang];
  const sections = ["service", "trainer", "plan", "access", "contact"];
  const go = (id) => { setMenu(false); setTimeout(() => scrollTo(id), 50); };

  useEffect(() => {
    document.body.style.margin = "0";
  }, []);

  return (
    <div style={{ fontFamily: "'Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif", background: "#fff", color: ink, lineHeight: 1.8 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Noto+Sans+JP:wght@300;400;500;900&family=Archivo+Black&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        .script{font-family:'Great Vibes','Snell Roundhand',cursive;font-weight:400;}
        .heavy{font-family:'Archivo Black','Noto Sans JP',sans-serif;font-weight:900;}
        .eyebrow{font-size:11px;letter-spacing:.45em;text-transform:uppercase;color:${ink};margin-bottom:48px;text-align:center;}
        .btn{background:transparent;color:${ink};border:1px solid ${ink};padding:12px 30px;font-size:12px;letter-spacing:.12em;cursor:pointer;font-family:inherit;transition:all .25s;}
        .btn:hover{background:${ink};color:#fff;}
        .btn-solid{background:${ink};color:#fff;}
        .btn-solid:hover{background:#333;}
        .side{position:fixed;top:0;left:0;bottom:0;width:58px;background:#fff;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:26px 0;}
        .burger{background:none;border:none;cursor:pointer;display:flex;flex-direction:column;gap:5px;padding:6px;}
        .burger i{display:block;width:18px;height:1.5px;background:${ink};}
        .vlogo{writing-mode:vertical-rl;transform:rotate(180deg);font-family:'Archivo Black',sans-serif;font-size:15px;letter-spacing:.12em;cursor:pointer;}
        .soc{font-size:10px;letter-spacing:.1em;writing-mode:vertical-rl;color:${ink};text-decoration:none;}
        .main{margin-left:58px;}
        .lang{position:fixed;top:22px;right:28px;z-index:60;background:transparent;border:none;font-size:12px;letter-spacing:.1em;cursor:pointer;font-family:inherit;color:${ink};}
        .lang:hover{text-decoration:underline;}
        .overlay{position:fixed;inset:0;background:${peach};z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;}
        .overlay button{background:none;border:none;font-family:'Archivo Black','Noto Sans JP',sans-serif;font-size:clamp(24px,4vw,38px);cursor:pointer;color:${ink};}
        .overlay button:hover{opacity:.5;}
        .row{display:flex;gap:0;border-bottom:1px solid #e8e0d4;padding:16px 0;}
        .row .l{width:130px;font-size:12px;color:#888;letter-spacing:.08em;flex-shrink:0;}
        .row .v{font-size:14px;flex:1;}
        .field{width:100%;border:none;border-bottom:1px solid ${ink};padding:14px 2px;font-size:14px;font-family:inherit;outline:none;background:transparent;margin-bottom:14px;}
        .qr{background:#fff;padding:18px;text-align:center;}
        .qr img{width:120px;height:120px;object-fit:contain;display:block;margin:0 auto 8px;}
        @keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
        .fade{animation:up .9s ease both;}
        @media(max-width:760px){
          .side{width:44px;}
          .main{margin-left:44px;}
          .hero-grid{grid-template-columns:1fr!important;}
          .art{display:none!important;}
          .plans{grid-template-columns:1fr 1fr!important;}
          .split{grid-template-columns:1fr!important;}
          .two{grid-template-columns:1fr!important;gap:48px!important;}
          .qrs{grid-template-columns:1fr!important;}
          .photo{min-height:520px!important;}
        }
      `}</style>

      {/* SIDE BAR */}
      <aside className="side">
        <button className="burger" aria-label="menu" onClick={() => setMenu(!menu)}><i /><i /><i /></button>
        <div className="vlogo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>10.31.</div>
        <a className="soc" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
      </aside>
      <button className="lang" onClick={() => setLang(l => (l === "ja" ? "en" : "ja"))}>{t.lang_toggle}</button>

      {menu && (
        <div className="overlay">
          {t.nav.map((n, i) => <button key={i} onClick={() => go(sections[i])}>{n}</button>)}
        </div>
      )}

      <div className="main">
        {/* HERO */}
        <section style={{ minHeight: "100vh", background: peach, display: "flex", alignItems: "center", padding: "80px 6vw" }}>
          <div className="hero-grid fade" style={{ maxWidth: 1100, width: "100%", margin: "0 auto", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <div className="script" style={{ fontSize: "clamp(56px,9vw,120px)", color: "#fff", lineHeight: 1, marginBottom: -10, marginLeft: -4, textShadow: "0 0 1px rgba(0,0,0,.08)" }}>Welcome</div>
              <h1 className="heavy" style={{ fontSize: lang === "ja" ? "clamp(32px,5.2vw,64px)" : "clamp(34px,5.4vw,66px)", lineHeight: 1.2, whiteSpace: "pre-line", marginBottom: 22 }}>{t.hero_h1}</h1>
              <p style={{ fontSize: 14, fontWeight: 500, maxWidth: 440, marginBottom: 32, lineHeight: 1.9 }}>{t.hero_sub}</p>
              <button className="btn" onClick={() => scrollTo("contact")}>{t.hero_cta}</button>
            </div>
            <div className="art" style={{ height: 440 }}><LineArt /></div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ background: "#fff", padding: "56px 6vw", borderBottom: "1px solid #eee" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 28, textAlign: "center" }}>
            {t.stats.map((s, i) => (
              <div key={i} style={{ flex: "1 1 140px" }}>
                <div className="heavy" style={{ fontSize: 26 }}>{s.num}</div>
                <div style={{ fontSize: 11, letterSpacing: ".12em", color: "#777", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section style={{ padding: "120px 6vw", background: "#fff" }}>
          <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
            <div className="eyebrow">{t.about_label}</div>
            <h2 className="heavy" style={{ fontSize: "clamp(24px,3.4vw,38px)", marginBottom: 32 }}>{t.about_h2}</h2>
            <p style={{ fontSize: 14, color: "#444", marginBottom: 16, lineHeight: 2 }}>{t.about_p1}</p>
            <p style={{ fontSize: 14, color: "#444", lineHeight: 2 }}>{t.about_p2}</p>
          </div>
        </section>

        {/* SERVICES */}
        <section id="service" style={{ padding: "110px 6vw", background: cream }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="eyebrow">{t.service_label}</div>
            {t.services.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 1fr 2fr", gap: 20, padding: "28px 0", borderTop: "1px solid #d9cfbf", alignItems: "baseline" }}>
                <div style={{ fontSize: 12, letterSpacing: ".2em", color: "#999" }}>0{i + 1}</div>
                <h3 className="heavy" style={{ fontSize: 16 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.9 }}>{s.desc}</p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid #d9cfbf" }} />
          </div>
        </section>

        {/* TRAINER */}
        <section id="trainer" className="split" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "#fff" }}>
          <div className="photo" style={{ background: peach, minHeight: 640, overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "40px 0 0" }}>
            <img src={trainerImg} alt="BATTUR DASHNYAM" style={{ height: 600, maxWidth: "90%", objectFit: "contain", display: "block" }} />
          </div>
          <div style={{ background: cream, padding: "8vw 6vw", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 11, letterSpacing: ".45em", marginBottom: 28 }}>{t.trainer_label.toUpperCase()}</div>
            <h2 className="heavy" style={{ fontSize: "clamp(24px,3.2vw,38px)", marginBottom: 8, lineHeight: 1.2 }}>{t.trainer_name}</h2>
            <div style={{ fontSize: 12, letterSpacing: ".15em", color: "#777", marginBottom: 28 }}>{t.trainer_role}</div>
            <p style={{ fontSize: 13, color: "#444", lineHeight: 2.1, maxWidth: 420 }}>{t.trainer_msg}</p>
          </div>
        </section>

        {/* PLAN */}
        <section id="plan" style={{ padding: "120px 6vw", background: "#fff" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
            <div className="eyebrow">{t.plan_label}</div>
            <div className="plans" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 36, marginBottom: 48 }}>
              {t.plans.map((p, i) => (
                <div key={i}>
                  <div style={{ width: 110, height: 110, border: `1px solid ${ink}`, borderRadius: "50%", margin: "0 auto 22px", display: "flex", alignItems: "center", justifyContent: "center", background: i === 2 ? peach : "transparent" }}>
                    <span className="heavy" style={{ fontSize: 14 }}>{p.tag || `0${i + 1}`}</span>
                  </div>
                  <h3 className="heavy" style={{ fontSize: 15, marginBottom: 6 }}>{p.name}</h3>
                  <div style={{ fontSize: 12, color: "#777", marginBottom: 6 }}>{p.sessions}</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{p.price}{p.tax && <span style={{ fontSize: 11, color: "#888" }}> ／ {p.tax}</span>}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: "#777", marginBottom: 28, letterSpacing: ".08em" }}>{t.plan_note}</p>
            <button className="btn btn-solid" onClick={() => scrollTo("contact")}>{lang === "ja" ? "ご予約はこちら" : "Book Now"}</button>
          </div>
        </section>

        {/* FLOW */}
        <section style={{ padding: "110px 6vw", background: peach }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="eyebrow">{t.flow_label}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 32 }}>
              {t.flows.map((f, i) => (
                <div key={i}>
                  <div className="script" style={{ fontSize: 44, color: "#fff", lineHeight: 1, marginBottom: 6 }}>{i + 1}</div>
                  <div className="heavy" style={{ fontSize: 14, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ fontSize: 12.5, color: "#444", lineHeight: 1.9 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACCESS */}
        <section id="access" style={{ padding: "110px 6vw", background: "#fff" }}>
          <div className="two" style={{ maxWidth: 1050, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: ".45em", marginBottom: 28 }}>{t.access_label.toUpperCase()}</div>
              {t.access_info.map((a, i) => (
                <div key={i} className="row"><div className="l">{a.label}</div><div className="v">{a.value}</div></div>
              ))}
              <div style={{ fontSize: 11, letterSpacing: ".45em", margin: "48px 0 20px" }}>{t.company_label.toUpperCase()}</div>
              {t.company.map((c, i) => (
                <div key={i} className="row"><div className="l">{c.label}</div><div className="v">{c.value}</div></div>
              ))}
            </div>
            <div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.5!2d135.1722639!3d34.6802257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000810e4c42acb0%3A0x482017466c4c4f4a!2z10.31%20personal%20trainer!5e0!3m2!1sja!2sjp!4v1234567890"
                width="100%" height="380" style={{ border: 0, display: "block", filter: "grayscale(1)" }}
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <a href="https://maps.app.goo.gl/NpuCCA4LAPfaCGuD8" target="_blank" rel="noopener noreferrer"
                style={{ display: "block", textAlign: "center", marginTop: 14, color: ink, fontSize: 12, letterSpacing: ".12em" }}>
                {lang === "ja" ? "Google Mapsで開く →" : "Open in Google Maps →"}
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "120px 6vw", background: peach }}>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <div className="script" style={{ fontSize: "clamp(48px,7vw,80px)", color: "#fff", textAlign: "center", lineHeight: 1 }}>Contact</div>
            <h2 className="heavy" style={{ fontSize: "clamp(20px,3vw,30px)", textAlign: "center", margin: "6px 0 14px" }}>{t.contact_h2}</h2>
            <p style={{ textAlign: "center", fontSize: 13, color: "#444", marginBottom: 44 }}>{t.contact_p}</p>

            <div className="qrs" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 36 }}>
              <div className="qr"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>LINE</div><img src={lineQr} alt="LINE QR" /></div>
              <div className="qr"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>INSTAGRAM</div><img src={instagramQr} alt="Instagram QR" /></div>
              <div className="qr"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>TIKTOK</div><img src={tiktokQr} alt="TikTok QR" /></div>
            </div>

            <a href="tel:09087389899" style={{ display: "block", textAlign: "center", color: ink, textDecoration: "none", fontSize: 20, letterSpacing: ".1em", marginBottom: 44 }} className="heavy">090-8738-9899</a>

            {sent ? (
              <div style={{ textAlign: "center", padding: 40 }}>
                <div className="heavy" style={{ fontSize: 20, marginBottom: 8 }}>{t.sent_title}</div>
                <div style={{ fontSize: 13, color: "#555" }}>{t.sent_desc}</div>
              </div>
            ) : (
              <div>
                <input className="field" placeholder={t.form_name + " *"} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input className="field" placeholder={t.form_email + " *"} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <input className="field" placeholder={t.form_tel} value={form.tel} onChange={e => setForm({ ...form, tel: e.target.value })} />
                <textarea className="field" placeholder={t.form_msg} rows={4} value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} style={{ resize: "vertical" }} />
                <div style={{ textAlign: "center", marginTop: 14 }}>
                  <button className="btn btn-solid" onClick={() => { if (form.name && form.email) setSent(true); }}>{t.form_btn}</button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ background: "#fff", padding: "40px 6vw", textAlign: "center", fontSize: 11, letterSpacing: ".15em", color: "#777" }}>
          <div className="heavy" style={{ fontSize: 18, color: ink, marginBottom: 8 }}>10.31.</div>
          © 2026 10.31 合同会社
        </footer>
      </div>
    </div>
  );
}
