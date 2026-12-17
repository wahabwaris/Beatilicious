import { useLayoutEffect, useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Icon, Sparkle, ease } from './ui.jsx'
import { useLang, SITE } from '../i18n.jsx'

gsap.registerPlugin(ScrollTrigger)

const word = {
  hidden: { y: '115%', rotate: 4 },
  show: (i) => ({ y: '0%', rotate: 0, transition: { duration: 1.1, ease, delay: 0.15 + i * 0.08 } }),
  exit: { y: '-110%', transition: { duration: 0.4, ease } },
}

export default function Hero({ ready, go }) {
  const { t, lang } = useLang()
  const root = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-7, 7])
  const rotX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const lilyX = useTransform(sx, [-0.5, 0.5], [-24, 24])
  const lilyY = useTransform(sy, [-0.5, 0.5], [-18, 18])

  const onMove = (e) => {
    const r = root.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  useLayoutEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const ribbons = gsap.utils.toArray('.hero-ribbon path')
      ribbons.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }) })
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to(ribbons, { strokeDashoffset: 0, duration: 2.4, stagger: 0.25, ease: 'power2.inOut' })
        .from('.hero-arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .from('.hero-arch img', { scale: 1.35, duration: 2.2, ease: 'expo.out' }, 0.5)
        .from('.hero-frame', { opacity: 0, scale: 0.9, duration: 1.2 }, 0.9)
        .from('.hero-badge, .hero-ringwrap, .hero-lily-wrap', { opacity: 0, scale: 0.6, duration: 1, stagger: 0.12, ease: 'back.out(1.6)' }, 1.1)
        .from('.hero .eyebrow, .hero-sub, .hero-ctas, .hero-scroll', { opacity: 0, y: 30, duration: 1, stagger: 0.1 }, 0.7)

      gsap.to('.hero-ring', { rotate: 360, duration: 22, repeat: -1, ease: 'none' })
      gsap.utils.toArray('.hero-spark').forEach((s) => {
        gsap.to(s, {
          y: gsap.utils.random(-40, 40), x: gsap.utils.random(-25, 25), rotate: gsap.utils.random(-90, 90),
          opacity: gsap.utils.random(0.25, 1), duration: gsap.utils.random(2.5, 5), repeat: -1, yoyo: true, ease: 'sine.inOut',
        })
      })
      // Scroll parallax
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 }
      gsap.to('.hero-visual', { yPercent: 18, scrollTrigger: st })
      gsap.to('.hero-copy', { yPercent: -12, opacity: 0.2, scrollTrigger: st })
      gsap.to('.hero-ribbon', { yPercent: 30, scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [ready])

  const words = [...t.hero.title.join(' ').split(' ')]

  return (
    <section id="home" className="hero" ref={root} onMouseMove={onMove}>
      <svg className="hero-ribbon" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-40 140 C 300 40, 520 260, 820 120 S 1300 -20, 1500 120" stroke="url(#goldH)" strokeWidth="3" fill="none" />
        <path d="M-40 160 C 300 70, 520 280, 820 145 S 1300 10, 1500 150" stroke="url(#goldH)" strokeWidth="1" fill="none" opacity=".6" />
        <path d="M-60 860 C 320 700, 700 900, 1000 760 S 1380 640, 1520 720" stroke="url(#goldH)" strokeWidth="3" fill="none" />
      </svg>
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="hero-spark" style={{ left: `${(i * 61 + 7) % 96}%`, top: `${(i * 29 + 11) % 90}%` }}>
          <Sparkle size={5 + (i % 5) * 3} />
        </span>
      ))}

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkle size={10} /> {t.hero.eyebrow}</p>
          <h1 className="hero-title" aria-label={`${t.hero.title.join(' ')} ${t.hero.script}`}>
            <AnimatePresence mode="wait">
              {ready && (
                <motion.span key={lang} className="hero-title-inner" initial="hidden" animate="show" exit="exit">
                  {words.map((w, i) => (
                    <span className="mask" key={i}><motion.span className="hw" custom={i} variants={word}>{w}</motion.span></span>
                  ))}
                  <span className="mask script-line">
                    <motion.span className="script hw" custom={words.length + 1} variants={word}>{t.hero.script}</motion.span>
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-ctas">
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn btn-gold" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" size={20} /> {t.hero.cta1}
            </motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn btn-ghost" href="#services" onClick={(e) => { e.preventDefault(); go('#services') }}>
              {t.hero.cta2} <Icon name="arrow" size={18} />
            </motion.a>
          </div>
        </div>

        <div className="hero-visual">
          <motion.div className="hero-tilt" style={{ rotateX: rotX, rotateY: rotY }}>
            <div className="hero-frame" />
            <div className="hero-arch">
              <img src="/img/muse.jpg" alt="Beautylicious illustration" />
            </div>
            <div className="hero-lily-wrap"><motion.img className="hero-lily" src="/img/lily.jpg" alt="" style={{ x: lilyX, y: lilyY }} /></div>
            <div className="hero-badge glass">
              <span className="script">{SITE.owner}</span>
              <small>{t.hero.badgeRole}</small>
            </div>
            <div className="hero-ringwrap">
              <svg className="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
                <path id="ringPath" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" fill="none" />
                <text><textPath href="#ringPath" startOffset="0" textLength="486" lengthAdjust="spacing">{t.hero.ring}</textPath></text>
              </svg>
              <Sparkle size={26} className="ring-center" />
            </div>
          </motion.div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" onClick={(e) => { e.preventDefault(); go('#about') }}>
        <span>{t.hero.scroll}</span><i />
      </a>
    </section>
  )
}
