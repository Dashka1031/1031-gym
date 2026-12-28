import { useState } from "react";
const trainerImg = "/trainer.png";
const lineQr = "/line-qr.png";
const tiktokQr = "/tiktok-qr.png";
const instagramQr = "/instagram-qr.png";

const T = {
  ja: {
    hero_sub: "自宅で受けられる、マンツーマンのパーソナルトレーニング",
    hero_h1: "オンライン\nレッスン",
    hero_cta: "LINEで無料相談する",
    hero_note: "初回カウンセリング無料",
    about_label: "ONLINE LESSON",
    about_h2: "どこにいても、プロの指導を。",
    about_p: "ジムに通う時間がなくても大丈夫。ビデオ通話で、あなたの目標と体力に合わせたトレーニングを一対一で指導します。",
    features: [
      { title: "ライブ指導", desc: "ビデオ通話でフォームをリアルタイムにチェック。ケガを防ぎ、効果的に身体を動かせます。" },
      { title: "オーダーメイドのプログラム", desc: "目標・体力・生活スタイルに合わせたメニューを作成します。自宅でも、ジムでも取り組めます。" },
      { title: "食事・栄養サポート", desc: "LINEで食事の相談ができます。無理な制限ではなく、続けられる食習慣を一緒に作ります。" },
      { title: "全国どこからでも", desc: "インターネットとスマホ・パソコンがあれば受講できます。移動時間もかかりません。" },
    ],
    flow_label: "HOW IT WORKS",
    flow_h2: "ご利用の流れ",
    flows: [
      { title: "LINEで申し込み", desc: "下のQRコードまたはお電話でご連絡ください。" },
      { title: "無料カウンセリング", desc: "目標やお悩みをお聞きし、内容・料金をご説明します。" },
      { title: "レッスン開始", desc: "日程を決めて、ビデオ通話でレッスンをスタートします。" },
    ],
    price_h2: "料金について",
    price_p: "料金・お支払い方法は、LINEまたはお電話でご案内します。まずはお気軽にご相談ください。",
    contact_h2: "お申し込み・ご相談",
    contact_p: "初回カウンセリングは無料です。",
    lang_toggle: "English",
  },
  en: {
    hero_sub: "One-on-one personal training, from the comfort of your home",
    hero_h1: "Online\nLessons",
    hero_cta: "Free Consultation on LINE",
    hero_note: "First consultation is free",
    about_label: "ONLINE LESSON",
    about_h2: "Expert coaching, wherever you are.",
    about_p: "No time to get to a gym? No problem. Train one-on-one over video call, with a program built around your goals and fitness level.",
    features: [
      { title: "Live Coaching", desc: "Your form is checked in real time over video, so you train safely and effectively." },
      { title: "Custom Programs", desc: "A plan tailored to your goals, fitness level and lifestyle — at home or at the gym." },
      { title: "Nutrition Support", desc: "Ask about your meals on LINE. We build eating habits you can keep, without extreme restrictions." },
      { title: "From Anywhere", desc: "All you need is the internet and a phone or computer. No commute." },
    ],
    flow_label: "HOW IT WORKS",
    flow_h2: "Getting Started",
    flows: [
      { title: "Contact us on LINE", desc: "Scan the QR code below or give us a call." },
      { title: "Free consultation", desc: "We hear your goals and explain the content and pricing." },
      { title: "Start your lessons", desc: "Pick a schedule and begin training over video call." },
    ],
    price_h2: "Pricing",
    price_p: "We'll go over pricing and payment by LINE or phone. Feel free to ask anything.",
    contact_h2: "Sign Up / Contact",
    contact_p: "Your first consultation is free.",
    lang_toggle: "日本語",
  },
};

const peach = "#F7EBE1";
const cream = "#FAF3E6";
const ink = "#111";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Site() {
  const [lang, setLang] = useState("ja");
  const t = T[lang];

  return (
    <div style={{ fontFamily: "'Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif", background: "#fff", color: ink, lineHeight: 1.8 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Noto+Sans+JP:wght@300;400;500;900&family=Archivo+Black&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{margin:0;}
        .script{font-family:'Great Vibes','Snell Roundhand',cursive;font-weight:400;}
        .heavy{font-family:'Archivo Black','Noto Sans JP',sans-serif;font-weight:900;}
        .eyebrow{font-size:11px;letter-spacing:.45em;text-transform:uppercase;margin-bottom:28px;text-align:center;}
        .btn{background:${ink};color:#fff;border:1px solid ${ink};padding:14px 34px;font-size:13px;letter-spacing:.12em;cursor:pointer;font-family:inherit;transition:all .25s;text-decoration:none;display:inline-block;}
        .btn:hover{background:#333;}
        .top{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:20px 28px;pointer-events:none;}
        .top > *{pointer-events:auto;}
        .logo{font-family:'Archivo Black',sans-serif;font-size:18px;letter-spacing:.12em;cursor:pointer;}
        .lang{background:transparent;border:none;font-size:12px;letter-spacing:.1em;cursor:pointer;font-family:inherit;color:${ink};}
        .lang:hover{text-decoration:underline;}
        .field-card{background:#fff;padding:18px;text-align:center;}
        .field-card img{width:120px;height:120px;object-fit:contain;display:block;margin:0 auto 8px;}
        @keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
        .fade{animation:up .9s ease both;}
        @media(max-width:760px){
          .hero-grid{grid-template-columns:1fr!important;}
          .hero-photo{height:380px!important;order:-1;}
          .feat{grid-template-columns:1fr!important;}
          .qrs{grid-template-columns:1fr!important;}
          .top{padding:16px 18px;}
        }
      `}</style>

      <div className="top">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Dashka</div>
        <button className="lang" onClick={() => setLang(l => (l === "ja" ? "en" : "ja"))}>{t.lang_toggle}</button>
      </div>

      {/* HERO */}
      <section style={{ minHeight: "100vh", background: peach, display: "flex", alignItems: "center", padding: "90px 6vw 50px" }}>
        <div className="hero-grid fade" style={{ maxWidth: 1100, width: "100%", margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <div className="script" style={{ fontSize: "clamp(56px,9vw,110px)", color: "#fff", lineHeight: 1, marginBottom: -8 }}>Welcome</div>
            <h1 className="heavy" style={{ fontSize: "clamp(34px,6vw,72px)", lineHeight: 1.15, whiteSpace: "pre-line", marginBottom: 20 }}>{t.hero_h1}</h1>
            <p style={{ fontSize: 14, fontWeight: 500, maxWidth: 440, marginBottom: 28, lineHeight: 1.9 }}>{t.hero_sub}</p>
            <button className="btn" onClick={() => scrollTo("contact")}>{t.hero_cta}</button>
            <div style={{ fontSize: 12, letterSpacing: ".1em", marginTop: 14, color: "#555" }}>{t.hero_note}</div>
          </div>
          <div className="hero-photo" style={{ height: 560, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <img src={trainerImg} alt="Dashka" style={{ height: "100%", maxWidth: "100%", objectFit: "contain", display: "block" }} />
          </div>
        </div>
      </section>

      {/* ABOUT + FEATURES */}
      <section style={{ padding: "110px 6vw", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="eyebrow">{t.about_label}</div>
          <h2 className="heavy" style={{ fontSize: "clamp(22px,3.4vw,36px)", textAlign: "center", marginBottom: 24, lineHeight: 1.4 }}>{t.about_h2}</h2>
          <p style={{ fontSize: 14, color: "#444", textAlign: "center", maxWidth: 560, margin: "0 auto 64px", lineHeight: 2 }}>{t.about_p}</p>
          <div className="feat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px 56px" }}>
            {t.features.map((f, i) => (
              <div key={i} style={{ borderTop: `1px solid ${ink}`, paddingTop: 18 }}>
                <div style={{ fontSize: 12, letterSpacing: ".2em", color: "#999", marginBottom: 8 }}>0{i + 1}</div>
                <h3 className="heavy" style={{ fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: "#555", lineHeight: 1.9 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOW */}
      <section style={{ padding: "100px 6vw", background: cream }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="eyebrow">{t.flow_label}</div>
          <h2 className="heavy" style={{ fontSize: "clamp(20px,3vw,30px)", textAlign: "center", marginBottom: 48 }}>{t.flow_h2}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 32 }}>
            {t.flows.map((f, i) => (
              <div key={i}>
                <div className="script" style={{ fontSize: 54, color: "#E5CBB6", lineHeight: 1, marginBottom: 6 }}>{i + 1}</div>
                <div className="heavy" style={{ fontSize: 14, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "#444", lineHeight: 1.9 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE + CONTACT */}
      <section id="contact" style={{ padding: "110px 6vw", background: peach }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <h2 className="heavy" style={{ fontSize: "clamp(18px,2.6vw,26px)", marginBottom: 12 }}>{t.price_h2}</h2>
          <p style={{ fontSize: 13, color: "#444", marginBottom: 64 }}>{t.price_p}</p>

          <div className="script" style={{ fontSize: "clamp(48px,7vw,76px)", color: "#fff", lineHeight: 1 }}>Contact</div>
          <h2 className="heavy" style={{ fontSize: "clamp(18px,2.6vw,26px)", margin: "6px 0 10px" }}>{t.contact_h2}</h2>
          <p style={{ fontSize: 13, color: "#444", marginBottom: 36 }}>{t.contact_p}</p>

          <div className="qrs" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 36 }}>
            <div className="field-card"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>LINE</div><img src={lineQr} alt="LINE QR" /></div>
            <div className="field-card"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>INSTAGRAM</div><img src={instagramQr} alt="Instagram QR" /></div>
            <div className="field-card"><div style={{ fontSize: 11, letterSpacing: ".25em", marginBottom: 10 }}>TIKTOK</div><img src={tiktokQr} alt="TikTok QR" /></div>
          </div>

          <a href="tel:09087389899" className="heavy" style={{ color: ink, textDecoration: "none", fontSize: 20, letterSpacing: ".1em" }}>090-8738-9899</a>
        </div>
      </section>

      <footer style={{ background: "#fff", padding: "36px 6vw", textAlign: "center", fontSize: 11, letterSpacing: ".15em", color: "#777" }}>
        <div className="heavy" style={{ fontSize: 18, color: ink, marginBottom: 6 }}>Dashka</div>
        © 2026 Dashka
      </footer>
    </div>
  );
}
