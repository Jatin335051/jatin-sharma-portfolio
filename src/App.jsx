import { useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav'
import InView from './components/InView'
import PreviewVideo from './components/PreviewVideo'
import ProjectModal from './components/ProjectModal'
import {
  certifications,
  experience,
  profile,
  projects,
  skillGroups,
  strengths,
} from './data/portfolioData'

const pad2 = (n) => String(n).padStart(2, '0')

function Hero() {
  const [ready, setReady] = useState(false)

  // staggered reveal starts once the first frame has painted
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="home" className={`hero ${ready ? 'is-ready' : ''}`}>
      <div className="hero__left">
        <h1 className="display hero__title">
          <span className="sr-only">Jatin Sharma — </span>
          <span className="line"><span style={{ '--i': 0 }}>Software</span></span>
          <span className="line"><span style={{ '--i': 1 }}>Developer</span></span>
        </h1>

        <ul className="tags up" style={{ '--i': 4 }} aria-label="Main technologies">
          {['Java', 'Spring Boot', 'React'].map((t) => (
            <li key={t} className="tag mono">{t}</li>
          ))}
        </ul>

        <div className="recent up" style={{ '--i': 5 }}>
          <p className="mono recent__label">Recent work <span aria-hidden="true">↘</span></p>
          <ul className="recent__grid">
            {projects.filter((p) => p.image).slice(0, 4).map((p) => (
              <li key={p.name}>
                <a href="#work" aria-label={`${p.name} — see selected work`}>
                  <img src={p.image} alt="" loading="lazy" />
                  <span className="mono">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="hero__note mono up" style={{ '--i': 7 }}>
          <span className="arrow" aria-hidden="true">↗</span>
          <span>
            Based in Jaipur, India<br />
            Passionate about software engineering<br />
            and building practical digital solutions
          </span>
        </p>
      </div>

      <div className="hero__right">
        <div className="hero__top up" style={{ '--i': 5 }}>
          <span className="pill mono"><i aria-hidden="true" /> Available for work</span>
          <p className="mono">
            01 /<br />
            Designed and developed<br />
            in India
          </p>
        </div>

        <div className="hero__bottom">
          <p className="mono up" style={{ '--i': 6 }}>
            Building reliable software<br />
            for real-world problems.<br />
            <br />
            Currently at RapiPay Fintech<br />
            Based in Jaipur, India.
          </p>
          <p className="display hero__name" aria-hidden="true">
            <span className="line"><span style={{ '--i': 2 }}>Jatin</span></span>
            <span className="line"><span style={{ '--i': 3 }}>Sharma</span></span>
          </p>
          <div className="hero__cta up" style={{ '--i': 8 }}>
            <span className="mono">2026 Portfolio</span>
            <a href="#work" className="btn">Selected work <span className="arr down" aria-hidden="true">↘</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Work({ onOpen }) {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <InView className="section__head">
        <h2 id="work-title" className="display section__title">
          <span className="line"><span style={{ '--i': 0 }}>Selected</span></span>
          <span className="line"><span style={{ '--i': 1 }}>Work ({pad2(projects.length)})</span></span>
        </h2>
        <p className="mono muted up" style={{ '--i': 3 }}>Client websites &amp; software projects</p>
      </InView>

      {projects.map((p, i) => (
        <InView key={p.name} as="article" className={`project ${i % 2 ? 'is-flip' : ''}`}>
          <div className="project__shot up">
            <button type="button" className="shot" onClick={() => onOpen(i)} aria-label={`Open ${p.name}`}>
              {p.video ? (
                <PreviewVideo src={p.video} poster={p.image} label={`${p.name} website recording`} />
              ) : (
                <div className="ph mono">
                  <span>Screenshot placeholder</span>
                  <span className="ph__no display">{pad2(i + 1)}</span>
                </div>
              )}
            </button>
          </div>
          <div className="project__text up" style={{ '--i': 2 }}>
            <p className="mono project__no">{pad2(i + 1)} — {p.type}</p>
            <h3 className="project__name">{p.name}</h3>
            <p className="project__desc">{p.description}</p>
            {p.stack.length > 0 && (
              <ul className="chips">
                {p.stack.map((t) => <li key={t} className="chip mono">{t}</li>)}
              </ul>
            )}
            <div className="links">
              <button type="button" className="xl" onClick={() => onOpen(i)}>View project <span className="arr" aria-hidden="true">↗</span></button>
              {p.repo && <a className="xl" href={p.repo} target="_blank" rel="noreferrer">GitHub <span className="arr" aria-hidden="true">↗</span></a>}
              {p.live && <a className="xl" href={p.live} target="_blank" rel="noreferrer">Live demo <span className="arr" aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </InView>
      ))}
    </section>
  )
}

const services = [
  ['Backend & APIs', 'REST APIs in Java and Spring Boot, with JWT authentication, role-based access and PostgreSQL behind them.', ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway']],
  ['Web interfaces', 'Dashboards and day-to-day screens in React and TypeScript for creating, prioritising and tracking work.', ['React', 'TypeScript', 'Vite', 'Tailwind CSS']],
  ['Business websites', 'Recent websites for service businesses, with quote flows, online booking, project galleries and suburb pages.', ['Quote flows', 'Booking', 'Galleries']],
]

// the six areas of the RapiPay work, in the same order as experience[0].bullets
const areas = ['The product', 'REST APIs', 'Frontend', 'Security', 'Data', 'Analytics & testing']

function About() {
  const numbers = [
    [pad2(projects.length), 'Live websites in my recent work'],
    [pad2(certifications.length), 'Microsoft certifications'],
    [pad2(experience[0].bullets.length), 'Areas of work on the RapiPay system'],
  ]
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <InView className="about">
        <h2 id="about-title" className="display about__title">
          <span className="line"><span style={{ '--i': 0 }}>A little</span></span>
          <span className="line"><span style={{ '--i': 1 }}>about me.</span></span>
        </h2>
        <div className="about__body up" style={{ '--i': 3 }}>
          <p className="about__lead">
            I am Jatin Sharma, a software developer based in Jaipur, India. I work with Java, Spring Boot and React to build full-stack web applications, secure APIs and internal business tools.
          </p>
          <p className="about__more">
            At RapiPay Fintech I designed and developed a Jira-like time and task management system, from the database to the dashboards. My recent work also includes websites for businesses in pest control, energy upgrades, home building, cleaning, painting and more.
          </p>
          <a className="xl" href="#contact">Work with me <span className="arr" aria-hidden="true">↗</span></a>
        </div>
      </InView>

      <InView as="dl" className="numbers">
        {numbers.map(([n, label], i) => (
          <div key={label} className="number up" style={{ '--i': i }}>
            <dt className="mono">{label}</dt>
            <dd className="display">{n}</dd>
          </div>
        ))}
      </InView>

      <InView className="services">
        <p className="mono muted services__label">What I do</p>
        {services.map(([title, text, tags], i) => (
          <div key={title} className="service up" style={{ '--i': i }}>
            <span className="mono">{pad2(i + 1)}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul className="chips">
              {tags.map((t) => <li key={t} className="chip mono">{t}</li>)}
            </ul>
          </div>
        ))}
      </InView>

      <InView className="strengths up">
        <p className="mono muted">Strengths</p>
        <ul>
          {strengths.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </InView>
    </section>
  )
}

function Experience() {
  const job = experience[0]
  return (
    <section id="experience" className="xp" aria-labelledby="exp-title">
      <InView className="section__head">
        <h2 id="exp-title" className="display section__title">
          <span className="line"><span style={{ '--i': 0 }}>Experience</span></span>
        </h2>
        <p className="pill mono up"><i aria-hidden="true" /> Currently working</p>
      </InView>

      <InView className="job up">
        <p className="mono job__date">{job.period}</p>
        <h3 className="display job__org">{job.company}</h3>
        <p className="job__role">{job.role}</p>
        <ul className="chips">
          {['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'JWT', 'Flyway', 'Postman'].map((t) => (
            <li key={t} className="chip mono">{t}</li>
          ))}
        </ul>
      </InView>

      <InView as="ol" className="areas">
        {job.bullets.map((b, i) => (
          <li key={b} className="area up" style={{ '--i': i % 3 }}>
            <span className="display area__no" aria-hidden="true">{pad2(i + 1)}</span>
            <h4>{areas[i]}</h4>
            <p>{b}</p>
          </li>
        ))}
      </InView>

      <InView className="certs">
        <p className="mono certs__label">Microsoft certifications</p>
        {certifications.map((c, i) => {
          const [, name, code] = c.match(/^Microsoft Certified: (.*) \(([A-Z]+-\d+)\)$/)
          return (
            <div key={code} className="cert up" style={{ '--i': i }}>
              <span className="display">{code}</span>
              <p>{name}</p>
            </div>
          )
        })}
      </InView>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <InView className="section__head">
        <h2 id="skills-title" className="display section__title">
          <span className="line"><span style={{ '--i': 0 }}>Skills &amp;</span></span>
          <span className="line"><span style={{ '--i': 1 }}>Expertise</span></span>
        </h2>
      </InView>
      <InView className="skills">
        {skillGroups.map((g, i) => (
          <div key={g.title} className="skill up" style={{ '--i': i % 3 }}>
            <h3 className="mono">{g.title}</h3>
            <ul>
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </InView>
    </section>
  )
}

function Contact() {
  const links = [
    ['Email', `mailto:${profile.email}`],
    ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
    ['LeetCode', profile.leetcode],
    ['Download résumé', profile.resume],
  ]
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <InView className="contact">
        <h2 id="contact-title" className="display contact__title">
          <span className="line"><span style={{ '--i': 0 }}>Let&rsquo;s build</span></span>
          <span className="line"><span style={{ '--i': 1 }}>something</span></span>
          <span className="line"><span style={{ '--i': 2 }}>together.</span></span>
        </h2>
        <nav className="contact__links up" style={{ '--i': 4 }} aria-label="Contact links">
          {links.map(([label, href]) => {
            const external = href.startsWith('http')
            return (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(label === 'Download résumé' ? { download: '' } : {})}
              >
                {label} <span className="arr" aria-hidden="true">↗</span>
              </a>
            )
          })}
        </nav>
        <p className="contact__meta mono up" style={{ '--i': 5 }}>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
          <span>Jaipur, India</span>
          <span>Open to entry-level Software Development, Backend, Full-Stack and QA Automation roles</span>
        </p>
      </InView>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work onOpen={setOpen} />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer mono">
        <span>Design &amp; code by Jatin</span>
        <span>© 2026</span>
      </footer>
      <ProjectModal project={open === null ? null : projects[open]} index={open ?? 0} onClose={close} />
    </>
  )
}
