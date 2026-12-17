import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Logo, Icon, ease } from './ui.jsx'
import { useLang, SITE } from '../i18n.jsx'

const links = ['home', 'about', 'services', 'journey', 'bonus', 'contact']

export function LangSwitch({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language">
      {['en', 'de'].map((l) => (
        <button key={l} onClick={() => setLang(l)} className={lang === l ? 'on' : ''} aria-pressed={lang === l}>
          {lang === l && <motion.span layoutId={`lang-pill-${className}`} className="lang-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
          <span className="lang-txt">{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

export default function Navbar({ go }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 500 && !open)
  })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach((id) => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const nav = (e, id) => { e.preventDefault(); setOpen(false); go(`#${id}`) }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="nav-inner">
          <Logo compact onClick={(e) => nav(e, 'home')} />
          <nav className="nav-links" aria-label="Main">
            {links.slice(1).map((id) => (
              <a key={id} href={`#${id}`} onClick={(e) => nav(e, id)} className={active === id ? 'active' : ''}>
                {t.nav[id]}
                {active === id && <motion.span layoutId="nav-dot" className="nav-dot" />}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <LangSwitch className="desk" />
            <a className="btn btn-gold sm desk" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">{t.nav.book}</a>
            <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <span /><span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu marble"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav>
              {links.map((id, i) => (
                <motion.a
                  key={id} href={`#${id}`} onClick={(e) => nav(e, id)}
                  initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease }}
                >
                  <span className="mm-num">0{i + 1}</span>{t.nav[id]}
                </motion.a>
              ))}
            </nav>
            <motion.div className="mm-foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }}>
              <LangSwitch className="mob" />
              <a className="btn btn-gold" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={20} /> {t.nav.book}
              </a>
              <a className="mm-phone" href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
