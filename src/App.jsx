import { useEffect, useRef, useState } from 'react'

const profilePic = new URL('./assets/JRDQ4614.JPG', import.meta.url).href

const NAME = 'Muhammad Abubaker Anwar'
const ROLES = [
  'Full-Stack Developer',
  'CMS Engineer (WordPress / Shopify / Bubble)',
  'Frontend Developer',
  'Automation & AI Integration',
]

const SECTIONS = [
  { id: 'about', label: 'about' },
  { id: 'stack', label: 'stack' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'contact', label: 'contact' },
]

const STACK = [
  {
    label: 'frontend',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'jQuery', 'Tailwind CSS', 'Bootstrap 5'],
  },
  {
    label: 'backend',
    tags: ['Node.js', 'Express', 'PHP', 'Python', 'ASP.NET Core MVC', 'REST APIs', 'MongoDB', 'MySQL'],
  },
  {
    label: 'cms / e-commerce',
    tags: ['WordPress (themes & plugins)', 'Shopify', 'Bubble.io', 'GoHighLevel'],
  },
  {
    label: 'ai & automation',
    tags: ['AI chatbot integration & training', 'n8n workflows', 'AI/ML basics'],
  },
  {
    label: 'digital marketing',
    tags: ['Meta Ads', 'Google Ads', 'Sales funnels', 'Technical & on-page SEO', 'Zoho CRM'],
  },
  {
    label: 'tooling',
    tags: ['Git', 'Figma', 'VS Code', 'Webpack', 'Stripe', 'Cross-browser testing'],
  },
]

const EXPERIENCE = [
  {
    dates: 'Jul 2024 — Jul 2026',
    role: 'IT & Web Developer',
    org: 'TFA — tfauae.com',
    points: [
      'Built and maintained the full company website on WordPress; developed marketing landing pages and sales funnels.',
      'Integrated and trained an AI chatbot on business data (programs, fees, locations, coaches) to automate customer support.',
      'Managed Meta and Google Ads campaigns, optimizing for performance and conversions.',
      'Built a custom WordPress plugin (React + PHP + JS) and shipped SEO improvements that lifted organic visibility and load times.',
      'Handled IT support: mail server admin, Outlook troubleshooting, Zoho CRM, and n8n automations.',
    ],
  },
  {
    dates: 'Mar 2022 — Jun 2025',
    role: 'Freelance Developer',
    org: 'Fiverr & Upwork',
    points: [
      'Designed and built WordPress sites, Shopify stores, landing pages, and full-stack apps for clients worldwide.',
      'Delivered a full-stack web application with an backend, React frontend, RESTful APIs, user authentication, and database management.',
      'Ran every project end-to-end independently, maintaining consistent 5-star ratings.',
    ],
  },
  {
    dates: 'Jun 2023 — Dec 2023',
    role: 'Frontend Developer (On-site)',
    org: 'Innovatechs.co',
    points: [
      'Built responsive web applications end-to-end inside agile sprints, working with design and backend teams.',
      'Integrated CMS functionality, payment processing, and REST APIs across multiple client projects.',
    ],
  },
]

const PROJECTS = [
  { name: 'tfauae.com', desc: 'Company website, campaign landing pages, AI chatbot, ad campaigns & SEO.', url: 'https://tfauae.com' },
  { name: 'emw-me.com/harmony', desc: 'Custom WordPress plugin built with React, PHP, JS and CSS.', url: 'https://emw-me.com/harmony' },
  { name: 'emw-me.com', desc: 'Company website development and ongoing maintenance.', url: 'https://emw-me.com' },
  { name: 'urduitacademy.com', desc: 'Full website design and development for an IT academy.', url: 'https://urduitacademy.com' },
  { name: 'egoapp.fr', desc: 'Full-stack MERN application — React, Node.js, REST APIs.', url: 'https://egoapp.fr' },
  { name: 'novorixsol.com', desc: 'Agency website design and development.', url: 'https://novorixsol.com' },
  { name: 'marquee-management-qzrb.vercel.app', desc: 'Web application design and development, deployed on Vercel.', url: 'https://marquee-management-qzrb.vercel.app' },
  { name: 'sourcehuts.com', desc: 'Web design and development project.', url: 'https://sourcehuts.com' },
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Section({ id, eyebrow, title, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} ref={ref} className={`section ${className}`}>
      <div className="container">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  )
}

function useTypedRoles(roles) {
  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 45)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 25)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setRoleIndex((roleIndex + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex, roles])

  return text
}

function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-path">
          <span className="seg-user">~/abubaker</span>
          <span>/</span>
          <span className="seg-current">{active}</span>
        </div>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                className={active === s.id ? 'active' : ''}
                onClick={() => scrollTo(s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}

export default function App() {
  const typed = useTypedRoles(ROLES)
  const [active, setActive] = useState('about')

  useEffect(() => {
    const observers = SECTIONS.map((s) => {
      const el = document.getElementById(s.id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(s.id)
        },
        { threshold: 0.4 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((o) => o && o.disconnect())
  }, [])

  return (
    <>
      <Nav active={active} />

      <header className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="terminal hero-layout">
            <div className="terminal-bar">
              <span className="dot" style={{ background: '#e8544d' }} />
              <span className="dot" style={{ background: '#e8a33d' }} />
              <span className="dot" style={{ background: '#4fd9c5' }} />
              <span className="title">whoami.sh</span>
            </div>
            <div className="terminal-body hero-content">
              <div className="hero-text">
                <p className="terminal-line"><span className="prompt">$</span> whoami</p>
                <h1 className="hero-name">{NAME}</h1>
                <div className="hero-photo-mobile-wrap">
                  <img src={profilePic} alt="Muhammad Abubaker Anwar" className="hero-photo hero-photo-mobile" />
                </div>
                <p className="hero-role-line">
                  {typed}
                  <span className="cursor" />
                </p>
                <p className="hero-desc">
                  3+ years shipping responsive websites, high-converting landing pages,
                  custom WordPress plugins, AI chatbot integrations, and full-stack apps —
                  end to end, remotely, for teams and clients worldwide.
                </p>
                <div className="hero-actions">
                  <a
                    className="btn btn-primary"
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    View projects →
                  </a>
                  <a className="btn btn-ghost" href="mailto:abubakeranwar859@gmail.com">
                    Get in touch
                  </a>
                </div>
              </div>
              <div className="hero-photo-wrap">
                <img src={profilePic} alt="Muhammad Abubaker Anwar" className="hero-photo" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <Section id="about" eyebrow="// 01 — about" title="Profile">
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a web professional who works comfortably across the entire stack —
              from pixel-level frontend work in <strong>React</strong> and <strong>Tailwind</strong>,
              to backend services in <strong>Node.js</strong> and <strong>ASP.NET Core</strong>,
              to running client businesses on <strong>WordPress</strong>, <strong>Shopify</strong> and{' '}
              <strong>Bubble.io</strong>.
            </p>
            <p>
              Recent focus has expanded into <strong>AI chatbot integration</strong>,{' '}
              <strong>n8n workflow automation</strong>, and sales-funnel optimization —
              on top of hands-on <strong>Meta &amp; Google Ads</strong> and SEO work that
              connects the engineering to actual business results.
            </p>
            <p>
              I own projects independently end-to-end, and I'm used to working remotely
              with cross-functional teams across time zones.
            </p>
          </div>
          <div className="meta-card">
            <div className="meta-row"><span className="k">Role</span><span className="v">Software Engineer</span></div>
            <div className="meta-row"><span className="k">Focus</span><span className="v">Full-Stack · CMS</span></div>
            <div className="meta-row"><span className="k">Location</span><span className="v">Remote-first</span></div>
            <div className="meta-row"><span className="k">Education</span><span className="v">BS CS, NUML</span></div>
            
           
          </div>
        </div>
      </Section>

      <Section id="stack" eyebrow="// 02 — stack" title="Technical stack">
        <div className="rack">
          {STACK.map((layer, i) => (
            <div className="rack-layer" key={layer.label}>
              <div className="rack-head">
                <span className="rack-label">{layer.label}</span>
                <span className="rack-index">layer {String(i + 1).padStart(2, '0')}/{String(STACK.length).padStart(2, '0')}</span>
              </div>
              <div className="rack-tags">
                {layer.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="// 03 — experience" title="Where I've worked">
        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <div className="timeline-item" key={job.role + job.org}>
              <div className="timeline-dates">{job.dates}</div>
              <div className="timeline-role">{job.role}</div>
              <div className="timeline-org">{job.org}</div>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="// 04 — projects" title="Live work">
        <div className="project-grid">
          {PROJECTS.map((p) => (
            <a className="project-card" href={p.url} target="_blank" rel="noreferrer" key={p.name}>
              <div className="project-top">
                <span className="project-name">{p.name}</span>
                <span className="project-arrow">↗</span>
              </div>
              <p className="project-desc">{p.desc}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="// 05 — contact" title="" className="contact-section">
        <div className="contact-inner">
          <p className="contact-big">
            Have a project in mind?<br />
            <span className="accent">Let's build it.</span>
          </p>
          <div className="contact-links">
            <a className="btn btn-primary" href="mailto:abubakeranwar859@gmail.com">Email me</a>
            <a className="btn btn-ghost" href="https://www.linkedin.com/in/abubakeranwar/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-ghost" href="https://github.com/Abubaker445" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn btn-ghost" href="tel:+923187115752">+92 318 711 5752</a>
          </div>
        </div>
      </Section>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {NAME}
        </div>
      </footer>
    </>
  )
}
