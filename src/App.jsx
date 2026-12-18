import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  ChevronDown, Code2, BrainCircuit, Globe2, Terminal, GraduationCap, FlaskConical,
  Award, Send, ExternalLink, BriefcaseBusiness, Copy, Check, Download
} from 'lucide-react'
import {
  siPython, siOpenjdk, siC, siHtml5, siCss, siJavascript, siReact, siGit, siGithub,
} from 'simple-icons'

const profile = {
  name: 'Niraj Pingale',
  role: 'Computer Science Student & Developer',
  email: 'nirajpingale005@gmail.com',
  github: 'https://github.com/NIRAJ0905',
  linkedin: 'https://www.linkedin.com/in/nirajpingale/',
}

const projects = [
  {
    name: 'NIRAJ-PINGALE-PORTFOLIO-2.0',
    description: 'Niraj Pingale portfolio.',
    language: 'JavaScript',
    repo: 'NIRAJ-PINGALE-PORTFOLIO-2.0',
  },
  {
    name: 'SatarkCall',
    description: 'Team hackathon MVP for explainable scam-risk checks, browser audio measurements, guardian-alert previews, and a simulated UPI cooldown.',
    language: 'HTML',
    repo: 'SatarkCall',
    demo: 'https://satarkcall.vercel.app',
  },
  {
    name: 'one-page-revision-skill',
    description: 'Agent skill that turns study notes into structured single-page A4 revision sheets, with test examples, before/after comparison, and a live showcase page.',
    language: 'HTML',
    repo: 'one-page-revision-skill',
    demo: 'https://one-page-revision-skill.vercel.app',
  },
  {
    name: 'technova-2026-before-after-design',
    description: 'A design comparison project with an unstyled page and a responsive redesign using identical copy.',
    language: 'HTML',
    repo: 'technova-2026-before-after-design',
    demo: 'https://samepage-newdesign.vercel.app',
  },
  {
    name: 'job-clipper',
    description: 'Chrome extension for saving job listings and managing applications with a Kanban board, deadline reminders, job search, editing, and CSV export.',
    language: 'JavaScript',
    repo: 'job-clipper',
  },
  {
    name: 'style-spy',
    description: 'Chrome extension to inspect website colours and typography.',
    language: 'JavaScript',
    repo: 'style-spy',
  },
  {
    name: 'AI-ML-Interactive-Learning-Hub',
    description: 'Interactive AI and machine learning learning platform with a responsive dashboard, model explorer, quizzes, progress tracking, and visual simulations.',
    language: 'HTML',
    repo: 'AI-ML-Interactive-Learning-Hub',
    demo: 'https://aimlproject-delta.vercel.app/',
  },
  {
    name: 'Auto-rally',
    description: 'Offline-friendly arcade racing game: drive an auto-rickshaw, collect coins, dodge hazards, use turbo boosts, and finish three laps.',
    language: 'JavaScript',
    repo: 'Auto-rally',
    demo: 'https://autorally-five.vercel.app',
  },
  {
    name: 'bill-book',
    description: 'Billing application to manage products, generate customer bills, calculate totals, and maintain billing history.',
    language: 'JavaScript',
    repo: 'bill-book',
    demo: 'https://bill-book-dusky.vercel.app',
  },
  {
    name: 'scribbly-notes',
    description: 'Offline handwritten notebook with lined, plain, and grid paper, natural word variation, line-safe pagination, and PNG/PDF export.',
    language: 'JavaScript',
    repo: 'scribbly-notes',
    demo: 'https://scribbly-notes-eta.vercel.app',
  },
  {
    name: 'Professional-resume-builder',
    description: 'A professional offline resume builder built with HTML, CSS, and vanilla JavaScript.',
    language: 'JavaScript',
    repo: 'Professional-resume-builder',
    demo: 'https://professional-resume-builder-lime.vercel.app',
  },
  {
    name: 'hospital-management-system',
    description: 'Hospital Management System GUI using Python Tkinter — APP Semester 3 project.',
    language: 'Python',
    repo: 'hospital-management-system',
  },
  {
    name: 'Step_semester_3',
    description: 'Step assignments.',
    language: 'Other',
    repo: 'Step_semester_3',
  },
  {
    name: 'Chennai-Weather',
    description: 'Chennai weather application using HTML, CSS, JavaScript, and React.',
    language: 'JavaScript',
    repo: 'Chennai-Weather',
    demo: 'https://chennai-weather.vercel.app',
  },
  {
    name: 'dessert-storefront',
    description: 'A configurable, themeable dessert storefront built with React, Node.js, and Firebase.',
    language: 'JavaScript',
    repo: 'dessert-storefront',
    demo: 'https://dessert-storefront.vercel.app',
  },
  {
    name: 'qr-studio',
    description: 'Responsive QR code generator and designer built with React.',
    language: 'JavaScript',
    repo: 'qr-studio',
    demo: 'https://qr-studio-gold-mu.vercel.app',
  },
  {
    name: 'semester-3-step-assignments',
    description: 'Weekly classwork and homework questions.',
    language: 'Java',
    repo: 'semester-3-step-assignments',
  },
  {
    name: 'qpredictor-mvp',
    description: 'Question paper prediction app based on previous year papers.',
    language: 'Python',
    repo: 'qpredictor-mvp',
    demo: 'https://qpredictor-mvp.vercel.app',
  },
  {
    name: 'JavaLevelAssignments',
    description: 'STEP assignments.',
    language: 'Java',
    repo: 'JavaLevelAssignments',
  },
  {
    name: 'TicTacToe-Game',
    description: 'Tic Tac Toe game — STEP assignment.',
    language: 'Java',
    repo: 'TicTacToe-Game',
  },
  {
    name: 'HelloApp',
    description: 'Java learning project evolving from Hello World into a modular console application with command-line arguments, collections, persistence, and Maven.',
    language: 'Other',
    repo: 'HelloApp',
  },
  {
    name: 'kanban-task-board',
    description: 'React Kanban task management application.',
    language: 'JavaScript',
    repo: 'kanban-task-board',
    demo: 'https://kanban-task-board-smoky.vercel.app',
  },
  {
    name: 'NEW-OOPS-BANNER-APP',
    description: 'STEP assignments.',
    language: 'Java',
    repo: 'NEW-OOPS-BANNER-APP',
  },
  {
    name: 'oops-banner-app',
    description: 'Java OOPS banner app.',
    language: 'Java',
    repo: 'oops-banner-app',
  },
  {
    name: 'PROJECT-PERSONAL-WEBSITE',
    description: 'Niraj Pingale personal portfolio.',
    language: 'HTML',
    repo: 'PROJECT-PERSONAL-WEBSITE',
    demo: 'https://project-personal-website-murex.vercel.app',
  },
  {
    name: 'PROJECT-BASIC-WEBSITE',
    description: 'Basic website project.',
    language: 'HTML',
    repo: 'PROJECT-BASIC-WEBSITE',
    demo: 'https://qdc-task-pi.vercel.app',
  },
]

const projectLanguages = ['All', ...new Set(projects.map(project => project.language))]

const showcaseCategories = ['All', 'Web Development', 'AI/ML', 'Research']

const showcaseProjects = [
  {
    name: 'SatarkCall',
    category: 'Web Development',
    type: 'TEAM HACKATHON MVP',
    collaboration: 'Team project · Shashwat Kumar',
    problem: 'People can struggle to recognize suspicious signals in scam conversations, including voice-based scams and UPI-related fraud.',
    solution: 'A browser-based demonstration of explainable scam-risk checks, audio measurements, a guardian-alert preview, and a simulated UPI cooldown.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Browser audio APIs', 'Local storage'],
    contribution: 'Frontend development, scam-detection logic, and integration.',
    learning: 'Building an explainable risk demonstration while clearly distinguishing simulated protections from real-world security capabilities.',
    repo: 'SatarkCall',
    demo: 'https://satarkcall.vercel.app',
  },
  {
    name: 'Job Clipper',
    category: 'Web Development',
    type: 'CHROME EXTENSION',
    collaboration: 'Solo project · Full development',
    problem: 'Managing saved job listings and keeping track of applications across different websites can be cumbersome.',
    solution: 'A Chrome extension to save job listings and manage applications with a Kanban board, reminders, editing, search, and CSV export.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Chrome APIs'],
    contribution: 'Full project development, including extracting job details from different websites.',
    learning: 'Handling job-detail extraction across different sites and bringing the saved information into one workflow.',
    repo: 'job-clipper',
  },
  {
    name: 'AI/ML Interactive Learning Hub',
    category: 'AI/ML',
    type: 'INTERACTIVE LEARNING PROJECT',
    collaboration: 'Solo project · Full development · BSERC internship project',
    problem: 'AI and machine learning concepts can be difficult to explore through static learning material alone.',
    solution: 'An interactive learning platform with educational content, a model explorer, quizzes, progress tracking, and visual simulations.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    contribution: 'Full project development as a practical project during the GenAI internship.',
    learning: 'Making AI/ML concepts interactive and applying project-based learning to a complete web experience.',
    repo: 'AI-ML-Interactive-Learning-Hub',
    demo: 'https://aimlproject-delta.vercel.app/',
  },
  {
    name: 'Undergraduate Research (UROP)',
    category: 'Research',
    type: 'UNDERGRADUATE RESEARCH',
    collaboration: 'Research experience',
    problem: 'Undergraduate research experience focused on investigation and technical problem-solving.',
    solution: 'Participating in research and building experience in research methodology and investigation. A related publication is currently under review.',
    technologies: ['Research methodology', 'Investigation', 'Technical problem-solving'],
    contribution: 'Participating in the UROP research experience; the research topic and individual outputs are not listed here.',
    learning: 'Developing research and technical problem-solving experience.',
  },
]

const skills = [
  {
    title: 'Programming foundations',
    icon: Code2,
    summary: 'Languages explored through coursework and hands-on projects.',
    tools: [
      { name: 'Python', icon: siPython, context: 'Used in a Tkinter management system and a paper-prediction MVP.' },
      { name: 'Java', icon: siOpenjdk, context: 'Practiced through OOP, console apps, and coursework projects.' },
      { name: 'C', icon: siC, context: 'Part of my programming foundations and coursework.' },
    ],
    projects: [
      { name: 'Hospital Management System', repo: 'hospital-management-system' },
      { name: 'Question Paper Predictor', repo: 'qpredictor-mvp' },
      { name: 'Tic Tac Toe', repo: 'TicTacToe-Game' },
    ],
  },
  {
    title: 'Web development',
    icon: Globe2,
    summary: 'Building responsive interfaces and interactive browser-based projects.',
    tools: [
      { name: 'HTML5', icon: siHtml5, context: 'Structure for browser-based applications and project pages.' },
      { name: 'CSS', icon: siCss, context: 'Styling, responsive layouts, and visual design.' },
      { name: 'JavaScript', icon: siJavascript, context: 'Interaction and application logic across web projects.' },
      { name: 'React', icon: siReact, context: 'Component-based interfaces for web applications.' },
    ],
    projects: [
      { name: 'Dessert Storefront', repo: 'dessert-storefront' },
      { name: 'Chennai Weather', repo: 'Chennai-Weather' },
      { name: 'QR Studio', repo: 'qr-studio' },
    ],
  },
  {
    title: 'AI & ML exploration',
    icon: BrainCircuit,
    summary: 'Learning core concepts and exploring practical, clearly scoped prototypes.',
    tools: [
      { name: 'Python', icon: siPython, context: 'A programming foundation for continued AI/ML learning.' },
      { name: 'AI/ML fundamentals', context: 'Explored through interactive learning content and a prediction MVP.' },
    ],
    projects: [
      { name: 'AI/ML Interactive Learning Hub', repo: 'AI-ML-Interactive-Learning-Hub' },
      { name: 'Question Paper Predictor', repo: 'qpredictor-mvp' },
    ],
  },
  {
    title: 'Tools & workflow',
    icon: Terminal,
    summary: 'Tools used while building, managing, and sharing project work.',
    tools: [
      { name: 'Git', icon: siGit, context: 'Version control across personal and coursework projects.' },
      { name: 'GitHub', icon: siGithub, context: 'Hosting repositories and sharing project work.' },
      { name: 'VS Code', context: 'Editor used for developing this portfolio and other projects.' },
    ],
    projects: [
      { name: 'Portfolio', repo: 'NIRAJ-PINGALE-PORTFOLIO-2.0' },
      { name: 'Browse all repositories', repo: '', href: 'https://github.com/NIRAJ0905?tab=repositories' },
    ],
  },
]

const education = [
  {
    period: 'YEAR 2 · SEMESTER 4 · EXPECTED MAY 2029',
    title: 'B.Tech in Computer Science & Engineering (Core)',
    place: 'SRM Institute of Science and Technology',
    detail: 'Currently pursuing the core Computer Science and Engineering program.',
    icon: GraduationCap,
  },
  {
    period: 'ONGOING',
    title: 'BS Degree (Online)',
    place: 'Indian Institute of Technology Madras',
    detail: 'Currently enrolled in the online BS degree program.',
    icon: GraduationCap,
  },
]

const researchExperience = {
  period: 'PUBLICATION UNDER REVIEW',
  title: 'Undergraduate Research Opportunity Programme (UROP)',
  place: 'Research',
  detail: 'Participating in undergraduate research, gaining experience in research methodology, investigation, and technical problem-solving. Publication status: under review.',
  icon: FlaskConical,
}

const experience = [
  {
    period: 'COMPLETED · 24 OCTOBER – 8 NOVEMBER 2026 · 15 DAYS',
    title: 'Def-Space AI Tech Intern',
    place: 'Bharat Space Education Research Centre (BSERC) · Online',
    detail: 'Explored Generative AI and related technologies through practical, project-based learning. Developed the AI/ML Interactive Learning Hub as an internship project.',
    icon: BriefcaseBusiness,
  },
]

const exploring = [
  {
    title: 'Learning',
    icon: BrainCircuit,
    items: [
      'Artificial Intelligence and Machine Learning',
      'Data Structures and Algorithms',
      'Advanced software development and web technologies',
      'Data Science fundamentals',
      'Emerging technologies and their real-world applications',
    ],
  },
  {
    title: 'Building',
    icon: Code2,
    items: [
      'Practical web and software development projects',
      'AI/ML-based interactive applications',
      'Improving existing projects through experimentation and iteration',
    ],
  },
  {
    title: 'Researching',
    icon: FlaskConical,
    items: [
      'Undergraduate research through UROP',
      'Research contributions, with a publication currently under review',
    ],
  },
]

const certificates = [
  {
    title: 'GCI World April 2026 — Certificate of Completion',
    issuer: 'Matsuo-Iwasawa Laboratory, Graduate School of Engineering, The University of Tokyo',
    detail: 'Fundamental theories and implementations of Data Science. Successfully completed the course and passed the final assessment.',
    issued: '31 August 2026',
    file: '/certificates/gci-world-data-science.pdf',
    number: '',
  },
  {
    title: 'Def-Space Artificial Intelligence Internship 2026',
    issuer: 'Bharat Space Education Research Centre (BSERC)',
    detail: '15-day Def-Space Programme 2026 internship. Institution: SRM Institute of Science and Technology, KTR. The certificate includes a QR code.',
    issued: '24 October – 8 November 2026',
    file: '/certificates/def-space-ai-internship.pdf',
    number: 'BSERC-2026-AI-1629',
  },
]

const githubHighlights = showcaseProjects.filter(project => project.repo).slice(0, 3)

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
  const [projectSearch, setProjectSearch] = useState('')
  const [projectLanguage, setProjectLanguage] = useState('All')
  const [showcaseCategory, setShowcaseCategory] = useState('All')
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalOutput, setTerminalOutput] = useState('Type help to see the available commands.')
  const [copyStatus, setCopyStatus] = useState('idle')

  const nav = [['About', '#about'], ['Now', '#exploring'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['GitHub', '#github'], ['Awards', '#achievements'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)
  const visibleShowcaseProjects = showcaseProjects.filter(project => (
    showcaseCategory === 'All' || project.category === showcaseCategory
  ))
  const visibleProjects = projects.filter(project => {
    const matchesLanguage = projectLanguage === 'All' || project.language === projectLanguage
    const searchableText = `${project.name} ${project.description} ${project.language}`.toLowerCase()
    return matchesLanguage && searchableText.includes(projectSearch.trim().toLowerCase())
  })

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  function handleTerminalSubmit(event) {
    event.preventDefault()
    const command = terminalInput.trim().toLowerCase()
    setTerminalInput('')

    if (!command) return
    if (command === 'clear') {
      setTerminalOutput('')
      return
    }
    if (command === 'help') {
      setTerminalOutput('Available commands: about, projects, skills, exploring, achievements, github, contact, clear')
      return
    }

    const destinations = {
      about: 'about',
      projects: 'projects',
      skills: 'skills',
      exploring: 'exploring',
      achievements: 'achievements',
      github: 'github',
      contact: 'contact',
    }
    const destination = destinations[command]

    if (!destination) {
      setTerminalOutput(`Unknown command: ${command}. Type help to see available commands.`)
      return
    }

    setTerminalOutput(`Opening ${command} section...`)
    document.getElementById(destination)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Niraj Pingale home">
          <img className="brand-logo" src="/niraj-pingale-logo.png" alt="Niraj Pingale — Build, Learn, Innovate" />
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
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
              I build digital experiences and explore technology that solves <em>real-world problems.</em>
            </motion.h2>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              Second-year B.Tech CSE (Core) student at SRM, building practical web applications and exploring AI/ML through hands-on projects.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/resume.pdf" download="Niraj-Pingale-CV.pdf"><Download size={16} /> Download resume</a>
            </motion.div>
            <motion.div className="social-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email <ArrowUpRight size={13} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.9 }}>
            <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
            <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
            <div className="portrait-card">
              <img className="portrait-image" src="/niraj-pingale.png" alt="Portrait of Niraj Pingale" loading="eager" />
              <div className="portrait-caption">
                <span>COMPUTER SCIENCE STUDENT</span>
                <span className="portrait-caption-line" />
                <span>INDIA</span>
              </div>
            </div>
            <span className="portrait-tag portrait-tag-code"><Code2 size={15} /> BUILD</span>
            <span className="portrait-tag portrait-tag-ai"><BrainCircuit size={15} /> AI / ML</span>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="ABOUT ME" title={<>Curious by nature.<br /><span className="gradient-text">Building with purpose.</span></>} description="A little about what sparked my interest, how I like to work, and what I’m focused on now." />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I got interested in software development because I enjoy understanding how technology works and turning ideas into practical solutions.</p>
              <p>As I explored programming, I became increasingly curious about AI/ML and how intelligent systems can help solve real-world problems. I’m currently a second-year B.Tech CSE (Core) student at SRM Institute of Science and Technology, learning through coursework, research, and hands-on software projects.</p>
              <p>I learn best by building, experimenting with different approaches, and iterating on what works. I also value collaboration—sharing ideas, learning from others, and creating better solutions together.</p>
            </div>
            <div className="about-aside">
              <div className="about-focus-card">
                <span className="stat-index">CURRENTLY FOCUSED ON</span>
                <h3>What I’m working toward</h3>
                <ul>
                  <li>Semester 4 B.Tech CSE coursework</li>
                  <li>Progressing a research publication under review</li>
                  <li>Building practical web and software projects</li>
                  <li>Strengthening technical foundations and exploring AI/ML</li>
                </ul>
              </div>
              <div className="about-workstyle-card">
                <span className="stat-index">HOW I WORK</span>
                <div><strong>Build</strong><span>Learn through hands-on projects.</span></div>
                <div><strong>Experiment</strong><span>Try approaches and iterate.</span></div>
                <div><strong>Collaborate</strong><span>Share ideas and learn together.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap exploring-section" id="exploring">
          <SectionHeading eyebrow="CURRENTLY EXPLORING" title={<>Learning, building, <span className="gradient-text">& researching.</span></>} description="A snapshot of what I’m working on now—updated as my interests and projects evolve." />
          <div className="exploring-grid">
            {exploring.map((group, index) => {
              const Icon = group.icon
              return <motion.article className="exploring-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="exploring-card-icon"><Icon size={20} /></div>
                <span className="exploring-card-index">0{index + 1} / NOW</span>
                <h3>{group.title}</h3>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </motion.article>
            })}
          </div>
          <p className="exploring-note">My approach: learn by building, experiment with different approaches, iterate on feedback, and collaborate to create meaningful solutions.</p>
        </section>

        <section className="section-wrap terminal-section" id="terminal">
          <SectionHeading eyebrow="A LITTLE INTERACTIVE" title={<>Explore the portfolio <span className="gradient-text">by command.</span></>} description="A small, safe portfolio navigator. It only understands the commands listed below—no shell commands are executed." />
          <div className="terminal-panel">
            <div className="terminal-window-bar"><i /><i /><i /><span>niraj@portfolio:~</span></div>
            <div className="terminal-body">
              <p className="terminal-welcome">Welcome. Type <code>help</code> to see what you can explore.</p>
              <form className="terminal-form" onSubmit={handleTerminalSubmit}>
                <label htmlFor="terminal-command"><span aria-hidden="true">visitor@niraj:~$</span></label>
                <input id="terminal-command" value={terminalInput} onChange={event => setTerminalInput(event.target.value)} placeholder="help" autoComplete="off" spellCheck="false" aria-label="Portfolio terminal command" />
                <button type="submit" aria-label="Run portfolio command"><ArrowUpRight size={17} /></button>
              </form>
              <p className="terminal-output" role="status" aria-live="polite">{terminalOutput || '\u00a0'}</p>
              <p className="terminal-commands">about · projects · skills · exploring · achievements · github · contact · clear</p>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="INTERACTIVE SKILLS" title={<>Tools I learn and <span className="gradient-text">build with.</span></>} description="Explore a category to see how I’ve used each technology and open the projects that demonstrate it. No arbitrary proficiency scores." />
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon
              return <motion.details className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <summary className="skill-card-summary">
                  <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-number">0{i + 1}</span></div>
                  <h3>{group.title}</h3>
                  <p className="skill-summary">{group.summary}</p>
                  <div className="skill-logo-row" aria-hidden="true">
                    {group.tools.filter(tool => tool.icon).map(tool => (
                      <span className="skill-brand" key={tool.name} title={tool.name}>
                        <svg viewBox="0 0 24 24"><path fill={`#${tool.icon.hex}`} d={tool.icon.path} /></svg>
                      </span>
                    ))}
                    {group.tools.some(tool => !tool.icon) && <span className="skill-text-mark">AI/ML</span>}
                    {group.tools.some(tool => tool.name === 'VS Code') && <span className="skill-text-mark">VS</span>}
                  </div>
                  <span className="skill-expand">Explore skills <ChevronDown size={16} /></span>
                </summary>
                <div className="skill-card-details">
                  <ul className="skill-detail-list">
                    {group.tools.map(tool => (
                      <li key={tool.name}>
                        <span className="skill-detail-brand" aria-hidden="true">
                          {tool.icon
                            ? <svg viewBox="0 0 24 24"><path fill={`#${tool.icon.hex}`} d={tool.icon.path} /></svg>
                            : <span>{tool.name === 'VS Code' ? 'VS' : 'AI'}</span>}
                        </span>
                        <span><strong>{tool.name}</strong><small>{tool.context}</small></span>
                      </li>
                    ))}
                  </ul>
                  <div className="skill-project-links">
                    <span>RELATED PROJECTS</span>
                    {group.projects.map(project => (
                      <a key={project.repo || project.href} href={project.href || `https://github.com/NIRAJ0905/${project.repo}`} target="_blank" rel="noreferrer">
                        {project.name} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.details>
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="ADVANCED PROJECT SHOWCASE" title={<>Selected work, <span className="gradient-text">in detail.</span></>} description="Project goals, approaches, contributions, and learnings. Screenshots are marked as pending until real project captures are added." />
          <div className="showcase-filters" role="group" aria-label="Filter project showcases by category">
            {showcaseCategories.map(category => (
              <button
                className={showcaseCategory === category ? 'showcase-filter active' : 'showcase-filter'}
                key={category}
                type="button"
                aria-pressed={showcaseCategory === category}
                onClick={() => setShowcaseCategory(category)}
              >
                {category}
              </button>
            ))}
            <span className="showcase-filter-count" aria-live="polite">
              Showing {visibleShowcaseProjects.length} {visibleShowcaseProjects.length === 1 ? 'story' : 'stories'}
            </span>
          </div>
          <div className="showcase-grid">
            {visibleShowcaseProjects.map((project, index) => (
              <motion.article className="showcase-card" key={project.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="showcase-image-placeholder" role="img" aria-label={`${project.name} screenshot has not been added yet`}>
                  <span className="showcase-image-index">PROJECT / {String(index + 1).padStart(2, '0')}</span>
                  <span className="showcase-image-frame" aria-hidden="true">
                    <span className="showcase-frame-bar"><i /><i /><i /><b>{project.name}</b></span>
                    <span className="showcase-frame-content">
                      <Code2 size={26} />
                      <strong>Project screenshot</strong>
                      <small>Real screenshot coming soon</small>
                    </span>
                  </span>
                  <span className="showcase-category-label">{project.category}</span>
                </div>
                <div className="showcase-content">
                  <div className="showcase-card-meta">
                    <span>{project.type}</span>
                    <span>{project.collaboration}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <div className="showcase-detail">
                    <h4>Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                  <div className="showcase-detail">
                    <h4>Solution</h4>
                    <p>{project.solution}</p>
                  </div>
                  <div className="showcase-detail">
                    <h4>My contribution</h4>
                    <p>{project.contribution}</p>
                  </div>
                  <div className="showcase-detail">
                    <h4>Challenge & learning</h4>
                    <p>{project.learning}</p>
                  </div>
                  <div className="showcase-tech">
                    <h4>Technologies / methods</h4>
                    <div className="project-stack">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
                  </div>
                  <div className="showcase-links">
                    {project.repo && <a href={`https://github.com/NIRAJ0905/${project.repo}`} target="_blank" rel="noreferrer">GitHub <Github size={15} /></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14} /></a>}
                    {!project.repo && <span className="coming-soon">Research topic details not listed</span>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="project-directory-heading">
            <SectionHeading eyebrow="FULL PROJECT DIRECTORY" title={<>More projects on <span className="gradient-text">GitHub.</span></>} description={`Browse all ${projects.length} public repositories. Search by project name, technology, or description.`} />
          </div>
          <div className="project-filters">
            <label>
              Search projects
              <input type="search" value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder="Try React, billing, or Java..." />
            </label>
            <label>
              Filter by technology
              <select value={projectLanguage} onChange={event => setProjectLanguage(event.target.value)}>
                {projectLanguages.map(language => <option key={language} value={language}>{language === 'All' ? 'All technologies' : language}</option>)}
              </select>
            </label>
            <span className="project-result-count" aria-live="polite">Showing {visibleProjects.length} of {projects.length} projects</span>
          </div>
          <div className="repo-grid">
            {visibleProjects.map(project => (
              <motion.article className="repo-card" key={project.repo} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="repo-card-top">
                  <Github size={19} aria-hidden="true" />
                  <span>{project.language}</span>
                  <span className="repo-index">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="repo-actions">
                  <a href={`https://github.com/NIRAJ0905/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name} repository on GitHub`}>Repository <ArrowUpRight size={15} /></a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>Live demo <ExternalLink size={14} /></a>}
                </div>
              </motion.article>
            ))}
            {visibleProjects.length === 0 && <p className="no-projects">No projects match those filters. Try another search or choose all technologies.</p>}
          </div>
          <a className="github-more" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">Explore all repositories on GitHub <ArrowUpRight size={16} /></a>
          <div className="github-overview" id="github">
            <div className="github-overview-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> GITHUB PROFILE</span>
              <h3>Projects, code, and contribution activity.</h3>
              <p>Browse the public repository directory here, or visit GitHub for current contribution activity and the complete profile.</p>
              <a className="github-profile-link" href={profile.github} target="_blank" rel="noreferrer">Open GitHub profile <ArrowUpRight size={15} /></a>
            </div>
            <div className="github-overview-stats">
              <span className="github-stat-value">{projects.length}</span>
              <span className="github-stat-label">public repositories in this directory</span>
              <span className="github-stat-note">Static portfolio snapshot · activity updates on GitHub</span>
            </div>
            <div className="github-highlight-list">
              {githubHighlights.map(project => (
                <a key={project.repo} href={`https://github.com/NIRAJ0905/${project.repo}`} target="_blank" rel="noreferrer">
                  <span><Github size={16} /> {project.name}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <SectionHeading eyebrow="EDUCATION & EXPERIENCE" title={<>The path behind <span className="gradient-text">the projects.</span></>} description="My current studies, research, and a practical AI-focused internship." />
          <div className="journey-columns">
            <div className="journey-group">
              <h3 className="journey-group-title"><GraduationCap size={19} /> Education & research</h3>
              <div className="timeline">
                {[...education, researchExperience].map((item, i) => {
                  const Icon = item.icon
                  return <motion.div className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <div className="timeline-marker"><Icon size={18} /></div>
                    <div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div>
                    <span className="timeline-index">{String(i + 1).padStart(2, '0')}</span>
                  </motion.div>
                })}
              </div>
            </div>
            <div className="journey-group" id="experience">
              <h3 className="journey-group-title"><BriefcaseBusiness size={19} /> Internship experience</h3>
              <div className="timeline">
                {experience.map((item, i) => {
                  const Icon = item.icon
                  return <motion.div className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <div className="timeline-marker"><Icon size={18} /></div>
                    <div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div>
                    <span className="timeline-index">{String(i + 1).padStart(2, '0')}</span>
                  </motion.div>
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap achievements-section" id="achievements">
          <SectionHeading eyebrow="ACHIEVEMENTS & CERTIFICATIONS" title={<>Learning recognized, <span className="gradient-text">one milestone at a time.</span></>} description="Certificates and completed programs. Open the supplied certificate PDF to inspect its original details and any included QR code." />
          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <motion.article className="certificate-card" key={certificate.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="certificate-card-top">
                  <span className="certificate-icon"><Award size={22} /></span>
                  <span className="certificate-index">CERTIFICATE / 0{index + 1}</span>
                </div>
                <span className="certificate-date">{certificate.issued}</span>
                <h3>{certificate.title}</h3>
                <p className="certificate-issuer">{certificate.issuer}</p>
                <p className="certificate-detail">{certificate.detail}</p>
                {certificate.number && <p className="certificate-number">Certificate No. <strong>{certificate.number}</strong></p>}
                <div className="certificate-links">
                  <a href={certificate.file} target="_blank" rel="noreferrer">View certificate <ExternalLink size={14} /></a>
                  <a href={certificate.file} download>Download PDF <ArrowDown size={14} /></a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <div className="contact-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> GET IN TOUCH</span>
              <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
              <p>I'm always interested in connecting with people who enjoy building, learning and exploring new ideas.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17} /></a>
              <button className="copy-email-button" type="button" onClick={handleCopyEmail}>
                {copyStatus === 'copied' ? <Check size={15} /> : <Copy size={15} />}
                {copyStatus === 'copied' ? 'Email copied' : 'Copy email'}
              </button>
              <span className="copy-email-status" role="status" aria-live="polite">
                {copyStatus === 'copied' ? 'Email address copied to clipboard.' : copyStatus === 'error' ? 'Could not access the clipboard. You can select and copy the email address above.' : ''}
              </span>
              <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="How should I address you?" /></label>
              <label htmlFor="contact-email">Your email<input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
              <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about what you have in mind..." /></label>
              <button className="button button-primary submit-button" type="submit">Prepare email <Send size={16} /></button>
              <span className="form-hint">This opens a draft in your email app; the message is not sent until you press Send.</span>
              {sent && <span className="form-note" role="status">Your message is ready in your email app. If it did not open, email {profile.email} directly.</span>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home" aria-label="Niraj Pingale home"><img className="brand-logo" src="/niraj-pingale-logo.png" alt="Niraj Pingale — Build, Learn, Innovate" /></a>
        <span>Designed & built with curiosity. © {new Date().getFullYear()}</span>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </div>
    </MotionConfig>
  )
}

export default App
