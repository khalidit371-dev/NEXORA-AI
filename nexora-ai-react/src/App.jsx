import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Search, Menu, X, Sun, Moon,
  Sparkles, Layers3, WandSparkles, AudioLines, Code2, Globe2, Play,
  Image as ImageIcon, Workflow, ChevronRight, ExternalLink, Command,
  MousePointer2, Scan, Zap, Orbit, Check
} from "lucide-react";
import { models, categories } from "./data";
import { copy } from "./i18n";

const categoryIcons = {
  "All": Layers3, "Text & Chat": Sparkles, Image: ImageIcon, Video: Play,
  Audio: AudioLines, Developer: Code2, Research: Scan, Design: WandSparkles,
  Productivity: Workflow, "3D": Orbit
};

function Reveal({ children, className = "", delay = 0 }) {
  return <div className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }}>{children}</div>;
}

function Brand() {
  return <a href="#top" className="brand" aria-label="NEXORA AI home">
    <span className="brand-mark"><span>N</span></span>
    <span className="brand-word">NEXORA<span> AI</span></span>
  </a>;
}

function ModelCard({ model, lang, t, onDetails }) {
  return <article className="model-card group">
    <div className="card-topline">
      <div className={`model-glyph glyph-${model.color}`}>{model.icon}</div>
      {model.featured && <span className="featured-tag"><Sparkles size={11}/>{t.featured}</span>}
    </div>
    <div className="model-meta">{model.provider} <span>·</span> {lang === "ar" ? model.category : model.category}</div>
    <h3>{model.name}</h3>
    <p>{model.description}</p>
    <div className="card-footer">
      <span className="price-label">{model.price}</span>
      <button className="card-link" onClick={() => onDetails(model)}>{t.viewDetails}<ArrowUpRight size={15}/></button>
    </div>
  </article>;
}

function DetailModal({ model, onClose, t }) {
  useEffect(() => {
    if (!model) return;
    const onKey = e => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [model, onClose]);
  if (!model) return null;
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className="detail-modal">
      <button className="modal-x" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <div className={`model-glyph modal-glyph glyph-${model.color}`}>{model.icon}</div>
      <div className="eyebrow">{t.detail}</div>
      <h2>{model.name}</h2>
      <p className="modal-description">{model.description}</p>
      <div className="detail-facts">
        <div><span>{t.provider}</span><strong>{model.provider}</strong></div>
        <div><span>{t.category}</span><strong>{model.category}</strong></div>
        <div><span>{t.pricing}</span><strong>{model.price}</strong></div>
      </div>
      <a className="button button-primary modal-visit" href={model.url} target="_blank" rel="noreferrer">{t.visit}<ExternalLink size={16}/></a>
    </div>
  </div>;
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);
  const t = copy[lang];
  const rtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", rtl);
  }, [lang, rtl]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory, query, sort, lang]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = models.filter(m =>
      (activeCategory === "All" || m.category === activeCategory) &&
      [m.name, m.provider, m.category, m.description].join(" ").toLowerCase().includes(term)
    );
    if (sort === "az") list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    else list = [...list].sort((a,b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [activeCategory, query, sort]);

  const categoryLabel = c => {
    if (c === "All") return t.all;
    if (lang === "en") return c;
    return ({
      "Text & Chat":"النص والمحادثة", Image:"الصور", Video:"الفيديو", Audio:"الصوت",
      Developer:"البرمجة", Research:"البحث", Design:"التصميم", Productivity:"الإنتاجية", "3D":"ثلاثي الأبعاد"
    })[c] || c;
  };

  const navItems = [
    ["#models", t.nav.models], ["#experiments", t.nav.experiments],
    ["#services", t.nav.services], ["#about", t.nav.about]
  ];

  return <div className={dark ? "app dark" : "app"} id="top">
    <div className="announcement"><span className="announcement-dot"/>{rtl ? "مساحة واحدة لاكتشاف أدوات الذكاء الاصطناعي" : "A considered space for discovering AI"}<span className="announcement-arrow">↗</span></div>
    <header className="site-header">
      <div className="shell nav-shell">
        <Brand />
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([href,label]) => <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-controls">
          <button className="utility-btn language-btn" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{t.lang}</button>
          <button className="utility-btn theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a href="#models" className="button button-small button-dark nav-cta">{t.explore}<ArrowUpRight size={15}/></a>
          <button className="utility-btn mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero-section">
        <div className="hero-grid-bg"/>
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="shell hero-layout">
          <div className="hero-copy">
            <Reveal><div className="eyebrow"><span className="eyebrow-line"/>{t.heroKicker}</div></Reveal>
            <Reveal delay={90}><h1 dangerouslySetInnerHTML={{__html:t.heroTitle}}/></Reveal>
            <Reveal delay={160}><p className="hero-description">{t.heroText}</p></Reveal>
            <Reveal delay={230}><div className="hero-actions">
              <a href="#models" className="button button-primary">{t.explore}<ArrowUpRight size={17}/></a>
              <a href="#experiments" className="button button-ghost">{t.seeExperiments}<ArrowDownRight size={16}/></a>
            </div></Reveal>
            <Reveal delay={300}><div className="hero-proof"><div className="proof-mark"><Check size={13}/></div><span>{t.trust}</span></div></Reveal>
          </div>

          <Reveal className="hero-visual-wrap" delay={180}>
            <div className="hero-visual">
              <div className="visual-top"><span className="live-indicator"/><span>NEXORA / INTELLIGENCE INDEX</span><span className="visual-index">01 — 04</span></div>
              <div className="visual-center">
                <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/><div className="visual-ring ring-c"/>
                <div className="nucleus"><span>N</span><i/></div>
                <div className="orbit-node node-a"><Sparkles size={17}/></div>
                <div className="orbit-node node-b"><ImageIcon size={17}/></div>
                <div className="orbit-node node-c"><Code2 size={17}/></div>
                <div className="orbit-node node-d"><AudioLines size={17}/></div>
              </div>
              <div className="visual-bottom"><span>DISCOVER</span><span className="visual-dash"/><span>EXPERIMENT</span><span className="visual-dash"/><span>CREATE</span></div>
              <div className="float-note note-top"><span className="note-icon"><Zap size={14}/></span><span><small>CURATED FOR YOU</small><b>Useful intelligence</b></span></div>
              <div className="float-note note-bottom"><span className="note-icon note-icon-lime"><Orbit size={15}/></span><span><small>ONE DESTINATION</small><b>Endless directions</b></span></div>
            </div>
          </Reveal>
        </div>
        <div className="shell hero-stats">
          <div><strong>20<span>+</span></strong><small>{t.stat1}</small></div>
          <div><strong>09</strong><small>{t.stat2}</small></div>
          <div><strong>02</strong><small>{t.stat3}</small></div>
          <div className="stats-note"><span className="stats-line"/><small>NEXORA AI <b>·</b> EST. 2026</small></div>
        </div>
      </section>

      <section className="directory-section section-pad" id="models">
        <div className="shell">
          <Reveal className="section-heading-row">
            <div><div className="eyebrow"><span className="eyebrow-line"/>{t.directoryKicker}</div><h2 dangerouslySetInnerHTML={{__html:t.directoryTitle}}/></div>
            <p>{t.directoryText}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="directory-toolbar">
              <div className="category-tabs">
                {categories.map(c => {
                  const Icon = categoryIcons[c] || Layers3;
                  return <button key={c} className={activeCategory === c ? "category-tab active" : "category-tab"} onClick={() => setActiveCategory(c)}>
                    <Icon size={14}/><span>{categoryLabel(c)}</span>
                  </button>;
                })}
              </div>
              <div className="search-row">
                <label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/>{query && <button onClick={()=>setQuery("")} aria-label="Clear search"><X size={15}/></button>}</label>
                <select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort models"><option value="featured">{t.featured}</option><option value="az">A–Z</option></select>
              </div>
            </div>
          </Reveal>
          <div className="model-grid">
            {filtered.length ? filtered.map((model,i) => <Reveal key={model.name} delay={(i%3)*65}><ModelCard model={model} lang={lang} t={t} onDetails={setSelected}/></Reveal>) : <div className="empty-state"><Search size={25}/><p>{t.noResults}</p></div>}
          </div>
          <div className="directory-foot"><span>{String(filtered.length).padStart(2,"0")} / {String(models.length).padStart(2,"0")} {rtl ? "أداة معروضة" : "TOOLS SHOWN"}</span><span className="directory-foot-line"/><span>NEXORA INDEX <ArrowUpRight size={13}/></span></div>
        </div>
      </section>

      <section className="experiments-section section-pad" id="experiments">
        <div className="shell">
          <Reveal className="section-heading-row light-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/>{t.experimentsKicker}</div><h2 dangerouslySetInnerHTML={{__html:t.experimentsTitle}}/></div>
            <p>{t.experimentsText}</p>
          </Reveal>
          <div className="experiment-grid">
            <Reveal><article className="experiment-card exp-large">
              <div className="experiment-art art-image"><div className="art-frame"><div className="art-sun"/><div className="art-hill hill-one"/><div className="art-hill hill-two"/></div><span className="art-chip">01 / VISUAL LAB</span></div>
              <div className="experiment-info"><span>IMAGE WORKFLOW</span><h3>{t.exp1}</h3><p>{t.exp1d}</p><ArrowUpRight className="experiment-arrow"/></div>
            </article></Reveal>
            <Reveal delay={100}><article className="experiment-card">
              <div className="experiment-art art-video"><div className="video-orbit"><Play size={25} fill="currentColor"/></div><span className="art-chip">02 / MOTION LAB</span><div className="video-bars"><i/><i/><i/><i/><i/><i/><i/></div></div>
              <div className="experiment-info"><span>VIDEO CONCEPT</span><h3>{t.exp2}</h3><p>{t.exp2d}</p><ArrowUpRight className="experiment-arrow"/></div>
            </article></Reveal>
            <Reveal delay={190}><article className="experiment-card">
              <div className="experiment-art art-flow"><div className="flow-node n1"><Command size={17}/></div><div className="flow-node n2"><WandSparkles size={17}/></div><div className="flow-node n3"><Check size={17}/></div><div className="flow-connector c1"/><div className="flow-connector c2"/><span className="art-chip">03 / SYSTEM LAB</span></div>
              <div className="experiment-info"><span>WORKFLOW DESIGN</span><h3>{t.exp3}</h3><p>{t.exp3d}</p><ArrowUpRight className="experiment-arrow"/></div>
            </article></Reveal>
          </div>
          <div className="experiments-bottom"><span>EXPERIMENTS ARE IN DEVELOPMENT</span><span className="bottom-rule"/><span>BUILT FOR CURIOSITY <Sparkles size={13}/></span></div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="shell">
          <Reveal className="section-heading-row">
            <div><div className="eyebrow"><span className="eyebrow-line"/>{t.servicesKicker}</div><h2 dangerouslySetInnerHTML={{__html:t.servicesTitle}}/></div>
            <p>{t.servicesText}</p>
          </Reveal>
          <div className="services-grid">
            {[
              {icon:<ImageIcon/>,number:"01",title:t.service1,desc:t.service1d},
              {icon:<Play/>,number:"02",title:t.service2,desc:t.service2d},
              {icon:<Globe2/>,number:"03",title:t.service3,desc:t.service3d}
            ].map((s,i)=><Reveal delay={i*90} key={s.number}><article className="service-card"><div className="service-top"><span className="service-icon">{s.icon}</span><span>{s.number} / 03</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-line"><span/><ArrowUpRight size={16}/></div></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="shell about-layout">
          <Reveal><div className="about-graphic"><div className="about-stamp">N<span>✳</span></div><div className="about-grid-lines"/><div className="about-caption">INDEPENDENT / CURATED / OPEN</div></div></Reveal>
          <Reveal delay={120}><div className="about-copy"><div className="eyebrow"><span className="eyebrow-line"/>{t.aboutKicker}</div><h2 dangerouslySetInnerHTML={{__html:t.aboutTitle}}/><p>{t.aboutText}</p><div className="about-signature"><span className="signature-mark">N.</span><span>NEXORA AI <small>DISCOVER. EXPERIMENT. CREATE.</small></span></div></div></Reveal>
        </div>
      </section>

      <section className="closing-section">
        <div className="shell">
          <Reveal><div className="closing-panel"><div className="closing-orbit"/><div className="closing-content"><div className="eyebrow"><span className="eyebrow-line"/>{rtl ? "ابدأ الاستكشاف" : "THE NEXT STEP"}</div><h2 dangerouslySetInnerHTML={{__html:t.ctaTitle}}/><p>{t.ctaText}</p><a className="button button-primary" href="#models">{t.ctaButton}<ArrowUpRight size={17}/></a></div><div className="closing-aside"><span>NX—AI</span><ArrowUpRight size={34}/></div></div></Reveal>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <div className="shell footer-main"><div className="footer-brand"><Brand/><p>{t.footer}</p></div><div className="footer-nav"><span>{t.links}</span>{navItems.map(([href,label])=><a key={href} href={href}>{label}</a>)}</div><div className="footer-note"><span>AN INDEPENDENT PLATFORM</span><p>{t.note}</p><a href="mailto:hello@nexora.ai">hello@nexora.ai <ArrowUpRight size={13}/></a></div></div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} NEXORA AI. ALL RIGHTS RESERVED.</span><span>DISCOVER <i>·</i> EXPERIMENT <i>·</i> CREATE</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
    <DetailModal model={selected} onClose={()=>setSelected(null)} t={t}/>
  </div>;
}