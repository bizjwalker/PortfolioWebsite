import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Play, ChevronRight, Star,
  Box, Layers, Sparkles, Zap, Monitor, Palette,
  Camera, Film, Globe, Mail, Twitter, Instagram,
  Linkedin, Github, ChevronLeft, ChevronDown, Check,
  Triangle, Circle, Square, Hexagon, Eye, Clock
} from "lucide-react";

const NAV_LINKS = ["Work", "Services", "About", "Contact"];

const SERVICES = [
  {
    icon: Box,
    title: "3D Product Visualisation",
    desc: "Photorealistic renders that sell. From concept to final output, every surface, reflection and material treated with obsessive precision.",
  },
  {
    icon: Film,
    title: "Cinematic Animation",
    desc: "Motion that breathes life into objects. Unreal Engine 5-powered sequences with film-grade lighting and atmospheric depth.",
  },
  {
    icon: Palette,
    title: "Brand Identity & Graphic Design",
    desc: "Visual systems built to last. Logos, type hierarchies and colour languages that communicate instantly and endure.",
  },
  {
    icon: Camera,
    title: "CGI & Compositing",
    desc: "Seamlessly integrating CG assets into real-world footage. The kind of work where nobody can tell.",
  },
  {
    icon: Monitor,
    title: "UI / Motion Graphics",
    desc: "Interface animations and motion graphics that guide attention and make interactions feel inevitable.",
  },
  {
    icon: Sparkles,
    title: "Art Direction",
    desc: "Creative vision from brief to final asset. Mood-boarding, direction and ideation for campaigns, lookbooks and editorial.",
  },
];

const TESTIMONIALS = [
  {
    name: "Hana Mori",
    role: "Creative Director, Arcane Studio",
    text: "The Grand Seiko renders were unlike anything we'd seen from a freelancer. The attention to lacquer depth and dial texture was extraordinary. We've since brought them onto two more campaigns.",
    rating: 5,
    avatar: "HM",
  },
  {
    name: "Tom Regan",
    role: "Founder, Vaulted Agency",
    text: "Genuinely one of the most talented 3D artists we've worked with. Fast, communicative, and the final UE5 walkthrough left our client speechless. Already booked for the next project.",
    rating: 5,
    avatar: "TR",
  },
  {
    name: "Suki Watanabe",
    role: "Product Lead, Minase Japan",
    text: "We needed someone who understood Japanese aesthetics — the negative space, the restraint. The deliverables were beautiful and required almost no revision.",
    rating: 5,
    avatar: "SW",
  },
];

const WORKS = [
  { title: "Grand Seiko — Snowflake Series", tag: "3D Render", year: "2024", aspect: "tall" },
  { title: "Minase Divido — Campaign", tag: "CGI + Motion", year: "2024", aspect: "wide" },
  { title: "Izakaya — Environment Study", tag: "Unreal Engine 5", year: "2024", aspect: "wide" },
  { title: "Arcane Studio — Brand Identity", tag: "Graphic Design", year: "2023", aspect: "tall" },
  { title: "Opus Watch Co — Product Launch", tag: "Cinematic Video", year: "2023", aspect: "square" },
  { title: "Editorial — Monochrome Series", tag: "Art Direction", year: "2023", aspect: "square" },
];

const CLIENTS = ["Grand Seiko", "Minase", "Vaulted", "Arcane Studio", "Opus & Co", "Studio North"];

const STATS = [
  { value: "120+", label: "Projects Delivered" },
  { value: "40+", label: "Brand Clients" },
  { value: "6", label: "Years Experience" },
  { value: "3", label: "Industry Awards" },
];

// Soft background blobs
function BlobBg({ className }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}

// Animated counter
function Counter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  const num = parseInt(target.replace(/\D/g, ""), 10);
  const suffix = target.replace(/[0-9]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(num / 40);
          const timer = setInterval(() => {
            start += step;
            if (start >= num) { setCount(num); clearInterval(timer); }
            else setCount(start);
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [num]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [hoveredWork, setHoveredWork] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nextT = () => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
  const prevT = () => setActiveTestimonial((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="min-h-screen" style={{ background: "#F5F4F0", color: "#2A2A2A", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .accent { color: #1cba6e; }
        .btn-primary {
          background: #1cba6e;
          color: #fff;
          padding: 14px 32px;
          border-radius: 4px;
          font-weight: 600;
          font-size: 15px;
          letter-spacing: 0.02em;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-primary:hover { background: #17a360; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(28,186,110,0.28); }
        .btn-outline {
          background: transparent;
          color: #2A2A2A;
          padding: 13px 30px;
          border-radius: 4px;
          font-weight: 500;
          font-size: 15px;
          border: 1.5px solid #2A2A2A;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-outline:hover { background: #2A2A2A; color: #F5F4F0; transform: translateY(-1px); }
        .service-card {
          background: #fff;
          border: 1px solid #E8E6E0;
          border-radius: 8px;
          padding: 36px 32px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 3px;
          background: #1cba6e;
          transition: width 0.35s ease;
        }
        .service-card:hover { transform: translateY(-4px); box-shadow: 0 20px 48px rgba(42,42,42,0.08); border-color: #d0cec8; }
        .service-card:hover::before { width: 100%; }
        .work-card {
          position: relative;
          overflow: hidden;
          border-radius: 6px;
          cursor: pointer;
        }
        .work-card-inner {
          width: 100%; height: 100%;
          transition: transform 0.5s ease;
        }
        .work-card:hover .work-card-inner { transform: scale(1.04); }
        .work-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(42,42,42,0.9) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 24px;
        }
        .work-card:hover .work-overlay { opacity: 1; }
        .tag-pill {
          display: inline-block;
          background: rgba(28,186,110,0.12);
          color: #1cba6e;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 100px;
          border: 1px solid rgba(28,186,110,0.25);
        }
        .stat-divider { border-left: 1px solid #D8D6D0; }
        .nav-link {
          font-size: 14px;
          font-weight: 500;
          color: #4A4A4A;
          transition: color 0.15s;
          text-decoration: none;
          letter-spacing: 0.02em;
        }
        .nav-link:hover { color: #1cba6e; }
        .scrolled-nav {
          background: rgba(245,244,240,0.92) !important;
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #E8E6E0;
          box-shadow: 0 2px 12px rgba(42,42,42,0.04);
        }
        .hero-headline {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: -0.02em;
        }
        .section-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #1cba6e;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #2A2A2A;
        }
        .avatar-circle {
          width: 44px; height: 44px;
          border-radius: 50%;
          background: #1cba6e;
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 700;
          flex-shrink: 0;
        }
        input, textarea {
          font-family: 'DM Sans', sans-serif;
        }
        .marquee-track {
          display: flex;
          gap: 64px;
          animation: marquee 18s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .scroll-fade {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .scroll-fade.visible {
          opacity: 1;
          transform: translateY(0);
        }
        @media (max-width: 768px) {
          .hero-headline { font-size: 48px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
        style={scrolled ? { background: "rgba(245,244,240,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #E8E6E0", boxShadow: "0 2px 12px rgba(42,42,42,0.04)" } : { background: "transparent" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: "#1cba6e" }}
              >
                <Triangle size={14} color="#fff" fill="#fff" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#2A2A2A", letterSpacing: "-0.01em" }}>
                Studio<span style={{ color: "#1cba6e" }}>.</span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a href="#contact" style={{ fontSize: "14px", fontWeight: 500, color: "#4A4A4A", textDecoration: "none", transition: "color 0.15s" }} className="nav-link">
                Get in Touch
              </a>
              <a href="#work">
                <button className="btn-primary" style={{ padding: "10px 22px", fontSize: "13px" }}>
                  View Work <ArrowRight size={14} />
                </button>
              </a>
            </div>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 rounded"
              style={{ color: "#2A2A2A" }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="md:hidden"
            style={{ background: "#F5F4F0", borderTop: "1px solid #E8E6E0", padding: "20px 24px 28px" }}
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{ fontSize: "16px" }} onClick={() => setMenuOpen(false)}>
                  {l}
                </a>
              ))}
              <div className="flex gap-3 mt-4">
                <button className="btn-outline" style={{ flex: 1, justifyContent: "center", padding: "11px 16px" }}>Get in Touch</button>
                <button className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "11px 16px" }}>View Work</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ paddingTop: "80px" }}>
        <BlobBg className="w-96 h-96 top-20 -right-20 opacity-20" style={{ background: "#1cba6e" }} />
        <BlobBg className="w-64 h-64 bottom-20 left-10 opacity-10" style={{ background: "#2A2A2A" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(28,186,110,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: "#1cba6e" }}></div>
                <span className="section-label">Available for Projects</span>
              </div>
              <h1 className="hero-headline" style={{ fontSize: "clamp(52px, 6vw, 84px)", color: "#2A2A2A", marginBottom: "28px" }}>
                Crafting{" "}
                <span style={{ color: "#1cba6e", fontStyle: "italic" }}>worlds</span>
                <br />in three
                <br />dimensions.
              </h1>
              <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#5A5A5A", maxWidth: "480px", marginBottom: "40px", fontWeight: 300 }}>
                3D artist & graphic designer specialising in photorealistic product renders, cinematic UE5 environments, and brand identities for premium brands.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#work">
                  <button className="btn-primary" style={{ fontSize: "15px", padding: "15px 34px" }}>
                    See My Work <ArrowRight size={16} />
                  </button>
                </a>
                <a href="#contact">
                  <button className="btn-outline" style={{ fontSize: "15px", padding: "14px 30px" }}>
                    <Play size={14} fill="#2A2A2A" /> Start a Project
                  </button>
                </a>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-8 mt-16 pt-12" style={{ borderTop: "1px solid #E0DDD6" }}>
                {STATS.map((s, i) => (
                  <div key={i} className={i > 0 ? "pl-8 stat-divider" : ""}>
                    <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Playfair Display', serif", color: "#2A2A2A", lineHeight: 1 }}>
                      <Counter target={s.value} />
                    </div>
                    <div style={{ fontSize: "13px", color: "#6A6A6A", marginTop: "4px", fontWeight: 400 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Hero Visual */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Main card */}
              <div
                className="relative"
                style={{
                  width: "100%",
                  maxWidth: "480px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: "#1E1E1E",
                  aspectRatio: "4/5",
                  boxShadow: "0 40px 80px rgba(42,42,42,0.22), 0 0 0 1px rgba(255,255,255,0.06)",
                }}
              >
                {/* Simulated 3D environment preview */}
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 40%, #0d1a12 100%)",
                }}>
                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "linear-gradient(rgba(28,186,110,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(28,186,110,0.4) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    transform: "perspective(600px) rotateX(20deg)",
                    transformOrigin: "bottom",
                  }} />
                  {/* Glowing sphere */}
                  <div
                    className="absolute"
                    style={{
                      width: "200px", height: "200px",
                      borderRadius: "50%",
                      top: "28%", left: "50%",
                      transform: "translate(-50%, -50%)",
                      background: "radial-gradient(circle at 35% 35%, #2ed47a, #0d8a48 50%, #063020)",
                      boxShadow: "0 0 80px rgba(28,186,110,0.5), inset -20px -20px 40px rgba(0,0,0,0.4)",
                    }}
                  />
                  {/* Highlight */}
                  <div className="absolute" style={{
                    width: "60px", height: "60px",
                    borderRadius: "50%",
                    top: "calc(28% - 80px)", left: "calc(50% - 40px)",
                    background: "radial-gradient(circle, rgba(255,255,255,0.35), transparent 70%)",
                  }} />
                  {/* Floating elements */}
                  <div className="absolute" style={{ top: "12%", right: "10%", opacity: 0.6 }}>
                    <div style={{ width: "32px", height: "32px", border: "2px solid #1cba6e", borderRadius: "4px", transform: "rotate(20deg)" }} />
                  </div>
                  <div className="absolute" style={{ bottom: "20%", left: "8%", opacity: 0.4 }}>
                    <div style={{ width: "20px", height: "20px", border: "2px solid #fff", borderRadius: "50%" }} />
                  </div>
                  {/* Info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)" }}>
                    <div className="tag-pill" style={{ marginBottom: "10px" }}>UE5 Environment</div>
                    <div style={{ color: "#fff", fontSize: "16px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Izakaya Night Scene</div>
                    <div style={{ color: "#aaa", fontSize: "12px", marginTop: "4px" }}>Cinematic lighting study — 2024</div>
                  </div>
                  {/* Toolbar mockup */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
                    </div>
                    <div style={{ fontSize: "10px", color: "#666", fontFamily: "monospace" }}>Unreal Engine 5.4</div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -left-6 top-1/4 hidden lg:flex items-center gap-3 px-4 py-3 rounded-lg"
                style={{
                  background: "#fff",
                  boxShadow: "0 8px 32px rgba(42,42,42,0.12)",
                  border: "1px solid #E8E6E0",
                  maxWidth: "200px",
                }}
              >
                <div style={{ color: "#1cba6e" }}><Eye size={18} /></div>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#2A2A2A" }}>Real-time Render</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>Lumen GI Active</div>
                </div>
              </div>

              {/* Availability badge */}
              <div
                className="absolute -right-2 bottom-1/4 hidden lg:flex items-center gap-2 px-4 py-3 rounded-lg"
                style={{
                  background: "#fff",
                  boxShadow: "0 8px 32px rgba(42,42,42,0.12)",
                  border: "1px solid #E8E6E0",
                }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: "#1cba6e", boxShadow: "0 0 6px #1cba6e" }}></div>
                <div style={{ fontSize: "12px", fontWeight: 600, color: "#2A2A2A" }}>Open Q3 2025</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#2A2A2A" }}>Scroll</span>
          <ChevronDown size={16} color="#2A2A2A" />
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section style={{ background: "#F0EEE8", borderTop: "1px solid #E0DDD6", borderBottom: "1px solid #E0DDD6", padding: "20px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "32px", position: "relative" }}>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10" style={{ background: "linear-gradient(to right, #F0EEE8, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10" style={{ background: "linear-gradient(to left, #F0EEE8, transparent)" }} />

          <div className="marquee-track">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <span key={i} style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#888", whiteSpace: "nowrap" }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WORK SECTION */}
      <section id="work" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="section-label mb-3">Selected Work</div>
              <h2 className="section-title" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
                Recent projects
                <span style={{ color: "#1cba6e" }}>.</span>
              </h2>
            </div>
            <p style={{ fontSize: "15px", color: "#6A6A6A", maxWidth: "320px", lineHeight: "1.7" }}>
              A curated selection of 3D work, motion, and brand identity projects from the past two years.
            </p>
          </div>

          {/* Work Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Large card */}
            <div className="md:col-span-7 work-card" style={{ height: "420px", background: "#1a1a1a" }}
              onMouseEnter={() => setHoveredWork(0)} onMouseLeave={() => setHoveredWork(null)}>
              <div className="work-card-inner h-full" style={{
                background: "linear-gradient(145deg, #0d1a12 0%, #162d1e 50%, #1a1a2a 100%)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                {/* Simulated watch render */}
                <div style={{ position: "relative", width: "160px", height: "200px" }}>
                  <div style={{
                    width: "160px", height: "180px", borderRadius: "38px",
                    background: "linear-gradient(145deg, #2a2a2a, #111)",
                    border: "3px solid #333",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <div style={{
                      width: "120px", height: "140px", borderRadius: "28px",
                      background: "radial-gradient(circle at 40% 35%, #f8f5ee 0%, #e8e4d8 40%, #c8c4b8 100%)",
                      boxShadow: "inset 0 2px 8px rgba(0,0,0,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "8px", letterSpacing: "0.2em", color: "#666", textTransform: "uppercase", marginBottom: "4px" }}>Grand Seiko</div>
                        <div style={{ width: "40px", height: "1px", background: "#999", margin: "0 auto 8px" }} />
                        <div style={{ fontSize: "6px", color: "#888" }}>Snowflake</div>
                      </div>
                    </div>
                  </div>
                  {/* Crown */}
                  <div style={{
                    position: "absolute", right: "-12px", top: "50%",
                    transform: "translateY(-50%)",
                    width: "14px", height: "28px", borderRadius: "4px",
                    background: "linear-gradient(to right, #2a2a2a, #444)",
                  }} />
                </div>
              </div>
              <div className="work-overlay">
                <div className="tag-pill" style={{ marginBottom: "8px" }}>3D Render</div>
                <div style={{ color: "#fff", fontSize: "18px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Grand Seiko — Snowflake Series</div>
                <div style={{ color: "#aaa", fontSize: "12px", marginTop: "4px" }}>2024</div>
              </div>
            </div>

            {/* Two stacked cards */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="work-card flex-1" style={{ minHeight: "200px", background: "#1a1a1a" }}>
                <div className="work-card-inner h-full" style={{
                  background: "linear-gradient(135deg, #1a1200 0%, #2a1f00 50%, #1a1a1a 100%)",
                  minHeight: "200px", display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <div style={{
                    width: "80px", height: "80px", borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, #ffd666, #c8900a 60%, #4a3000)",
                    boxShadow: "0 0 40px rgba(200,144,10,0.3)",
                  }} />
                </div>
                <div className="work-overlay">
                  <div className="tag-pill" style={{ marginBottom: "8px" }}>CGI + Motion</div>
                  <div style={{ color: "#fff", fontSize: "16px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Minase Divido — Campaign</div>
                </div>
              </div>
              <div className="work-card flex-1" style={{ minHeight: "200px", background: "#1a1a1a" }}>
                <div className="work-card-inner h-full" style={{
                  background: "linear-gradient(135deg, #0d1520 0%, #1a2535 50%, #0a0e15 100%)",
                  minHeight: "200px", display: "flex", alignItems: "center", justifyContent: "center", gap: "12px"
                }}>
                  {[...Array(4)].map((_, i) => (
                    <div key={i} style={{
                      width: "12px", height: `${20 + i * 10 + (i % 2 === 0 ? 8 : 0)}px`,
                      background: `rgba(28,186,110,${0.3 + i * 0.15})`,
                      borderRadius: "3px",
                    }} />
                  ))}
                </div>
                <div className="work-overlay">
                  <div className="tag-pill" style={{ marginBottom: "8px" }}>Brand Identity</div>
                  <div style={{ color: "#fff", fontSize: "16px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Arcane Studio — Rebrand</div>
                </div>
              </div>
            </div>

            {/* Wide bottom card */}
            <div className="md:col-span-5 work-card" style={{ height: "280px", background: "#1a1a1a" }}>
              <div className="work-card-inner h-full" style={{
                background: "linear-gradient(135deg, #0a0505 0%, #200a0a 50%, #1a1010 100%)",
                height: "280px", display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <div style={{ position: "relative" }}>
                  <div style={{
                    width: "120px", height: "120px", borderRadius: "8px",
                    background: "linear-gradient(145deg, #2a0a0a, #500f0f)",
                    border: "1px solid rgba(255,80,80,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 60px rgba(255,50,50,0.15)",
                  }}>
                    <Film size={32} color="rgba(255,100,100,0.6)" />
                  </div>
                </div>
              </div>
              <div className="work-overlay">
                <div className="tag-pill" style={{ marginBottom: "8px" }}>Cinematic Video</div>
                <div style={{ color: "#fff", fontSize: "16px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Opus Watch Co — Launch Film</div>
              </div>
            </div>

            {/* UE5 card */}
            <div className="md:col-span-7 work-card" style={{ height: "280px" }}>
              <div className="work-card-inner h-full" style={{
                background: "linear-gradient(135deg, #050d08 0%, #0a1a10 40%, #04100a 100%)",
                height: "280px",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                {/* Izakaya-inspired pattern */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 38px, rgba(28,186,110,0.8) 38px, rgba(28,186,110,0.8) 40px), repeating-linear-gradient(90deg, transparent, transparent 38px, rgba(28,186,110,0.8) 38px, rgba(28,186,110,0.8) 40px)",
                }} />
                <div style={{ textAlign: "center", zIndex: 1, position: "relative" }}>
                  <div style={{ fontSize: "48px", marginBottom: "8px" }}>居酒屋</div>
                  <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#1cba6e", textTransform: "uppercase" }}>Izakaya Night Scene</div>
                </div>
                {/* Lantern effect */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2" style={{
                  width: "4px", height: "60px",
                  background: "rgba(28,186,110,0.3)",
                }} />
                <div className="absolute top-16 left-1/2 -translate-x-1/2" style={{
                  width: "40px", height: "56px",
                  borderRadius: "4px",
                  background: "radial-gradient(ellipse, rgba(28,186,110,0.4), rgba(28,186,110,0.1))",
                  border: "1px solid rgba(28,186,110,0.3)",
                  boxShadow: "0 0 30px rgba(28,186,110,0.3)",
                }} />
              </div>
              <div className="work-overlay">
                <div className="tag-pill" style={{ marginBottom: "8px" }}>Unreal Engine 5</div>
                <div style={{ color: "#fff", fontSize: "18px", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Izakaya — Environment Study</div>
                <div style={{ color: "#aaa", fontSize: "12px", marginTop: "4px" }}>2024</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button className="btn-outline">
              View Full Portfolio <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ background: "#fff", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <div className="section-label mb-3">What I Do</div>
            <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 48px)", marginBottom: "16px" }}>
              Services built for
              <br />premium brands<span style={{ color: "#1cba6e" }}>.</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#6A6A6A", lineHeight: "1.7" }}>
              From a single hero render to an entire campaign pipeline — every service is delivered with the same obsession over craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card">
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-5"
                  style={{ background: "rgba(28,186,110,0.1)" }}
                >
                  <s.icon size={22} color="#1cba6e" />
                </div>
                <h3 style={{ fontSize: "17px", fontWeight: 600, color: "#2A2A2A", marginBottom: "10px", fontFamily: "'Playfair Display', serif" }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#6A6A6A", lineHeight: "1.7" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TESTIMONIALS */}
      <section style={{ background: "#F5F4F0", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="section-label mb-3">Testimonials</div>
          <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", marginBottom: "48px" }}>
            What clients say<span style={{ color: "#1cba6e" }}>.</span>
          </h2>

          <div className="relative">
            <div
              className="rounded-xl p-10 lg:p-14 relative overflow-hidden"
              style={{
                background: "#fff",
                border: "1px solid #E8E6E0",
                boxShadow: "0 4px 32px rgba(42,42,42,0.06)",
              }}
            >
              {/* Large quote mark */}
              <div
                className="absolute top-8 right-10 hidden lg:block"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "180px",
                  lineHeight: 1,
                  color: "#F0EEE8",
                  userSelect: "none",
                }}
              >
                "
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
                <div className="lg:col-span-8">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#1cba6e" color="#1cba6e" />
                    ))}
                  </div>
                  <blockquote
                    style={{
                      fontSize: "clamp(18px, 2.2vw, 24px)",
                      lineHeight: "1.6",
                      color: "#2A2A2A",
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 400,
                      fontStyle: "italic",
                      marginBottom: "32px",
                    }}
                  >
                    "{TESTIMONIALS[activeTestimonial].text}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="avatar-circle">{TESTIMONIALS[activeTestimonial].avatar}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "15px", color: "#2A2A2A" }}>
                        {TESTIMONIALS[activeTestimonial].name}
                      </div>
                      <div style={{ fontSize: "13px", color: "#888", marginTop: "2px" }}>
                        {TESTIMONIALS[activeTestimonial].role}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nav */}
                <div className="lg:col-span-4 flex flex-row lg:flex-col gap-4 items-start">
                  <div className="flex gap-3">
                    <button
                      onClick={prevT}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                      style={{
                        border: "1.5px solid #E0DDD6",
                        background: "#F5F4F0",
                        cursor: "pointer",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#1cba6e"; e.currentTarget.style.color = "#1cba6e"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#E0DDD6"; e.currentTarget.style.color = "#2A2A2A"; }}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={nextT}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                      style={{
                        border: "1.5px solid #1cba6e",
                        background: "rgba(28,186,110,0.06)",
                        color: "#1cba6e",
                        cursor: "pointer",
                      }}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Dots */}
                  <div className="flex gap-2 items-center lg:mt-4">
                    {TESTIMONIALS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTestimonial(i)}
                        style={{
                          width: i === activeTestimonial ? "24px" : "8px",
                          height: "8px",
                          borderRadius: "100px",
                          background: i === activeTestimonial ? "#1cba6e" : "#D0CEC8",
                          border: "none",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                          padding: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Count */}
                  <div className="hidden lg:block mt-2" style={{ fontSize: "13px", color: "#888" }}>
                    {activeTestimonial + 1} / {TESTIMONIALS.length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: "#fff", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left — visual */}
            <div className="relative">
              <div style={{
                borderRadius: "10px",
                background: "#1a1a1a",
                aspectRatio: "4/5",
                overflow: "hidden",
                boxShadow: "0 32px 64px rgba(42,42,42,0.15)",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(145deg, #0d1a12 0%, #1a1a2e 100%)",
                }} />
                {/* Profile placeholder */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  height: "65%",
                  background: "linear-gradient(to top, rgba(28,186,110,0.08), transparent)",
                }} />
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  gap: "8px",
                }}>
                  <div style={{
                    width: "100px", height: "100px", borderRadius: "50%",
                    background: "linear-gradient(145deg, #1cba6e, #0a6e3e)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "32px", fontWeight: 700, color: "#fff",
                    fontFamily: "'Playfair Display', serif",
                    boxShadow: "0 0 40px rgba(28,186,110,0.3)",
                  }}>
                    JD
                  </div>
                  <div style={{ color: "#fff", fontSize: "18px", fontWeight: 600, marginTop: "8px", fontFamily: "'Playfair Display', serif" }}>
                    Joe Davies
                  </div>
                  <div style={{ color: "#1cba6e", fontSize: "13px" }}>3D Artist & Designer</div>
                </div>

                {/* Floating tools */}
                {[
                  { label: "Unreal Engine 5", x: "-40px", y: "20%" },
                  { label: "Maya 2025", x: "-40px", y: "42%" },
                  { label: "Substance Painter", x: "-40px", y: "64%" },
                ].map((t, i) => (
                  <div key={i} className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg" style={{
                    background: "#fff",
                    boxShadow: "0 4px 16px rgba(42,42,42,0.1)",
                    border: "1px solid #E8E6E0",
                    left: t.x,
                    top: t.y,
                    whiteSpace: "nowrap",
                  }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: "#1cba6e" }} />
                    <span style={{ fontSize: "11px", fontWeight: 600, color: "#2A2A2A" }}>{t.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — text */}
            <div>
              <div className="section-label mb-3">About Me</div>
              <h2 className="section-title" style={{ fontSize: "clamp(30px, 3.5vw, 46px)", marginBottom: "24px" }}>
                Precision and craft in
                <br />every pixel<span style={{ color: "#1cba6e" }}>.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", color: "#5A5A5A", fontSize: "16px", lineHeight: "1.75", marginBottom: "32px" }}>
                <p>
                  I'm a 3D artist and graphic designer with a deep focus on product visualisation, cinematic environments, and brand identity. My work lives at the intersection of technical craft and visual storytelling.
                </p>
                <p>
                  Specialising in premium watches, luxury goods and editorial campaigns, I work closely with brands who understand that a single perfect render is worth more than a dozen average ones.
                </p>
                <p>
                  With a particular love for Japanese aesthetics — the restraint, the materiality, the precision — I bring that same sensibility to every project regardless of origin.
                </p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-10">
                {["Unreal Engine 5", "Maya", "Substance Painter", "Houdini", "Adobe CC", "Figma", "3ds Max", "ZBrush"].map(skill => (
                  <span key={skill} style={{
                    fontSize: "12px", fontWeight: 600,
                    padding: "6px 14px",
                    borderRadius: "100px",
                    background: "#F0EEE8",
                    color: "#4A4A4A",
                    border: "1px solid #E0DDD6",
                    letterSpacing: "0.02em",
                  }}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="#contact">
                  <button className="btn-primary">
                    Work Together <ArrowRight size={15} />
                  </button>
                </a>
                <button className="btn-outline">
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{
        background: "#1a1a1a",
        padding: "96px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, #1cba6e 0%, transparent 50%), radial-gradient(circle at 70% 50%, #2A2A2A 0%, transparent 50%)",
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(255,255,255,0.02) 79px, rgba(255,255,255,0.02) 80px)",
        }} />

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div className="section-label mb-4" style={{ color: "#1cba6e" }}>Let's Build Something</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: "24px",
          }}>
            Your product deserves
            <br />
            <span style={{ color: "#1cba6e", fontStyle: "italic" }}>extraordinary</span> visuals.
          </h2>
          <p style={{ fontSize: "17px", color: "#888", lineHeight: "1.7", maxWidth: "500px", margin: "0 auto 40px" }}>
            Currently accepting select projects for Q3 2025. If your brief demands precision and craft, let's talk.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#contact">
              <button className="btn-primary" style={{ fontSize: "15px", padding: "16px 36px" }}>
                Start a Conversation <ArrowRight size={16} />
              </button>
            </a>
            <a href="#work">
              <button style={{
                background: "rgba(255,255,255,0.06)",
                color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.15)",
                padding: "15px 32px",
                borderRadius: "4px",
                fontSize: "15px",
                fontWeight: 500,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              >
                Browse Work
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "#F5F4F0", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Left */}
            <div>
              <div className="section-label mb-3">Contact</div>
              <h2 className="section-title" style={{ fontSize: "clamp(30px, 3.5vw, 48px)", marginBottom: "20px" }}>
                Let's create
                <br />together<span style={{ color: "#1cba6e" }}>.</span>
              </h2>
              <p style={{ fontSize: "16px", color: "#6A6A6A", lineHeight: "1.7", marginBottom: "40px", maxWidth: "400px" }}>
                Tell me about your project, your timeline, and what you're hoping to achieve. I'll get back to you within 24 hours.
              </p>

              {/* Contact details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
                {[
                  { label: "Email", value: "hello@studiojd.co" },
                  { label: "Based in", value: "London, UK" },
                  { label: "Availability", value: "Open Q3 2025" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#1cba6e" }} />
                    <span style={{ fontSize: "13px", color: "#888", width: "80px", flexShrink: 0 }}>{item.label}</span>
                    <span style={{ fontSize: "14px", fontWeight: 500, color: "#2A2A2A" }}>{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3">
                {[
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Linkedin, label: "LinkedIn" },
                  { Icon: Globe, label: "Behance" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    title={label}
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                    style={{ background: "#fff", border: "1px solid #E0DDD6", cursor: "pointer", color: "#4A4A4A" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#1cba6e"; e.currentTarget.style.color = "#1cba6e"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#E0DDD6"; e.currentTarget.style.color = "#4A4A4A"; }}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "40px",
                border: "1px solid #E8E6E0",
                boxShadow: "0 4px 32px rgba(42,42,42,0.05)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div className="grid grid-cols-2 gap-4">
                  {["First Name", "Last Name"].map(ph => (
                    <div key={ph}>
                      <label style={{ fontSize: "12px", fontWeight: 600, color: "#4A4A4A", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                        {ph}
                      </label>
                      <input
                        type="text"
                        placeholder={ph}
                        style={{
                          width: "100%", padding: "12px 14px",
                          borderRadius: "6px",
                          border: "1.5px solid #E8E6E0",
                          fontSize: "14px",
                          outline: "none",
                          background: "#F8F7F4",
                          color: "#2A2A2A",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={e => e.currentTarget.style.borderColor = "#1cba6e"}
                        onBlur={e => e.currentTarget.style.borderColor = "#E8E6E0"}
                      />
                    </div>
                  ))}
                </div>

                {["Email Address", "Company / Brand"].map((ph, i) => (
                  <div key={ph}>
                    <label style={{ fontSize: "12px", fontWeight: 600, color: "#4A4A4A", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                      {ph}
                    </label>
                    <input
                      type={i === 0 ? "email" : "text"}
                      placeholder={ph}
                      style={{
                        width: "100%", padding: "12px 14px",
                        borderRadius: "6px",
                        border: "1.5px solid #E8E6E0",
                        fontSize: "14px",
                        outline: "none",
                        background: "#F8F7F4",
                        color: "#2A2A2A",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "#1cba6e"}
                      onBlur={e => e.currentTarget.style.borderColor = "#E8E6E0"}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#4A4A4A", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                    Project Brief
                  </label>
                  <textarea
                    placeholder="Tell me about your project, deliverables, and timeline..."
                    rows={5}
                    style={{
                      width: "100%", padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1.5px solid #E8E6E0",
                      fontSize: "14px",
                      outline: "none",
                      background: "#F8F7F4",
                      color: "#2A2A2A",
                      resize: "vertical",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => e.currentTarget.style.borderColor = "#1cba6e"}
                    onBlur={e => e.currentTarget.style.borderColor = "#E8E6E0"}
                  />
                </div>

                <button className="btn-primary w-full" style={{ justifyContent: "center", padding: "14px", marginTop: "4px" }}>
                  Send Enquiry <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a1a", color: "#aaa", padding: "64px 0 32px" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded flex items-center justify-center" style={{ background: "#1cba6e" }}>
                  <Triangle size={14} color="#fff" fill="#fff" />
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                  Studio<span style={{ color: "#1cba6e" }}>.</span>
                </span>
              </div>
              <p style={{ fontSize: "13px", lineHeight: "1.7", maxWidth: "280px", marginBottom: "24px" }}>
                3D artist & graphic designer crafting extraordinary visuals for premium brands.
              </p>
              {/* Newsletter */}
              <div style={{ display: "flex", gap: "0" }}>
                <input
                  type="email"
                  placeholder="Your email"
                  style={{
                    flex: 1, padding: "10px 14px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRight: "none",
                    borderRadius: "4px 0 0 4px",
                    fontSize: "13px",
                    color: "#fff",
                    outline: "none",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                <button style={{
                  padding: "10px 16px",
                  background: "#1cba6e",
                  border: "none",
                  borderRadius: "0 4px 4px 0",
                  color: "#fff",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  Subscribe
                </button>
              </div>
            </div>

            {/* Work */}
            <div>
              <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", marginBottom: "16px" }}>Work</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["3D Renders", "Cinematic Video", "Brand Identity", "CGI / Comp", "Art Direction"].map(l => (
                  <a key={l} href="#" style={{ fontSize: "13px", color: "#888", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#1cba6e"}
                    onMouseLeave={e => e.currentTarget.style.color = "#888"}
                  >{l}</a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", marginBottom: "16px" }}>Company</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["About", "Services", "Process", "Pricing", "Contact"].map(l => (
                  <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: "13px", color: "#888", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#1cba6e"}
                    onMouseLeave={e => e.currentTarget.style.color = "#888"}
                  >{l}</a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", marginBottom: "16px" }}>Legal</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(l => (
                  <a key={l} href="#" style={{ fontSize: "13px", color: "#888", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#1cba6e"}
                    onMouseLeave={e => e.currentTarget.style.color = "#888"}
                  >{l}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <div style={{ fontSize: "12px", color: "#555" }}>
              © 2025 Studio. All rights reserved. Built with precision in London.
            </div>
            <div className="flex gap-3">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <button
                  key={i}
                  style={{
                    width: "34px", height: "34px", borderRadius: "6px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    cursor: "pointer", color: "#666",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#1cba6e"; e.currentTarget.style.borderColor = "rgba(28,186,110,0.3)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#666"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
