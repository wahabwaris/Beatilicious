import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { GoldDefs, Icon } from './components/ui.jsx'
import LanguageGate from './components/LanguageGate.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About, { Marquee } from './components/About.jsx'
import Services from './components/Services.jsx'
import Journey from './components/Journey.jsx'
import BonusCard from './components/BonusCard.jsx'
import Contact, { Footer } from './components/Contact.jsx'
import { useLang, SITE } from './i18n.jsx'

gsap.registerPlugin(ScrollTrigger)

function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { document.body.classList.add('cursor-on'); xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY) }
    const over = (e) => ring.current.classList.toggle('hover', !!e.target.closest('a, button, [role="button"], input, select, textarea'))
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over); document.body.classList.remove('has-cursor') }
  }, [])
  return <><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring} /></>
}

export default function App() {
  const { lang, t } = useLang()
  const [gate, setGate] = useState(true)
  const lenis = useRef(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const l = new Lenis({ duration: reduce ? 0 : 1.15, smoothWheel: !reduce })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const raf = (time) => l.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    const onScroll = () => setShowTop(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { gsap.ticker.remove(raf); l.destroy(); window.removeEventListener('scroll', onScroll) }
  }, [])

  useEffect(() => {
    if (gate) { lenis.current?.stop(); document.documentElement.classList.add('locked') }
    else { lenis.current?.start(); document.documentElement.classList.remove('locked') }
  }, [gate])

  // text length changes with language: recompute pinned/scrubbed positions
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 450)
    return () => clearTimeout(id)
  }, [lang])

  const go = useCallback((hash) => {
    const el = document.querySelector(hash)
    if (el) lenis.current ? lenis.current.scrollTo(el, { offset: hash === '#home' ? 0 : -70, duration: 1.6 }) : el.scrollIntoView()
  }, [])

  return (
    <>
      <GoldDefs />
      <Cursor />
      <AnimatePresence>{gate && <LanguageGate key="gate" onDone={() => setGate(false)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Navbar go={go} />
      <main>
        <Hero ready={!gate} go={go} />
        <Marquee />
        <About />
        <Services lenis={lenis} />
        <Journey />
        <BonusCard />
        <Contact />
      </main>
      <Footer go={go} />

      <motion.a
        className="fab-wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        initial={{ scale: 0 }} animate={{ scale: gate ? 0 : 1 }} transition={{ delay: 1.6, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
      >
        <Icon name="whatsapp" size={26} />
      </motion.a>
      <AnimatePresence>
        {showTop && (
          <motion.button className="fab-top" onClick={() => go('#home')} aria-label={t.footer.top}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <Icon name="arrow" size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
