import { useEffect, useState } from "react";
import $ from "jquery";
import brandLogo from "../logos/transparent/wide_2000x600_whiteText.png";
import heroLoop from "../video/hero-loop.mp4";
import heroPoster from "../video/hero-poster.jpg";
import ContactPage from "./ContactPage.jsx";

const services = [
  ["01 / STRATEGY", "Technology strategy", "Set a clear direction for technology investment, architecture, and change—grounded in your business priorities.", ["Digital & IT strategy", "Technology roadmaps", "Architecture direction"], "strategy"],
  ["02 / TRANSFORMATION", "Business transformation", "Align your operating model, teams, and delivery around the outcomes your organization needs.", ["Operating model design", "Change & adoption", "Program leadership"], "transform"],
  ["03 / AI & DATA", "AI & data enablement", "Move from AI curiosity to responsible, useful applications built on trusted data.", ["AI opportunity & readiness", "Data foundations", "Responsible adoption"], "ai"],
  ["04 / DELIVERY", "Product & delivery", "Build and improve digital products with focused teams, stronger delivery, and clear ownership.", ["Product discovery", "Delivery improvement", "Interim leadership"], "delivery"]
];

const steps = [
  ["UNDERSTAND THE REAL CHALLENGE", "Start by listening.", "We learn how your business works, what your people need, and what success should look like before recommending a path forward.", "GOOD QUESTIONS. SHARED CONTEXT."],
  ["SET A CLEAR DIRECTION", "Make the path practical.", "Together, we test assumptions, agree priorities, and shape a plan your team can act on with confidence.", "SHARED PRIORITIES. A PRACTICAL PLAN."],
  ["DELIVER WITH INTENT", "Turn decisions into progress.", "We work alongside your team, adapt as we learn, and keep attention on outcomes—not activity.", "FOCUSED DELIVERY. VISIBLE MOMENTUM."],
  ["MAKE PROGRESS LAST", "Build capability as you go.", "We support adoption and knowledge transfer so your people can sustain the change and build on it.", "CAPABILITY BUILT. CHANGE THAT STICKS."]
];

const processLabels = ["Listen & learn", "Shape the path", "Make it happen", "Build what lasts"];

$.fn.nibbleVideoReveal = function () {
  return this.each(function () {
    const video = $(this);
    const revealVideo = () => video.stop(true).animate({ opacity: 0.94 }, 900, "swing");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.css("opacity", 0.94);
    } else if (this.readyState >= 2) {
      revealVideo();
    } else {
      video.one("loadeddata.nibbleVideoReveal", revealVideo);
    }
  });
};

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isContactPage = window.location.pathname.replace(/\/+$/, "") === "/contact";

  useEffect(() => {
    document.title = isContactPage
      ? "Contact NibbleTech Consulting — Start a conversation"
      : "NibbleTech Consulting — Clarity for complex change";
  }, [isContactPage]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = $(".hero-video");
    video.nibbleVideoReveal();
    return () => video.off(".nibbleVideoReveal").stop(true);
  }, []);

  const selectStepWithKeyboard = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : steps.length - 1)) % steps.length;
    setActiveStep(next);
    document.querySelector(`#journey-tab-${next}`).focus();
  };
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="page-glow" aria-hidden="true"></div>
      <header className="site-header" id="top">
        <a className="brand" href={isContactPage ? "/" : "#top"} aria-label="NibbleTech Consulting home"><img src={brandLogo} alt="NibbleTech Consulting" /></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
          <a href={isContactPage ? "/#services" : "#services"} onClick={closeMenu}>What we do</a>
          <a href={isContactPage ? "/#approach" : "#approach"} onClick={closeMenu}>How we work</a>
          <a href={isContactPage ? "/#about" : "#about"} onClick={closeMenu}>About</a>
          <a href="mailto:careers@nibbletechconsulting.com" onClick={closeMenu}>Careers</a>
          <a className="nav-cta" href="/contact" onClick={closeMenu}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      {isContactPage ? <ContactPage /> : <main>
        <section className="hero section-wrap" style={{ "--hero-poster": `url("${heroPoster}")` }}>
          <video className="hero-video" autoPlay={!prefersReducedMotion} muted loop playsInline preload={prefersReducedMotion ? "none" : "metadata"} poster={heroPoster} aria-hidden="true" tabIndex="-1">
            <source src={heroLoop} type="video/mp4" />
          </video>
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot"></span> INDEPENDENT TECHNOLOGY CONSULTING</div>
            <h1>Complex change.<br /><span>Confident progress.</span></h1>
            <p className="hero-intro">We help leaders connect business priorities with technology—then turn the right decisions into focused delivery and lasting progress.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/contact">Start a conversation <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#services">Explore what we do <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-line"></span> Independent perspective. Practical expertise. Progress that lasts.</div>
          </div>
          <a className="scroll-cue" href="#services"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro section-wrap reveal" id="about">
          <div className="section-kicker">A BETTER WAY FORWARD</div>
          <div className="intro-content">
            <h2>Technology creates value when it works for your business. <span>We help make that happen.</span></h2>
            <div className="intro-aside"><p>We bring business leaders, delivery teams, and technology into the same conversation—connecting sound decisions to work that makes a difference.</p><a className="text-link" href="#approach">Explore how we work <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <section className="services section-wrap" id="services">
          <div className="section-heading reveal">
            <div><div className="section-kicker">HOW WE CAN HELP</div><h2>Expertise for the decisions<br /><span>that move you forward.</span></h2></div>
            <p>From early direction to hands-on delivery, we help you focus effort where it can make the greatest difference.</p>
          </div>
          <div className="service-grid">
            {services.map(([number, title, description, offerings, icon]) => (
              <article className="service-card reveal" key={number}>
                <div className="card-top"><span className="card-number">{number}</span><span className="card-arrow">↗</span></div>
                <div className={`service-icon icon-${icon}`} aria-hidden="true">{Array.from({ length: icon === "strategy" ? 3 : icon === "transform" ? 4 : icon === "ai" ? 5 : 3 }, (_, i) => <span key={i}></span>)}</div>
                <h3>{title}</h3><p>{description}</p><ul>{offerings.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="approach section-wrap" id="approach">
          <div className="approach-panel reveal">
            <div className="approach-heading"><div className="section-kicker">FROM FIRST QUESTION TO LASTING CHANGE</div><h2>Thoughtful advice.<br /><span>Committed delivery.</span></h2><p>We bring independent thinking and experienced leadership, working alongside your team from the first question through delivery.</p></div>
            <div className="journey">
              <div className="journey-tabs" role="tablist" aria-label="Our consulting approach">
                {steps.map((step, index) => <button className={`journey-tab${activeStep === index ? " is-active" : ""}`} id={`journey-tab-${index}`} type="button" role="tab" aria-selected={activeStep === index} aria-controls="journey-detail" tabIndex={activeStep === index ? 0 : -1} key={step[0]} onClick={() => setActiveStep(index)} onKeyDown={(event) => selectStepWithKeyboard(event, index)}><span>{String(index + 1).padStart(2, "0")}</span> {processLabels[index]}</button>)}
              </div>
              <div className="journey-detail" id="journey-detail" role="tabpanel" aria-labelledby={`journey-tab-${activeStep}`} tabIndex="0">
                <div className="journey-visual"><span className="journey-orbit"></span><span className="journey-center">{String(activeStep + 1).padStart(2, "0")}</span><span className="journey-spark">✳</span></div>
                <div className="journey-copy"><div className="section-kicker">{steps[activeStep][0]}</div><h3>{steps[activeStep][1]}</h3><p>{steps[activeStep][2]}</p><span className="journey-meta">{steps[activeStep][3]}</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="principles section-wrap reveal">
          <div className="principles-heading"><div className="section-kicker">WHAT YOU CAN EXPECT</div><h2>A better kind of<br /><span>partnership.</span></h2></div>
          <div className="principle-list">
            <div className="principle"><span className="principle-mark">↗</span><div><h3>Outcomes over activity</h3><p>We focus on meaningful progress—not process for its own sake.</p></div></div>
            <div className="principle"><span className="principle-mark">◎</span><div><h3>Alongside your team</h3><p>We share our expertise, strengthen capability, and help your people move forward with confidence.</p></div></div>
            <div className="principle"><span className="principle-mark">✳</span><div><h3>Clear and independent</h3><p>Expect candid advice, sound reasoning, and recommendations shaped around your needs.</p></div></div>
          </div>
        </section>

        <section className="faq section-wrap reveal" id="faq">
          <div className="faq-heading"><div className="section-kicker">GOOD TO KNOW</div><h2>Questions worth<br /><span>asking upfront.</span></h2><p>Every engagement is different. Here are a few useful things to know.</p></div>
          <div className="faq-list">
            <details className="faq-item"><summary>What kinds of organizations do you work with?<span></span></summary><p>We work with organizations facing important business or technology decisions. We begin by understanding your context, goals, and constraints before recommending an approach.</p></details>
            <details className="faq-item"><summary>Can you support both strategy and delivery?<span></span></summary><p>Yes. We can help establish a clear direction and stay involved as it becomes action—from discovery and planning through delivery and adoption.</p></details>
            <details className="faq-item"><summary>What happens in an initial conversation?<span></span></summary><p>We’ll listen to what you’re working through, share an initial perspective, and discuss whether there’s a useful next step. There’s no obligation to proceed.</p></details>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-card reveal"><div className="contact-orb" aria-hidden="true"><span></span><span></span><span></span></div>
            <div className="contact-content"><div className="section-kicker">A GOOD PLACE TO START</div><h2>Let’s make your<br /><span>next move clearer.</span></h2><p>Share the challenge you’re facing. We’ll help you explore a practical way forward.</p><a className="button button-light" href="/contact">Start a conversation <span aria-hidden="true">↗</span></a></div>
            <div className="contact-side-note">CLEAR THINKING<br />PRACTICAL ACTION<br />LASTING PROGRESS<span>✳</span></div>
          </div>
        </section>
      </main>}

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href={isContactPage ? "/" : "#top"}><img src={brandLogo} alt="NibbleTech Consulting" /></a>
        <p>Independent advice.<br />Practical progress.</p>
        <nav className="footer-contacts" aria-label="Contact email addresses">
          <a href="mailto:careers@nibbletechconsulting.com"><span>Careers</span>careers@nibbletechconsulting.com</a>
          <a href="mailto:support@nibbletechconsulting.com"><span>Support</span>support@nibbletechconsulting.com</a>
          <a href="mailto:info@nibbletechconsulting.com"><span>General inquiries</span>info@nibbletechconsulting.com</a>
        </nav>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NibbleTech Consulting</span><a href="#top">Back to top ↑</a><span>Made for what’s next.</span></div>
      </footer>
    </>
  );
}

export default App;
