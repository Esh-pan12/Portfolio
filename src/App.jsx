import { useState, useEffect, useRef } from "react";

/* ── Global styles injected once ── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root {
    width: 100%;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }
  html { scroll-behavior: smooth; }

  body.light {
    --accent:       #6b2945;
    --accent-h:     #9b3d65;
    --accent-pale:  #f5e8ed;
    --bg:           #ffffff;
    --bg2:          #f9f4f6;
    --bg3:          #f0e8ec;
    --card:         #ffffff;
    --text:         #1a1a1a;
    --text2:        #555555;
    --text3:        #999999;
    --border:       #e8d8de;
    --shadow:       0 8px 32px rgba(107,41,69,.12);
    --shadow-sm:    0 2px 12px rgba(107,41,69,.07);
  }
  body.dark {
    --accent:       #c4607e;
    --accent-h:     #e07c9c;
    --accent-pale:  #2a1520;
    --bg:           #0e080b;
    --bg2:          #1a0d14;
    --bg3:          #241018;
    --card:         #1a0d14;
    --text:         #f5e8ed;
    --text2:        #c9a0b4;
    --text3:        #7a5068;
    --border:       #3d1f2d;
    --shadow:       0 8px 32px rgba(0,0,0,.5);
    --shadow-sm:    0 2px 12px rgba(0,0,0,.3);
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    transition: background .3s, color .3s;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity:0; transform:translateY(24px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes pulse-ring {
    0%   { transform:scale(1);   opacity:.6; }
    100% { transform:scale(1.6); opacity:0; }
  }
  @keyframes float {
    0%,100% { transform:translateY(0px); }
    50%      { transform:translateY(-8px); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position:  200% 0; }
  }

  .fade-up { animation: fadeUp .6s ease both; }
  .float   { animation: float 4s ease-in-out infinite; }

  @media (max-width: 768px) {
    .sidebar { display: none !important; }
    .right-nav { display: none !important; }
    .main-content { margin-left: 0 !important; padding-right: 0 !important; }
    .hero-section { flex-direction: column !important; padding: 40px 24px 0 !important; text-align: center; }
    .hero-content { max-width: 100% !important; }
    .hero-content .hero-btns { justify-content: center; }
    .hero-photo { margin: 24px auto 0; }
    .section-pad { padding: 40px 24px !important; }
    .projects-grid { grid-template-columns: 1fr !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
    .form-row-grid { grid-template-columns: 1fr !important; }
    .mobile-nav { display: flex !important; }
  }

  .mobile-nav { display: none; }
`;

/* ── Data ── */
const DATA = {
  name: "Esha Pansare",
  title: "Full-Stack Developer",
  subtitle: "Software Developer | Full-Stack",
  bio: "Computer Engineering student building secure, scalable web applications using React, Next.js & Node.js — with hands-on startup and freelance project delivery experience.",
  email: "eshapansare05@gmail.com",
  phone: "+91 8108203692",
  location: "Pune, Maharashtra, India",
  linkedin: "https://linkedin.com/in/esha-pansare-6106ab290",
  github: "https://github.com/Esh-pan12",
  availability: "Open to Opportunities",

  languages: [
    { name: "Marathi", pct: 100 },
    { name: "Hindi",   pct: 100 },
    { name: "English", pct: 100 },
  ],

  coreSkills: [
    { name: "React.js",    pct: 90 },
    { name: "Next.js",     pct: 88 },
    { name: "Node.js",     pct: 85 },
    { name: "Tailwind CSS",pct: 88 },
    { name: "PostgreSQL",  pct: 78 },
  ],

  skillCategories: [
    { name: "Languages",      skills: [{ icon:"⚡", name:"JavaScript" },{ icon:"🔷", name:"TypeScript" },{ icon:"☕", name:"Java" }] },
    { name: "Frontend",       skills: [{ icon:"⚛️", name:"React.js" },{ icon:"▲", name:"Next.js" },{ icon:"🌐", name:"HTML5" },{ icon:"🎨", name:"CSS3" },{ icon:"💨", name:"Tailwind CSS" }] },
    { name: "Backend",        skills: [{ icon:"🟢", name:"Node.js" },{ icon:"🚂", name:"Express.js" },{ icon:"🔗", name:"REST APIs" }] },
    { name: "Databases",      skills: [{ icon:"🐘", name:"PostgreSQL" },{ icon:"🍃", name:"MongoDB" },{ icon:"🐬", name:"MySQL" },{ icon:"🗄️", name:"SQL" }] },
    { name: "Auth & Security",skills: [{ icon:"🔐", name:"JWT" },{ icon:"🔑", name:"OAuth 2.0" }] },
    { name: "Tools & Design", skills: [{ icon:"🐙", name:"Git / GitHub" },{ icon:"🎭", name:"Figma" }] },
  ],

  services: [
    { icon:"🖥️", name:"Full-Stack Development",      desc:"End-to-end web apps with React/Next.js frontends and Node/Express backends, connected to SQL or NoSQL databases." },
    { icon:"🎨", name:"Frontend Development",         desc:"Responsive, accessible UIs with React + Tailwind CSS, pixel-perfect from Figma — fast, clean and intuitive." },
    { icon:"🤖", name:"AI-Integrated Development",    desc:"Building products where AI is a core feature — like the AI moderation system powering Niyama's safe community space." },
    { icon:"🚀", name:"Freelance Project Delivery",   desc:"Full lifecycle ownership from requirements to deployment — delivering working products for real clients." },
  ],

  projects: [
    {
      name: "Niyama",
      role: "Founder & Full-Stack",
      desc: "Privacy-focused, community-driven women's health platform enabling anonymous thread-based discussions. Features RBAC, OAuth 2.0, and Redis-based caching for performance.",
      tags: ["Next.js","React","TypeScript","Node.js","PostgreSQL","Redis","OAuth 2.0","Tailwind"],
      color: "#6b2945",
      github: "https://github.com/Esh-pan12/NIYAMA.git",
      live: null,
    },
    {
      name: "PharmaLite",
      role: "Freelance Full-Stack",
      desc: "Full-stack pharmacy web app built for a freelance client — JWT + bcrypt auth, protected routes, RESTful API integration, and scalable dashboard architecture.",
      tags: ["MongoDB","Express.js","React.js","Node.js","JWT","bcrypt"],
      color: "#a0364f",
      github: null,
      live: "https://pharmalite.vercel.app/",
    },
    {
      name: "Grooviti",
      role: "Frontend & UI/UX",
      desc: "Community event listing & ticketing platform. Led frontend dev — Figma-to-React component conversion, reusable architecture, API integration with backend team.",
      tags: ["React.js","Tailwind CSS","Vite","Figma"],
      color: "#7c3355",
      github: null,
      live: "https://grooviti.com/",
    },
  ],

  experience: [
    {
      title: "Healthcare Intern",
      company: "Livo AarogyaAdhar Pvt. Ltd.",
      period: "Mar 2026 – Present",
      desc: "Recently joined as a Healthcare Intern. Details to be updated soon.",
      tags: [],
      current: true,
    },
    {
      title: "Web Development Intern",
      company: "Skill Craft Technology",
      period: "Jan 2026 – Feb 2026",
      desc: "Built responsive UI components with React. Developed landing pages and authentication flows. Created a task management app integrating reusable components and state management.",
      tags: ["JavaScript","React.js","UI Components","State Management"],
      current: false,
    },
  ],

  education: [
    { icon:"🎓", school:"Pimpri Chinchwad College of Engineering & Research", degree:"Bachelor of Computer Engineering", period:"2023 – 2027", grade:"CGPA 8.09" },
    { icon:"📚", school:"Narayana Junior College",                             degree:"Higher Secondary (HSC)",           period:"2021 – 2023", grade:"56.50%" },
    { icon:"🏫", school:"Holy Cross Convent School",                           degree:"Secondary School (SSC)",           period:"2020 – 2021", grade:"95.20%" },
  ],

  certifications: [
    { icon:"🌐", name:"Complete Web Development Course",        issuer:"Udemy — Hitesh Choudhary", date:"Mar 2026", hours:"100 hrs",  url:"https://ude.my/UC-357756c8-36d4-4e35-9d10-294f4e5004ec" },
    { icon:"🎓", name:"Java Full Stack Internship Credential",  issuer:"EduSkills Academy",         date:"Mar 2026", hours:"10 weeks", url:null },
    { icon:"☕", name:"Learn Java Programming — Beginner to Master", issuer:"Udemy — Abdul Bari",  date:"Jan 2026", hours:"61.5 hrs", url:"https://ude.my/UC-f04515b0-15cd-4fe8-83a0-0a32ffeb9797" },
    { icon:"🗄️", name:"Database Programming with SQL",          issuer:"Oracle Academy",            date:"Nov 2025", hours:null,      url:null },
  ],
};

/* ── Tiny hooks ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Sub-components ── */

function Bar({ pct, delay = 0, color = "var(--accent)" }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{ height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{
        height: "100%", borderRadius: 2,
        background: `linear-gradient(90deg, ${color}, var(--accent-h))`,
        width: vis ? `${pct}%` : "0%",
        transition: `width 1s ease ${delay}ms`,
      }} />
    </div>
  );
}

function SectionHeader({ label, title, sub }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <p style={{ fontSize: ".72rem", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 700, marginBottom: 6 }}>{label}</p>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 900, color: "var(--text)" }}>{title}</h2>
      {sub && <p style={{ color: "var(--text3)", fontSize: ".88rem", marginTop: 8, maxWidth: 520, lineHeight: 1.65 }}>{sub}</p>}
    </div>
  );
}

function Chip({ children, accent }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontSize: ".72rem", padding: "4px 11px", borderRadius: 6, border: "1.5px solid",
        borderColor: hov || accent ? "var(--accent)" : "var(--border)",
        background: hov || accent ? "var(--accent-pale)" : "var(--bg3)",
        color: hov || accent ? "var(--accent)" : "var(--text2)",
        fontWeight: 600, cursor: "default", transition: "all .2s",
        transform: hov ? "translateY(-2px)" : "none",
        display: "inline-block",
      }}
    >{children}</span>
  );
}

/* ── Sidebar ── */
function Sidebar() {
  return (
    <aside className="sidebar" style={{
      width: 260, minHeight: "100vh", background: "var(--card)",
      borderRight: "1px solid var(--border)", position: "sticky", top: 0,
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "40px 22px 32px", overflowY: "auto", maxHeight: "100vh",
      flexShrink: 0,
    }}>
      {/* Avatar */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <div style={{
          width: 96, height: 96, borderRadius: "50%",
          overflow: "hidden", boxShadow: "0 6px 24px rgba(107,41,69,.35)",
          border: "3px solid var(--accent)", flexShrink: 0,
        }}>
          <img src="/cut.jpg" alt="Esha Pansare" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        </div>
        <div style={{
          width: 14, height: 14, background: "#22c55e", borderRadius: "50%",
          position: "absolute", bottom: 4, right: 4,
          border: "2px solid var(--card)",
          boxShadow: "0 0 0 0 rgba(34,197,94,.4)",
          animation: "pulse-ring 1.8s ease-out infinite",
        }} />
      </div>

      <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", textAlign: "center" }}>{DATA.name}</p>
      <p style={{ fontSize: ".75rem", color: "var(--accent)", marginTop: 3, fontWeight: 600, letterSpacing: ".03em" }}>{DATA.subtitle}</p>

      {/* Socials */}
      <div style={{ display: "flex", gap: 9, margin: "16px 0" }}>
        <SocialBtn href={DATA.linkedin} title="LinkedIn" icon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        } />
        <SocialBtn href={DATA.github} title="GitHub" icon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        } />
        <SocialBtn href={`mailto:${DATA.email}`} title="Gmail" icon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.364l-6.545-4.636v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.273l6.545-4.636 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>
        } />
      </div>

      {/* Info tags */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {[
          ["Location", DATA.location.split(",")[0]],
          ["Phone",    DATA.phone],
          ["Freelance","Open to Opps."],
          ["Degree",   "B.E. Comp. Engg."],
        ].map(([l, v]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--accent-pale)", borderRadius: 6, padding: "6px 10px", fontSize: ".75rem" }}>
            <span style={{ background: "var(--accent)", color: "#fff", borderRadius: 4, padding: "1px 7px", fontSize: ".68rem", fontWeight: 700, whiteSpace: "nowrap" }}>{l}</span>
            <span style={{ color: "var(--text2)" }}>{v}</span>
          </div>
        ))}
      </div>

      <SidebarSection title="Languages">
        {DATA.languages.map((l, i) => (
          <div key={l.name} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".75rem", color: "var(--text2)", marginBottom: 4 }}>
              <span>{l.name}</span><span>{l.pct}%</span>
            </div>
            <Bar pct={l.pct} delay={i * 100} />
          </div>
        ))}
      </SidebarSection>

      <SidebarSection title="Core Skills">
        {DATA.coreSkills.map((s, i) => (
          <div key={s.name} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".75rem", color: "var(--text2)", marginBottom: 4 }}>
              <span>{s.name}</span><span>{s.pct}%</span>
            </div>
            <Bar pct={s.pct} delay={i * 80} />
          </div>
        ))}
      </SidebarSection>


      <a
        href={"https://drive.google.com/uc?export=download&id=1p4VNhcWYm8SJkPYViazyfAARsmfi9GfW"}
        target="_blank"
        rel="noreferrer"
        style={{
          width: "100%", marginTop: 24, background: "var(--accent)", color: "#fff",
          borderRadius: 8, padding: "11px 0", fontSize: ".82rem", fontWeight: 700,
          textAlign: "center", textDecoration: "none", letterSpacing: ".04em",
          textTransform: "uppercase", display: "block",
          transition: "background .2s, transform .15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "var(--accent-h)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.transform = "none"; }}
      >⬇ Download CV</a>
    </aside>
  );
}

function SidebarSection({ title, children }) {
  return (
    <div style={{ width: "100%", marginBottom: 4 }}>
      <p style={{ fontSize: ".72rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text3)", margin: "18px 0 10px" }}>{title}</p>
      {children}
    </div>
  );
}

function SocialBtn({ href, title, icon }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noreferrer" title={title}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width: 36, height: 36, borderRadius: 10,
        background: hov ? "var(--accent)" : "var(--accent-pale)",
        color: hov ? "#fff" : "var(--accent)",
        display: "flex", alignItems: "center", justifyContent: "center",
        textDecoration: "none",
        transition: "all .2s", transform: hov ? "translateY(-2px)" : "none",
        boxShadow: hov ? "var(--shadow-sm)" : "none",
      }}
    >{icon}</a>
  );
}

/* ── Right nav ── */
const NAV_ITEMS = [
  { id: "hero",           icon: "🏠" },
  { id: "services",       icon: "⭐" },
  { id: "skills",         icon: "🛠️" },
  { id: "projects",       icon: "📁" },
  { id: "experience",     icon: "💼" },
  { id: "certifications", icon: "📜" },
  { id: "education",      icon: "🎓" },
  { id: "contact",        icon: "✉️" },
];

function RightNav({ active }) {
  return (
    <nav className="right-nav" style={{
      position: "fixed", right: 0, top: "50%", transform: "translateY(-50%)",
      display: "flex", flexDirection: "column", gap: 4,
      padding: "14px 8px", background: "var(--card)",
      borderLeft: "1px solid var(--border)", borderRadius: "12px 0 0 12px",
      zIndex: 200, boxShadow: "var(--shadow-sm)",
    }}>
      {NAV_ITEMS.map(n => (
        <a key={n.id} href={`#${n.id}`}
          style={{
            width: 36, height: 36, borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1rem", textDecoration: "none",
            background: active === n.id ? "var(--accent)" : "transparent",
            transition: "background .2s, transform .15s",
            cursor: "pointer",
          }}
          onMouseEnter={e => { if (active !== n.id) e.currentTarget.style.background = "var(--accent-pale)"; }}
          onMouseLeave={e => { if (active !== n.id) e.currentTarget.style.background = "transparent"; }}
          title={n.id.charAt(0).toUpperCase() + n.id.slice(1)}
        >{n.icon}</a>
      ))}
    </nav>
  );
}

/* ── Hero ── */
const TIMELINE = [
  {
    era: "Past",
    icon: "📖",
    label: "Where I've been",
    color: "var(--text3)",
    heading: "Built. Shipped. Learned.",
    body: "I started by doing — not just studying. As a freelance developer I took a client's idea from zero to a deployed full-stack pharmacy app, owning every layer: auth, API, UI, deployment. Around the same time I joined Grooviti as part of the founding team, converting Figma designs into production React components for a real community platform with real users. Early on I also interned at Skill Craft Technology, where I built UIs, landing pages and auth flows that actually went live. These weren't side projects. They were the real thing.",
  },
  {
    era: "Present",
    icon: "⚡",
    label: "What I'm building now",
    color: "var(--accent)",
    heading: "Solving a problem that matters.",
    body: "Right now I'm the founder and sole full-stack developer behind Niyama — a privacy-first, community-driven women's health platform. The idea came from a simple observation: women have nowhere safe to talk about stigmatised health topics openly. So I built one. Niyama runs on Next.js, Node.js, PostgreSQL and Redis, with OAuth 2.0, RBAC and AI-powered content moderation to keep the space safe. Every architectural decision — from anonymous thread design to session handling — is made with privacy and scale in mind. I'm a 3rd-year Computer Engineering student doing this alongside college.",
  },
  {
    era: "Future",
    icon: "🚀",
    label: "Where I'm headed",
    color: "var(--accent-h)",
    heading: "AI is the next frontier.",
    body: "Building Niyama gave me a taste of applied AI — the moderation system uses AI to flag harmful content in real time, and seeing that work in production hooked me. I want to go deeper. My goal is to explore the intersection of full-stack engineering and generative AI: building products where LLMs aren't a gimmick but a core part of the experience. I want to work with teams pushing the boundaries of what AI-powered applications can do — and eventually, build one of my own.",
  },
];

function Hero() {
  const [active, setActive] = useState(1); // default: Present

  return (
    <section id="hero" className="hero-section" style={{
      padding: "60px 60px 0", position: "relative", overflow: "hidden",
      borderBottom: "1px solid var(--border)",
    }}>
      {/* BG blob */}
      <div style={{ position: "absolute", top: -100, right: 100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-pale) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Top: name + avatar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 48, zIndex: 1, position: "relative", flexWrap: "wrap", gap: 32 }}>
        <div>
          <p className="fade-up" style={{ fontSize: ".78rem", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text3)", marginBottom: 8 }}>Hello, I'm</p>
          <h1 className="fade-up" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.4rem,5vw,3.6rem)", fontWeight: 900, lineHeight: 1.05, color: "var(--text)", animationDelay: ".1s" }}>
            Esha<br/><span style={{ color: "var(--accent)" }}>Pansare</span>
          </h1>
          <p className="fade-up" style={{ color: "var(--text2)", fontSize: ".88rem", marginTop: 12, lineHeight: 1.6, maxWidth: 380, animationDelay: ".2s" }}>
            Full-Stack Developer · Computer Engineering Student · Builder
          </p>
          <div className="fade-up" style={{ display: "flex", gap: 12, marginTop: 24, animationDelay: ".3s" }}>
            <Btn href="#contact" primary>Hire Me →</Btn>
            <Btn href={"https://drive.google.com/uc?export=download&id=1p4VNhcWYm8SJkPYViazyfAARsmfi9GfW"} target="_blank">⬇ Download CV</Btn>
          </div>
        </div>
        <div className="float hero-photo" style={{
          width: 200, height: 240, flexShrink: 0, zIndex: 1,
          borderRadius: "20px 56px 20px 56px",
          position: "relative", overflow: "hidden",
          boxShadow: "0 12px 40px rgba(107,41,69,.25)",
          border: "3px solid var(--accent)",
        }}>
          <img src="/IMG_4498.jpg" alt="Esha Pansare" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
        </div>
      </div>

      {/* Timeline tabs */}
      <div style={{ display: "flex", gap: 0, borderTop: "1px solid var(--border)", marginLeft: -60, marginRight: -60, paddingLeft: 60, position: "relative", zIndex: 1 }}>
        {TIMELINE.map((t, i) => (
          <button key={t.era} onClick={() => setActive(i)}
            style={{
              flex: 1, padding: "14px 20px", border: "none", cursor: "pointer",
              background: active === i ? "var(--accent-pale)" : "transparent",
              borderBottom: active === i ? `3px solid var(--accent)` : "3px solid transparent",
              borderRight: i < 2 ? "1px solid var(--border)" : "none",
              transition: "all .2s",
              display: "flex", alignItems: "center", gap: 10,
            }}>
            <span style={{ fontSize: "1.1rem" }}>{t.icon}</span>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: ".68rem", letterSpacing: ".1em", textTransform: "uppercase", color: active === i ? "var(--accent)" : "var(--text3)", fontWeight: 700 }}>{t.era}</p>
              <p style={{ fontSize: ".78rem", color: active === i ? "var(--text)" : "var(--text2)", fontWeight: 600, marginTop: 1 }}>{t.label}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Timeline content panel */}
      <div style={{
        marginLeft: -60, marginRight: -60, padding: "40px 60px 48px",
        background: "var(--bg2)", borderBottom: "1px solid var(--border)",
        minHeight: 180,
      }}>
        <div key={active} style={{ animation: "fadeUp .4s ease both" }}>
          <p style={{
            fontSize: ".68rem", letterSpacing: ".14em", textTransform: "uppercase",
            color: "var(--accent)", fontWeight: 700, marginBottom: 10,
          }}>{TIMELINE[active].era} ·&nbsp;{TIMELINE[active].label}</p>
          <h3 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.2rem,2.5vw,1.6rem)",
            fontWeight: 900, color: "var(--text)", marginBottom: 14,
          }}>{TIMELINE[active].heading}</h3>
          <p style={{
            fontSize: ".88rem", color: "var(--text2)", lineHeight: 1.8,
            maxWidth: 780,
          }}>{TIMELINE[active].body}</p>
        </div>
      </div>
    </section>
  );
}

function Btn({ children, href, primary, target }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target={target || "_self"} rel={target === "_blank" ? "noreferrer" : undefined}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        padding: primary ? "13px 28px" : "11px 26px",
        background: primary ? (hov ? "var(--accent-h)" : "var(--accent)") : "transparent",
        color: primary ? "#fff" : (hov ? "#fff" : "var(--accent)"),
        border: primary ? "none" : "2px solid var(--accent)",
        borderRadius: 9, fontFamily: "'DM Sans', sans-serif",
        fontSize: ".88rem", fontWeight: 700, cursor: "pointer",
        textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
        transition: "all .2s", transform: hov ? "translateY(-2px)" : "none",
        boxShadow: hov && primary ? "var(--shadow-sm)" : "none",
        letterSpacing: ".02em",
        ...((!primary && hov) && { background: "var(--accent)" }),
      }}
    >{children}</a>
  );
}


/* ── Skills ── */
function Skills() {
  return (
    <section id="skills" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="What I Work With" title="Skills" sub="A full-stack toolkit built through real projects — not just coursework." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
        {DATA.skillCategories.map((cat, ci) => (
          <SkillCategoryCard key={cat.name} cat={cat} delay={ci * 60} />
        ))}
      </div>
    </section>
  );
}

function SkillCategoryCard({ cat, delay }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{
      background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px",
      opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
      transition: `opacity .4s ease ${delay}ms, transform .4s ease ${delay}ms`,
    }}>
      <p style={{ fontSize: ".72rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>{cat.name}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {cat.skills.map(s => <SkillChip key={s.name} icon={s.icon} name={s.name} />)}
      </div>
    </div>
  );
}

function SkillChip({ icon, name }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "6px 12px", borderRadius: 8,
        border: "1.5px solid", borderColor: hov ? "var(--accent)" : "var(--border)",
        background: hov ? "var(--accent-pale)" : "var(--bg2)",
        cursor: "default", transition: "all .18s",
        transform: hov ? "translateY(-2px)" : "none",
      }}>
      <span style={{ fontSize: "1rem", lineHeight: 1 }}>{icon}</span>
      <span style={{ fontSize: ".78rem", fontWeight: 600, color: hov ? "var(--accent)" : "var(--text)", whiteSpace: "nowrap" }}>{name}</span>
    </div>
  );
}

/* ── Services ── */
function Services() {
  return (
    <section id="services" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="What I Do" title="My Services" sub="I build end-to-end digital products — from pixel-perfect interfaces to robust backend systems." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 20 }}>
        {DATA.services.map(s => <ServiceCard key={s.name} {...s} />)}
      </div>
    </section>
  );
}

function ServiceCard({ icon, name, desc }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)", border: "1px solid", borderColor: hov ? "var(--accent)" : "var(--border)",
        borderRadius: 14, padding: "28px 22px",
        transform: hov ? "translateY(-5px)" : vis ? "translateY(0)" : "translateY(20px)",
        opacity: vis ? 1 : 0,
        boxShadow: hov ? "var(--shadow)" : "none",
        transition: "all .3s",
      }}>
      <div style={{ width: 48, height: 48, background: "var(--accent-pale)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", marginBottom: 16 }}>{icon}</div>
      <p style={{ fontWeight: 700, fontSize: ".92rem", color: "var(--text)", marginBottom: 7 }}>{name}</p>
      <p style={{ fontSize: ".78rem", color: "var(--text3)", lineHeight: 1.55 }}>{desc}</p>
    </div>
  );
}

/* ── Projects ── */
function Projects() {
  return (
    <section id="projects" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="Portfolio" title="Featured Projects" sub="Real-world applications built from scratch — spanning health tech, e-commerce, and community platforms." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
        {DATA.projects.map(p => <ProjectCard key={p.name} {...p} />)}
      </div>
    </section>
  );
}

function ProjectCard({ name, role, desc, tags, color, github, live }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)", border: "1px solid var(--border)",
        borderRadius: 16, padding: 28, cursor: "default",
        transform: hov ? "translateY(-4px)" : vis ? "none" : "translateY(20px)",
        opacity: vis ? 1 : 0,
        boxShadow: hov ? "var(--shadow)" : "none",
        transition: "all .3s",
        borderTop: `3px solid ${color}`,
        display: "flex", flexDirection: "column",
      }}>
      {/* Header row: name + links */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10, gap: 10 }}>
        <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)" }}>{name}</h3>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {github && (
            <ProjectLink href={github} title="View Code">🐙</ProjectLink>
          )}
          {live ? (
            <ProjectLink href={live} title="Live Demo">🔗</ProjectLink>
          ) : (
            <span title="Coming soon" style={{ width: 30, height: 30, borderRadius: 8, background: "var(--bg3)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".7rem", cursor: "default", opacity: .5 }}>🔗</span>
          )}
        </div>
      </div>
      {/* Role badge */}
      <span style={{ fontSize: ".68rem", background: "var(--accent-pale)", color: "var(--accent)", padding: "3px 10px", borderRadius: 20, fontWeight: 700, alignSelf: "flex-start", marginBottom: 12 }}>{role}</span>
      <p style={{ fontSize: ".81rem", color: "var(--text2)", lineHeight: 1.65, marginBottom: 18, flex: 1 }}>{desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tags.map(t => <Chip key={t}>{t}</Chip>)}
      </div>
    </div>
  );
}

function ProjectLink({ href, title, children }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noreferrer" title={title}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width: 30, height: 30, borderRadius: 8,
        background: hov ? "var(--accent)" : "var(--bg3)",
        border: "1px solid", borderColor: hov ? "var(--accent)" : "var(--border)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: ".9rem", textDecoration: "none",
        transition: "all .18s", transform: hov ? "translateY(-2px)" : "none",
        cursor: "pointer",
      }}
    >{children}</a>
  );
}

/* ── Experience ── */
function Experience() {
  return (
    <section id="experience" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="Work History" title="Experience" />
      <div style={{ position: "relative", paddingLeft: 32 }}>
        <div style={{ position: "absolute", left: 0, top: 8, bottom: 8, width: 2, background: "linear-gradient(to bottom, var(--accent), transparent)" }} />
        {DATA.experience.map((e, i) => (
          <ExperienceItem key={i} {...e} />
        ))}
      </div>
    </section>
  );
}

function ExperienceItem({ title, company, period, desc, tags, current }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{ position: "relative", marginBottom: 36, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(-16px)", transition: "all .5s" }}>
      {/* Timeline dot — pulsing if current */}
      <div style={{ position: "absolute", left: -38, top: 4, width: 12, height: 12, background: "var(--accent)", borderRadius: "50%", border: "3px solid var(--bg)", boxShadow: "0 0 0 2px var(--accent)", animation: current ? "pulse-ring 1.8s ease-out infinite" : "none" }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 5, gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <p style={{ fontWeight: 700, fontSize: ".95rem", color: "var(--text)" }}>{title}</p>
            {current && (
              <span style={{ fontSize: ".62rem", background: "#22c55e22", color: "#22c55e", border: "1px solid #22c55e44", padding: "2px 8px", borderRadius: 20, fontWeight: 700, letterSpacing: ".04em" }}>CURRENT</span>
            )}
          </div>
          <p style={{ color: "var(--accent)", fontSize: ".83rem", fontWeight: 600, marginTop: 2 }}>{company}</p>
        </div>
        <span style={{ fontSize: ".72rem", color: "var(--text3)", background: "var(--bg3)", padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap" }}>{period}</span>
      </div>
      <p style={{ fontSize: ".82rem", color: "var(--text2)", lineHeight: 1.65, marginBottom: tags.length ? 12 : 0 }}>{desc}</p>
      {tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {tags.map(t => <Chip key={t}>{t}</Chip>)}
        </div>
      )}
    </div>
  );
}

/* ── Education ── */
function Education() {
  return (
    <section id="education" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="Academic Background" title="Education" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 18 }}>
        {DATA.education.map(e => <EduCard key={e.school} {...e} />)}
      </div>
    </section>
  );
}

function EduCard({ icon, school, degree, period, grade }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();
  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 24,
        transform: hov ? "translateY(-3px)" : vis ? "none" : "translateY(16px)",
        opacity: vis ? 1 : 0, boxShadow: hov ? "var(--shadow)" : "none",
        transition: "all .3s",
      }}>
      <div style={{ fontSize: "1.5rem", marginBottom: 10 }}>{icon}</div>
      <p style={{ fontWeight: 700, fontSize: ".86rem", color: "var(--text)", marginBottom: 4 }}>{school}</p>
      <p style={{ fontSize: ".78rem", color: "var(--text2)", marginBottom: 10, lineHeight: 1.4 }}>{degree}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: ".72rem", color: "var(--text3)" }}>{period}</span>
        <span style={{ fontSize: ".75rem", fontWeight: 700, color: "var(--accent)", background: "var(--accent-pale)", padding: "2px 10px", borderRadius: 20 }}>{grade}</span>
      </div>
    </div>
  );
}

/* ── Certifications ── */
function Certifications() {
  return (
    <section id="certifications" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="Credentials" title="Certifications" sub="Verified completions across web development, Java, and database programming." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {DATA.certifications.map(c => <CertCard key={c.name} {...c} />)}
      </div>
    </section>
  );
}

function CertCard({ icon, name, issuer, date, hours, url }) {
  const [hov, setHov] = useState(false);
  const Tag = url ? "a" : "div";
  return (
    <Tag
      href={url || undefined} target={url ? "_blank" : undefined} rel="noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)", border: "1px solid", borderColor: hov ? "var(--accent)" : "var(--border)",
        borderRadius: 14, padding: "20px 22px", flex: 1, minWidth: 220,
        display: "flex", alignItems: "flex-start", gap: 16,
        transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? "var(--shadow)" : "none",
        transition: "all .25s", textDecoration: "none", cursor: url ? "pointer" : "default",
      }}>
      <div style={{ width: 46, height: 46, background: "var(--accent-pale)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <p style={{ fontWeight: 700, fontSize: ".84rem", color: "var(--text)", marginBottom: 4, lineHeight: 1.4 }}>{name}</p>
          {url && <span style={{ fontSize: ".7rem", color: hov ? "var(--accent)" : "var(--text3)", flexShrink: 0, marginTop: 2 }}>↗</span>}
        </div>
        <p style={{ fontSize: ".76rem", color: "var(--accent)", fontWeight: 600, marginBottom: 6 }}>{issuer}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {date && <span style={{ fontSize: ".68rem", background: "var(--bg3)", color: "var(--text3)", padding: "2px 8px", borderRadius: 20, border: "1px solid var(--border)" }}>{date}</span>}
          {hours && <span style={{ fontSize: ".68rem", background: "var(--bg3)", color: "var(--text3)", padding: "2px 8px", borderRadius: 20, border: "1px solid var(--border)" }}>{hours}</span>}
        </div>
      </div>
    </Tag>
  );
}

/* ── Contact ── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mqeyjlrk", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ from_name: form.name, from_email: form.email, subject: form.subject, message: form.message }),
      });
      if (res.ok) { setStatus("success"); setForm({ name:"", email:"", subject:"", message:"" }); setTimeout(() => setStatus("idle"), 5000); }
      else { setStatus("error"); setTimeout(() => setStatus("idle"), 4000); }
    } catch { setStatus("error"); setTimeout(() => setStatus("idle"), 4000); }
  }

  return (
    <section id="contact" className="section-pad" style={{ padding: "60px 60px", borderTop: "1px solid var(--border)" }}>
      <SectionHeader label="Get In Touch" title="Contact Me" sub="Open to opportunities, collaborations, and interesting projects. Let's build something great!" />
      <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48, alignItems: "start" }}>
        {/* Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { icon: "✉️", label: "Email",    val: DATA.email,    href: `mailto:${DATA.email}` },
            { icon: "📞", label: "Phone",    val: DATA.phone,    href: `tel:${DATA.phone}` },
            { icon: "💼", label: "LinkedIn", val: "esha-pansare-6106ab290", href: DATA.linkedin },
            { icon: "🐙", label: "GitHub",   val: "github.com/Esh-pan12", href: DATA.github },
            { icon: "📍", label: "Location", val: DATA.location, href: null },
          ].map(ci => <ContactItem key={ci.label} {...ci} />)}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="form-row-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <FormField label="Your Name"     type="text"  placeholder="John Doe"          value={form.name}    onChange={v => setForm(f => ({ ...f, name: v }))}    required />
            <FormField label="Email Address" type="email" placeholder="john@example.com"  value={form.email}   onChange={v => setForm(f => ({ ...f, email: v }))}   required />
          </div>
          <FormField label="Subject" type="text" placeholder="Collaboration, hiring..." value={form.subject} onChange={v => setForm(f => ({ ...f, subject: v }))} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: ".76rem", fontWeight: 600, color: "var(--text2)" }}>Message</label>
            <textarea
              required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              placeholder="Tell me about your project or opportunity..."
              style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 8, padding: "11px 14px", fontFamily: "'DM Sans',sans-serif", fontSize: ".84rem", color: "var(--text)", resize: "none", height: 110, outline: "none", transition: "border-color .2s" }}
              onFocus={e => e.target.style.borderColor = "var(--accent)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
          </div>
          <button type="submit" disabled={status === "sending"}
            style={{ background: status === "sending" ? "var(--text3)" : "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "13px 28px", fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", fontWeight: 700, cursor: status === "sending" ? "not-allowed" : "pointer", alignSelf: "flex-start", letterSpacing: ".03em", transition: "background .2s, transform .15s" }}
            onMouseEnter={e => { if(status!=="sending"){ e.currentTarget.style.background="var(--accent-h)"; e.currentTarget.style.transform="translateY(-2px)"; }}}
            onMouseLeave={e => { if(status!=="sending"){ e.currentTarget.style.background="var(--accent)"; e.currentTarget.style.transform="none"; }}}
          >{status === "sending" ? "Sending..." : "Send Message →"}</button>
          {status === "success" && <p style={{ fontSize: ".82rem", color: "#22c55e", marginTop: 4 }}>✓ Message sent! I'll get back to you soon.</p>}
          {status === "error"   && <p style={{ fontSize: ".82rem", color: "#ef4444", marginTop: 4 }}>✗ Something went wrong. Please try again or email directly.</p>}
        </form>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, val, href }) {
  const [hov, setHov] = useState(false);
  const Tag = href ? "a" : "div";
  return (
    <Tag href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12,
        padding: "14px 18px", textDecoration: "none",
        transform: hov ? "translateX(5px)" : "none",
        boxShadow: hov ? "var(--shadow-sm)" : "none",
        transition: "all .22s",
      }}>
      <div style={{ width: 38, height: 38, background: "var(--accent-pale)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.05rem", flexShrink: 0 }}>{icon}</div>
      <div>
        <p style={{ fontSize: ".69rem", color: "var(--text3)", marginBottom: 2 }}>{label}</p>
        <p style={{ fontSize: ".82rem", fontWeight: 600, color: "var(--text)" }}>{val}</p>
      </div>
    </Tag>
  );
}

function FormField({ label, type, placeholder, value, onChange, required }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: ".76rem", fontWeight: 600, color: "var(--text2)" }}>{label}</label>
      <input type={type} placeholder={placeholder} value={value} required={required}
        onChange={e => onChange(e.target.value)}
        style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 8, padding: "11px 14px", fontFamily: "'DM Sans',sans-serif", fontSize: ".84rem", color: "var(--text)", outline: "none", transition: "border-color .2s" }}
        onFocus={e => e.target.style.borderColor = "var(--accent)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}

/* ── Mobile Nav ── */
function MobileNav({ active, dark, setDark }) {
  return (
    <nav className="mobile-nav" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 300,
      background: "var(--card)", borderTop: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-around",
      padding: "8px 0 12px", boxShadow: "0 -4px 20px rgba(0,0,0,.1)",
    }}>
      {[
        { id:"hero",         icon:"🏠" },
        { id:"skills",       icon:"🛠️" },
        { id:"projects",     icon:"📁" },
        { id:"experience",   icon:"💼" },
        { id:"contact",      icon:"✉️" },
      ].map(n => (
        <a key={n.id} href={`#${n.id}`} style={{
          display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
          textDecoration: "none", padding: "4px 10px", borderRadius: 8,
          background: active === n.id ? "var(--accent-pale)" : "transparent",
          transition: "background .2s",
        }}>
          <span style={{ fontSize: "1.1rem" }}>{n.icon}</span>
          <span style={{ fontSize: ".55rem", color: active === n.id ? "var(--accent)" : "var(--text3)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" }}>{n.id}</span>
        </a>
      ))}
      <button onClick={() => setDark(d => !d)} style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
        background: "transparent", border: "none", cursor: "pointer", padding: "4px 10px",
      }}>
        <span style={{ fontSize: "1.1rem" }}>{dark ? "☀️" : "🌙"}</span>
        <span style={{ fontSize: ".55rem", color: "var(--text3)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" }}>Theme</span>
      </button>
    </nav>
  );
}

/* ── Theme Toggle ── */
function ThemeToggle({ dark, setDark }) {
  return (
    <button onClick={() => setDark(d => !d)}
      style={{
        position: "fixed", top: 18, right: 58, zIndex: 300,
        background: "var(--accent)", color: "#fff", border: "none",
        borderRadius: 50, padding: "8px 16px", cursor: "pointer",
        fontSize: ".78rem", fontWeight: 700,
        display: "flex", alignItems: "center", gap: 6,
        boxShadow: "var(--shadow-sm)", transition: "background .2s",
      }}
      onMouseEnter={e => e.currentTarget.style.background = "var(--accent-h)"}
      onMouseLeave={e => e.currentTarget.style.background = "var(--accent)"}
    >{dark ? "☀️ Light" : "🌙 Dark"}</button>
  );
}

/* ── Root ── */
export default function App() {
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Inject global CSS
  useEffect(() => {
    const id = "ep-global";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id; s.textContent = GLOBAL_CSS;
      document.head.appendChild(s);
    }
  }, []);

  // Sync theme class on body
  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  // Scroll spy
  useEffect(() => {
    const handler = () => {
      const ids = NAV_ITEMS.map(n => n.id);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 140) { setActiveSection(ids[i]); break; }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ display: "flex", width: "100vw", minHeight: "100vh", background: "var(--bg)", overflowX: "hidden" }}>
      <Sidebar />
      <main className="main-content" style={{ flex: 1, minWidth: 0, width: 0, paddingRight: 52, paddingBottom: 60 }}>
        <ThemeToggle dark={dark} setDark={setDark} />
        <RightNav active={activeSection} />
        <MobileNav active={activeSection} dark={dark} setDark={setDark} />
        <Hero />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Contact />
        <footer style={{ textAlign: "center", padding: "24px", fontSize: ".76rem", color: "var(--text3)", borderTop: "1px solid var(--border)" }}>
          Designed & built with ❤️ by <span style={{ color: "var(--accent)", fontWeight: 700 }}>Esha Pansare</span> · 2025
        </footer>
      </main>
    </div>
  );
}