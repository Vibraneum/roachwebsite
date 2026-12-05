"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Sun, Moon } from "lucide-react";

export default function IRiseCapitalPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ 
    first_name: "", 
    last_name: "", 
    email: "", 
    phone: "", 
    country_code: "+91",
    message: "" 
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize theme from system or local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem("irise-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme === "light" || (!savedTheme && !prefersDark)) {
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("irise-theme", nextTheme);
  };

  // Sync theme attribute with document root
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    return () => document.documentElement.removeAttribute("data-theme");
  }, [theme]);

  // Form submission with Web3Forms & Gibberish Guard
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");

    const emailPrefix = formState.email.split('@')[0]?.toLowerCase();
    const emailDomain = formState.email.split('@')[1]?.toLowerCase();
    const disposableDomains = ['mailinator.com', 'guerrillamail.com', 'tempmail.com', 'trashmail.com', '10minutemail.com', 'yopmail.com', 'sharklasers.com', 'dispostable.com', 'getnada.com', 'tmail.ws'];

    const isGibberish = (str: string) => {
      if (str.length < 5) return false;
      const smashRegex = /asdf|qwer|zxcv|1234|dfgh|jkl|qwerty|qaz|wsx|edc/i;
      if (smashRegex.test(str)) return true;
      const vowels = (str.match(/[aeiou]/gi) || []).length;
      const vowelRatio = vowels / str.length;
      const longConsonants = /[^aeiou]{5,}/i.test(str);
      const repeated = /(.)\1{3,}/.test(str);
      return (vowelRatio < 0.15 && str.length > 8) || longConsonants || repeated;
    };

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formState.email) || isGibberish(emailPrefix)) {
      showError('Please enter a valid, professional email address.');
      return;
    }

    if (disposableDomains.includes(emailDomain)) {
      showError('Please use a permanent email address (like Gmail, Outlook, or Work Email).');
      return;
    }

    // Phone checks
    const validations: Record<string, { len: number, pattern: RegExp }> = {
      '+91': { len: 10, pattern: /^[6-9]\d{9}$/ },
      '+1':  { len: 10, pattern: /^[2-9]\d{9}$/ },
      '+44': { len: 10, pattern: /^7\d{9}$/ },
      '+971': { len: 9,  pattern: /^5\d{8}$/ },
      '+65': { len: 8,  pattern: /^[89]\d{7}$/ },
      '+61': { len: 9,  pattern: /^4\d{8}$/ },
    };

    const config = validations[formState.country_code];
    if (config) {
      if (formState.phone.length !== config.len || !config.pattern.test(formState.phone)) {
        showError(`Please enter a valid ${config.len}-digit ${formState.country_code} number.`);
        return;
      }
    }

    function showError(msg: string) {
      setFormMessage(msg);
      setIsSubmitting(false);
      setTimeout(() => setFormMessage(""), 4000);
    }

    const payload = {
      access_key: "ae1b3397-62d6-4e5a-86fa-7d9bfe655a4a",
      subject: "New Contact Form Submission - iRise Capital",
      from_name: "iRise Capital Website",
      first_name: formState.first_name,
      last_name: formState.last_name,
      email: formState.email,
      phone: `${formState.country_code} ${formState.phone}`,
      message: formState.message
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (response.status === 200) {
        setFormSubmitted(true);
        setFormState({ first_name: "", last_name: "", email: "", phone: "", country_code: "+91", message: "" });
      } else {
        setFormMessage("Submission failed. Please try again.");
      }
    } catch (err) {
      setFormMessage("Something went wrong. Please check your network.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // IntersectionObserver script triggers
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          
          // Fill investment progress bars
          if (entry.target.classList.contains("investment-card")) {
            const bar = entry.target.querySelector(".bar-fill") as HTMLElement;
            if (bar) {
              setTimeout(() => {
                bar.style.width = bar.getAttribute("data-width") || "0%";
              }, 300);
            }
          }

          // Pie chart and count animation
          if (entry.target.classList.contains("range-chart-container")) {
            const pie = entry.target.querySelector("#portfolio-pie") as HTMLElement;
            const totalLabel = entry.target.querySelector("#pie-total") as HTMLElement;
            
            if (pie) {
              pie.style.setProperty("--p1", "45%");
              pie.style.setProperty("--p2", "80%");
            }
            
            if (totalLabel) {
              let count = 0;
              const target = 100;
              const duration = 1500;
              const increment = target / (duration / 16);
              
              const animateCount = () => {
                count += increment;
                if (count >= target) {
                  totalLabel.textContent = "100%";
                  return;
                }
                totalLabel.textContent = Math.floor(count) + "%";
                requestAnimationFrame(animateCount);
              };
              animateCount();
            }
          }
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal-on-scroll").forEach(el => {
      observer.observe(el);
    });

    document.querySelectorAll(".section").forEach(section => {
      section.classList.add("reveal-on-scroll");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="irise-layout-root">
      
      {/* ─── STYLESHEET INJECTION ─── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800;900&display=swap');

        .irise-layout-root {
          font-family: var(--font-body);
          color: var(--color-text-primary);
          background: var(--color-bg-primary);
          min-height: 100vh;
        }

        /* Variables */
        :root {
          --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          --font-display: 'Outfit', var(--font-body);
          --color-primary: #0D2741;
          --color-primary-light: #1a3a5c;
          --color-primary-dark: #091c30;
          --color-accent: #2d8cf0;
          --color-accent-light: #5ba8f5;
          --color-gold: #d4a83e;
          --color-success: #22c55e;
          --color-warning: #f59e0b;
          --color-danger: #ef4444;
          --header-height: 72px;
        }

        /* Typography default overrides */
        h1, h2, h3, h4, h5, h6, .hero__title, .section-heading {
          font-family: var(--font-display);
          font-weight: 800 !important; /* ultra bold headings */
          letter-spacing: -0.01em;
          color: var(--color-text-primary);
        }

        p, .about__text, .process-step__content p, .investment-card p, .benefit-card p, .founder__content p, .contact__text, .hero__subtitle {
          font-family: var(--font-body);
          font-weight: 500 !important; /* thicker, medium weight body fonts */
          color: var(--color-text-secondary);
          line-height: 1.7;
        }

        /* Container */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          width: 100%;
        }

        /* ============================================
           HEADER STYLING
           ============================================ */
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: transparent;
          transition: all 0.3s ease;
          border-bottom: 1px solid transparent;
        }

        .header.scrolled, [data-theme] .header {
          background: var(--color-bg-primary);
          border-bottom: 1px solid var(--color-border);
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          backdrop-blur: 8px;
        }

        .header__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--header-height);
          gap: 1.5rem;
        }

        .header__logo-group {
          display: flex;
          align-items: center;
          gap: 1rem; /* tighter gap to shift logo left */
          margin-left: -0.75rem; /* shifts both elements leftwards */
        }

        .back-to-portfolio-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          text-decoration: none;
          padding: 0.5rem 0.875rem;
          border: 1px solid var(--color-border);
          border-radius: 10px;
          transition: all 0.3s ease;
          background: var(--color-bg-secondary);
        }

        .back-to-portfolio-btn:hover {
          border-color: var(--color-accent);
          color: var(--color-accent);
          transform: translateY(-1px);
        }

        .header__logo {
          font-family: var(--font-display);
          font-size: 1.4rem;
          font-weight: 700;
          text-decoration: none;
          display: flex;
          align-items: baseline;
        }

        .logo-i {
          color: var(--color-accent);
          font-weight: 400;
        }

        .logo-rise {
          color: var(--color-text-primary);
        }

        .logo-capital {
          color: var(--color-text-secondary);
          font-weight: 500;
        }

        .header__nav {
          display: none;
        }

        @media (min-width: 1024px) {
          .header__nav {
            display: block;
          }
        }

        .header__nav-list {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .header__nav-link {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          text-decoration: none;
          padding: 0.5rem 0;
          position: relative;
          transition: color 0.3s ease;
        }

        .header__nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--color-accent);
          transition: width 0.3s ease;
        }

        .header__nav-link:hover {
          color: var(--color-text-primary);
        }

        .header__nav-link:hover::after {
          width: 100%;
        }

        .header__actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--color-text-primary);
        }

        .social-link:hover {
          border-color: var(--color-accent);
          color: var(--color-accent);
          transform: translateY(-2px);
        }

        .theme-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--color-text-primary);
        }

        .theme-toggle:hover {
          border-color: var(--color-accent);
        }

        .header__cta {
          display: none;
          padding: 0.625rem 1.25rem;
          background: linear-gradient(135deg, #0D2741 0%, #1a3a5c 100%);
          color: #fff;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .header__cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(13,39,65,0.3);
        }

        @media (min-width: 1024px) {
          .header__cta {
            display: inline-flex;
          }
        }

        .header__mobile-toggle {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 38px;
          height: 38px;
          padding: 10px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .header__mobile-toggle span {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--color-text-primary);
          transition: all 0.3s ease;
        }

        @media (min-width: 1024px) {
          .header__mobile-toggle {
            display: none;
          }
        }

        .header__mobile-menu {
          position: fixed;
          top: var(--header-height);
          left: 0;
          right: 0;
          background: var(--color-bg-primary);
          border-bottom: 1px solid var(--color-border);
          padding: 1.5rem;
          z-index: 999;
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
        }

        .header__mobile-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .header__mobile-link {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          text-decoration: none;
          display: block;
        }

        .header__mobile-cta {
          display: block;
          text-align: center;
          padding: 0.75rem;
          background: var(--color-accent);
          color: #fff;
          font-weight: 600;
          border-radius: 10px;
          text-decoration: none;
        }

        /* ============================================
           HERO SECTION
           ============================================ */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: calc(var(--header-height) + 3rem) 0 4rem;
          overflow: hidden;
        }

        .hero__bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--color-bg-primary) 0%, var(--color-bg-secondary) 100%);
          z-index: -1;
        }

        .hero__grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(45, 140, 240, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(45, 140, 240, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero__glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
        }

        .hero__glow--1 {
          width: 600px;
          height: 600px;
          background: var(--color-accent);
          top: -200px;
          right: -200px;
          opacity: 0.15;
        }

        .hero__glow--2 {
          width: 400px;
          height: 400px;
          background: var(--color-gold);
          bottom: -100px;
          left: -100px;
          opacity: 0.1;
        }

        .hero__container {
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }

        .hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(45, 140, 240, 0.1);
          border: 1px solid rgba(45, 140, 240, 0.2);
          border-radius: 100px;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-accent);
          margin-bottom: 1.5rem;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: var(--color-accent);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }

        .hero__title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        .hero__title-highlight {
          background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-gold) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero__subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--color-text-secondary);
          max-width: 600px;
          margin: 0 auto 2rem;
          line-height: 1.7;
          text-wrap: balance;
        }

        .hero__actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        /* ============================================
           BUTTONS
           ============================================ */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.875rem 1.75rem;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 12px;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .btn--primary {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
          color: #fff;
          border-color: var(--color-primary);
        }

        .btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(13, 39, 65, 0.3);
        }

        .btn--glow {
          box-shadow: 0 0 20px rgba(45, 140, 240, 0.3);
        }

        .btn--outline {
          background: transparent;
          color: var(--color-text-primary);
          border-color: var(--color-border);
        }

        .btn--outline:hover {
          border-color: var(--color-accent);
          color: var(--color-accent);
        }

        .btn--full {
          width: 100%;
        }

        /* ============================================
           MARQUEE
           ============================================ */
        .marquee {
          background: var(--color-primary);
          padding: 1rem 0;
          overflow: hidden;
        }

        .marquee__track {
          display: flex;
          width: fit-content;
          animation: scroll 40s linear infinite;
        }

        .marquee__content {
          display: flex;
          align-items: center;
          gap: 3rem;
          padding-right: 3rem;
        }

        .marquee__content span {
          font-size: 1.125rem;
          font-weight: 600;
          color: #fff;
          white-space: nowrap;
        }

        .marquee__star {
          color: var(--color-gold);
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* ============================================
           SECTION COMMON
           ============================================ */
        .section {
          padding: 6rem 0;
        }

        .section-label {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--color-accent);
          margin-bottom: 1rem;
        }

        .section-heading {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .text-accent {
          color: var(--color-accent);
        }

        .section-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 4rem;
        }

        .section-desc {
          color: var(--color-text-secondary);
          font-size: 1.125rem;
        }

        /* ============================================
           ABOUT SECTION (Stats)
           ============================================ */
        .about {
          background: var(--color-bg-secondary);
        }

        .about__layout {
          display: grid;
          gap: 4rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .about__layout {
            grid-template-columns: 1fr 1fr;
          }
        }

        .about__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .stat-box {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 3.5rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
          box-shadow: 0 4px 12px rgba(0,0,0,0.03);
          position: relative;
          overflow: hidden;
        }

        .stat-box::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--color-accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .stat-box:hover::after {
          transform: scaleX(1);
        }

        .stat-box:nth-child(3) {
          grid-column: span 2;
          margin: 0 auto;
          width: calc(50% - 0.75rem);
        }

        .stat-box:hover {
          border-color: var(--color-accent);
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(13, 39, 65, 0.08);
        }

        .stat-value {
          display: block;
          font-size: 2.75rem;
          font-weight: 800;
          color: var(--color-accent);
          margin-bottom: 0.75rem;
          font-family: var(--font-display);
        }

        .stat-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }

        @media (max-width: 640px) {
          .about__stats {
            grid-template-columns: 1fr;
          }
          .stat-box:nth-child(3) {
            grid-column: span 1;
            width: 100%;
          }
          .stat-box {
            padding: 2.5rem 1.5rem;
          }
          .stat-value {
            font-size: 2.25rem;
          }
        }

        /* ============================================
           SERVICES / PROCESS TIMELINE
           ============================================ */
        .process-timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .process-step {
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 2rem;
          align-items: center;
          padding: 2rem;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .process-step:hover {
          border-color: var(--color-accent);
          transform: translateX(8px);
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }

        .process-step__number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--color-accent);
          opacity: 0.3;
        }

        .process-step__content h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .process-step__content p {
          color: var(--color-text-secondary);
          font-size: 0.95rem;
          margin: 0;
        }

        .process-step__icon {
          font-size: 2.5rem;
        }

        @media (max-width: 768px) {
          .process-step {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 1rem;
          }
          .process-step__number { order: 1; }
          .process-step__icon { order: 2; }
          .process-step__content { order: 3; }
        }

        /* ============================================
           INVESTMENTS
           ============================================ */
        .investments {
          background: var(--color-bg-secondary);
        }

        .investment-grid {
          display: grid;
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        @media (min-width: 768px) {
          .investment-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1200px) {
          .investment-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .investment-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 20px;
          padding: 1.75rem;
          transition: all 0.3s ease, opacity 0.6s ease, transform 0.6s ease;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .investment-card__footer {
          margin-top: auto;
        }

        .investment-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--card-accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }

        .investment-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .investment-card:hover::before {
          transform: scaleX(1);
        }

        .investment-card--crypto { --card-accent: #f59e0b; }
        .investment-card--stocks { --card-accent: #3b82f6; }
        .investment-card--mutual { --card-accent: #22c55e; }
        .investment-card--commodity { --card-accent: #d4a83e; }

        .investment-card__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .investment-card__icon {
          font-size: 2rem;
        }

        .risk-tag {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 100px;
          text-transform: uppercase;
        }

        .risk-tag--high { background: rgba(239,68,68,0.1); color: #ef4444; }
        .risk-tag--medium { background: rgba(245,158,11,0.1); color: #f59e0b; }
        .risk-tag--low { background: rgba(34,197,94,0.1); color: #22c55e; }

        .investment-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .investment-card p {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .investment-card__bar {
          height: 6px;
          background: var(--color-bg-tertiary);
          border-radius: 100px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .bar-fill {
          height: 100%;
          width: 0%;
          background: var(--card-accent);
          border-radius: 100px;
          transition: width 1s ease;
        }

        .investment-card__label {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }

        /* Scroll Animations */
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .reveal-on-scroll.active {
          opacity: 1;
          transform: translateY(0);
        }

        /* Pyramid */
        .pyramid-section {
          max-width: 500px;
          margin: 4rem auto 0;
          width: 100%;
        }

        .pyramid-visual {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .pyramid {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .pyramid-level {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          color: #fff;
          text-align: center;
        }

        .pyramid-level--4 { width: 50%; background: #ef4444; }
        .pyramid-level--3 { width: 65%; background: #f59e0b; }
        .pyramid-level--2 { width: 80%; background: #22c55e; }
        .pyramid-level--1 { width: 95%; background: #3b82f6; }

        .pyramid-labels {
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }

        /* ============================================
           BENEFITS
           ============================================ */
        .benefits-grid {
          display: grid;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .benefits-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .benefit-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 2.5rem;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .benefit-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent 50%, var(--benefit-color) 200%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .benefit-card:hover {
          transform: translateY(-8px);
          border-color: var(--benefit-color);
        }

        .benefit-card:hover::after {
          opacity: 0.05;
        }

        .benefit-card--setup { --benefit-color: #3b82f6; }
        .benefit-card--support { --benefit-color: #22c55e; }
        .benefit-card--education { --benefit-color: #f59e0b; }

        .benefit-card__icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .benefit-card h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          position: relative;
          z-index: 1;
        }

        .benefit-card p {
          color: var(--color-text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
          margin: 0;
          position: relative;
          z-index: 1;
        }

        /* ============================================
           FOUNDER
           ============================================ */
        .founder {
          background: var(--color-bg-secondary);
        }

        .founder__layout {
          display: grid;
          gap: 4rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .founder__layout {
            grid-template-columns: auto 1fr;
          }
        }

        .founder__image {
          text-align: center;
        }

        .founder__avatar {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
          margin: 0 auto 1rem;
          box-shadow: 0 20px 60px rgba(13, 39, 65, 0.3);
          overflow: hidden;
          border: 4px solid var(--color-bg-primary);
        }

        .founder__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .founder__badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--color-accent);
          color: #fff;
          border-radius: 100px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .founder__content p {
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .founder__mission {
          font-style: italic;
          padding-left: 1.5rem;
          border-left: 3px solid var(--color-accent);
          color: var(--color-text-primary) !important;
          font-weight: 500;
        }

        /* Portfolio Range Chart Section */
        .range-chart-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3rem;
          width: 100%;
        }

        .pie-chart {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: conic-gradient(
            #E65A48 0% var(--p1, 0%),
            #FFCE54 var(--p1, 0%) var(--p2, 0%),
            #4FC3F7 var(--p2, 0%) 100%
          );
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          transition: --p1 1s ease, --p2 1s ease;
        }

        @property --p1 {
          syntax: '<percentage>';
          inherits: false;
          initial-value: 0%;
        }

        @property --p2 {
          syntax: '<percentage>';
          inherits: false;
          initial-value: 0%;
        }

        .pie-chart::after {
          content: '';
          position: absolute;
          width: 60%;
          height: 60%;
          background: var(--color-bg-primary);
          border-radius: 50%;
          z-index: 1;
        }

        .pie-chart__inner {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .pie-chart__total {
          display: block;
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-text-primary);
        }

        .pie-chart__label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .range-legend {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
        }

        .legend-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin-top: 4px;
          flex-shrink: 0;
        }

        .legend-dot--stocks { background: #E65A48; }
        .legend-dot--mutual { background: #FFCE54; }
        .legend-dot--crypto { background: #4FC3F7; }

        .legend-name {
          display: block;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: 0.25rem;
        }

        .legend-val {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }

        .range-footer-note {
          grid-column: 1 / -1;
          text-align: center;
          margin-top: 4rem;
          font-size: 0.85rem;
          font-style: italic;
          color: var(--color-text-muted);
        }

        .range-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3rem;
          width: 100%;
        }

        .range-details {
          margin-top: 2rem;
          text-align: center;
          max-width: 800px;
          width: 100%;
        }

        .detail-block h3 {
          font-family: var(--font-display);
          font-size: 1.85rem;
          font-weight: 800 !important;
          margin-bottom: 1.25rem;
          color: var(--color-text-primary);
        }

        .detail-block p {
          font-family: var(--font-body);
          font-weight: 500 !important;
          font-size: 1.05rem;
          color: var(--color-text-secondary);
          line-height: 1.7;
          max-width: 700px;
          margin: 0 auto;
        }

        .detail-list {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
          margin: 2rem auto 0;
          list-style: none;
          padding: 0;
          text-align: left;
        }

        .detail-list li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          font-weight: 600 !important;
          color: var(--color-text-secondary);
        }

        .detail-list li::before {
          content: '✓';
          color: var(--color-success);
          font-weight: bold;
        }

        /* ============================================
           CONTACT
           ============================================ */
        .contact__layout {
          display: grid;
          gap: 4rem;
        }

        @media (min-width: 1024px) {
          .contact__layout {
            grid-template-columns: 1fr 1fr;
          }
        }

        .contact__text {
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          margin-bottom: 2rem;
        }

        .contact__details {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact__item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .contact__item:hover {
          border-color: var(--color-accent);
          transform: translateX(8px);
        }

        .contact__item-icon {
          font-size: 1.5rem;
        }

        .contact__item-label {
          display: block;
          font-size: 0.75rem;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contact__item-value {
          font-weight: 600;
          color: var(--color-text-primary);
        }

        /* Form */
        .contact__form-wrapper {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 2.5rem;
        }

        .form-row {
          display: grid;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        .form-field {
          margin-bottom: 1.25rem;
        }

        .form-field label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--color-text-primary);
        }

        .form-field input,
        .form-field textarea,
        .country-select {
          width: 100%;
          padding: 0.875rem 1rem;
          font-size: 1rem;
          background: #e6f0fa; /* light mode: distinct soft blue background */
          border: 1px solid #b5d5f7;
          border-radius: 10px;
          color: #0D2741;
          transition: all 0.3s ease;
        }

        [data-theme="dark"] .form-field input,
        [data-theme="dark"] .form-field textarea,
        [data-theme="dark"] .country-select {
          background: #051424; /* dark mode: distinct deep navy background */
          border: 1px solid #1a3a5c;
          color: #ffffff;
        }

        .form-field input:focus,
        .form-field textarea:focus,
        .country-select:focus {
          outline: none;
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px rgba(45, 140, 240, 0.15);
        }

        .form-field input::placeholder,
        .form-field textarea::placeholder {
          color: #6a8ba8;
        }

        [data-theme="dark"] .form-field input::placeholder,
        [data-theme="dark"] .form-field textarea::placeholder {
          color: #4b6a8a;
        }

        .phone-input-group {
          display: flex;
          gap: 0.5rem;
        }

        .country-select {
          padding: 0.875rem 1.5rem;
          font-size: 1rem;
          min-width: 110px;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 1em;
          padding-right: 2.2rem;
          width: auto;
        }

        .country-select:focus {
          outline: none;
          border-color: var(--color-accent);
        }

        /* Footer */
        .footer {
          text-align: center;
          padding: 2.5rem 0;
          border-top: 1px solid var(--color-border);
          background: var(--color-bg-secondary);
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }
      `}} />

      {/* ─── HEADER / NAV BAR ─── */}
      <header className="header" id="header">
        <div className="header__inner container">
          
          {/* Logo & Back to Portfolio Link */}
          <div className="header__logo-group">
            <Link href="/" className="back-to-portfolio-btn">
              <ArrowLeft size={14} />
              <span>Back to Portfolio</span>
            </Link>

            <Link href="/irise" className="header__logo">
              <span className="logo-i">i</span>
              <span className="logo-rise">Rise</span>
              <span className="logo-capital"> Capital</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="header__nav">
            <ul className="header__nav-list">
              <li><a href="#" className="header__nav-link">Home</a></li>
              <li><a href="#about" className="header__nav-link">About</a></li>
              <li><a href="#team" className="header__nav-link">Team</a></li>
              <li><a href="#services" className="header__nav-link">Services</a></li>
              <li><a href="#investments" className="header__nav-link">Investments</a></li>
              <li><a href="#contact" className="header__nav-link">Contact</a></li>
            </ul>
          </nav>

          {/* Header Action Tools */}
          <div className="header__actions">
            
            {/* X (Twitter) social link */}
            <a 
              href="https://x.com/IriseCapital" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link" 
              aria-label="X (Twitter)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
              </svg>
            </a>

            {/* Instagram social link */}
            <a 
              href="https://www.instagram.com/irisecapital?igsh=MTNyYm04bXE2N3RiOA%3D%3D&utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link" 
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* Theme toggle switch */}
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? (
                <Sun size={18} stroke="currentColor" />
              ) : (
                <Moon size={18} stroke="currentColor" />
              )}
            </button>

            {/* CTA action link */}
            <a href="#contact" className="header__cta">Get Started</a>

            {/* Mobile menu trigger */}
            <button 
              className="header__mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span style={{ transform: mobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }}></span>
              <span style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
              <span style={{ transform: mobileMenuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }}></span>
            </button>

          </div>
        </div>

        {/* Mobile menu expansion */}
        {mobileMenuOpen && (
          <div className="header__mobile-menu">
            <nav>
              <ul className="header__mobile-list">
                <li><a href="#" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
                <li><a href="#about" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a></li>
                <li><a href="#team" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Team</a></li>
                <li><a href="#services" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
                <li><a href="#investments" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Investments</a></li>
                <li><a href="#contact" className="header__mobile-link" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
                <li><a href="#contact" className="header__mobile-cta" onClick={() => setMobileMenuOpen(false)}>Get Started</a></li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__grid"></div>
          <div className="hero__glow hero__glow--1"></div>
          <div className="hero__glow hero__glow--2"></div>
        </div>
        <div className="hero__container container">
          <div className="hero__badge">
            <span className="badge-dot"></span>
            Investment Advisory Firm
          </div>
          <h1 className="hero__title">
            Empowering Informed<br />
            <span className="hero__title-highlight">Investment Decisions</span>
          </h1>
          <p className="hero__subtitle">
            We provide consultative guidance rather than direct portfolio management, ensuring compliance with regulatory standards while maximizing your potential.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary btn--glow">
              <span>Start Investing</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#about" className="btn btn--outline">
              <span>Learn More</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="marquee">
        <div className="marquee__track">
          <div className="marquee__content">
            <span>Never Settle For Less</span>
            <span className="marquee__star">✦</span>
            <span>Invest With Confidence</span>
            <span className="marquee__star">✦</span>
            <span>Build Your Future</span>
            <span className="marquee__star">✦</span>
            <span>Never Settle For Less</span>
            <span className="marquee__star">✦</span>
            <span>Invest With Confidence</span>
            <span className="marquee__star">✦</span>
            <span>Build Your Future</span>
            <span className="marquee__star">✦</span>
          </div>
          <div className="marquee__content" aria-hidden="true">
            <span>Never Settle For Less</span>
            <span className="marquee__star">✦</span>
            <span>Invest With Confidence</span>
            <span className="marquee__star">✦</span>
            <span>Build Your Future</span>
            <span className="marquee__star">✦</span>
            <span>Never Settle For Less</span>
            <span className="marquee__star">✦</span>
            <span>Invest With Confidence</span>
            <span className="marquee__star">✦</span>
            <span>Build Your Future</span>
            <span className="marquee__star">✦</span>
          </div>
        </div>
      </div>

      {/* ─── ABOUT SECTION (Stats) ─── */}
      <section className="about section" id="about">
        <div className="container">
          <div className="about__layout">
            <div className="about__content">
              <span className="section-label">OUR MISSION</span>
              <h2 className="section-heading">
                Why We <span className="text-accent">Exist</span>
              </h2>
              <p className="about__text">
                At iRise Capital, our mission is to democratize access to professional investment guidance. We believe that everyone deserves the opportunity to make informed financial decisions, regardless of their background or starting capital.
              </p>
              <p className="about__text">
                We provide consultative guidance rather than direct portfolio management, ensuring compliance with regulatory standards while maximizing your investment potential. Our approach combines traditional financial wisdom with modern market insights.
              </p>
              <p className="about__text">
                Whether you&apos;re a first-time investor looking to grow your savings or an experienced trader seeking new opportunities, we&apos;re here to guide you every step of the way.
              </p>
            </div>
            <div className="about__stats">
              <div className="stat-box">
                <span className="stat-value">$500K+</span>
                <span className="stat-label">Under Advisory</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">₹299</span>
                <span className="stat-label">Consultation Fee</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">4+</span>
                <span className="stat-label">Asset Classes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES / PROCESS ─── */}
      <section className="services section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Process</span>
            <h2 className="section-heading">
              How We <span className="text-accent">Help You</span>
            </h2>
            <p className="section-desc">Start your investment journey with confidence in just three simple steps</p>
          </div>
          
          <div className="process-timeline">
            <div className="process-step">
              <div className="process-step__number">01</div>
              <div className="process-step__content">
                <h3>Define Your Goals</h3>
                <p>Share your financial objectives, timeline, and how much risk you&apos;re comfortable with. We listen carefully to understand your unique situation.</p>
              </div>
              <div className="process-step__icon">🎯</div>
            </div>
            <div className="process-step">
              <div className="process-step__number">02</div>
              <div className="process-step__content">
                <h3>Consult Our Experts</h3>
                <p>Get personalized advice from our experienced team. We analyze market conditions and match them with your goals for optimal recommendations.</p>
              </div>
              <div className="process-step__icon">💡</div>
            </div>
            <div className="process-step">
              <div className="process-step__number">03</div>
              <div className="process-step__content">
                <h3>Execute Your Plan</h3>
                <p>Receive a comprehensive investment strategy tailored just for you. We guide you through implementation and provide ongoing support.</p>
              </div>
              <div className="process-step__icon">🚀</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INVESTMENT OPTIONS & RISK PYRAMID ─── */}
      <section className="investments section" id="investments">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Investment Options</span>
            <h2 className="section-heading">
              Diverse <span className="text-accent">Opportunities</span>
            </h2>
            <p className="section-desc">Explore a broad spectrum of investment opportunities tailored to your risk appetite</p>
          </div>

          <div className="investment-grid">
            <div className="investment-card investment-card--crypto reveal-on-scroll">
              <div className="investment-card__header">
                <div className="investment-card__icon">₿</div>
                <span className="risk-tag risk-tag--high">High Risk</span>
              </div>
              <h3>Cryptocurrency</h3>
              <p>High volatility with potential for substantial returns. Suitable for risk-tolerant investors seeking growth opportunities in digital assets.</p>
              <div className="investment-card__footer">
                <div className="investment-card__bar">
                  <div className="bar-fill" data-width="90%"></div>
                </div>
                <span className="investment-card__label">Risk Level: 9/10</span>
              </div>
            </div>

            <div className="investment-card investment-card--stocks reveal-on-scroll" style={{ transitionDelay: "0.1s" }}>
              <div className="investment-card__header">
                <div className="investment-card__icon">📊</div>
                <span className="risk-tag risk-tag--medium">Medium Risk</span>
              </div>
              <h3>Stocks</h3>
              <p>Build wealth over time with equity investments. Potential for substantial growth with market fluctuations balanced by diversification.</p>
              <div className="investment-card__footer">
                <div className="investment-card__bar">
                  <div className="bar-fill" data-width="65%"></div>
                </div>
                <span className="investment-card__label">Risk Level: 6.5/10</span>
              </div>
            </div>

            <div className="investment-card investment-card--mutual reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
              <div className="investment-card__header">
                <div className="investment-card__icon">📁</div>
                <span className="risk-tag risk-tag--low">Low-Med Risk</span>
              </div>
              <h3>Mutual Funds</h3>
              <p>Professionally managed, diversified portfolios that spread risk across multiple assets. Ideal for steady, long-term growth.</p>
              <div className="investment-card__footer">
                <div className="investment-card__bar">
                  <div className="bar-fill" data-width="40%"></div>
                </div>
                <span className="investment-card__label">Risk Level: 4/10</span>
              </div>
            </div>

            <div className="investment-card investment-card--commodity reveal-on-scroll" style={{ transitionDelay: "0.3s" }}>
              <div className="investment-card__header">
                <div className="investment-card__icon">🥇</div>
                <span className="risk-tag risk-tag--low">Low Risk</span>
              </div>
              <h3>Commodities</h3>
              <p>Gold and other commodities provide a hedge against inflation. A safe haven during market uncertainty and economic volatility.</p>
              <div className="investment-card__footer">
                <div className="investment-card__bar">
                  <div className="bar-fill" data-width="25%"></div>
                </div>
                <span className="investment-card__label">Risk Level: 2.5/10</span>
              </div>
            </div>
          </div>

          {/* Risk Pyramid (without a box container) */}
          <div className="pyramid-section">
            <div className="pyramid-visual">
              <div className="pyramid">
                <div className="pyramid-level pyramid-level--4">
                  <span>Stocks</span>
                </div>
                <div className="pyramid-level pyramid-level--3">
                  <span>Cryptocurrency</span>
                </div>
                <div className="pyramid-level pyramid-level--2">
                  <span>Mutual Funds</span>
                </div>
                <div className="pyramid-level pyramid-level--1">
                  <span>Commodities</span>
                </div>
              </div>
              <div className="pyramid-labels">
                <span className="label-high">Higher Risk / Higher Return</span>
                <span className="label-low">Lower Risk / Stable Returns</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── BENEFITS SECTION ─── */}
      <section className="benefits section" id="benefits">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What You Get</span>
            <h2 className="section-heading">
              It doesn&apos;t <span className="text-accent">end there!</span>
            </h2>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card benefit-card--setup">
              <div className="benefit-card__icon">🔧</div>
              <h3>Account Setup Assistance</h3>
              <p>We help you set up your investment accounts, guiding you through every step of the process for a seamless start.</p>
            </div>
            <div className="benefit-card benefit-card--support">
              <div className="benefit-card__icon">💬</div>
              <h3>Ongoing Support</h3>
              <p>Regular portfolio reviews and strategy adjustments to keep your investments aligned with your evolving goals.</p>
            </div>
            <div className="benefit-card benefit-card--education">
              <div className="benefit-card__icon">📚</div>
              <h3>Educational Resources</h3>
              <p>Access guides, tutorials, and market insights to empower you with knowledge for informed decision-making.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOUNDER ─── */}
      <section className="founder section" id="team">
        <div className="container">
          <div className="founder__layout">
            <div className="founder__image">
              <div className="founder__avatar">
                {/* Fallback to simple styled avatar initials when raajveer.jpg is absent */}
                <div className="founder__img flex items-center justify-center font-bold text-white text-3xl bg-slate-800 w-full h-full">
                  RN
                </div>
              </div>
              <div className="founder__badge">CEO</div>
            </div>
            <div className="founder__content">
              <p>
                Raajveer Nath is the Founder and CEO of <strong>iRise Capital</strong>, an investment advisory firm based in Hyderabad, India. The firm specializes in consultative, research-driven strategies across both traditional and emerging asset classes, integrating robust financial fundamentals with modern market dynamics to deliver disciplined, data-backed guidance for long-term capital growth.
              </p>
              <p>
                With experience overseeing more than <strong>$350,000 in digital assets under advisory</strong>, Raajveer applies a structured, risk-aware approach to volatile markets, aligning innovative opportunities with prudent portfolio construction. His work emphasizes clarity, education, and accessibility, empowering clients to navigate complex financial landscapes through informed decision-making.
              </p>
              <p>
                Beyond iRise Capital, Raajveer leads <strong>World Youth Media</strong>, an organization dedicated to digital content and creator empowerment, and <strong>Vibraneum Gaming</strong>, a venture focused on immersive audience engagement and digital brand development. These initiatives reflect his broader vision of building resilient, future-ready platforms at the intersection of finance, technology, and media.
              </p>
              <p className="founder__mission">
                &ldquo;My mission is to democratize sophisticated investment wisdom, making high-quality financial guidance accessible to anyone committed to a secure and sustainable future.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PORTFOLIO COMPOSITION (Interactive range chart) ─── */}
      <section className="investment-range section" id="investment-range">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Advised Portfolio</span>
            <h2 className="section-heading">
              Portfolio <span className="text-accent">Composition</span>
            </h2>
            <p className="section-desc">iRise Capital&apos;s strategic allocation across various asset classes</p>
          </div>

          <div className="range-layout">
            <div className="range-chart-container reveal-on-scroll">
              <div className="pie-chart" id="portfolio-pie">
                <div className="pie-chart__inner">
                  <span className="pie-chart__total" id="pie-total">0%</span>
                  <span className="pie-chart__label">Allocation</span>
                </div>
              </div>
              <div className="range-legend">
                <div className="legend-item">
                  <span className="legend-dot legend-dot--stocks"></span>
                  <div className="legend-info">
                    <span className="legend-name">Stocks</span>
                    <span className="legend-val">45%</span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="legend-dot legend-dot--mutual"></span>
                  <div className="legend-info">
                    <span className="legend-name">Mutual Funds</span>
                    <span className="legend-val">35%</span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="legend-dot legend-dot--crypto"></span>
                  <div className="legend-info">
                    <span className="legend-name">Cryptocurrency</span>
                    <span className="legend-val">20%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="range-details">
              <div className="detail-block">
                <h3>Institutional Grade Advisory</h3>
                <p>These allocations represent the core strategies advised by iRise Capital, tailored to maximize returns while maintaining a strict risk-managed framework. Our portfolio philosophy balances long-term stability with tactical growth.</p>
                <ul className="detail-list">
                  <li><strong>Dynamic Allocation:</strong> We adjust weights based on macroeconomic shifts.</li>
                  <li><strong>Risk Control:</strong> Every advised position is subject to rigorous volatility analysis.</li>
                  <li><strong>Tailored Growth:</strong> Portfolios are customized based on individual risk tolerance.</li>
                </ul>
              </div>
            </div>
          </div>
          <p className="range-footer-note">*The above pie chart shows the different categories iRise Capital has advised its customers in</p>
        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section className="contact section" id="contact">
        <div className="container">
          <div className="contact__layout">
            <div className="contact__info">
              <span className="section-label">Get In Touch</span>
              <h2 className="section-heading">
                Ready to <span className="text-accent">Start?</span>
              </h2>
              <p className="contact__text">
                Take the first step towards financial empowerment. Our comprehensive consultation is available for just <strong>₹299</strong>.
              </p>
              
              <div className="contact__details">
                <a href="mailto:irisecapital@gmail.com" className="contact__item">
                  <div className="contact__item-icon">✉️</div>
                  <div className="contact__item-text">
                    <span className="contact__item-label">Email Us</span>
                    <span className="contact__item-value">irisecapital@gmail.com</span>
                  </div>
                </a>
                <div className="contact__item">
                  <div className="contact__item-icon">📍</div>
                  <div className="contact__item-text">
                    <span className="contact__item-label">Location</span>
                    <span className="contact__item-value">Hyderabad, India</span>
                  </div>
                </div>
                <div className="contact__item">
                  <div className="contact__item-icon">💰</div>
                  <div className="contact__item-text">
                    <span className="contact__item-label">Consultation Fee</span>
                    <span className="contact__item-value">₹299 only</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact__form-wrapper">
              {formSubmitted ? (
                <div className="text-center py-10">
                  <span className="text-5xl block mb-4">✉️</span>
                  <h3 className="text-2xl font-bold text-[#0D2741] dark:text-white mb-2">Message Sent Successfully!</h3>
                  <p className="text-slate-400">We will be in touch with you shortly.</p>
                </div>
              ) : (
                <form className="contact-form" id="contact-form" onSubmit={handleFormSubmit}>
                  {formMessage && (
                    <div style={{ color: "var(--color-danger)", marginBottom: "1rem", fontWeight: "600", fontSize: "0.9rem" }}>
                      {formMessage}
                    </div>
                  )}
                  
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="first_name">First Name</label>
                      <input 
                        type="text" 
                        id="first_name" 
                        required 
                        placeholder="John"
                        value={formState.first_name}
                        onChange={(e) => setFormState(f => ({ ...f, first_name: e.target.value }))}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="last_name">Last Name</label>
                      <input 
                        type="text" 
                        id="last_name" 
                        required 
                        placeholder="Doe"
                        value={formState.last_name}
                        onChange={(e) => setFormState(f => ({ ...f, last_name: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number</label>
                    <div className="phone-input-group">
                      <select 
                        id="country_code" 
                        className="country-select"
                        value={formState.country_code}
                        onChange={(e) => setFormState(f => ({ ...f, country_code: e.target.value }))}
                      >
                        <option value="+91">IN +91</option>
                        <option value="+1">US +1</option>
                        <option value="+44">UK +44</option>
                        <option value="+971">UAE +971</option>
                        <option value="+65">SG +65</option>
                        <option value="+61">AU +61</option>
                      </select>
                      <input 
                        type="tel" 
                        id="phone" 
                        required 
                        maxLength={10}
                        placeholder="9876543210"
                        value={formState.phone}
                        onChange={(e) => setFormState(f => ({ ...f, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))}
                      />
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="message">Your Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      required 
                      placeholder="Tell us about your investment goals..."
                      value={formState.message}
                      onChange={(e) => setFormState(f => ({ ...f, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn btn--primary btn--full" disabled={isSubmitting}>
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} iRise Capital · All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
