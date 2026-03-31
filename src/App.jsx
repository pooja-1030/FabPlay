import { useState, useEffect } from 'react'
import {
  ArrowRight,
  Upload,
  Sparkles,
  Play,
  Fingerprint,
  Music,
  Zap,
  SlidersHorizontal,
  Star,
  ChevronDown,
  Menu,
  X
} from 'lucide-react'

import fabplayLogo from './assets/fabplay-logo.jpg'
import heroRetail from './assets/hero-retail.jpg'
import heroCafe from './assets/hero-cafe.jpg'
import heroMall from './assets/hero-mall.jpg'
import pepperfryLogo from './assets/pepperfry.png'
import uspaLogo from './assets/uspa.jpeg'
import pizzahutLogo from './assets/pizzahut.jpeg'
import lenskartLogo from './assets/lenskart.jpeg'

import './App.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navClass = `navbar ${scrolled ? 'scrolled' : 'hero-visible'}`

  return (
    <>
      <nav className={navClass}>
        <a href="#" className="navbar-logo">
          <img src={fabplayLogo} alt="Fabplay" />
        </a>
        <div className="navbar-links">
          <a href="#how-it-works">How It Works</a>
          <a href="#why-fabplay">Why Fabplay</a>
          <a href="#faq">FAQ</a>
          <a href="#cta" className="btn-primary">Start Free Trial</a>
        </div>
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <img src={fabplayLogo} alt="Fabplay" />
          <button
            className="mobile-menu-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>
        <div className="mobile-menu-links">
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#why-fabplay" onClick={() => setMobileOpen(false)}>Why Fabplay</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
          <a href="#cta" className="btn-primary" onClick={() => setMobileOpen(false)}>
            Start Free Trial
          </a>
        </div>
      </div>
    </>
  )
}

function HeroSection() {
  const [activeImg, setActiveImg] = useState(0)
  const images = [heroMall, heroRetail, heroCafe]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImg(prev => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero-section">
      <div className="hero-bg-slider">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className={i === activeImg ? 'active' : ''}
          />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>Your Brand Has a Sound.<br />Let's Find It.</h1>
        <p className="hero-subtitle">
          AI-powered playlists built from your brand identity.<br />
          Royalty-free. All day.
        </p>
        <a href="#cta" className="btn-primary btn-primary-lg">
          Get Your Brand's Sound
          <ArrowRight size={20} />
        </a>
        <p className="hero-note">Free trial. No credit card.</p>
      </div>
    </section>
  )
}

function ProblemSection() {
  return (
    <section className="problem-section">
      <div className="container">
        <h2>Generic playlists kill your brand vibe.</h2>
        <p>
          Your store's music is the first thing customers feel. Off-brand music
          costs you attention, dwell time, and sales — research shows on-brand
          music boosts spending by up to <span className="highlight">40%</span>.
        </p>
      </div>
    </section>
  )
}

function StepsSection() {
  const steps = [
    {
      icon: <Upload size={28} />,
      badge: 'Step 1',
      title: 'Share your brand',
      desc: 'Upload your details and store photos'
    },
    {
      icon: <Sparkles size={28} />,
      badge: 'Step 2',
      title: 'AI builds your sound',
      desc: 'Fabplay analyzes your brand and creates your unique sound profile'
    },
    {
      icon: <Play size={28} />,
      badge: 'Step 3',
      title: 'Play on-brand, all day',
      desc: 'Get royalty-free playlists curated for every part of your day'
    }
  ]

  return (
    <section className="steps-section" id="how-it-works">
      <div className="container">
        <h2>Three steps. Minutes, not days.</h2>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <div className="step-card" key={i}>
              <div className="step-icon">{step.icon}</div>
              <div className="step-badge">{step.badge}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
        <a href="#cta" className="btn-primary btn-primary-lg">
          Start Your Free Trial
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: <Fingerprint size={24} />,
      title: 'Always on-brand',
      desc: "AI-curated to your brand personality — not someone's Spotify taste"
    },
    {
      icon: <Music size={24} />,
      title: 'Royalty-free',
      desc: '100,000+ licensed tracks. Zero copyright headaches'
    },
    {
      icon: <Zap size={24} />,
      title: 'Ready in minutes',
      desc: 'Upload, generate, play. No music expertise needed'
    },
    {
      icon: <SlidersHorizontal size={24} />,
      title: "You're in control",
      desc: 'Review, adjust, approve. Nothing plays without your say'
    }
  ]

  return (
    <section className="features-section" id="why-fabplay">
      <div className="container">
        <h2>Built for busy brand owners.</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialSection() {
  const testimonials = [
    {
      text: '"Fabplay completely changed how our stores feel. Customers comment on the music all the time now."',
      name: 'Priya Sharma',
      role: 'Brand Manager, Luxe Boutique'
    },
    {
      text: '"We went from random Spotify playlists to a perfectly curated sound in under 10 minutes. Game changer."',
      name: 'Arjun Mehta',
      role: 'Operations Head, Brew & Bean Caf\u00e9s'
    },
    {
      text: '"The AI nailed our brand vibe on the first try. Our lobby music finally matches our identity."',
      name: 'Sneha Kapoor',
      role: 'Marketing Director, The Grand Hotels'
    }
  ]

  return (
    <section className="social-section">
      <div className="container">
        <h2>Brands that sound like themselves.</h2>

        <div className="brand-logos">
          <img src={pepperfryLogo} alt="Pepperfry" />
          <img src={uspaLogo} alt="USPA" />
          <img src={pizzahutLogo} alt="Pizza Hut" />
          <img src={lenskartLogo} alt="Lenskart" />
        </div>

        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <p>Stores using Fabplay</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">100K+</div>
            <p>Licensed tracks</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <p>Playlists generated</p>
          </div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} />
                ))}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <p className="testimonial-author">{t.name}</p>
              <p className="testimonial-role">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: 'How long does setup take?',
      a: 'Minutes. Share your brand info, upload photos \u2014 AI does the rest.'
    },
    {
      q: 'Can I control what plays?',
      a: "100%. Review every playlist, swap any track, publish when you're happy."
    }
  ]

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <h2>Quick answers.</h2>
        <div>
          {faqs.map((faq, i) => (
            <div className="faq-item" key={i}>
              <button
                className={`faq-question ${openIndex === i ? 'open' : ''}`}
                onClick={() => toggle(i)}
              >
                <h3>{faq.q}</h3>
                <ChevronDown size={20} />
              </button>
              <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="cta-section" id="cta">
      <div className="container">
        <h2>Ready to hear your brand?</h2>
        <a href="#cta" className="btn-primary btn-primary-lg">
          Get Your Brand's Sound
          <ArrowRight size={20} />
        </a>
        <p className="cta-note">Free. No credit card. No commitment.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            <img src={fabplayLogo} alt="Fabplay - Your Place. Your Music." />
          </div>
          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <p className="footer-ht">Part of the HT Media family</p>
        </div>
        <div className="footer-bottom">
          &copy; 2026 Fabplay. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <StepsSection />
      <FeaturesSection />
      <SocialSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  )
}

export default App
