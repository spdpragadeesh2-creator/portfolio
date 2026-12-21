import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, AudioLines, Award, Binary, BrainCircuit, ChartNoAxesCombined,
  CodeXml, Database, ExternalLink, Github, GraduationCap, HandHeart, Laptop,
  Layers, Lightbulb, Mail, MapPin, Network, Orbit, Terminal, Trees, Trophy
} from 'lucide-react'
import { SiPython, SiHtml5, SiCss, SiMysql, SiGit, SiGithub, SiAndroidstudio } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { portfolio as data } from './portfolio.js'
import ParticleField from './ParticleField.jsx'
import ProjectArt from './ProjectArt.jsx'
import monogram from './monogram.webp'
import { Header, ResumeButton, ResumeRequest, Dialog, CopyEmail, Socials, Footer, publicLink } from './Controls.jsx'

const skillIcons = {
  Python: SiPython, HTML: SiHtml5, CSS: SiCss, SQL: Database, MySQL: SiMysql,
  'Machine Learning': BrainCircuit, 'Random Forest': Trees, 'Deep Learning Fundamentals': Network,
  'CNN Concepts': Layers, 'Predictive Analytics': ChartNoAxesCombined, 'Speech Processing': AudioLines,
  Git: SiGit, GitHub: SiGithub, 'VS Code': VscVscode, 'Android Studio': SiAndroidstudio, Antigravity: Orbit,
}
const awardIcons = { trophy: Trophy, code: CodeXml, terminal: Terminal, laptop: Laptop, lightbulb: Lightbulb, brain: BrainCircuit }

function Hero({ light, openResume }) {
  const reduced = useReducedMotion()
  return <section id="home" aria-label="Introduction" className="hero">
    <ParticleField light={light} />
    <div className="hero-main frame">
      <m.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}>
        <h1><span className="greeting">Hi, I'm</span> <span className="name">{data.name}.</span></h1>
        <p className="role">{data.role}</p>
        <p className="study"><GraduationCap size={22} strokeWidth={1.6} />{data.educationLine}</p>
        <p className="intro">{data.intro}</p>
        <div className="hero-actions flex items-center flex-wrap">
          <a className="button solid" href="#projects">View My Projects <ArrowUpRight size={18} /></a>
          <ResumeButton open={openResume} />
          <a className="button subtle" href="#contact"><Mail size={18} />Contact Me</a>
        </div>
      </m.div>
      <div className="portrait" aria-hidden="true">
        <div className={'orb' + (data.photo ? ' photo' : '')}>
          <img src={data.photo || monogram} alt="" width="1254" height="1254" fetchPriority="high" />
        </div>
      </div>
    </div>
    <a href="#about" className="explore"><span className="scroll-line"><ArrowDown size={16} /></span>Scroll to explore</a>
  </section>
}

function Section({ title, id, children }) {
  const reduced = useReducedMotion()
  return <section id={id} className="section frame" aria-labelledby={id + '-title'}>
    <m.div initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}>
      <h2 className="section-title" id={id + '-title'}>{title}</h2>
      {children}
    </m.div>
  </section>
}

function About() {
  return <Section id="about" title="About Me">
    <div className="about-grid grid lg:grid-cols-2">
      <div className="bio">{data.about.map(p => <p key={p}>{p}</p>)}</div>
      <dl className="panel facts">
        {data.details.map(item => <div key={item.label}>
          <dt>{item.label}</dt><dd>{item.value}</dd>
        </div>)}
      </dl>
    </div>
  </Section>
}

function Skills() {
  return <Section id="skills" title="Technical Skills">
    <div className="grid skills-grid gap-4 md:gap-5">
      {data.skills.map(({ category, items }) => (
        <article className="panel skill-area" key={category}>
          <h3>{category}</h3>
          <ul className="flex flex-wrap">
            {items.map(skill => {
              const Icon = skillIcons[skill] || Binary
              return <li key={skill}><Icon size={19} aria-hidden="true" />{skill}</li>
            })}
          </ul>
        </article>
      ))}
    </div>
  </Section>
}

function Experience() {
  return <Section id="experience" title="Experience">
    <ol className="timeline">
      {data.experience.map(job => <li key={job.organization}>
        <div className="timeline-org">
          <h3>{job.organization}</h3>
          <span>{job.period}</span>
        </div>
        <div className="timeline-title">
          <h3>{job.title}</h3>
          <p>{job.description}</p>
        </div>
      </li>)}
    </ol>
  </Section>
}

function ProjectLinks({ project }) {
  const { github, demo } = project
  return <>
    {publicLink(github, 'github') && <a href={github} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>}
    {publicLink(demo) && <a href={demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Live Demo</a>}
  </>
}

function Tags({ items }) {
  return <ul className="tags flex flex-wrap gap-2">{items.map(t => <li key={t}>{t}</li>)}</ul>
}

function ProjectDetail({ project }) {
  return <>
    <div className="art"><ProjectArt id={project.id} /></div>
    <div className="dialog-body">
      <h2 id="dialog-title">{project.title}</h2>
      {project.details.map(p => <p key={p}>{p}</p>)}
      <Tags items={project.tags} />
      <div className="project-actions flex flex-wrap"><ProjectLinks project={project} /></div>
    </div>
  </>
}

function Projects({ select }) {
  return <Section id="projects" title="Projects">
    <div className="projects-grid grid">
      {data.projects.map(project => <article key={project.id} className="project panel flex flex-col">
        <div className="art"><ProjectArt id={project.id} /></div>
        <div className="project-body flex flex-col flex-1">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Tags items={project.tags} />
          <div className="project-actions flex flex-wrap">
            <button onClick={() => select(project)} aria-label={'View Details for ' + project.title} aria-haspopup="dialog">
              View Details <ArrowUpRight size={17} />
            </button>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>)}
    </div>
  </Section>
}

function Achievements() {
  const role = data.leadership
  return <Section id="achievements" title="Achievements & Certifications">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {data.achievements.map(item => {
        const Icon = awardIcons[item.icon] || Award
        return <article key={item.title} className="panel award">
          <div className="tile-icon"><Icon size={22} /></div>
          <div><h3>{item.title}</h3><p>{item.award}</p></div>
        </article>
      })}
    </div>
    <h2 className="lead-title">Leadership &amp; Extracurricular Activities</h2>
    <article className="leadership panel">
      <div className="tile-icon"><HandHeart size={23} /></div>
      <div><h3>{role.title}</h3><span>{role.organization}</span></div>
      <p>{role.description}</p>
    </article>
  </Section>
}

function Contact({ light }) {
  return <section id="contact" aria-labelledby="contact-title" className="contact">
    <ParticleField light={light} />
    <div className="relative frame flex flex-col items-center text-center">
      <h2 id="contact-title">Let's Connect</h2>
      <p className="place flex items-center gap-2"><MapPin size={17} />{data.location}</p>
      <div className="email-bar flex items-center gap-2">
        <a className="button solid" href={'mailto:' + data.email}><Mail size={18} />{data.email}</a>
        <CopyEmail />
      </div>
      <div className="flex gap-2 mt-3 empty:hidden"><Socials /></div>
    </div>
  </section>
}

export default function App() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const [modal, setModal] = useState(null)
  const openResume = () => setModal('resume')
  const toggle = () => {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = light ? '#060607' : '#f7f7f8'
    try { localStorage.setItem('ps-theme', theme) } catch { /* Private browsing can disable storage. */ }
    setLight(!light)
  }

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header {...{ light, toggle, openResume }} />
    <main id="main">
      <Hero {...{ light, openResume }} />
      <About />
      <Skills />
      <Experience />
      <Projects select={setModal} />
      <Achievements />
      <Contact light={light} />
    </main>
    <Footer />
    {modal && <Dialog close={() => setModal(null)}>
      {modal === 'resume' ? <ResumeRequest /> : <ProjectDetail project={modal} />}
    </Dialog>}
  </>
}
