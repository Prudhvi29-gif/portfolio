import { useState, type ElementType, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';

const navigation = [
  { label: 'Profile', href: '#profile' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const competencies = [
  'Leadership & team collaboration',
  'Communication & interpersonal skills',
  'Discipline & time management',
  'Problem-solving',
];

const languages = ['English', 'Telugu', 'Hindi'];

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  number: string;
}

interface TimelineItemProps {
  icon: ElementType;
  eyebrow: string;
  title: string;
  period: string;
  children: ReactNode;
}

function SectionHeading({ eyebrow, title, number }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

function TimelineItem({ icon: Icon, eyebrow, title, period, children }: TimelineItemProps) {
  return (
    <article className="timeline-item">
      <div className="timeline-icon" aria-hidden="true">
        <Icon size={18} strokeWidth={1.7} />
      </div>
      <div className="timeline-content">
        <div className="timeline-meta">
          <span>{eyebrow}</span>
          <span>{period}</span>
        </div>
        <h3>{title}</h3>
        <div className="timeline-description">{children}</div>
      </div>
    </article>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Duvvu Prudhvi home">
          <span className="brand-mark">DP</span>
          <span className="brand-name">Duvvu Prudhvi</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`site-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              <span className="nav-index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="mailto:prudhviduvvu.official@gmail.com" onClick={closeMenu}>
            Get in touch <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container" id="profile">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              <span>Open to professional opportunities</span>
            </div>
            <p className="hero-kicker">Computer Science & Engineering · AI / ML</p>
            <h1>
              Duvvu <span>Prudhvi</span>
            </h1>
            <p className="hero-summary">
              A disciplined, curious computer science student building a strong foundation in
              artificial intelligence, machine learning, and collaborative problem-solving.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Start a conversation <ArrowDown size={17} />
              </a>
              <a className="text-link" href="#experience">
                View experience <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <figure className="hero-card portrait-card">
            <img className="portrait-image" src="/prudhvi.jpeg" alt="Duvvu Prudhvi in formal attire" />
          </figure>
        </section>

        <section className="intro-band">
          <div className="container intro-grid">
            <p className="intro-label">01 / Profile statement</p>
            <p className="intro-text">
              Motivated third-year B.Tech student at KIET Group of Institutions, combining academic
              curiosity with leadership, communication, and a team-first mindset shaped by NCC and
              state-level football.
            </p>
          </div>
        </section>

        <section className="content-section container" id="experience">
          <SectionHeading eyebrow="Selected experience" title="Work that shaped my perspective" number="02" />
          <div className="timeline">
            <TimelineItem
              icon={BriefcaseBusiness}
              eyebrow="Project"
              title="CodeMind"
              period="Academic project"
            >
              <p>
                A collaborative project centered on thoughtful problem-solving and practical
                development. CodeMind represents a hands-on approach to turning ideas into useful
                digital experiences.
              </p>
              <div className="tag-row">
                <span>Problem-solving</span>
                <span>Collaboration</span>
                <span>Development</span>
              </div>
            </TimelineItem>
            <TimelineItem
              icon={Users}
              eyebrow="Hackathon & professional exposure"
              title="Hack With Hyderabad 3.0 — Microsoft"
              period="Participation"
            >
              <p>
                Participated in Hack With Hyderabad 3.0, gaining exposure to collaborative innovation,
                focused problem-solving, and the pace of building in a professional environment.
              </p>
              <div className="experience-note">
                <Check size={15} />
                Visited the Microsoft office as part of the experience.
              </div>
            </TimelineItem>
          </div>
        </section>

        <section className="content-section education-section container" id="education">
          <SectionHeading eyebrow="Academic foundation" title="Education & direction" number="03" />
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={22} strokeWidth={1.7} /></div>
            <div className="education-main">
              <div className="timeline-meta"><span>KIET Group of Institutions</span><span>2024 — 2028</span></div>
              <h3>Bachelor of Technology in Computer Science & Engineering</h3>
              <p>Specialization in Artificial Intelligence and Machine Learning</p>
            </div>
            <div className="cgpa-block">
              <span>CGPA</span>
              <strong>7.0<span>/10</span></strong>
            </div>
          </div>
        </section>

        <section className="content-section profile-grid container">
          <div>
            <SectionHeading eyebrow="Recognition" title="Character beyond the classroom" number="04" />
            <div className="recognition-list">
              <div className="recognition-item">
                <div className="recognition-icon"><ShieldCheck size={19} /></div>
                <div>
                  <span className="item-label">Certification</span>
                  <h3>National Cadet Corps — B Certificate</h3>
                  <p>Earned in recognition of commitment to discipline, teamwork, and leadership.</p>
                </div>
              </div>
              <div className="recognition-item">
                <div className="recognition-icon"><Trophy size={19} /></div>
                <div>
                  <span className="item-label">Achievement · 2019</span>
                  <h3>State-Level Football Player</h3>
                  <p>Recognized at Puttur, Chittoor District, Andhra Pradesh.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="competency-panel">
            <p className="eyebrow">Core competencies</p>
            <h3>Strengths I bring to a team.</h3>
            <ul>
              {competencies.map((competency) => (
                <li key={competency}><ChevronRight size={15} />{competency}</li>
              ))}
            </ul>
            <div className="languages-block">
              <span className="item-label">Languages</span>
              <div className="language-list">
                {languages.map((language) => <span key={language}>{language}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">05 / Contact</p>
              <h2>Let&apos;s build something meaningful.</h2>
              <p className="contact-copy">
                I&apos;m open to internships, collaborative projects, and opportunities to learn from
                experienced teams.
              </p>
            </div>
            <div className="contact-details">
              <a href="mailto:prudhviduvvu.official@gmail.com"><Mail size={17} /> prudhviduvvu.official@gmail.com <ArrowUpRight size={15} /></a>
              <a href="tel:+919666738988"><Phone size={17} /> +91 96667 38988 <ArrowUpRight size={15} /></a>
              <a href="https://wa.me/919666738988"><MessageCircle size={17} /> WhatsApp · +91 96667 38988 <ArrowUpRight size={15} /></a>
              <span><MapPin size={17} /> Vijayawada, Andhra Pradesh, India</span>
              <a className="contact-social" href="https://www.linkedin.com/in/prudhviduvvu/"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 Duvvu Prudhvi</span>
          <span>Computer Science · AI / ML</span>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
