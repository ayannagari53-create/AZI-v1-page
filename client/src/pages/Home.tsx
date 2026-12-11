import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  Circle,
  Code2,
  Command,
  Database,
  Eye,
  Layers3,
  LockKeyhole,
  Menu,
  MessageCircle,
  Mic2,
  Network,
  Play,
  ScanSearch,
  Settings2,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserRound,
  WifiOff,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const pipeline = [
  {
    id: "01",
    label: "Understand",
    title: "Intent before instruction.",
    body: "AZI reads the signal behind your words, voice, images, and context before it decides what to do.",
    icon: BrainCircuit,
    color: "cyan",
    detail: "Natural language · voice · vision · context",
  },
  {
    id: "02",
    label: "Remember",
    title: "Context that stays yours.",
    body: "Useful details become user-approved memory — searchable, editable, exportable, and always under your control.",
    icon: Database,
    color: "violet",
    detail: "Short-term · long-term · project · knowledge",
  },
  {
    id: "03",
    label: "Think",
    title: "A plan, not a guess.",
    body: "The intelligence core routes each request to the right model, agent, tool, or multi-step workflow.",
    icon: Workflow,
    color: "blue",
    detail: "Reasoning · planning · agent orchestration",
  },
  {
    id: "04",
    label: "Act",
    title: "Authorized by design.",
    body: "Every sensitive action passes validation, permission checks, confirmation when needed, and real result verification.",
    icon: Zap,
    color: "amber",
    detail: "Tools · devices · files · tasks",
  },
  {
    id: "05",
    label: "Evolve",
    title: "An operating layer that adapts.",
    body: "Personal preferences, custom skills, provider fallbacks, and modular architecture let AZI grow without losing its principles.",
    icon: Sparkles,
    color: "pink",
    detail: "Personalization · skills · extensibility",
  },
] as const;

const capabilities = [
  {
    id: "voice",
    index: "01",
    title: "Voice intelligence",
    description: "Tap-to-talk first. Natural speech, interruption, multilingual interaction, and a deliberate path toward hands-free conversation.",
    icon: Mic2,
    tag: "TAP-TO-TALK",
    accent: "cyan",
  },
  {
    id: "memory",
    index: "02",
    title: "Living memory",
    description: "A persistent memory layer that helps AZI continue the right project, preference, or task — with permission at every turn.",
    icon: Database,
    tag: "USER-CONTROLLED",
    accent: "violet",
  },
  {
    id: "actions",
    index: "03",
    title: "Action intelligence",
    description: "Translate natural language into notes, reminders, supported Android operations, and workflows that report what actually happened.",
    icon: Command,
    tag: "VERIFIED EXECUTION",
    accent: "blue",
  },
  {
    id: "vision",
    index: "04",
    title: "Vision intelligence",
    description: "Understand screenshots, documents, objects, and technical problems through permission-based visual assistance.",
    icon: Eye,
    tag: "MULTIMODAL",
    accent: "amber",
  },
  {
    id: "agents",
    index: "05",
    title: "Multi-agent system",
    description: "Research, coding, productivity, planning, knowledge, device, and vision agents coordinated through one central Guardian policy.",
    icon: Network,
    tag: "COORDINATED",
    accent: "pink",
  },
  {
    id: "forge",
    index: "06",
    title: "Skill Forge",
    description: "Create custom capabilities from plain language. Inspect permissions, test the workflow, then choose whether to activate it.",
    icon: Code2,
    tag: "EXTENSIBLE",
    accent: "green",
  },
];

const roadmap = [
  { phase: "01", name: "Foundation", status: "In development", description: "Android shell, Compose navigation, first backend handshake, and the initial permission model." },
  { phase: "02", name: "Core AI", status: "Planned", description: "Intent recognition, context management, Gemini integration, model fallback, and response generation." },
  { phase: "03", name: "Voice", status: "Planned", description: "Speech recognition, text-to-speech, multilingual support, interruption, and Gemini Live." },
  { phase: "04", name: "Memory", status: "Planned", description: "Short-term, long-term, project memory, retrieval, editing, deletion, export, and backup." },
  { phase: "05", name: "Action intelligence", status: "Planned", description: "Notes, reminders, calendar, file operations, Android intents, and action verification." },
  { phase: "06", name: "Advanced AI", status: "Vision", description: "Multi-agent coordination, Skill Forge, proactive assistance, offline functionality, and diagnostics." },
  { phase: "07", name: "Security", status: "Principle", description: "AZI Guardian, developer authentication, identity protection, and security-reviewed release candidate." },
  { phase: "08", name: "Production", status: "Future", description: "Integration hardening, battery testing, device compatibility, crash testing, and Play Store preparation." },
];

const stack = [
  ["Kotlin", "Android native"],
  ["Jetpack Compose", "Interface layer"],
  ["Python", "Intelligence engine"],
  ["FastAPI", "Backend services"],
  ["Gemini", "Primary AI provider"],
  ["Room / SQLite", "Local memory"],
  ["PostgreSQL", "Cloud storage"],
  ["WebSocket", "Real-time channel"],
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(2);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [commandSent, setCommandSent] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const currentStage = pipeline[activeStage];
  const CurrentIcon = currentStage.icon;

  const stageProgress = useMemo(() => `${((activeStage + 1) / pipeline.length) * 100}%`, [activeStage]);

  function submitCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!command.trim()) return;
    setCommandSent(true);
  }

  return (
    <main className="azi-site">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AZI home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-copy"><strong>AZI</strong><small>LABS / 001</small></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`}>
          <a href="#intelligence" onClick={() => setMobileMenuOpen(false)}>Intelligence</a>
          <a href="#capabilities" onClick={() => setMobileMenuOpen(false)}>Capabilities</a>
          <a href="#architecture" onClick={() => setMobileMenuOpen(false)}>Architecture</a>
          <a href="#roadmap" onClick={() => setMobileMenuOpen(false)}>Roadmap</a>
          <button className="nav-mobile-cta" onClick={() => { setMobileMenuOpen(false); setShowDemo(true); }}>Open the demo <ArrowUpRight size={15} /></button>
        </nav>
        <div className="header-actions">
          <span className="system-state"><span className="live-dot" /> Concept / 001</span>
          <button className="header-cta" onClick={() => setShowDemo(true)}>Talk to AZI <ArrowUpRight size={15} /></button>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileMenuOpen((value) => !value)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE PERSONAL AI OPERATING LAYER</div>
          <h1>Beyond assistance.<br /><em>Into intelligence.</em></h1>
          <p className="hero-intro">AZI is an extensible personal intelligence system designed to understand your intent, remember what matters, think through the next move, and act with permission.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollTo("intelligence")}>Explore the system <ArrowDown size={16} /></button>
            <button className="button button-ghost" onClick={() => setShowDemo(true)}><Play size={14} fill="currentColor" /> See how it thinks</button>
          </div>
          <div className="hero-meta">
            <span><span className="meta-dot cyan" /> Built for Android first</span>
            <span><span className="meta-dot violet" /> Modular by principle</span>
            <span><span className="meta-dot green" /> Permission-aware</span>
          </div>
        </div>
        <div className="hero-orbit-wrap" aria-label="AZI intelligence orb visualization">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="orb-core"><span className="orb-glow" /><span className="orb-symbol">A</span></div>
          <span className="orbit-label label-top">AZI / CORE <span>ONLINE</span></span>
          <span className="orbit-label label-right">CONTEXT<br /><b>94.2%</b></span>
          <span className="orbit-label label-bottom">MEMORY / USER-APPROVED</span>
          <div className="orb-scanline" />
        </div>
        <div className="hero-index">01 <span>/</span> 05 <b>SCROLL TO EXPLORE</b></div>
      </section>

      <section className="manifesto section-shell">
        <div className="manifesto-index">AZI / 00</div>
        <div className="manifesto-content">
          <p className="section-kicker">A different kind of assistant</p>
          <h2>Not a chatbot.<br /><span>An operating system for intent.</span></h2>
          <div className="manifesto-bottom">
            <p>Most assistants stop at an answer. AZI is designed for the full loop: interpret the moment, retrieve the right context, coordinate intelligence, execute only what is authorized, and verify the result.</p>
            <div className="quote-mark">“</div>
            <blockquote>An AI that understands,<br />remembers, thinks, acts,<br />and evolves.</blockquote>
          </div>
        </div>
      </section>

      <section className="pipeline-section section-shell" id="intelligence">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">The intelligence loop</p>
            <h2>Five moves.<br /><span>One living system.</span></h2>
          </div>
          <p className="section-aside">Every request travels through a controlled pipeline — from signal to verified outcome.</p>
        </div>
        <div className="pipeline-layout">
          <div className="stage-list">
            {pipeline.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <button key={stage.id} className={`stage-item ${activeStage === index ? "active" : ""}`} onClick={() => setActiveStage(index)}>
                  <span className={`stage-icon ${stage.color}`}><Icon size={18} /></span>
                  <span className="stage-index">{stage.id}</span>
                  <span className="stage-name">{stage.label}</span>
                  <ChevronRight className="stage-arrow" size={16} />
                </button>
              );
            })}
          </div>
          <div className={`stage-detail color-${currentStage.color}`}>
            <div className="stage-detail-top"><span>STAGE {currentStage.id}</span><span>ACTIVE / LIVE MODEL</span></div>
            <div className="stage-detail-icon"><CurrentIcon size={30} /></div>
            <h3>{currentStage.title}</h3>
            <p>{currentStage.body}</p>
            <div className="detail-foot"><span>{currentStage.detail}</span><ArrowRight size={16} /></div>
            <div className="progress-track"><span style={{ width: stageProgress }} /></div>
          </div>
        </div>
      </section>

      <section className="capability-section section-shell" id="capabilities">
        <div className="capability-heading">
          <div><p className="section-kicker">A complete capability graph</p><h2>Designed to<br /><span>work together.</span></h2></div>
          <p>Voice, memory, agents, vision, actions, and skills are not isolated features. They are cooperating layers in one extensible intelligence system.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article className={`capability-card accent-${item.accent}`} key={item.id}>
                <div className="card-top"><span className="card-index">{item.index}</span><span className="card-tag">{item.tag}</span></div>
                <div className="card-icon"><Icon size={21} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="card-link">Explore layer <ArrowUpRight size={15} /></span>
              </article>
            );
          })}
        </div>
        <div className="capability-foot"><span>+ PROACTIVE ASSISTANCE</span><span>+ OFFLINE INTELLIGENCE</span><span>+ SELF-DIAGNOSTICS</span><span>+ PERSONAL COMMAND CENTER</span></div>
      </section>

      <section className="guardian-section section-shell" id="guardian">
        <div className="guardian-visual">
          <div className="guardian-ring ring-one" /><div className="guardian-ring ring-two" />
          <div className="guardian-lock"><LockKeyhole size={27} /></div>
          <div className="guardian-points point-a"><span />Permission gate</div>
          <div className="guardian-points point-b"><span />Result verified</div>
          <div className="guardian-points point-c"><span />Memory is yours</div>
          <div className="guardian-line line-a" /><div className="guardian-line line-b" /><div className="guardian-line line-c" />
        </div>
        <div className="guardian-copy">
          <p className="section-kicker">Trust is a system feature</p>
          <h2>Meet <span>AZI Guardian.</span></h2>
          <p className="guardian-lead">The language model never gets to authorize sensitive actions on its own. Guardian sits outside the conversation, validating intent, checking permissions, and keeping the outcome honest.</p>
          <div className="guardian-list">
            <div><ShieldCheck size={17} /><span><strong>Permission-based operations</strong> Nothing touches a device, file, camera, or microphone without the right gate.</span></div>
            <div><ShieldCheck size={17} /><span><strong>User-controlled memory</strong> Save, search, edit, export, or delete useful context on your terms.</span></div>
            <div><ShieldCheck size={17} /><span><strong>Transparent execution</strong> AZI reports what happened — not what it hoped would happen.</span></div>
          </div>
          <button className="text-button" onClick={() => scrollTo("architecture")}>Read the architecture principles <ArrowRight size={16} /></button>
        </div>
      </section>

      <section className="architecture-section section-shell" id="architecture">
        <div className="section-heading-row architecture-heading">
          <div><p className="section-kicker">Hybrid by architecture</p><h2>Built in layers.<br /><span>Ready for change.</span></h2></div>
          <p className="section-aside">Android owns device-level functionality. Python owns intelligence. Providers stay replaceable.</p>
        </div>
        <div className="architecture-stack">
          <div className="arch-layer layer-android"><div className="layer-label"><span>01</span><SmartphoneIcon /><strong>Android application</strong></div><small>Kotlin + Jetpack Compose</small><div className="layer-pills"><span>UI</span><span>Voice</span><span>Permissions</span><span>Local storage</span></div></div>
          <div className="arch-connector"><span /></div>
          <div className="arch-layer layer-bridge"><div className="layer-label"><span>02</span><Layers3 size={17} /><strong>Native Android bridge</strong></div><small>Device integration layer</small><div className="layer-pills"><span>Intents</span><span>Camera</span><span>Files</span><span>Notifications</span></div></div>
          <div className="arch-connector"><span /></div>
          <div className="arch-layer layer-python"><div className="layer-label"><span>03</span><Terminal size={17} /><strong>Python intelligence engine</strong></div><small>FastAPI + orchestration</small><div className="layer-pills"><span>Reasoning</span><span>Memory</span><span>Agents</span><span>Security</span></div></div>
          <div className="arch-connector"><span /></div>
          <div className="arch-split"><div className="arch-layer layer-providers"><div className="layer-label"><span>04</span><BrainCircuit size={17} /><strong>AI providers</strong></div><small>Gemini · Live · local models</small></div><div className="arch-layer layer-storage"><div className="layer-label"><span>05</span><Database size={17} /><strong>Storage</strong></div><small>Room · PostgreSQL · Keystore</small></div></div>
        </div>
        <div className="architecture-note"><Activity size={15} /><span>MODULAR CONTRACTS / FUTURE-PROOF PROVIDERS / ONE SECURITY POLICY</span></div>
      </section>

      <section className="stack-section section-shell">
        <div className="stack-intro"><p className="section-kicker">The stack underneath</p><h2>The right tool<br /><span>for each layer.</span></h2><p>From local persistence to cloud intelligence, every part is chosen to keep the system useful, replaceable, and ready for the next platform.</p></div>
        <div className="stack-list">
          {stack.map(([name, role], index) => <div className="stack-row" key={name}><span className="stack-number">0{index + 1}</span><strong>{name}</strong><span>{role}</span><ArrowUpRight size={15} /></div>)}
        </div>
      </section>

      <section className="roadmap-section section-shell" id="roadmap">
        <div className="section-heading-row"><div><p className="section-kicker">The path ahead</p><h2>Vision with<br /><span>status attached.</span></h2></div><p className="section-aside">AZI is a project in architecture and development planning. The interface is honest about what is planned, in development, and still future work.</p></div>
        <div className="roadmap-list">
          {roadmap.map((item) => <div className="roadmap-row" key={item.phase}><span className="roadmap-phase">PHASE {item.phase}</span><strong>{item.name}</strong><span className={`roadmap-status status-${item.status.toLowerCase().replace(" ", "-")}`}><Circle size={7} fill="currentColor" />{item.status}</span><p>{item.description}</p><ArrowUpRight size={16} /></div>)}
        </div>
      </section>

      <section className="founder-section section-shell">
        <div className="founder-card">
          <div className="founder-mono">AZI<br />LABS</div>
          <div className="founder-copy"><p className="section-kicker">The mind behind the system</p><h2>Ayan <span>Nagari.</span></h2><p>AI developer and software developer building AZI from first principles — with a focus on artificial intelligence, machine learning, Android, full-stack engineering, and intelligent automation.</p><div className="founder-role"><UserRound size={16} /><span>CREATOR / AZI LABS</span></div></div>
          <div className="founder-quote"><QuoteMark />“AZI is not built around a single AI model. It is built around an extensible intelligence system.”</div>
        </div>
      </section>

      <section className="cta-section section-shell">
        <div className="cta-grid" aria-hidden="true" />
        <p className="section-kicker">The first release is only the beginning</p>
        <h2>Understand.<br />Remember. Think.<br /><em>Act. Evolve.</em></h2>
        <div className="cta-actions"><button className="button button-primary" onClick={() => setShowDemo(true)}>Enter the concept <ArrowUpRight size={16} /></button><button className="text-button" onClick={() => scrollTo("top")}>Back to top <ArrowUpRight size={15} /></button></div>
      </section>

      <footer className="site-footer section-shell"><div className="footer-brand"><span className="brand-mark"><span /><span /><span /></span><span><strong>AZI</strong><small>Advanced Zenith Intelligence</small></span></div><div className="footer-center">Beyond assistance. Into intelligence.</div><div className="footer-right">Created by <strong>Ayan Nagari</strong><br />Developed under <strong>AZI Labs</strong></div></footer>

      {showDemo && <div className="demo-backdrop" role="dialog" aria-modal="true" aria-label="AZI concept demo" onClick={() => setShowDemo(false)}><div className="demo-panel" onClick={(event) => event.stopPropagation()}><div className="demo-header"><div><span className="eyebrow-line" /><span className="demo-label">AZI / CONCEPT INTERFACE</span></div><button className="close-demo" onClick={() => setShowDemo(false)} aria-label="Close demo"><X size={18} /></button></div><div className="demo-orb"><span className="orb-glow" /><span className="orb-symbol">A</span></div><p className="demo-status"><span className="live-dot" /> Intelligence core ready</p><h3>What should AZI understand?</h3><form onSubmit={submitCommand}><div className="command-input"><MessageCircle size={17} /><input autoFocus value={command} onChange={(event) => { setCommand(event.target.value); setCommandSent(false); }} placeholder="Try: Continue my previous project" /><button type="submit"><ArrowRight size={17} /></button></div></form>{commandSent && <div className="demo-response"><span className="response-check"><Check size={13} /></span><div><strong>Signal understood.</strong><p>AZI would retrieve context, plan the next action, and ask for permission before executing anything sensitive.</p></div></div>}<div className="demo-principles"><span><ShieldCheck size={14} /> Permission-aware</span><span><ScanSearch size={14} /> Context-first</span><span><WifiOff size={14} /> Offline-ready</span></div></div></div>}
    </main>
  );
}

function SmartphoneIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>;
}

function QuoteMark() {
  return <span className="quote-mark-small">“</span>;
}
