// Charlie Chen — 個人作品集 / Portfolio (單檔 React 元件, 支援中英切換)
// 可直接當成 Vite 專案的 src/App.jsx 使用。無外部套件依賴。
import { useState } from "react";

// 收音/辨識網站、評測介面的實際網址(若校外連不到或跳安全警告,可刪掉對應連結)
const LINK_SITE = "https://120.126.151.159:56432/trans";
const LINK_DASH = "https://dmcair.ntpu.edu.tw/";
const AWARD_IMG = "/award.jpg";
const TOEIC_IMG = "/toeic.jpg";

// 技能(項目兩語系共用,只有分組名稱不同)
const SKILLS = [
  { zh: "程式語言", en: "Languages", items: ["Python", "JavaScript", "Dart"] },
  { zh: "AI / ML", en: "AI / ML", items: ["PyTorch", "LoRA / QLoRA", "Unsloth", "Ollama", "Gemma 3", "Llama 3.2"] },
  { zh: "後端", en: "Backend", items: ["FastAPI", "Flask"] },
  { zh: "前端", en: "Frontend", items: ["React", "Flutter"] },
  { zh: "資料庫", en: "Data", items: ["MongoDB"] },
  { zh: "工具", en: "Tools", items: ["Git", "Linux", "Nginx", "PM2"] },
];

const STACK = ["Gemma 3 4B", "QLoRA", "PyTorch", "Unsloth", "Ollama", "FastAPI", "Flask", "React", "MongoDB", "SenseVoice"];

const WAVE = [8, 14, 22, 34, 26, 44, 60, 40, 52, 72, 88, 64, 46, 30, 20, 33, 48, 68, 84, 100, 78, 54, 38, 24, 16, 28, 42, 58, 46, 32, 22, 36, 50, 30, 18, 12, 20, 14, 9];

const T = {
  zh: {
    nav: { about: "關於", education: "學歷", skills: "技能", projects: "專案", contact: "聯絡" },
    role: "軟體工程師 — AI · 全端 · 資料工程",
    lede: "從銀行行員轉身投入資訊工程,專注大型語言模型微調與全端系統實作。碩士論文以架構感知 QLoRA 打造個人化語音校正系統,把推論延遲砍到接近即時。",
    chips: ["資訊工程碩士", "2026 TWSC² Best Paper", "TOEIC 875"],
    aboutEyebrow: "關於我",
    aboutTitle: "從臨櫃到模型訓練",
    aboutParas: [
      "經濟系畢業後,我在合作金庫擔任臨櫃行員三年。每天經手大量交易與客戶,養成對數字與細節的高度嚴謹,以及在壓力下即時應對、與人清楚溝通的能力。",
      "任職期間逐漸對資訊工程產生濃厚興趣,最終決定辭去穩定工作、考取臺北大學資工所。碩士期間完成了從 AI 模型訓練、後端資料處理,到前端介面與行動應用的完整開發,並把系統優化到推論接近即時、可在行動端運作的程度。",
      "我希望投入後端、AI 或全端相關的軟體工程,做出能真正解決問題、幫到使用者的產品。",
    ],
    skillsEyebrow: "技能",
    skillsTitle: "技術棧",
    eduEyebrow: "學歷",
    eduTitle: "教育背景",
    edu: [
      { degree: "資訊工程學系 碩士", school: "國立臺北大學", period: "2024/9 – 2026/6", note: "碩士論文:基於大型語言模型與架構感知 QLoRA 之構音障礙者個人化語音校正方法" },
      { degree: "經濟學系 學士", school: "國立臺北大學", period: "2014/9 – 2018/6" },
    ],
    projEyebrow: "專案",
    projTitle: "AARA 語音矯正系統",
    projSub: "構音障礙者個人化語音校正",
    projMeta: "碩士論文 · 個人化語音校正 · 22 位受試者縱向評測",
    projIntro: "協助構音障礙者的語音校正系統:當語音辨識誤判患者發音時,系統自動修正為其原意,讓發音不清者能更順利地以語音與他人溝通。",
    metrics: [
      { k: "單句推論延遲", v: "1.349s → 0.710s", d: "約 −47%,壓進 1 秒內" },
      { k: "CER 字元錯誤率", v: "0.089 → 0.085", d: "越低越好" },
      { k: "SAR 語句準確率", v: "0.792 → 0.821", d: "越高越好" },
    ],
    bullets: [
      "系統前端皆為 Flask + React:患者端收音/辨識網站(網頁錄音→SenseVoice ASR→校正),以及 AARA 與 RAG 成效比對之評測/監控介面,即時呈現兩套管線的校正對照。",
      "原校正模組採檢索增強生成(RAG):即時檢索患者歷史語句作為參考再生成校正,惟有檢索延遲與語意碎片化的瓶頸。",
      "提出架構感知非對稱秩分配(全域注意力層 Rank 32、滑動窗層 Rank 4),將 QLoRA 微調資源精準導向最具語意影響力的參數。",
      "以微調後的個人化校正模型取代 RAG 模組,將外部檢索知識內化進模型;經 22 位受試者縱向評測,單句推論延遲由 1.349 秒降至 0.710 秒(約 47%),CER 由 0.089 降至 0.085、SAR 由 0.792 提升至 0.821。",
      "以 PyTorch、Unsloth、Ollama 完成 Gemma 3 4B 微調與部署,模型透過 FastAPI 整合進既有系統,並以 MongoDB 儲存個人化資料。",
      "本研究之階段性成果(以 Llama 3.2 為基礎之版本)榮獲 2026 TWSC² Best Paper Award。",
    ],
    linkSite: "收音 / 辨識網站",
    linkDash: "評測 / 監控介面",
    award: "Best Paper Award · 2026 臺灣雲端與服務計算研討會 (TWSC²)",
    toeic: "TOEIC 多益 875",
    awardCap: "點擊放大檢視獎狀",
    toeicCap: "點擊放大檢視成績單",
    app: {
      title: "行動語音校正 App",
      sub: "構音障礙者行動應用 · Flutter 跨平台",
      desc: "以 Flutter 跨平台開發,將患者的錄音與語音辨識介面整合成行動 App,讓患者直接在手機上完成錄音與辨識,操作更直覺;搭配量化後可離線運作的校正模型,反應接近即時。",
      tags: ["Flutter", "Dart", "iOS", "Android"],
    },
    contactEyebrow: "聯絡",
    contactTitle: "一起做點東西",
    contactText: "目前正在找後端、AI、全端相關的軟體工程職缺。有機會或想聊聊,歡迎來信。",
    langBtn: "EN",
  },
  en: {
    nav: { about: "About", education: "Education", skills: "Skills", projects: "Projects", contact: "Contact" },
    role: "Software Engineer — AI · Full-Stack · Data Engineering",
    lede: "From bank teller to software engineer, focused on large language model fine-tuning and full-stack development. My master's thesis built a personalized speech-correction system with architecture-aware QLoRA, cutting inference latency to near real-time.",
    chips: ["M.S. in CSIE", "2026 TWSC² Best Paper", "TOEIC 875"],
    aboutEyebrow: "About",
    aboutTitle: "From bank counter to model training",
    aboutParas: [
      "After graduating in economics, I worked as a bank teller at Taiwan Cooperative Bank for three years. Handling high volumes of transactions and customers built strong precision with numbers and detail, and the ability to respond quickly under pressure and communicate clearly.",
      "During those years I grew increasingly drawn to computer science, and eventually left my stable job to pursue a master's in CSIE at National Taipei University. Over the program I built end-to-end — from AI model training and backend data processing to frontend interfaces and mobile apps — and optimized the system to near real-time inference that runs on-device.",
      "I'm looking for backend, AI, or full-stack software engineering roles where I can build products that genuinely solve problems and help their users.",
    ],
    skillsEyebrow: "Skills",
    skillsTitle: "Tech Stack",
    eduEyebrow: "Education",
    eduTitle: "Education",
    edu: [
      { degree: "M.S., Computer Science & Information Engineering", school: "National Taipei University", period: "Sep 2024 – Jun 2026", note: "Thesis: Personalized Dysarthric Speech Correction based on Large Language Models and Architecture-aware QLoRA" },
      { degree: "B.A., Economics", school: "National Taipei University", period: "Sep 2014 – Jun 2018" },
    ],
    projEyebrow: "Projects",
    projTitle: "AARA Speech-Correction System",
    projSub: "Personalized Speech Correction for Dysarthria",
    projMeta: "Master's thesis · Personalized speech correction · 22-subject longitudinal evaluation",
    projIntro: "A speech-correction system for individuals with dysarthria: when speech recognition mishears a patient's utterance, the system automatically restores the intended meaning, helping those with unclear articulation communicate more smoothly.",
    metrics: [
      { k: "Inference latency / sentence", v: "1.349s → 0.710s", d: "~ −47%, under 1s" },
      { k: "CER (char error rate)", v: "0.089 → 0.085", d: "lower is better" },
      { k: "SAR (sentence accuracy)", v: "0.792 → 0.821", d: "higher is better" },
    ],
    bullets: [
      "Both frontends use Flask + React: a patient recording/recognition site (browser recording → SenseVoice ASR → correction) and an evaluation/monitoring dashboard comparing AARA vs. RAG pipelines in real time.",
      "The original correction used Retrieval-Augmented Generation (RAG) — retrieving a patient's historical utterances as references — which incurred retrieval latency and fragmented context.",
      "Proposed architecture-aware asymmetric rank allocation (Rank 32 for global-attention layers, Rank 4 for sliding-window), focusing QLoRA fine-tuning on the most semantically influential parameters.",
      "Replaced the RAG module with a fine-tuned personalized model, internalizing the retrieved knowledge; across 22 subjects, latency dropped 1.349s → 0.710s (~47%), CER 0.089 → 0.085, SAR 0.792 → 0.821.",
      "Fine-tuned and served Gemma 3 4B (PyTorch / Unsloth / Ollama), integrated via FastAPI into the existing system with MongoDB for personalized data.",
      "An earlier Llama 3.2-based version won the Best Paper Award at 2026 TWSC².",
    ],
    linkSite: "Recording / Recognition Site",
    linkDash: "Evaluation Dashboard",
    award: "Best Paper Award · 2026 Taiwan Symposium on Cloud and Services Computing (TWSC²)",
    toeic: "TOEIC 875",
    awardCap: "Click to view the certificate",
    toeicCap: "Click to view the score report",
    app: {
      title: "Mobile Speech-Correction App",
      sub: "Patient-facing mobile app · Flutter cross-platform",
      desc: "A cross-platform Flutter app that integrates the patient's recording and speech-recognition interface, letting patients record and get recognition directly on their phone; paired with a quantized, offline-capable correction model for near real-time response.",
      tags: ["Flutter", "Dart", "iOS", "Android"],
    },
    contactEyebrow: "Contact",
    contactTitle: "Let's build something",
    contactText: "I'm currently looking for backend, AI, and full-stack software engineering roles. Feel free to reach out.",
    langBtn: "中",
  },
};

function Wave() {
  return (
    <div className="wave" aria-hidden="true">
      {WAVE.map((h, i) => (
        <span key={i} style={{ height: `${h}%`, opacity: 0.35 + (h / 100) * 0.65 }} />
      ))}
    </div>
  );
}
function MailIcon() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>);
}
function GithubIcon() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>);
}
function LinkIcon() {
  return (<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>);
}

export default function App() {
  const [lang, setLang] = useState("zh");
  const t = T[lang];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg: #F4F6F5; --surface: #FFFFFF; --ink: #16211D; --muted: #59665F;
          --line: #DCE3DF; --teal: #0E7C6B; --teal-deep: #0A5C50; --gold: #A9762A;
          --display: 'Space Grotesk', 'Noto Sans TC', sans-serif;
          --body: 'IBM Plex Sans', 'Noto Sans TC', sans-serif;
        }
        .page { background: var(--bg); color: var(--ink); font-family: var(--body);
          line-height: 1.7; -webkit-font-smoothing: antialiased; min-height: 100vh; }
        .wrap { max-width: 860px; margin: 0 auto; padding: 0 28px; }
        a { color: inherit; }
        ::selection { background: rgba(14,124,107,.18); }

        nav { position: sticky; top: 0; z-index: 20; background: rgba(244,246,245,.82);
          backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
        .nav-in { max-width: 860px; margin: 0 auto; padding: 14px 28px; display: flex;
          align-items: center; justify-content: space-between; }
        .nav-name { font-family: var(--display); font-weight: 600; letter-spacing: -.01em; }
        .nav-right { display: flex; align-items: center; gap: 22px; }
        .nav-links { display: flex; gap: 22px; }
        .nav-links a { font-size: 14px; color: var(--muted); text-decoration: none; transition: color .15s; }
        .nav-links a:hover { color: var(--teal-deep); }
        .lang-btn { font-family: var(--display); font-size: 13px; font-weight: 600; cursor: pointer;
          border: 1px solid var(--line); background: var(--surface); color: var(--teal-deep);
          padding: 5px 12px; border-radius: 999px; transition: all .15s; }
        .lang-btn:hover { border-color: var(--teal); background: rgba(14,124,107,.06); }
        @media (max-width: 620px) { .nav-links { display: none; } }

        .hero { padding: 76px 0 60px; border-bottom: 1px solid var(--line); }
        .hero h1 { font-family: var(--display); font-size: clamp(38px, 7vw, 62px);
          font-weight: 700; letter-spacing: -.03em; line-height: 1.02; }
        .hero .en { color: var(--teal-deep); }
        .hero .role { margin-top: 18px; font-size: clamp(16px,2.4vw,19px); color: var(--muted); font-weight: 500; }
        .hero .lede { margin-top: 20px; max-width: 60ch; font-size: 17px; }
        .chips { margin-top: 26px; display: flex; flex-wrap: wrap; gap: 10px; }
        .chip { font-size: 13px; padding: 6px 12px; border: 1px solid var(--line);
          border-radius: 999px; background: var(--surface); color: var(--muted); }
        .chip.gold { color: var(--gold); border-color: rgba(169,118,42,.35); background: rgba(169,118,42,.06); font-weight: 500; }
        .wave { display: flex; align-items: flex-end; gap: 3px; height: 64px; margin-top: 38px; }
        .wave span { flex: 1; background: var(--teal); border-radius: 2px; min-height: 3px; }

        section { padding: 66px 0; border-bottom: 1px solid var(--line); }
        .eyebrow { font-family: var(--display); font-size: 13px; font-weight: 600; color: var(--teal); letter-spacing: .04em; }
        h2 { font-family: var(--display); font-size: clamp(24px,3.6vw,30px); font-weight: 600; letter-spacing: -.02em; margin: 8px 0 26px; }
        .about p { max-width: 64ch; margin-bottom: 16px; font-size: 16.5px; }
        .about strong { color: var(--teal-deep); font-weight: 600; }

        .edu-item { margin-bottom: 24px; }
        .edu-item:last-child { margin-bottom: 0; }
        .edu-degree { font-family: var(--display); font-weight: 600; font-size: 17px; }
        .edu-meta { color: var(--muted); font-size: 14.5px; margin-top: 3px; }
        .edu-note { font-size: 14.5px; margin-top: 9px; padding-left: 14px; border-left: 2px solid var(--teal); color: var(--ink); max-width: 60ch; }

        .skills-grid { display: grid; grid-template-columns: 140px 1fr; gap: 10px 22px; }
        .skills-grid .g { font-family: var(--display); font-weight: 600; color: var(--ink); padding-top: 3px; }
        .tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag { font-size: 13.5px; padding: 5px 11px; background: var(--surface); border: 1px solid var(--line); border-radius: 7px; }
        @media (max-width: 560px) { .skills-grid { grid-template-columns: 1fr; gap: 4px 0; } .skills-grid .g { padding-top: 14px; } }

        .proj { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
        .proj-head { padding: 26px 28px 22px; border-bottom: 1px solid var(--line); }
        .proj-title { font-family: var(--display); font-size: 21px; font-weight: 600; letter-spacing: -.01em; }
        .proj-sub { color: var(--muted); font-size: 14px; margin-top: 4px; }
        .proj-body { padding: 24px 28px 28px; }
        .proj-body p { max-width: 62ch; margin-bottom: 14px; font-size: 15.5px; }
        .proj-body ul { list-style: none; margin: 4px 0 20px; }
        .proj-body li { position: relative; padding-left: 18px; margin-bottom: 11px; font-size: 15px; max-width: 64ch; }
        .proj-body li::before { content: ""; position: absolute; left: 0; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: var(--teal); }
        .proj-body li strong { color: var(--teal-deep); font-weight: 600; }
        .proj-links { display: flex; flex-wrap: wrap; gap: 10px; margin: 2px 0 20px; }
        .proj-links a { display: inline-flex; align-items: center; gap: 7px; font-size: 13.5px;
          color: var(--teal-deep); text-decoration: none; border: 1px solid var(--line);
          background: var(--surface); padding: 7px 13px; border-radius: 8px; transition: all .15s; }
        .proj-links a:hover { border-color: var(--teal); background: rgba(14,124,107,.06); }
        .award { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px;
          color: var(--gold); background: rgba(169,118,42,.07); border: 1px solid rgba(169,118,42,.3);
          padding: 6px 12px; border-radius: 999px; font-weight: 500; }
        .badges { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
        .cred { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px;
          color: var(--teal-deep); background: rgba(14,124,107,.06); border: 1px solid rgba(14,124,107,.28);
          padding: 6px 12px; border-radius: 999px; font-weight: 500; }

        /* 證書圖片：獎狀 + 多益成績單並排兩欄，手機自動變一欄 */
        .cert-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
        .cert-item a { display: block; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; transition: all .15s; }
        .cert-item img { display: block; width: 100%; }
        .cert-item .cap { font-size: 12px; color: var(--muted); margin-top: 7px; }
        .cert-item.cert-gold a:hover { border-color: var(--gold); box-shadow: 0 6px 22px rgba(169,118,42,.16); }
        .cert-item.cert-teal a:hover { border-color: var(--teal); box-shadow: 0 6px 22px rgba(14,124,107,.16); }
        @media (max-width: 560px) { .cert-grid { grid-template-columns: 1fr; } }

        .metrics { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 1px; background: var(--line);
          border: 1px solid var(--line); border-radius: 12px; overflow: hidden; margin: 4px 0 22px; }
        .metric { background: var(--surface); padding: 18px 20px; }
        .metric .k { font-size: 12.5px; color: var(--muted); }
        .metric .v { font-family: var(--display); font-size: 23px; font-weight: 700; letter-spacing: -.02em; margin-top: 4px; color: var(--ink); }
        .metric .d { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
        @media (max-width: 560px) { .metrics { grid-template-columns: 1fr 1fr; } }
        .stack { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 6px; }
        .stack .tag { font-size: 12.5px; }

        .contact p { max-width: 54ch; margin-bottom: 22px; font-size: 16.5px; }
        .btns { display: flex; flex-wrap: wrap; gap: 12px; }
        .btn { display: inline-flex; align-items: center; gap: 9px; font-size: 15px; padding: 11px 18px; border-radius: 10px; text-decoration: none; transition: all .15s; }
        .btn.primary { background: var(--teal-deep); color: #fff; }
        .btn.primary:hover { background: var(--teal); }
        .btn.ghost { border: 1px solid var(--line); background: var(--surface); color: var(--ink); }
        .btn.ghost:hover { border-color: var(--teal); color: var(--teal-deep); }
        a.btn:focus-visible, .nav-links a:focus-visible, .lang-btn:focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; }

        footer { padding: 30px 0 44px; }
        footer .wrap { color: var(--muted); font-size: 13.5px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
      `}</style>

      <div className="page">
        <nav>
          <div className="nav-in">
            <span className="nav-name">陳靖澄 · Charlie</span>
            <div className="nav-right">
              <div className="nav-links">
                <a href="#about">{t.nav.about}</a>
                <a href="#education">{t.nav.education}</a>
                <a href="#skills">{t.nav.skills}</a>
                <a href="#projects">{t.nav.projects}</a>
                <a href="#contact">{t.nav.contact}</a>
              </div>
              <button className="lang-btn" onClick={() => setLang(lang === "zh" ? "en" : "zh")} aria-label="Switch language">
                {t.langBtn}
              </button>
            </div>
          </div>
        </nav>

        <header className="hero">
          <div className="wrap">
            <h1>陳靖澄<br /><span className="en">Ching-Cheng (Charlie) Chen</span></h1>
            <p className="role">{t.role}</p>
            <p className="lede">{t.lede}</p>
            <div className="chips">
              <span className="chip">{t.chips[0]}</span>
              <span className="chip gold">{t.chips[1]}</span>
              <span className="chip">{t.chips[2]}</span>
            </div>
            <Wave />
          </div>
        </header>

        <main>
          <section id="about" className="about">
            <div className="wrap">
              <div className="eyebrow">{t.aboutEyebrow}</div>
              <h2>{t.aboutTitle}</h2>
              {t.aboutParas.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          <section id="education">
            <div className="wrap">
              <div className="eyebrow">{t.eduEyebrow}</div>
              <h2>{t.eduTitle}</h2>
              {t.edu.map((e, i) => (
                <div className="edu-item" key={i}>
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-meta">{e.school} · {e.period}</div>
                  {e.note && <div className="edu-note">{e.note}</div>}
                </div>
              ))}
            </div>
          </section>

          <section id="skills">
            <div className="wrap">
              <div className="eyebrow">{t.skillsEyebrow}</div>
              <h2>{t.skillsTitle}</h2>
              <div className="skills-grid">
                {SKILLS.flatMap((s) => [
                  <div className="g" key={s.en + "-g"}>{lang === "zh" ? s.zh : s.en}</div>,
                  <div className="tags" key={s.en + "-t"}>
                    {s.items.map((it) => <span className="tag" key={it}>{it}</span>)}
                  </div>,
                ])}
              </div>
            </div>
          </section>

          <section id="projects">
            <div className="wrap">
              <div className="eyebrow">{t.projEyebrow}</div>
              <h2>{t.projTitle}</h2>
              <div className="proj">
                <div className="proj-head">
                  <div className="proj-title">{t.projSub}</div>
                  <div className="proj-sub">{t.projMeta}</div>
                </div>
                <div className="proj-body">
                  <p>{t.projIntro}</p>

                  <div className="metrics">
                    {t.metrics.map((m, i) => (
                      <div className="metric" key={i}>
                        <div className="k">{m.k}</div>
                        <div className="v">{m.v}</div>
                        <div className="d">{m.d}</div>
                      </div>
                    ))}
                  </div>

                  <ul>
                    {t.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>

                  <div className="proj-links">
                    <a href={LINK_SITE} target="_blank" rel="noreferrer"><LinkIcon /> {t.linkSite}</a>
                    <a href={LINK_DASH} target="_blank" rel="noreferrer"><LinkIcon /> {t.linkDash}</a>
                  </div>

                  <div className="stack">
                    {STACK.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>

                  <div className="badges">
                    <span className="award">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M8.2 13.5 7 22l5-3 5 3-1.2-8.5" /></svg>
                      {t.award}
                    </span>
                    <span className="cred">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>
                      {t.toeic}
                    </span>
                  </div>

                  <div className="cert-grid">
                    <div className="cert-item cert-gold">
                      <a href={AWARD_IMG} target="_blank" rel="noreferrer">
                        <img src={AWARD_IMG} alt={t.award} />
                      </a>
                      <div className="cap">{t.awardCap}</div>
                    </div>
                    <div className="cert-item cert-teal">
                      <a href={TOEIC_IMG} target="_blank" rel="noreferrer">
                        <img src={TOEIC_IMG} alt={t.toeic} />
                      </a>
                      <div className="cap">{t.toeicCap}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="proj" style={{ marginTop: 20 }}>
                <div className="proj-head">
                  <div className="proj-title">{t.app.title}</div>
                  <div className="proj-sub">{t.app.sub}</div>
                </div>
                <div className="proj-body">
                  <p>{t.app.desc}</p>
                  <div className="stack">
                    {t.app.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="contact">
            <div className="wrap">
              <div className="eyebrow">{t.contactEyebrow}</div>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
              <div className="btns">
                <a className="btn primary" href="mailto:charlie822330@gmail.com"><MailIcon /> charlie822330@gmail.com</a>
                <a className="btn ghost" href="https://github.com/charlie82233" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
              </div>
            </div>
          </section>
        </main>

        <footer>
          <div className="wrap">
            <span>© 2026 陳靖澄 Ching-Cheng Chen</span>
            <span>Built with React &amp; Vite · Auto-deployed via GitHub Actions</span>
          </div>
        </footer>
      </div>
    </>
  );
}