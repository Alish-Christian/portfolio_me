import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { content } from './data/content.js';

const sections = ['about', 'experience', 'projects', 'education', 'contact'];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('alish-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('alish-theme', theme);
  }, [theme]);

  return [theme, setTheme];
}

function useScrollSpy() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}

function SectionTitle({ number, eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{number}</span><i /></div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children && <p className="section-intro">{children}</p>}
      </div>
    </div>
  );
}

function SocialLink({ label, href, handle }) {
  const Icon = label === 'GitHub' ? Github : label === 'Email' ? Mail : ExternalLink;
  return (
    <a className="social-link" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={`${label}: ${handle}`}>
      <Icon size={16} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function Header({ active, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Alish Christian, home"><span className="wordmark-mark">AC</span><span>Alish Christian</span></a>
      <button className="icon-button menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={19} /> : <Menu size={19} />}
      </button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {sections.map((section) => <a key={section} href={`#${section}`} className={active === section ? 'active' : ''} aria-current={active === section ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section}</a>)}
        <button className="icon-button theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </nav>
    </header>
  );
}

function Stat({ stat, index }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;
    const duration = 850;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(stat.value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, stat.value]);

  return <div className="stat" ref={ref}><strong>{String(count).padStart(2, '0')}{stat.suffix}</strong><span>{stat.label}</span><small>0{index + 1}</small></div>;
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const roles = content.roles;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(roles[0]);
      return undefined;
    }
    let timer;
    let index = 0;
    let deleting = false;
    const step = () => {
      const current = roles[roleIndex];
      setTyped(current.slice(0, index));
      if (!deleting && index < current.length) {
        index += 1;
        timer = window.setTimeout(step, 75);
      } else if (!deleting) {
        deleting = true;
        timer = window.setTimeout(step, 1350);
      } else if (index > 0) {
        index -= 1;
        timer = window.setTimeout(step, 38);
      } else {
        setRoleIndex((value) => (value + 1) % roles.length);
      }
    };
    timer = window.setTimeout(step, 250);
    return () => window.clearTimeout(timer);
  }, [roleIndex, roles]);

  const photoFallback = (event) => {
    if (event.currentTarget.src.endsWith(content.photo.placeholder)) return;
    event.currentTarget.src = content.photo.placeholder;
  };

  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-location"><MapPin size={13} /> {content.location}</p>
        <p className="availability"><span className="availability-dot" /> Available for internships & collaborations</p>
        <h1 id="hero-title">Alish<br /><em>Christian</em><span className="hero-period">.</span></h1>
        <p className="hero-role"><span className="mono">I BUILD</span> <strong>{typed}<span className="typing-cursor" aria-hidden="true">|</span></strong></p>
        <p className="hero-summary">{content.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View projects <ArrowDownRight size={17} /></a>
          <a className="button button-quiet" href={content.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-socials">{content.social.map((item) => <SocialLink key={item.label} {...item} />)}</div>
      </div>
      <div className="hero-art" aria-label="Portrait area">
        <div className="hero-art-top"><span>CS UNDERGRADUATE</span><span>INDIA · 22°18′N</span></div>
        <div className="portrait-frame">
          <div className="portrait-corner corner-tl" /><div className="portrait-corner corner-br" />
          <img src={content.photo.src} onError={photoFallback} alt={content.photo.alt} fetchPriority="high" />
          <div className="portrait-caption"><span>BUILDING WITH INTENT</span><Code2 size={16} /></div>
        </div>
        <div className="hero-stamp"><span>AC</span><small>WEB<br />DEVELOPER</small></div>
        <div className="art-note"><span className="note-line" /> Curious by default<br />Ship, learn, repeat.</div>
      </div>
      <div className="stats-row" aria-label="Career highlights">{content.stats.map((stat, index) => <Stat key={stat.label} stat={stat} index={index} />)}</div>
      <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap content-section" id="about">
      <SectionTitle number="01" eyebrow="A little context" title={<>Built curious.<br /><em>Made useful.</em></>}>
        A developer’s story, from engineering fundamentals to products people can use.
      </SectionTitle>
      <div className="about-layout">
        <Reveal className="about-story">
          <p className="large-copy">I like making the complicated feel <mark>clear.</mark></p>
          {content.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="about-note"><Braces size={16} /><span>Currently studying Computer Science and building full-stack products in Vadodara.</span></div>
        </Reveal>
        <div className="skills-grid">
          {content.skills.map((skill, index) => <Reveal key={skill.title} className={`skill-block skill-${index + 1}`}>
            <div className="skill-top"><span className="mono">0{index + 1}</span><ArrowUpRight size={15} /></div>
            <h3>{skill.title}</h3><p>{skill.note}</p>
            <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </Reveal>)}
        </div>
      </div>
      <div className="highlights-strip">
        {content.highlights.map((item, index) => <Reveal key={item.title} className="highlight-item"><span className="highlight-no">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div></Reveal>)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-wrap content-section section-tinted" id="experience">
      <SectionTitle number="02" eyebrow="Where I’ve worked" title={<>Practice meets<br /><em>production.</em></>}>
        Two internships, moving between thoughtful frontend work and backend workflows.
      </SectionTitle>
      <div className="experience-list">
        {content.experience.map((item, index) => <Reveal key={item.organization} className="experience-card">
          <div className="experience-rail"><span>{index === 0 ? <BriefcaseBusiness size={17} /> : <Code2 size={17} />}</span><i /></div>
          <article>
            <div className="experience-top"><div><p className="eyebrow">{item.organization}</p><h3>{item.role}</h3></div><time>{item.date}</time></div>
            <p className="experience-location"><MapPin size={13} /> {item.location}</p>
            <p className="experience-summary">{item.summary}</p>
            <ul className="impact-list">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            <div className="metric-row">{item.metrics.map((metric) => <span className="metric-chip" key={metric}>{metric}</span>)}</div>
            <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </article>
        </Reveal>)}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <Reveal className={`project-card project-${project.accent}`}>
      <div className="project-visual" aria-hidden="true">
        <span className="project-number">{project.number}</span>
        <div className="project-visual-mark">{project.accent === 'coral' ? <Send size={45} strokeWidth={1.1} /> : <Award size={45} strokeWidth={1.1} />}</div>
        <span className="project-status"><i />{project.status}</span>
      </div>
      <div className="project-main">
        <div className="project-title-row"><div><p className="eyebrow">{project.type} <span>·</span> {project.date}</p><h3>{project.name}<sup>{project.number}</sup></h3></div><ArrowUpRight size={19} /></div>
        <div className="project-details">
          <div><h4>Problem</h4><p>{project.problem}</p></div>
          <div><h4>Solution</h4><p>{project.solution}</p></div>
          <div className="project-impact"><h4>Impact</h4><p>{project.impact}</p></div>
        </div>
        <div className="project-bottom"><div className="tag-row">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
          <div className="project-links">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={14} /></a>}
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14} /></a>}
            {!project.github && !project.live && <span className="link-pending">Project links not listed</span>}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section className="section-wrap content-section" id="projects">
      <SectionTitle number="03" eyebrow="Selected work" title={<>Things I’ve<br /><em>put in motion.</em></>}>
        A real-time conversation space and a nutrition assistant built around practical needs.
      </SectionTitle>
      <div className="projects-list">{content.projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-wrap content-section section-tinted" id="education">
      <SectionTitle number="04" eyebrow="The foundations" title={<>Learning by<br /><em>building on it.</em></>}>
        Computer science, backed by an engineering diploma and a habit of hands-on learning.
      </SectionTitle>
      <div className="education-grid">
        {content.education.map((item, index) => <Reveal key={item.institute} className="education-card">
          <div className="education-card-top"><span className="education-icon">{index === 0 ? <GraduationCap size={19} /> : <Award size={19} />}</span><span className="mono">0{index + 1} / 02</span></div>
          <p className="eyebrow">{item.date}</p><h3>{item.degree}</h3><p className="education-field">{item.field}</p>
          <div className="education-rule" />
          <p className="education-institute">{item.institute}</p><p className="education-location"><MapPin size={13} /> {item.location}</p>
          <strong className="education-result">{item.result}</strong>
        </Reveal>)}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-wrap content-section contact-section" id="contact">
      <SectionTitle number="05" eyebrow="The next good thing" title={<>Let’s make<br /><em>something matter.</em></>}>
        Open to internships and collaborations where I can contribute, learn, and ship useful work.
      </SectionTitle>
      <Reveal className="contact-panel">
        <div><p className="eyebrow">Have a project in mind?</p><h3>My inbox is open.</h3><p>Tell me what you’re working on. I’d love to hear about it.</p></div>
        <a className="button button-primary contact-cta" href={`mailto:${content.email}?subject=Let%27s%20work%20together`}>Write me an email <ArrowUpRight size={17} /></a>
      </Reveal>
      <div className="contact-meta"><a href={`mailto:${content.email}`}>{content.email}</a><span>Usually responds within 1–2 business days</span><div className="contact-socials">{content.social.map((item) => <SocialLink key={item.label} {...item} />)}</div></div>
    </section>
  );
}

function Footer({ mascotOn, setMascotOn, soundOn, setSoundOn }) {
  return (
    <footer className="site-footer section-wrap">
      <div className="footer-main"><a className="wordmark" href="#home"><span className="wordmark-mark">AC</span><span>Alish Christian</span></a><p>Building the web, one thoughtful detail at a time.</p><span className="footer-location"><MapPin size={13} /> Vadodara, India</span></div>
      <div className="footer-column"><p className="eyebrow">Explore</p><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a></div>
      <div className="footer-column"><p className="eyebrow">Featured</p>{content.projects.map((project) => <a key={project.name} href="#projects">{project.name} <ArrowUpRight size={12} /></a>)}</div>
      <div className="footer-column footer-settings"><p className="eyebrow">Little extras</p>
        <button className="footer-toggle" type="button" aria-pressed={mascotOn} onClick={() => setMascotOn(!mascotOn)}><span className={`toggle-track ${mascotOn ? 'on' : ''}`}><i /></span>Mascot: {mascotOn ? 'on' : 'off'}</button>
        <button className="footer-toggle" type="button" aria-pressed={soundOn} onClick={() => setSoundOn(!soundOn)}><span className={`toggle-track ${soundOn ? 'on' : ''}`}><i /></span>Sound: {soundOn ? 'on' : 'muted'}</button>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.name}</span><span>Last updated {content.updated}</span><a href="#home">Back to top <ArrowUpRight size={13} /></a></div>
    </footer>
  );
}

function playTone() {
  try {
    const context = new window.AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(990, context.currentTime + 0.08);
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.11);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.11);
    oscillator.onended = () => context.close();
  } catch {
    // Audio is decorative; a blocked audio context should not affect the interaction.
  }
}

const heroFx = {
  wave: 'Hi!',
  flex: 'STRONG!',
  'throw-shield': 'BAM!',
  think: '?',
  surprised: '!',
  sleep: 'Z z',
  salute: '★',
};

function ShieldHero() {
  return (
    <span className="hero-sprite">
      <img className="hero-body-img" src={content.mascot.body} alt="Chibi shield-bearing hero mascot" draggable="false" width="112" height="119" />
      <img className="hero-shield-img" src={content.mascot.shield} alt="" aria-hidden="true" draggable="false" />
    </span>
  );
}

function Mascot({ enabled, soundOn }) {
  const [position, setPosition] = useState(4);
  const [state, setState] = useState('walk');
  const [message, setMessage] = useState('');
  const [typedMessage, setTypedMessage] = useState('');
  const direction = useRef(1);
  const lastActivity = useRef(Date.now());
  const lastScroll = useRef({ y: 0, time: Date.now() });
  const messageTimer = useRef(null);
  const emoteIndex = useRef(-1);

  useEffect(() => {
    if (!enabled) return undefined;
    const interval = window.setInterval(() => {
      const inactiveFor = Date.now() - lastActivity.current;
      if (inactiveFor > 30000) {
        setState('sleep');
        return;
      }
      setPosition((previous) => {
        const max = Math.max(8, window.innerWidth - 116);
        if (previous >= max) direction.current = -1;
        if (previous <= 4) direction.current = 1;
        return Math.max(4, Math.min(max, previous + direction.current * 3));
      });
      setState((current) => ['idle', 'walk'].includes(current) ? (Math.random() < 0.08 ? 'idle' : 'walk') : current);
    }, 140);
    const wake = () => {
      lastActivity.current = Date.now();
      setState((current) => current === 'sleep' ? 'idle' : current);
    };
    const onScroll = () => {
      const now = Date.now();
      const y = window.scrollY;
      const velocity = Math.abs(y - lastScroll.current.y) / Math.max(now - lastScroll.current.time, 1);
      lastScroll.current = { y, time: now };
      wake();
      if (velocity > 1.8) {
        setState('surprised');
        window.setTimeout(() => setState((current) => current === 'surprised' ? 'walk' : current), 850);
      }
    };
    window.addEventListener('pointerdown', wake, { passive: true });
    window.addEventListener('keydown', wake);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(messageTimer.current);
    };
  }, [enabled]);

  useEffect(() => {
    if (!message) return undefined;
    setTypedMessage('');
    let index = 0;
    const typeTimer = window.setInterval(() => {
      index += 1;
      setTypedMessage(message.slice(0, index));
      if (index >= message.length) window.clearInterval(typeTimer);
    }, 28);
    messageTimer.current = window.setTimeout(() => setMessage(''), 4000);
    return () => {
      window.clearInterval(typeTimer);
      window.clearTimeout(messageTimer.current);
    };
  }, [message]);

  useEffect(() => {
    const projectLinks = document.querySelectorAll('.project-links a');
    const salute = () => setState('salute');
    projectLinks.forEach((link) => link.addEventListener('click', salute));
    return () => projectLinks.forEach((link) => link.removeEventListener('click', salute));
  }, []);

  const emote = () => {
    const emotes = ['wave', 'flex', 'throw-shield', 'think', 'surprised', 'salute'];
    emoteIndex.current = (emoteIndex.current + 1) % emotes.length;
    const next = emotes[emoteIndex.current];
    setState(next);
    setMessage(content.mascot.messages[Math.floor(Math.random() * content.mascot.messages.length)]);
    lastActivity.current = Date.now();
    if (soundOn) playTone();
    window.setTimeout(() => setState((current) => current === next ? 'walk' : current), 1700);
  };

  if (!enabled) return null;
  const mascotStyle = { '--direction': direction.current < 0 ? '-1' : '1' };

  return (
    <div className={`mascot-wrap ${message ? 'has-message' : ''}`} style={{ left: `${position}px` }}>
      {message && <div className="mascot-bubble" role="status" aria-live="polite">{typedMessage}<span className="bubble-cursor">_</span></div>}
      <button className={`mascot-button mascot-${state}`} type="button" onClick={emote} aria-label="Cycle through the hero's emotes" title="Click me!">
        {heroFx[state] && <span className="hero-fx" aria-hidden="true">{heroFx[state]}</span>}
        <span className="hero-flip" style={mascotStyle}><ShieldHero /></span>
      </button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useTheme();
  const active = useScrollSpy();
  const [mascotOn, setMascotOn] = useState(() => localStorage.getItem('alish-mascot') !== 'off');
  const [soundOn, setSoundOn] = useState(() => localStorage.getItem('alish-sound') === 'on');

  useEffect(() => { localStorage.setItem('alish-mascot', mascotOn ? 'on' : 'off'); }, [mascotOn]);
  useEffect(() => { localStorage.setItem('alish-sound', soundOn ? 'on' : 'off'); }, [soundOn]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active={active} theme={theme} setTheme={setTheme} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer mascotOn={mascotOn} setMascotOn={setMascotOn} soundOn={soundOn} setSoundOn={setSoundOn} />
      <Mascot enabled={mascotOn} soundOn={soundOn} />
    </>
  );
}