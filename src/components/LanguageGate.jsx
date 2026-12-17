import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { Monogram, Sparkle, ease } from './ui.jsx'
import { useLang } from '../i18n.jsx'

export default function LanguageGate({ onDone }) {
  const { lang, setLang } = useLang()
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const path = root.current.querySelector('.profile')
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.gate .mono-b, .gate .mono-l', { opacity: 0, y: 20, duration: 1, stagger: 0.15 })
        .to(path, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, '-=0.6')
        .from('.gate-word', { yPercent: 110, duration: 1, stagger: 0.04 }, '-=1.1')
        .from('.gate-line', { scaleX: 0, duration: 1 }, '-=0.7')
        .from('.gate-q, .gate-btn', { opacity: 0, y: 24, duration: 0.8, stagger: 0.1 }, '-=0.6')
      gsap.to('.gate-spark', {
        y: () => gsap.utils.random(-30, 30), x: () => gsap.utils.random(-20, 20),
        opacity: () => gsap.utils.random(0.3, 1), scale: () => gsap.utils.random(0.5, 1.3),
        duration: () => gsap.utils.random(2, 4), repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.1,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const choose = (l) => { setLang(l); onDone() }

  return (
    <motion.div
      ref={root}
      className="gate marble"
      role="dialog" aria-modal="true" aria-label="Choose language"
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="gate-spark" style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}>
          <Sparkle size={6 + (i % 4) * 4} />
        </span>
      ))}
      <motion.div className="gate-inner" exit={{ y: -60, opacity: 0, transition: { duration: 0.6, ease } }}>
        <Monogram size={120} draw />
        <h1 className="gate-brand">
          {'BEAUTYLICIOUS'.split('').map((c, i) => <span className="mask" key={i}><span className="gate-word">{c}</span></span>)}
        </h1>
        <div className="gate-city"><i className="gate-line" /> HAMBURG <i className="gate-line" /></div>
        <p className="gate-q"><span className="script">Welcome · Willkommen</span></p>
        <p className="gate-q small">Please choose your language · Bitte wähle deine Sprache</p>
        <div className="gate-btns">
          {[['en', 'English', 'EN'], ['de', 'Deutsch', 'DE']].map(([code, label, short]) => (
            <motion.button
              key={code}
              className={`gate-btn ${lang === code ? 'pre' : ''}`}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => choose(code)}
            >
              <span className="gate-code">{short}</span>
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
