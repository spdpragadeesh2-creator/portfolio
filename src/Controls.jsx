import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Check, Copy, Download, FileText, Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { m } from 'framer-motion'
import { portfolio as data } from './portfolio.js'

const sections = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Achievements', 'Contact']
const socialIcons = { github: Github, linkedin: Linkedin }

export function publicLink(url, service) {
  if (!url) return false
  try {
    const { hostname, protocol, pathname, username, password } = new URL(url)
    if (protocol !== 'https:' || !hostname.includes('.') || username || password) return false
    if (!service) return true
    return hostname.replace(/^www\./, '') === service + '.com' && pathname.length > 1
  } catch {
    return false
  }
}

export function Socials() {
  return Object.entries(data.socials).map(([service, link]) => {
    const Icon = socialIcons[service]
    return Icon && publicLink(link, service) ? (
      <a key={service} href={link} className="icon-button" target="_blank" rel="noopener noreferrer"
        aria-label={service === 'github' ? 'GitHub' : 'LinkedIn'}><Icon size={20} /></a>
    ) : null
  })
}

function Brand() {
  return <a href="#home" className="brand" aria-label={data.name + ' home'}>
    <svg width="54" height="30" viewBox="0 0 61 30" fill="currentColor" aria-hidden="true">
      <g transform="translate(9 1) skewX(-20)">
        <path fillRule="evenodd" d="M1 0H21C27 0 29 3 29 9.1S26.5 18.7 20.5 18.7H9.7V28H1ZM9.7 6.8V12H18.2C20.2 12 20.8 11.2 20.8 9.3S20.1 6.8 18.2 6.8Z"/>
        <path d="M53 0H37C31.7 0 29.7 4 29.7 9.4C29.7 14.3 32.6 16.7 37.2 16.7H43.3C46.1 16.7 46.1 21.1 43.3 21.1H24.5V28H44.8C50.3 28 53.8 24.6 53.8 18.7C53.8 12.7 50.4 10.1 45.7 10.1H39.6C36.8 10.1 36.8 6.4 39.6 6.4H53Z"/>
      </g>
    </svg>
  </a>
}

function NavLinks({ active, onSelect }) {
  return sections.map(name => {
    const id = name.toLowerCase()
    return <a key={id} href={'#' + id} onClick={onSelect}
      aria-current={active === id ? 'location' : undefined}>{name}</a>
  })
}

export function ResumeButton({ open, compact = false }) {
  const className = compact ? 'button solid compact' : 'button secondary'
  const content = <><Download size={compact ? 16 : 18} /> Download Resume</>
  // Serve only an explicitly configured public PDF under the local site root.
  if (typeof data.resume === 'string' && /^\/?[\w -]+(?:\/[\w -]+)*\.pdf$/i.test(data.resume)) {
    return <a className={className} href={'./' + data.resume.replace(/^\//, '')} download>{content}</a>
  }
  return <button className={className} onClick={open} aria-haspopup="dialog">{content}</button>
}

export function Header({ light, toggle, openResume }) {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('home')
  const panel = useRef(null)
  const menu = useRef(null)
  const close = () => setVisible(false)

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase()))
    let frame
    const update = () => {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const current = targets.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.31).at(-1)
      setActive(atBottom ? 'contact' : current?.id || 'home')
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const outside = event => {
      if (!panel.current?.contains(event.target)) close()
    }
    const dismiss = event => {
      if (event.key === 'Escape') {
        close()
        menu.current?.focus()
      }
    }
    const wide = matchMedia('(min-width: 1024px)')
    wide.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', dismiss)
    return () => {
      wide.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', dismiss)
    }
  }, [visible])

  return (
    <header className="header" ref={panel}>
      <div className="topbar glass">
        <div onClick={close}><Brand /></div>
        <nav className="desktop-nav hidden lg:flex" aria-label="Main">
          <NavLinks active={active} />
        </nav>
        <div className="flex items-center bar-actions">
          <button className="icon-button theme-button" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} onClick={toggle}>
            {light ? <Moon size={20} /> : <Sun size={21} />}
          </button>
          <div className="hidden sm:block"><ResumeButton open={openResume} compact /></div>
          <button ref={menu} className="icon-button menu-toggle lg:hidden!" aria-label={visible ? 'Close menu' : 'Open menu'}
            aria-expanded={visible} aria-controls="small-menu" onClick={() => setVisible(v => !v)}>
            {visible ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {visible && <m.nav initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .18 }}
        id="small-menu" className="glass small-menu lg:hidden" aria-label="Mobile">
        <NavLinks active={active} onSelect={close} />
        <div className="sm:hidden mt-3">
          <ResumeButton open={() => { close(); menu.current?.focus(); openResume() }} compact />
        </div>
      </m.nav>}
    </header>
  )
}

export function CopyEmail() {
  const [message, setMessage] = useState('')
  const timeout = useRef(0)
  useEffect(() => () => clearTimeout(timeout.current), [])
  const copy = async () => {
    let success = false
    try {
      await navigator.clipboard.writeText(data.email)
      success = true
    } catch {
      const input = document.createElement('textarea')
      input.value = data.email
      input.style.cssText = 'position:fixed;left:-9999px;top:0'
      const focus = document.activeElement
      ;(document.querySelector('dialog[open]') ?? document.body).append(input)
      input.select()
      try { success = document.execCommand('copy') } catch { /* Manual copy stays available. */ }
      input.remove()
      focus?.focus({ preventScroll: true })
    }
    setMessage(success ? 'Copied!' : 'Select the address to copy it.')
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setMessage(''), 2400)
  }
  return <div className="relative">
    <button className="icon-button copy" onClick={copy} aria-label="Copy email" title="Copy email">
      {message === 'Copied!' ? <Check size={18} /> : <Copy size={18} />}
    </button>
    <span role="status" className={'copy-status' + (message ? ' shown' : '')}>{message}</span>
  </div>
}

export function Dialog({ close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const previous = document.activeElement
    el.showModal()
    document.body.classList.add('locked')
    return () => {
      el.close()
      document.body.classList.remove('locked')
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={ref} className="detail" aria-labelledby="dialog-title"
    onCancel={e => { e.preventDefault(); close() }}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="relative">
      <button className="icon-button dismiss" onClick={close} aria-label="Close dialog"><X size={20} /></button>
      {children}
    </div>
  </dialog>
}

export function ResumeRequest() {
  const subject = encodeURIComponent('Resume request for ' + data.name)
  return <div className="dialog-body request">
    <div className="tile-icon"><FileText /></div>
    <h2 id="dialog-title">Request my resume</h2>
    <p>There’s no public PDF here yet. Email me to request a copy of my resume.</p>
    <div className="flex items-center gap-2 flex-wrap"><span className="select-all">{data.email}</span><CopyEmail /></div>
    <a className="button solid" href={'mailto:' + data.email + '?subject=' + subject}><Mail size={17} /> Request by email</a>
  </div>
}

export function Footer() {
  return <footer className="frame">
    <div className="footer-top flex items-center justify-between gap-6">
      <Brand />
      <nav className="flex items-center flex-wrap" aria-label="Footer"><NavLinks /></nav>
      <a className="icon-button to-top" href="#home" aria-label="Back to top" title="Back to top"><ArrowUp size={20} /></a>
    </div>
    <div className="footer-meta flex justify-between items-center gap-5">
      <small>© {new Date().getFullYear()} {data.name}. All rights reserved.</small>
      <div className="flex items-center"><Socials /><a href={'mailto:' + data.email} className="icon-button" aria-label="Email"><Mail size={19} /></a></div>
    </div>
  </footer>
}
