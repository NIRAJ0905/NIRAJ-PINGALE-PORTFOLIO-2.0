import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Globe2, Terminal, GraduationCap, FlaskConical,
  Award, Send, ExternalLink, Download, Sparkles, Cpu, Layers3
} from 'lucide-react'

const profile = {
  name: 'Niraj Pingale',
  role: 'Computer Science Student & Developer',
  email: 'your.email@example.com', // EDIT THIS
  github: 'https://github.com/NIRAJ0905', // EDIT THIS
  linkedin: 'https://www.linkedin.com/', // EDIT THIS
}

const projects = [
  {
    number: '01',
    name: 'Dessert Storefront',
    type: 'FRONTEND · COLLABORATION',
    description: 'A dessert storefront experience focused on presenting products clearly and creating a smooth browsing journey. Built collaboratively with React.',
    stack: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/NIRAJ0905/dessert-storefront', // EDIT THIS
    demo: '',
    visual: 'store',
  },
  {
    number: '02',
    name: 'OOPS Banner App',
    type: 'JAVA · OBJECT-ORIENTED DESIGN',
    description: 'A Java console application developed iteratively to explore object-oriented programming, modular design, constructors, encapsulation and clean code structure.',
    stack: ['Java', 'OOP', 'Git'],
    github: 'https://github.com/NIRAJ0905/oops-banner-app', // EDIT THIS
    demo: '',
    visual: 'code',
  },
  {
    number: '03',
    name: 'Research & UROP',
    type: 'RESEARCH · EXPLORATION',
    description: 'An undergraduate research experience. Add your research problem, methods, tools, outcomes and publication details here when ready.',
    stack: ['Research', 'Problem Solving'],
    github: '',
    demo: '',
    visual: 'research',
  },
]

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'Java', 'C'] },
  { title: 'Web Development', icon: Globe2, items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'AI & Machine Learning', icon: BrainCircuit, items: ['AI/ML Fundamentals', 'Python'] },
  { title: 'Tools & Workflow', icon: Terminal, items: ['Git', 'GitHub', 'VS Code'] },
]

const education = [
  {
    period: 'CURRENT / VERIFY DATES',
    title: 'B.Tech — Computer Science & Engineering',
    place: 'SRM Institute of Science and Technology',
    detail: 'Add your campus, expected graduation year, relevant coursework and academic highlights.',
    icon: GraduationCap,
  },
  {
    period: 'CURRENT / VERIFY STATUS',
    title: 'BS Degree — Online',
    place: 'Indian Institute of Technology Madras',
    detail: 'Add your programme name, current level and relevant coursework if this degree is still ongoing.',
    icon: GraduationCap,
  },
  {
    period: 'ADD DATES',
    title: 'Undergraduate Research Opportunity (UROP)',
    place: 'Research experience',
    detail: 'Add your faculty guide, research topic, tools, contributions and key outcomes.',
    icon: FlaskConical,
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Niraj Pingale home">
          <span className="brand-mark">N<span>.</span></span>
          <span className="brand-name">NIRAJ PINGALE</span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <span className="status-dot" /> OPEN TO LEARNING & COLLABORATION
            </motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>HELLO, I'M</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
              Niraj <span>Pingale<span className="hero-period">.</span></span>
            </motion.h1>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }}>
              Building ideas into <em>digital experiences.</em>
            </motion.h2>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              I'm a computer science student and developer interested in software engineering, AI/ML and building technology that solves meaningful problems.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> Resume</a>
            </motion.div>
            <motion.div className="social-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email <ArrowUpRight size={13} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.9 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
            <div className="art-grid" />
            <div className="core-card">
              <div className="core-top"><span>PORTFOLIO / 2026</span><Sparkles size={15} /></div>
              <div className="core-symbol"><span>N</span><i /></div>
              <div className="core-bottom"><span>DEVELOPER</span><span className="core-line" /><span>INDIA</span></div>
            </div>
            <div className="float-tag tag-code"><Code2 size={15} /> CODE</div>
            <div className="float-tag tag-ai"><Cpu size={15} /> AI / ML</div>
            <div className="float-tag tag-build"><Layers3 size={15} /> BUILD / LEARN</div>
            <span className="art-coordinate">18°31' N&nbsp; 73°51' E</span>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br /><span className="gradient-text">Builder's mindset.</span></>} />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I enjoy understanding how technology works — and using that knowledge to create things that are useful, thoughtful and well-built.</p>
              <p>My journey in computer science is driven by curiosity and a desire to keep improving. I explore programming, web development and emerging areas like artificial intelligence, while learning through hands-on projects and research.</p>
              <p>I believe the best way to learn is to build, experiment, collaborate and keep asking better questions.</p>
            </div>
            <div className="about-aside">
              <div className="stat-card"><span className="stat-index">01 / MINDSET</span><strong>Learn by<br />building.</strong><span>Turning concepts into practical work.</span></div>
              <div className="stat-card"><span className="stat-index">02 / INTEREST</span><strong>Tech with<br />purpose.</strong><span>Exploring ideas that can make a difference.</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Technologies I <span className="gradient-text">work with.</span></>} description="A growing toolkit shaped by coursework, experimentation and projects. This list is intentionally editable — keep it aligned with what you can confidently use." />
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon
              return <motion.div className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-number">0{i + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <span className="gradient-text">worked on.</span></>} description="A selection of projects and experiences. Open each repository to explore the implementation and add live demos as they become available." />
          <div className="projects-list">
            {projects.map((project, i) => (
              <motion.article className="project-card" key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className={`project-visual visual-${project.visual}`}>
                  <div className="visual-window">
                    <div className="window-bar"><i /><i /><i /><span>{project.visual === 'store' ? 'dessert.store' : project.visual === 'code' ? 'OOPSBanner.java' : 'research.notes'}</span></div>
                    {project.visual === 'store' && <div className="store-preview"><span>THE SWEET<br />SPOT.</span><div className="dessert-shape"><i /></div><small>MADE FOR THE MOMENT</small></div>}
                    {project.visual === 'code' && <div className="code-preview"><span>public class <b>Banner</b> {'{'}</span><span>&nbsp;&nbsp;void <b>print()</b> {'{'}</span><span>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em>"Build. Learn. Repeat."</em></span><span>&nbsp;&nbsp;&nbsp;&nbsp;);</span><span>&nbsp;&nbsp;{'}'}</span><span>{'}'}</span></div>}
                    {project.visual === 'research' && <div className="research-preview"><div className="research-orb"><BrainCircuit size={43} /></div><span>QUESTION → EXPLORE → DISCOVER</span><small>UNDERGRADUATE RESEARCH</small></div>}
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
                  <div className="project-links">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={15} /></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}
                    {!project.github && <span className="coming-soon">Details coming soon</span>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning, exploring <span className="gradient-text">& growing.</span></>} description="Education and experiences that are shaping my perspective as a developer." />
          <div className="timeline">
            {education.map((item, i) => {
              const Icon = item.icon
              return <motion.div className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="timeline-marker"><Icon size={18} /></div>
                <div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div>
                <span className="timeline-index">0{i + 1}</span>
              </motion.div>
            })}
          </div>
        </section>

        <section className="section-wrap achievements-section" id="achievements">
          <SectionHeading eyebrow="MILESTONES" title={<>Progress is built <span className="gradient-text">one step at a time.</span></>} description="A space for verified achievements, certifications, hackathons, publications and milestones." />
          <div className="achievement-empty"><span className="achievement-icon"><Award size={23} /></span><div><h3>More milestones ahead.</h3><p>Add certifications, competition results, research publications and awards here as you earn them.</p></div><span className="achievement-label">IN PROGRESS</span></div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <div className="contact-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> GET IN TOUCH</span>
              <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
              <p>I'm always interested in connecting with people who enjoy building, learning and exploring new ideas.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17} /></a>
              <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /></a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="How should I address you?" /></label>
              <label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
              <label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about what you have in mind..." /></label>
              <button className="button button-primary submit-button" type="submit">Send message <Send size={16} /></button>
              {sent && <span className="form-note">Your email app should open with the message. Update the email address in App.jsx if needed.</span>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span className="brand-name">NIRAJ PINGALE</span></a>
        <span>Designed & built with curiosity. © {new Date().getFullYear()}</span>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  )
}

export default App
