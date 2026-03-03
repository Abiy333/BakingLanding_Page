import { ShoppingBag, Clock, MapPin, Star, ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Story", "Menu", "Products", "Contact"];

const PRODUCTS = [
  {
    name: "Classic Romance Bundle",
    desc: "A curated wine and sip experience featuring premium red wine, artisan chocolates, and a custom floral arrangement.",
    price: "₦45,000",
    badge: "Most Popular",
    icon: "🍷",
    note: "Limited to 20 slots",
  },
  {
    name: "Premium Valentine's Suite",
    desc: "The ultimate luxury experience. Includes a private chef dinner, premium gift box, and professional photography session.",
    price: "₦120,000",
    badge: "Luxury",
    icon: "💝",
    note: "Pre-order only",
  },
  {
    name: "Wine & Sip Group Pass",
    desc: "Perfect for couples or friends. Includes entry for two, painting materials, and an unlimited wine fountain.",
    price: "₦30,000",
    badge: "Best Value",
    icon: "🎨",
    note: "Feb 14th Only",
  },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function RevealSection({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function GoldenCrust() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --gold:    #C9963A;
          --gold-lt: #E8B96A;
          --gold-dk: #A07228;
          --brown:   #1E0F05;
          --brown-m: #3A1F0D;
          --cream:   #FDF6EC;
          --cream-d: #F2E4CA;
          --text:    #2C1505;
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--text);
          overflow-x: hidden;
        }

        .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

        /* ── GRAIN OVERLAY ── */
        .grain::after {
          content: '';
          position: fixed; inset: 0;
          pointer-events: none; z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.028;
        }

        /* ── NAVBAR ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.25rem 3rem;
          transition: background 0.4s, padding 0.4s, box-shadow 0.4s;
        }
        .nav.scrolled {
          background: rgba(30, 15, 5, 0.96);
          padding: 0.9rem 3rem;
          box-shadow: 0 2px 30px rgba(0,0,0,0.35);
          backdrop-filter: blur(12px);
        }
        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.55rem; font-weight: 600;
          color: var(--gold-lt); letter-spacing: 0.04em;
          text-decoration: none;
        }
        .nav-logo span { color: #fff; font-style: italic; }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links a {
          font-size: 0.78rem; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: rgba(255,255,255,0.75); text-decoration: none;
          transition: color 0.25s;
        }
        .nav-links a:hover { color: var(--gold-lt); }
        .nav-cta {
          background: transparent;
          border: 1px solid var(--gold);
          color: var(--gold-lt);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.55rem 1.4rem;
          cursor: pointer; transition: all 0.28s;
          border-radius: 2px;
        }
        .nav-cta:hover { background: var(--gold); color: var(--brown); }

        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 4px;
        }
        .hamburger span {
          display: block; width: 24px; height: 2px;
          background: var(--gold-lt); transition: all 0.3s;
        }

        @media (max-width: 768px) {
          .nav { padding: 1.1rem 1.5rem; }
          .nav.scrolled { padding: 0.8rem 1.5rem; }
          .nav-links { display: none; }
          .nav-cta-desktop { display: none; }
          .hamburger { display: flex; }
          .mobile-menu {
            position: fixed; inset: 0; z-index: 99;
            background: rgba(20, 10, 3, 0.98);
            display: flex; flex-direction: column;
            align-items: center; justify-content: center; gap: 2.5rem;
          }
          .mobile-menu a {
            font-family: 'Cormorant Garamond', serif;
            font-size: 2.2rem; font-weight: 500; font-style: italic;
            color: var(--cream); text-decoration: none; letter-spacing: 0.05em;
          }
          .mobile-menu a:hover { color: var(--gold-lt); }
        }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          background: linear-gradient(160deg, #1A0C03 0%, #2E1508 55%, #1A0C03 100%);
          position: relative; overflow: hidden;
          display: flex; align-items: center;
        }
        .hero-bg-circle {
          position: absolute; border-radius: 50%;
          background: radial-gradient(circle, rgba(201,150,58,0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-lines {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 60px),
            repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 60px);
        }
        .hero-inner {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto;
          padding: 7rem 3rem 5rem;
          display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.75rem;
          font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--gold); margin-bottom: 1.5rem; font-weight: 500;
        }
        .hero-eyebrow::before, .hero-eyebrow::after {
          content: ''; flex: 1; height: 1px; background: var(--gold); opacity: 0.5; width: 2.5rem;
        }
        .hero-h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.2rem, 6vw, 5.5rem);
          font-weight: 600; line-height: 1.04;
          color: #fff; margin-bottom: 1.6rem;
        }
        .hero-h1 em { color: var(--gold-lt); font-style: italic; display: block; }
        .hero-p {
          font-size: 1rem; line-height: 1.75; color: rgba(255,255,255,0.62);
          max-width: 420px; margin-bottom: 2.5rem; font-weight: 300;
        }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-dk) 100%);
          color: var(--brown); font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 1rem 2.2rem; border: none; border-radius: 2px;
          cursor: pointer; transition: all 0.3s;
          box-shadow: 0 8px 32px rgba(201,150,58,0.35);
          text-decoration: none;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 42px rgba(201,150,58,0.5);
        }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: transparent; color: rgba(255,255,255,0.75);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 400; letter-spacing: 0.08em;
          padding: 1rem 1.5rem; border: none; cursor: pointer;
          transition: color 0.25s; text-decoration: none;
        }
        .btn-ghost:hover { color: var(--gold-lt); }
        .hero-ctas { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }

        .hero-visual {
          display: flex; flex-direction: column; gap: 1rem; align-items: flex-end;
        }
        .hero-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(201,150,58,0.2);
          border-radius: 4px; backdrop-filter: blur(8px);
          padding: 1.5rem; width: 100%; max-width: 360px;
        }
        .hero-card-label {
          font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--gold); margin-bottom: 0.6rem; font-weight: 500;
        }
        .hero-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem; font-weight: 600; color: #fff; margin-bottom: 0.4rem;
        }
        .hero-card-desc { font-size: 0.82rem; color: rgba(255,255,255,0.5); line-height: 1.6; }
        .hero-stat-row { display: flex; gap: 2rem; margin-top: 1rem; }
        .hero-stat { text-align: center; }
        .hero-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem; font-weight: 600; color: var(--gold-lt); line-height: 1;
        }
        .hero-stat-lbl { font-size: 0.68rem; color: rgba(255,255,255,0.45); letter-spacing: 0.1em; margin-top: 0.25rem; text-transform: uppercase; }

        @media (max-width: 768px) {
          .hero-inner { grid-template-columns: 1fr; gap: 3rem; padding: 6rem 1.5rem 4rem; }
          .hero-visual { align-items: stretch; }
          .hero-card { max-width: 100%; }
        }

        /* ── DIVIDER ── */
        .divider {
          display: flex; align-items: center; gap: 1.5rem;
          max-width: 1200px; margin: 0 auto; padding: 0 3rem;
        }
        .divider-line { flex: 1; height: 1px; background: var(--cream-d); }
        .divider-icon { font-size: 1.4rem; opacity: 0.5; }

        /* ── ABOUT ── */
        .about {
          background: var(--cream); padding: 6rem 3rem;
        }
        .about-inner {
          max-width: 1200px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: center;
        }
        .about-tag {
          font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--gold-dk); margin-bottom: 1rem; font-weight: 500;
        }
        .about-h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.2rem, 4vw, 3.4rem); font-weight: 600;
          line-height: 1.12; color: var(--brown); margin-bottom: 1.5rem;
        }
        .about-h2 em { color: var(--gold-dk); font-style: italic; }
        .about-p { font-size: 0.95rem; line-height: 1.85; color: #5a3a22; margin-bottom: 1.1rem; font-weight: 300; }
        .about-pillars { display: flex; flex-direction: column; gap: 1.25rem; }
        .pillar {
          display: flex; gap: 1.25rem; align-items: flex-start;
          padding: 1.25rem; background: var(--cream-d); border-radius: 4px;
          border-left: 3px solid var(--gold);
        }
        .pillar-icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 2px; }
        .pillar-title { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-weight: 600; color: var(--brown); margin-bottom: 0.3rem; }
        .pillar-desc { font-size: 0.82rem; color: #7a5030; line-height: 1.6; }

        @media (max-width: 768px) {
          .about { padding: 4rem 1.5rem; }
          .about-inner { grid-template-columns: 1fr; gap: 3rem; }
        }

        /* ── PRODUCTS ── */
        .products {
          background: var(--brown);
          padding: 6rem 3rem;
          position: relative; overflow: hidden;
        }
        .products::before {
          content: '';
          position: absolute; top: -60px; left: -60px; right: -60px;
          height: 130px;
          background: var(--cream);
          clip-path: ellipse(60% 100% at 50% 0%);
        }
        .products-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-tag {
          font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--gold); margin-bottom: 0.75rem; font-weight: 500;
        }
        .section-h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 600;
          color: #fff; line-height: 1.1;
        }
        .section-h2 em { color: var(--gold-lt); font-style: italic; }
        .section-sub { font-size: 0.9rem; color: rgba(255,255,255,0.45); margin-top: 0.75rem; font-weight: 300; }

        .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }

        .product-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(201,150,58,0.18);
          border-radius: 6px; overflow: hidden;
          transition: transform 0.35s, box-shadow 0.35s, border-color 0.35s;
          display: flex; flex-direction: column;
        }
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.45);
          border-color: rgba(201,150,58,0.5);
        }
        .product-img {
          height: 180px;
          background: linear-gradient(135deg, rgba(201,150,58,0.12), rgba(201,150,58,0.06));
          display: flex; align-items: center; justify-content: center;
          font-size: 4rem; position: relative; overflow: hidden;
        }
        .product-img::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 60%, rgba(30,15,5,0.6));
        }
        .product-badge {
          position: absolute; top: 1rem; right: 1rem; z-index: 1;
          background: var(--gold); color: var(--brown);
          font-size: 0.62rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.25rem 0.65rem; border-radius: 2px;
        }
        .product-body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
        .product-note {
          font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--gold); margin-bottom: 0.6rem; font-weight: 500;
        }
        .product-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem; font-weight: 600;
          color: #fff; margin-bottom: 0.6rem; line-height: 1.15;
        }
        .product-desc { font-size: 0.82rem; color: rgba(255,255,255,0.5); line-height: 1.7; flex: 1; font-weight: 300; }
        .product-footer {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 1.4rem; padding-top: 1.2rem;
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .product-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem; font-weight: 600; color: var(--gold-lt);
        }
        .product-btn {
          background: transparent; border: 1px solid rgba(201,150,58,0.4);
          color: var(--gold-lt); font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.5rem 1.1rem; border-radius: 2px;
          cursor: pointer; transition: all 0.25s; font-weight: 500;
        }
        .product-btn:hover { background: var(--gold); color: var(--brown); border-color: var(--gold); }

        @media (max-width: 900px) { .product-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) {
          .products { padding: 5rem 1.5rem; }
          .product-grid { grid-template-columns: 1fr; }
        }

        /* ── QUOTE ── */
        .quote-band {
          background: linear-gradient(135deg, var(--gold-dk) 0%, var(--gold) 100%);
          padding: 4rem 3rem; text-align: center;
        }
        .quote-band blockquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.6rem, 3vw, 2.4rem); font-style: italic;
          font-weight: 500; color: var(--brown); line-height: 1.4;
          max-width: 750px; margin: 0 auto;
        }
        .quote-band cite {
          display: block; margin-top: 1.2rem;
          font-family: 'DM Sans', sans-serif; font-style: normal;
          font-size: 0.78rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(30,15,5,0.6); font-weight: 500;
        }

        /* ── CTA FOOTER ── */
        .cta-footer {
          background: var(--cream); padding: 6rem 3rem;
          text-align: center;
        }
        .cta-footer-h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 600;
          color: var(--brown); line-height: 1.1; margin-bottom: 1rem;
        }
        .cta-footer-h2 em { color: var(--gold-dk); font-style: italic; }
        .cta-footer-p { font-size: 0.95rem; color: #7a5030; max-width: 480px; margin: 0 auto 2.5rem; line-height: 1.75; font-weight: 300; }
        .btn-dark {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: var(--brown); color: var(--gold-lt);
          font-family: 'DM Sans', sans-serif; font-size: 0.82rem; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 1rem 2.4rem; border: none; border-radius: 2px;
          cursor: pointer; transition: all 0.3s;
          box-shadow: 0 8px 32px rgba(30,15,5,0.3);
          text-decoration: none;
        }
        .btn-dark:hover { background: var(--brown-m); transform: translateY(-2px); box-shadow: 0 14px 42px rgba(30,15,5,0.45); }

        /* ── FOOTER ── */
        footer {
          background: var(--brown); padding: 3rem;
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;
        }
        .footer-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem; font-weight: 600;
          color: var(--gold-lt); letter-spacing: 0.04em;
        }
        .footer-logo span { color: #fff; font-style: italic; }
        .footer-copy { font-size: 0.75rem; color: rgba(255,255,255,0.35); letter-spacing: 0.05em; }
        .footer-links { display: flex; gap: 2rem; }
        .footer-links a { font-size: 0.75rem; color: rgba(255,255,255,0.45); text-decoration: none; letter-spacing: 0.08em; transition: color 0.25s; }
        .footer-links a:hover { color: var(--gold-lt); }

        @media (max-width: 600px) {
          footer { flex-direction: column; text-align: center; padding: 2.5rem 1.5rem; }
          .footer-links { flex-wrap: wrap; justify-content: center; }
          .quote-band { padding: 3rem 1.5rem; }
          .cta-footer { padding: 4rem 1.5rem; }
        }

        /* ── HERO ANIMATIONS ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-1 { animation: fadeUp 0.9s ease 0.1s both; }
        .anim-2 { animation: fadeUp 0.9s ease 0.3s both; }
        .anim-3 { animation: fadeUp 0.9s ease 0.55s both; }
        .anim-4 { animation: fadeUp 0.9s ease 0.75s both; }
        .anim-5 { animation: fadeUp 0.9s ease 1.0s both; }
      `}</style>

      <div className="grain">
        {/* ── NAVBAR ── */}
        <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
          <a href="#" className="nav-logo">
            Golden<span>Crust</span>
          </a>
          <ul className="nav-links">
            {NAV_LINKS.map((l) => (
              <li key={l}>
                <a href="#">{l}</a>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/07043886759?text=Hello! I am interested in the Valentine's Package."
            className="bg-amber-700 text-white px-5 py-2 rounded-full hover:bg-amber-800 transition"
          >
            Order Now
          </a>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
            {NAV_LINKS.map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
            <button
              className="btn-primary"
              style={{ marginTop: "1rem" }}
              onClick={() => setMenuOpen(false)}
            >
              Order Now
            </button>
          </div>
        )}

        {/* ── HERO ── */}
        <section className="hero" id="hero">
          <div
            className="hero-bg-circle"
            style={{
              width: "700px",
              height: "700px",
              top: "-200px",
              right: "-200px",
            }}
          />
          <div
            className="hero-bg-circle"
            style={{
              width: "400px",
              height: "400px",
              bottom: "-100px",
              left: "-100px",
            }}
          />
          <div className="hero-lines" />
          <div className="hero-inner">
            <div>
              <div className="hero-eyebrow anim-1">
                Artisan Bakery · Est. 2009
              </div>
              <h1 className="hero-h1 anim-2">
                Baked with
                <em>Soul & Craft.</em>
              </h1>
              <p className="hero-p anim-3">
                Every loaf, tart, and croissant at Golden Crust is made from
                scratch, with stone-milled flour, cultured butter, and
                time-honored technique.
              </p>
              <div className="hero-ctas anim-4">
                <a href="#products" className="btn-primary">
                  Explore the Menu →
                </a>
                <a href="#about" className="btn-ghost">
                  Our Story ↓
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card anim-5">
                <div className="hero-card-label">Today's Feature</div>
                <div className="hero-card-title">Heritage Sourdough</div>
                <div className="hero-card-desc">
                  Slow-fermented, wood-fired crust with a honeyed open crumb.
                  Available until sold out.
                </div>
                <div className="hero-stat-row">
                  {[
                    ["72h", "Ferment"],
                    ["100%", "Organic"],
                    ["Daily", "Fresh"],
                  ].map(([n, l]) => (
                    <div className="hero-stat" key={l}>
                      <div className="hero-stat-num">{n}</div>
                      <div className="hero-stat-lbl">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="hero-card anim-5"
                style={{ maxWidth: "280px", alignSelf: "flex-end" }}
              >
                <div className="hero-card-label">Opening Hours</div>
                <div className="hero-card-title" style={{ fontSize: "1.1rem" }}>
                  Tue – Sun, 7 am – 4 pm
                </div>
                <div className="hero-card-desc">
                  123 Grain Lane, Old Town · Walk-ins welcome
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DIVIDER ── */}
        <div style={{ background: "var(--cream)", padding: "2.5rem 0" }}>
          <div className="divider">
            <div className="divider-line" />
            <div className="divider-icon">✦</div>
            <div className="divider-line" />
          </div>
        </div>

        {/* ── ABOUT ── */}
        <section className="about" id="about">
          <div className="about-inner">
            <RevealSection>
              <div className="about-tag">Our Story</div>
              <h2 className="about-h2">
                Flour, Water, Salt & <em>Patience.</em>
              </h2>
              <p className="about-p">
                Golden Crust began in a home kitchen in 2009 with a single
                cast-iron pot, a starter named Delia, and an obsession with
                getting the crumb right. Today we bake for our neighbourhood
                with those same principles.
              </p>
              <p className="about-p">
                We source stone-milled heritage grains from small farms within
                80 miles and culture our own butter weekly. Nothing is rushed.
                Nothing is frozen.
              </p>
            </RevealSection>
            <RevealSection delay={200}>
              <div className="about-pillars">
                {[
                  [
                    "🌾",
                    "Heritage Grains",
                    "Stone-milled, locally-sourced wheat and rye that carry real flavour.",
                  ],
                  [
                    "⏱",
                    "Slow Fermentation",
                    "Our doughs rest 24–72 hours for depth, digestibility, and character.",
                  ],
                  [
                    "🔥",
                    "Wood-Fired Craft",
                    "High heat, live fire — the only way to build a crust worth cracking.",
                  ],
                ].map(([icon, t, d]) => (
                  <div className="pillar" key={t}>
                    <div className="pillar-icon">{icon}</div>
                    <div>
                      <div className="pillar-title">{t}</div>
                      <div className="pillar-desc">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── PRODUCTS ── */}
        <section className="products" id="products">
          <div className="products-inner">
            <RevealSection>
              <div className="section-header">
                <div className="section-tag">From the Oven</div>
                <h2 className="section-h2">
                  Our <em>Signature</em> Bakes
                </h2>
                <p className="section-sub">
                  Made fresh each morning. Limited quantities — come early.
                </p>
              </div>
            </RevealSection>
            <div className="product-grid">
              {PRODUCTS.map((p, i) => (
                <RevealSection key={p.name} delay={i * 150}>
                  <div className="product-card">
                    <div className="product-img">
                      <span style={{ position: "relative", zIndex: 1 }}>
                        {p.icon}
                      </span>
                      <div className="product-badge">{p.badge}</div>
                    </div>
                    <div className="product-body">
                      <div className="product-note">{p.note}</div>
                      <div className="product-name">{p.name}</div>
                      <div className="product-desc">{p.desc}</div>
                      <div className="product-footer">
                        <div className="product-price">{p.price}</div>
                        <button className="product-btn">Add to Order</button>
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── QUOTE ── */}
        <RevealSection>
          <div className="quote-band">
            <blockquote>
              "The best croissant I've had outside of Paris — honest, buttery,
              and made with genuine love."
              <cite>— The Local Table, Food Review 2024</cite>
            </blockquote>
          </div>
        </RevealSection>

        {/* ── CTA FOOTER ── */}
        <section className="cta-footer">
          <RevealSection>
            <h2 className="cta-footer-h2">
              Ready to Taste <em>the Difference?</em>
            </h2>
            <p className="cta-footer-p">
              Place a weekend pre-order or come find us at the bakery. We'd love
              to bake something special for you.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a href="#" className="btn-dark">
                Pre-Order Online →
              </a>
              <a href="#" className="btn-primary">
                Find Us
              </a>
            </div>
          </RevealSection>
        </section>

        {/* ── FOOTER ── */}
        <footer>
          <div className="footer-logo">
            Golden<span>Crust</span>
          </div>
          <div className="footer-links">
            {["Instagram", "Menu", "Contact", "Press"].map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </div>
          <div className="footer-copy">
            © 2025 Golden Crust Bakery. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}
