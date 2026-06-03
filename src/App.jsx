import { useState, useEffect, useRef } from "react";

// ── Inline styles via CSS-in-JS approach using a style tag ──────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0A0A0F;
      --bg2: #111118;
      --surface: #16161F;
      --border: rgba(255,255,255,0.07);
      --accent: #6EE7C7;
      --accent2: #A78BFA;
      --text: #F0EEF8;
      --muted: #7A7890;
      --font-head: 'Syne', sans-serif;
      --font-body: 'DM Sans', sans-serif;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-body);
      overflow-x: hidden;
    }

    ::selection { background: var(--accent); color: #000; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-14px); }
    }
    @keyframes spinSlow {
      from { transform: rotate(0deg); } to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 0.5; } 50% { opacity: 1; }
    }
    @keyframes gradShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    .animate-fadeUp  { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) both; }
    .animate-fadeIn  { animation: fadeIn 0.6s ease both; }
    .animate-float   { animation: float 4s ease-in-out infinite; }
    .animate-spin    { animation: spinSlow 18s linear infinite; }
    .animate-pulse   { animation: pulse 2.5s ease-in-out infinite; }

    /* Nav */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 5vw;
      transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
    }
    .nav.scrolled {
      background: rgba(10,10,15,0.85);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: var(--font-head);
      font-size: 1.35rem; font-weight: 800;
      color: var(--text); text-decoration: none;
      letter-spacing: -0.5px;
    }
    .nav-logo span { color: var(--accent); }
    .nav-links {
      display: flex; gap: 36px; list-style: none;
    }
    .nav-links a {
      color: var(--muted); text-decoration: none;
      font-size: 0.88rem; font-weight: 500; letter-spacing: 0.3px;
      transition: color 0.2s;
    }
    .nav-links a:hover { color: var(--text); }
    .nav-cta {
      background: var(--accent); color: #000;
      border: none; border-radius: 100px;
      padding: 10px 22px; font-size: 0.85rem; font-weight: 600;
      cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
      font-family: var(--font-body);
    }
    .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(110,231,199,0.3); }

    .nav-mobile-btn {
      display: none; background: none; border: none; cursor: pointer;
      flex-direction: column; gap: 5px; padding: 4px;
    }
    .nav-mobile-btn span {
      display: block; width: 22px; height: 2px;
      background: var(--text); border-radius: 2px;
      transition: transform 0.3s, opacity 0.3s;
    }

    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      text-align: center;
      padding: 120px 5vw 80px;
      position: relative; overflow: hidden;
    }
    .hero-glow {
      position: absolute; width: 700px; height: 700px;
      background: radial-gradient(circle, rgba(110,231,199,0.12) 0%, transparent 70%);
      top: 50%; left: 50%; transform: translate(-50%,-50%);
      pointer-events: none;
    }
    .hero-glow2 {
      position: absolute; width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(167,139,250,0.09) 0%, transparent 70%);
      top: 20%; right: -10%;
      pointer-events: none;
    }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(110,231,199,0.08); border: 1px solid rgba(110,231,199,0.2);
      border-radius: 100px; padding: 6px 16px;
      font-size: 0.78rem; font-weight: 500; color: var(--accent);
      letter-spacing: 0.5px; margin-bottom: 28px;
      animation: fadeUp 0.6s 0.1s both;
    }
    .hero-badge::before {
      content: ''; width: 6px; height: 6px;
      background: var(--accent); border-radius: 50%;
      animation: pulse 2s infinite;
    }
    .hero-title {
      font-family: var(--font-head);
      font-size: clamp(2.8rem, 7vw, 6rem);
      font-weight: 800; line-height: 1.05;
      letter-spacing: -2px;
      animation: fadeUp 0.7s 0.2s both;
    }
    .hero-title .grad {
      background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
      background-size: 200% 200%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      animation: gradShift 4s ease infinite;
    }
    .hero-sub {
      max-width: 560px; margin: 24px auto 0;
      color: var(--muted); font-size: 1.08rem; line-height: 1.7;
      animation: fadeUp 0.7s 0.35s both;
    }
    .hero-actions {
      display: flex; gap: 14px; margin-top: 44px;
      flex-wrap: wrap; justify-content: center;
      animation: fadeUp 0.7s 0.45s both;
    }
    .btn-primary {
      background: var(--accent); color: #000;
      border: none; border-radius: 100px;
      padding: 14px 32px; font-size: 0.95rem; font-weight: 600;
      cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
      font-family: var(--font-body);
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(110,231,199,0.35); }
    .btn-secondary {
      background: transparent; color: var(--text);
      border: 1px solid var(--border); border-radius: 100px;
      padding: 14px 32px; font-size: 0.95rem; font-weight: 500;
      cursor: pointer; transition: border-color 0.2s, background 0.2s;
      font-family: var(--font-body);
    }
    .btn-secondary:hover { border-color: var(--accent); background: rgba(110,231,199,0.05); }

    .hero-stats {
      display: flex; gap: 48px; margin-top: 72px;
      animation: fadeUp 0.7s 0.55s both;
      flex-wrap: wrap; justify-content: center;
    }
    .hero-stat { text-align: center; }
    .hero-stat-num {
      font-family: var(--font-head); font-size: 2rem;
      font-weight: 800; color: var(--text);
    }
    .hero-stat-num span { color: var(--accent); }
    .hero-stat-label { color: var(--muted); font-size: 0.8rem; margin-top: 4px; }

    /* Marquee */
    .marquee-wrap {
      overflow: hidden; padding: 24px 0;
      border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
      background: var(--bg2);
    }
    .marquee-track {
      display: flex; gap: 48px; align-items: center;
      animation: marquee 22s linear infinite;
      width: max-content;
    }
    .marquee-item {
      display: flex; align-items: center; gap: 12px;
      color: var(--muted); font-size: 0.85rem; font-weight: 500;
      white-space: nowrap; letter-spacing: 0.5px;
    }
    .marquee-dot { width: 4px; height: 4px; background: var(--accent); border-radius: 50%; }

    /* Section commons */
    .section { padding: 100px 5vw; }
    .section-tag {
      display: inline-flex; align-items: center; gap: 8px;
      color: var(--accent); font-size: 0.78rem; font-weight: 600;
      letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 16px;
    }
    .section-tag::before {
      content: ''; width: 20px; height: 1px; background: var(--accent);
    }
    .section-title {
      font-family: var(--font-head);
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800; line-height: 1.12; letter-spacing: -1px;
    }
    .section-sub {
      color: var(--muted); font-size: 1rem; line-height: 1.7; max-width: 520px;
    }

    /* Features */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px; margin-top: 60px;
    }
    .feature-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 32px;
      transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
      cursor: default;
    }
    .feature-card:hover {
      border-color: rgba(110,231,199,0.3);
      transform: translateY(-4px);
      box-shadow: 0 20px 48px rgba(0,0,0,0.4);
    }
    .feature-icon {
      width: 48px; height: 48px;
      background: rgba(110,231,199,0.1); border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.3rem; margin-bottom: 20px;
    }
    .feature-title {
      font-family: var(--font-head); font-size: 1.1rem;
      font-weight: 700; margin-bottom: 10px;
    }
    .feature-desc { color: var(--muted); font-size: 0.9rem; line-height: 1.65; }

    /* How it works */
    .works-wrap {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 80px; align-items: center; margin-top: 20px;
    }
    .works-steps { display: flex; flex-direction: column; gap: 0; }
    .works-step {
      display: flex; gap: 24px; padding: 28px 0;
      border-bottom: 1px solid var(--border);
      position: relative; cursor: default;
    }
    .works-step:last-child { border-bottom: none; }
    .step-num {
      flex-shrink: 0;
      width: 36px; height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-head); font-size: 0.8rem; font-weight: 700;
      color: var(--muted); transition: all 0.3s;
    }
    .works-step:hover .step-num {
      border-color: var(--accent); color: var(--accent);
      background: rgba(110,231,199,0.08);
    }
    .step-content {}
    .step-title {
      font-family: var(--font-head); font-size: 1rem;
      font-weight: 700; margin-bottom: 6px;
    }
    .step-desc { color: var(--muted); font-size: 0.88rem; line-height: 1.6; }
    .works-visual {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px; padding: 40px;
      display: flex; flex-direction: column; gap: 16px;
      animation: fadeIn 1s 0.2s both;
    }
    .mock-bar {
      height: 10px; border-radius: 100px;
      background: var(--border);
      position: relative; overflow: hidden;
    }
    .mock-bar::after {
      content: '';
      position: absolute; top: 0; left: 0; height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      border-radius: 100px;
      animation: gradShift 3s ease infinite;
    }
    .mock-bar.w80::after { width: 80%; }
    .mock-bar.w60::after { width: 60%; }
    .mock-bar.w90::after { width: 90%; }
    .mock-bar.w45::after { width: 45%; }
    .mock-card-row { display: flex; gap: 12px; }
    .mock-mini-card {
      flex: 1; background: var(--bg2);
      border: 1px solid var(--border); border-radius: 14px;
      padding: 18px; display: flex; flex-direction: column; gap: 8px;
    }
    .mock-dot-row { display: flex; gap: 6px; }
    .mock-dot {
      width: 8px; height: 8px; border-radius: 50%;
    }

    /* Testimonials */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px; margin-top: 60px;
    }
    .testi-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 32px;
      transition: border-color 0.3s;
    }
    .testi-card:hover { border-color: rgba(167,139,250,0.3); }
    .testi-stars { color: var(--accent); font-size: 0.85rem; margin-bottom: 16px; }
    .testi-text {
      color: var(--text); font-size: 0.95rem; line-height: 1.7;
      font-style: italic; margin-bottom: 24px;
    }
    .testi-author { display: flex; align-items: center; gap: 12px; }
    .testi-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 0.85rem; color: #000;
    }
    .testi-name { font-weight: 600; font-size: 0.9rem; }
    .testi-role { color: var(--muted); font-size: 0.78rem; }

    /* Pricing */
    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px; margin-top: 60px;
    }
    .pricing-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px; padding: 36px;
      transition: transform 0.3s, box-shadow 0.3s;
      position: relative; overflow: hidden;
    }
    .pricing-card.featured {
      border-color: var(--accent);
      background: linear-gradient(145deg, rgba(110,231,199,0.06), var(--surface));
    }
    .pricing-card:hover { transform: translateY(-4px); box-shadow: 0 24px 56px rgba(0,0,0,0.5); }
    .pricing-badge {
      display: inline-block;
      background: var(--accent); color: #000;
      border-radius: 100px; padding: 4px 14px;
      font-size: 0.72rem; font-weight: 700;
      letter-spacing: 0.5px; margin-bottom: 24px;
    }
    .pricing-plan {
      font-family: var(--font-head); font-size: 1rem;
      font-weight: 700; color: var(--muted); margin-bottom: 8px;
    }
    .pricing-price {
      font-family: var(--font-head);
      font-size: 3rem; font-weight: 800; line-height: 1;
      margin-bottom: 6px;
    }
    .pricing-price sup { font-size: 1.2rem; vertical-align: super; }
    .pricing-period { color: var(--muted); font-size: 0.85rem; margin-bottom: 28px; }
    .pricing-divider {
      height: 1px; background: var(--border); margin-bottom: 28px;
    }
    .pricing-features { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px; }
    .pricing-features li {
      display: flex; gap: 10px; align-items: flex-start;
      color: var(--muted); font-size: 0.88rem;
    }
    .pricing-features li::before {
      content: '✓'; color: var(--accent);
      font-weight: 700; flex-shrink: 0; margin-top: 1px;
    }
    .pricing-btn {
      width: 100%; padding: 14px;
      border-radius: 100px; font-family: var(--font-body);
      font-size: 0.9rem; font-weight: 600; cursor: pointer;
      transition: all 0.2s;
    }
    .pricing-btn.outlined {
      background: transparent; color: var(--text);
      border: 1px solid var(--border);
    }
    .pricing-btn.outlined:hover { border-color: var(--accent); color: var(--accent); }
    .pricing-btn.filled {
      background: var(--accent); color: #000; border: none;
    }
    .pricing-btn.filled:hover { box-shadow: 0 10px 28px rgba(110,231,199,0.3); transform: translateY(-1px); }

    /* FAQ */
    .faq-list { max-width: 720px; margin: 60px auto 0; display: flex; flex-direction: column; gap: 0; }
    .faq-item {
      border-bottom: 1px solid var(--border); overflow: hidden;
    }
    .faq-q {
      width: 100%; background: none; border: none;
      color: var(--text); font-family: var(--font-body);
      font-size: 1rem; font-weight: 500; text-align: left;
      padding: 22px 0; cursor: pointer;
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
      transition: color 0.2s;
    }
    .faq-q:hover { color: var(--accent); }
    .faq-icon {
      flex-shrink: 0; width: 24px; height: 24px;
      border-radius: 50%; border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem; line-height: 1; transition: all 0.3s;
    }
    .faq-q.open .faq-icon {
      border-color: var(--accent); color: var(--accent);
      background: rgba(110,231,199,0.08);
      transform: rotate(45deg);
    }
    .faq-a {
      color: var(--muted); font-size: 0.92rem; line-height: 1.7;
      max-height: 0; overflow: hidden; transition: max-height 0.4s ease, padding 0.3s;
    }
    .faq-a.open { max-height: 300px; padding-bottom: 22px; }

    /* CTA */
    .cta-section {
      padding: 80px 5vw 100px;
    }
    .cta-inner {
      background: linear-gradient(135deg, rgba(110,231,199,0.1) 0%, rgba(167,139,250,0.1) 100%);
      border: 1px solid rgba(110,231,199,0.15);
      border-radius: 28px; padding: 80px 40px;
      text-align: center; position: relative; overflow: hidden;
    }
    .cta-inner::before {
      content: '';
      position: absolute; top: -100px; left: 50%; transform: translateX(-50%);
      width: 600px; height: 300px;
      background: radial-gradient(ellipse, rgba(110,231,199,0.12), transparent 70%);
      pointer-events: none;
    }
    .cta-title {
      font-family: var(--font-head);
      font-size: clamp(2rem, 4vw, 3.2rem);
      font-weight: 800; letter-spacing: -1px; margin-bottom: 16px;
    }
    .cta-sub { color: var(--muted); font-size: 1rem; max-width: 420px; margin: 0 auto 40px; line-height: 1.7; }
    .cta-form {
      display: flex; gap: 12px; max-width: 440px; margin: 0 auto;
      flex-wrap: wrap; justify-content: center;
    }
    .cta-input {
      flex: 1; min-width: 220px;
      background: rgba(255,255,255,0.05); border: 1px solid var(--border);
      border-radius: 100px; padding: 14px 20px;
      color: var(--text); font-family: var(--font-body); font-size: 0.9rem;
      outline: none; transition: border-color 0.2s;
    }
    .cta-input::placeholder { color: var(--muted); }
    .cta-input:focus { border-color: var(--accent); }

    /* Footer */
    .footer {
      padding: 60px 5vw 32px;
      border-top: 1px solid var(--border);
    }
    .footer-top {
      display: grid; grid-template-columns: 1.8fr 1fr 1fr 1fr;
      gap: 48px; margin-bottom: 56px;
    }
    .footer-brand-desc { color: var(--muted); font-size: 0.88rem; line-height: 1.7; margin-top: 14px; max-width: 240px; }
    .footer-col-title {
      font-family: var(--font-head); font-size: 0.8rem;
      font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
      color: var(--muted); margin-bottom: 16px;
    }
    .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
    .footer-links a {
      color: var(--muted); text-decoration: none; font-size: 0.88rem;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: var(--text); }
    .footer-bottom {
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 12px;
      padding-top: 28px; border-top: 1px solid var(--border);
    }
    .footer-copy { color: var(--muted); font-size: 0.82rem; }
    .footer-socials { display: flex; gap: 12px; }
    .social-btn {
      width: 34px; height: 34px;
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      color: var(--muted); font-size: 0.8rem; cursor: pointer;
      transition: all 0.2s; text-decoration: none;
    }
    .social-btn:hover { border-color: var(--accent); color: var(--accent); }

    /* Responsive */
    @media (max-width: 900px) {
      .nav-links { display: none; }
      .nav-mobile-btn { display: flex; }
      .works-wrap { grid-template-columns: 1fr; gap: 48px; }
      .footer-top { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 600px) {
      .hero-stats { gap: 28px; }
      .footer-top { grid-template-columns: 1fr; gap: 32px; }
      .footer-bottom { flex-direction: column; align-items: flex-start; }
      .cta-inner { padding: 52px 24px; }
      .section { padding: 72px 5vw; }
    }
    @media (max-width: 480px) {
      .nav-cta { display: none; }
    }
  `}</style>
);

// ── Data ─────────────────────────────────────────────────────────────────────
const features = [
  { icon: "⚡", title: "Lightning Fast", desc: "Blazing performance with edge-optimised delivery. Your users get sub-100ms responses regardless of location." },
  { icon: "🔐", title: "Enterprise Security", desc: "SOC 2 Type II certified. End-to-end encryption, SSO, and role-based access controls built in from day one." },
  { icon: "📊", title: "Real-time Analytics", desc: "Granular dashboards that surface the metrics you actually care about, updated in real time." },
  { icon: "🔗", title: "Seamless Integrations", desc: "Connect your existing stack in minutes. 100+ native integrations with one-click setup." },
  { icon: "🤖", title: "AI-Powered Insights", desc: "Predictive recommendations and anomaly detection that learn your business over time." },
  { icon: "☁️", title: "Infinite Scale", desc: "Auto-scaling infrastructure that grows with you. From 10 to 10 million users without a config change." },
];

const steps = [
  { n: "01", title: "Create Your Account", desc: "Sign up in seconds. No credit card required for the free tier. Get started immediately." },
  { n: "02", title: "Connect Your Data", desc: "Link your data sources via our intuitive wizard or use our REST API and webhooks." },
  { n: "03", title: "Configure & Customize", desc: "Tailor the platform to your workflow. Set up automations, alerts, and custom views." },
  { n: "04", title: "Launch & Iterate", desc: "Go live with confidence. Monitor performance and refine with continuous feedback loops." },
];

const testimonials = [
  {
    stars: 5, color: "#6EE7C7", initials: "SL",
    text: "Switching to this platform cut our deployment time by 70%. The developer experience is genuinely the best I've encountered in 12 years of building products.",
    name: "Sarah Lin", role: "CTO, Nuance Labs",
  },
  {
    stars: 5, color: "#A78BFA", initials: "MK",
    text: "The analytics dashboards gave us clarity we never had before. Within a week we identified a funnel drop that was costing us $40K/month.",
    name: "Marcus Kim", role: "Head of Growth, Velox",
  },
  {
    stars: 5, color: "#F59E0B", initials: "AP",
    text: "Onboarding our 200-person team was seamless. The SSO setup alone saved our IT team days of work, and the security posture is exactly what our enterprise customers need.",
    name: "Anika Patel", role: "VP Engineering, Sentry",
  },
];

const plans = [
  {
    name: "Starter", price: "0", period: "Free forever",
    badge: null, featured: false,
    features: ["Up to 3 projects", "5 GB storage", "Community support", "Basic analytics", "1 team member"],
    cta: "Get Started Free", btnClass: "outlined",
  },
  {
    name: "Pro", price: "29", period: "per month",
    badge: "Most Popular", featured: true,
    features: ["Unlimited projects", "100 GB storage", "Priority email support", "Advanced analytics", "10 team members", "AI insights"],
    cta: "Start Pro Trial", btnClass: "filled",
  },
  {
    name: "Enterprise", price: "99", period: "per month",
    badge: null, featured: false,
    features: ["Unlimited everything", "Custom storage", "24/7 dedicated support", "Custom dashboards", "Unlimited members", "SSO & audit logs"],
    cta: "Contact Sales", btnClass: "outlined",
  },
];

const faqs = [
  { q: "Is there a free trial for paid plans?", a: "Yes — every paid plan comes with a 14-day free trial. No credit card required. Cancel anytime within the trial and you won't be charged." },
  { q: "Can I upgrade or downgrade my plan later?", a: "Absolutely. You can change your plan at any time from your account settings. Upgrades take effect immediately; downgrades at the start of the next billing cycle." },
  { q: "How secure is my data?", a: "We are SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We conduct quarterly third-party security audits." },
  { q: "Do you offer custom enterprise pricing?", a: "Yes. For teams of 50+ or specific compliance requirements, reach out to our sales team. We build tailored packages with dedicated infrastructure and SLAs." },
  { q: "What integrations do you support?", a: "We offer 100+ native integrations including Slack, GitHub, Salesforce, HubSpot, Stripe, and more. Custom integrations can be built with our REST API and webhook system." },
];

const marqueeItems = [
  "Lightning Fast Delivery", "Enterprise Grade Security", "Real-time Analytics",
  "Seamless Integrations", "Auto Scaling", "AI-Powered Insights",
  "Lightning Fast Delivery", "Enterprise Grade Security", "Real-time Analytics",
  "Seamless Integrations", "Auto Scaling", "AI-Powered Insights",
];

// ── Components ────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#" className="nav-logo">flux<span>.</span></a>
      <ul className="nav-links">
        {["Features", "How it Works", "Pricing", "FAQ"].map(l => (
          <li key={l}><a href={`#${l.toLowerCase().replace(/ /g, "-")}`}>{l}</a></li>
        ))}
      </ul>
      <button className="nav-cta">Get Started →</button>
      <button className="nav-mobile-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
        <span style={mobileOpen ? { transform: "rotate(45deg) translate(5px,5px)" } : {}} />
        <span style={mobileOpen ? { opacity: 0 } : {}} />
        <span style={mobileOpen ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}} />
      </button>
      {mobileOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0,
          background: "rgba(10,10,15,0.97)", backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "24px 5vw 32px", display: "flex", flexDirection: "column", gap: "20px", zIndex: 99,
        }}>
          {["Features", "How it Works", "Pricing", "FAQ"].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setMobileOpen(false)}
              style={{ color: "var(--text)", textDecoration: "none", fontSize: "1.1rem", fontWeight: 500 }}>{l}</a>
          ))}
          <button className="btn-primary" style={{ width: "fit-content" }}>Get Started →</button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [count, setCount] = useState({ users: 0, uptime: 0, integrations: 0 });
  useEffect(() => {
    const targets = { users: 50, uptime: 99.9, integrations: 100 };
    const duration = 1800;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        users: Math.floor(ease * targets.users),
        uptime: parseFloat((ease * targets.uptime).toFixed(1)),
        integrations: Math.floor(ease * targets.integrations),
      });
      if (progress < 1) requestAnimationFrame(tick);
    };
    const timeout = setTimeout(() => requestAnimationFrame(tick), 800);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-glow" />
      <div className="hero-glow2" />
      <div className="hero-badge">New — AI Insights 2.0 just shipped</div>
      <h1 className="hero-title">
        Build, ship &<br /><span className="grad">scale fearlessly.</span>
      </h1>
      <p className="hero-sub">The unified platform for modern product teams. From prototype to production — faster than ever before.</p>
      <div className="hero-actions">
        <button className="btn-primary">Start for free →</button>
        <button className="btn-secondary">Watch demo</button>
      </div>
      <div className="hero-stats">
        <div className="hero-stat">
          <div className="hero-stat-num">{count.users}K<span>+</span></div>
          <div className="hero-stat-label">Active Teams</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">{count.uptime}<span>%</span></div>
          <div className="hero-stat-label">Uptime SLA</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">{count.integrations}<span>+</span></div>
          <div className="hero-stat-label">Integrations</div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {marqueeItems.map((item, i) => (
          <div className="marquee-item" key={i}>
            <span className="marquee-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.7s ${delay}s cubic-bezier(.22,1,.36,1), transform 0.7s ${delay}s cubic-bezier(.22,1,.36,1)` }}>
      {children}
    </div>
  );
}

function Features() {
  return (
    <section className="section" id="features">
      <FadeIn>
        <div className="section-tag">Features</div>
        <h2 className="section-title">Everything your team needs,<br />nothing you don't.</h2>
      </FadeIn>
      <div className="features-grid">
        {features.map((f, i) => (
          <FadeIn key={f.title} delay={i * 0.07}>
            <div className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how-it-works" style={{ background: "var(--bg2)" }}>
      <FadeIn>
        <div className="section-tag">How it Works</div>
        <h2 className="section-title">Up and running<br />in minutes.</h2>
      </FadeIn>
      <div className="works-wrap">
        <div className="works-steps">
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.1}>
              <div className="works-step">
                <div className="step-num">{s.n}</div>
                <div className="step-content">
                  <div className="step-title">{s.title}</div>
                  <div className="step-desc">{s.desc}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <div className="works-visual">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "0.85rem" }}>Project Health</div>
              <div style={{ color: "var(--accent)", fontSize: "0.78rem", fontWeight: 600 }}>Live</div>
            </div>
            {[["Performance", "w80"], ["Reliability", "w90"], ["Coverage", "w60"], ["Velocity", "w45"]].map(([label, cls]) => (
              <div key={label}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)", marginBottom: 6 }}>
                  <span>{label}</span>
                  <span style={{ color: "var(--text)" }}>{cls === "w80" ? "80%" : cls === "w90" ? "90%" : cls === "w60" ? "60%" : "45%"}</span>
                </div>
                <div className={`mock-bar ${cls}`} style={{ marginBottom: 14 }} />
              </div>
            ))}
            <div className="mock-card-row">
              {[{ color: "#6EE7C7", label: "Deploys" }, { color: "#A78BFA", label: "Alerts" }, { color: "#F59E0B", label: "Tasks" }].map(item => (
                <div className="mock-mini-card" key={item.label}>
                  <div className="mock-dot-row">
                    <div className="mock-dot" style={{ background: item.color }} />
                    <div className="mock-dot" style={{ background: "var(--border)" }} />
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: 4 }}>{item.label}</div>
                  <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-head)", fontWeight: 700 }}>
                    {item.label === "Deploys" ? "142" : item.label === "Alerts" ? "3" : "28"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section">
      <FadeIn>
        <div style={{ textAlign: "center" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>Testimonials</div>
          <h2 className="section-title">Loved by teams worldwide.</h2>
          <p className="section-sub" style={{ margin: "16px auto 0" }}>Don't take our word for it — here's what our customers have to say.</p>
        </div>
      </FadeIn>
      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div className="testi-card">
              <div className="testi-stars">{"★".repeat(t.stars)}</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color }}>{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section" id="pricing" style={{ background: "var(--bg2)" }}>
      <FadeIn>
        <div style={{ textAlign: "center" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>Pricing</div>
          <h2 className="section-title">Simple, transparent pricing.</h2>
          <p className="section-sub" style={{ margin: "16px auto 0" }}>Start free. Scale as you grow. No hidden fees, ever.</p>
        </div>
      </FadeIn>
      <div className="pricing-grid">
        {plans.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.1}>
            <div className={`pricing-card${p.featured ? " featured" : ""}`}>
              {p.badge && <div className="pricing-badge">{p.badge}</div>}
              {!p.badge && <div style={{ height: 26 }} />}
              <div className="pricing-plan">{p.name}</div>
              <div className="pricing-price"><sup>$</sup>{p.price}</div>
              <div className="pricing-period">{p.period}</div>
              <div className="pricing-divider" />
              <ul className="pricing-features">
                {p.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <button className={`pricing-btn ${p.btnClass}`}>{p.cta}</button>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section" id="faq">
      <FadeIn>
        <div style={{ textAlign: "center" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>FAQ</div>
          <h2 className="section-title">Frequently asked questions.</h2>
        </div>
      </FadeIn>
      <FadeIn delay={0.15}>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <button
                className={`faq-q${open === i ? " open" : ""}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {f.q}
                <span className="faq-icon">+</span>
              </button>
              <div className={`faq-a${open === i ? " open" : ""}`}>{f.a}</div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="cta-section">
      <FadeIn>
        <div className="cta-inner">
          <h2 className="cta-title">Ready to build something great?</h2>
          <p className="cta-sub">Join 50,000+ teams already shipping faster with Flux. Get started free today.</p>
          {!submitted ? (
            <div className="cta-form">
              <input
                type="email" className="cta-input"
                placeholder="Enter your email address"
                value={email} onChange={e => setEmail(e.target.value)}
              />
              <button
                className="btn-primary"
                onClick={() => email.includes("@") && setSubmitted(true)}
              >Get started free</button>
            </div>
          ) : (
            <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: "1.05rem" }}>
              🎉 You're on the list! Check your inbox.
            </div>
          )}
          <div style={{ color: "var(--muted)", fontSize: "0.78rem", marginTop: 16 }}>
            No credit card required · Cancel anytime · GDPR compliant
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <a href="#" className="nav-logo">flux<span>.</span></a>
          <p className="footer-brand-desc">The unified platform for modern product teams. Build, ship, and scale with confidence.</p>
        </div>
        {[
          { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
          { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
        ].map(col => (
          <div key={col.title}>
            <div className="footer-col-title">{col.title}</div>
            <ul className="footer-links">
              {col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Flux Technologies, Inc. All rights reserved.</div>
        <div className="footer-socials">
          {["𝕏", "in", "gh", "yt"].map(s => (
            <a key={s} href="#" className="social-btn">{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}