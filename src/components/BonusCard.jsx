import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { Lotus, Monogram, Reveal, Sparkle, ease } from './ui.jsx'
import { useLang } from '../i18n.jsx'

function burst(el) {
  const r = el.getBoundingClientRect()
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('span')
    p.className = 'confetti'
    p.style.left = `${r.left + r.width / 2}px`
    p.style.top = `${r.top + r.height / 2}px`
    p.style.background = ['#e9c792', '#b98a4e', '#f2b9b0', '#fff3ea'][i % 4]
    document.body.appendChild(p)
    const a = (Math.PI * 2 * i) / 26
    const d = gsap.utils.random(60, 160)
    gsap.to(p, {
      x: Math.cos(a) * d, y: Math.sin(a) * d - 40, rotate: gsap.utils.random(-360, 360), opacity: 0,
      duration: gsap.utils.random(0.9, 1.5), ease: 'power3.out', onComplete: () => p.remove(),
    })
  }
}

function Slot({ filled, onClick, i }) {
  return (
    <button className={`slot ${filled ? 'filled' : ''}`} onClick={onClick} aria-label={`Stamp ${i + 1}`}>
      <Lotus size={26} />
      <AnimatePresence>
        {filled && (
          <motion.span
            className="stamp"
            initial={{ scale: 2.4, opacity: 0, rotate: -40 }}
            animate={{ scale: 1, opacity: 1, rotate: -12 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 16 }}
          >
            <Monogram size={30} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export default function BonusCard() {
  const { t } = useLang()
  const [count, setCount] = useState(0)
  const [msg, setMsg] = useState(null)
  const r25 = useRef(null)
  const r50 = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 150, damping: 18 })
  const glare = useTransform(mx, (v) => `${v * 100}%`)

  const countRef = useRef(0)
  const stamp = () => {
    if (countRef.current >= 8) return
    const n = ++countRef.current
    setCount(n)
    if (n === 4) { setTimeout(() => burst(r25.current), 250); setMsg('reward25') }
    else if (n === 8) { setTimeout(() => burst(r50.current), 250); setMsg('reward50') }
    else setMsg(null)
  }

  const row = (start, ref, label, unlocked) => (
    <div className="bc-row">
      {[0, 1, 2, 3].map((k) => <Slot key={k} i={start + k} filled={count > start + k} onClick={stamp} />)}
      <motion.div ref={ref} className={`slot reward ${unlocked ? 'on' : ''}`}
        animate={unlocked ? { scale: [1, 1.18, 1], rotate: [0, -6, 0] } : {}} transition={{ duration: 0.7 }}>
        <svg viewBox="0 0 24 12" width="18" height="9" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 6C8 0 3 2 6 6s6 0 6 0 3 4 6 0-2-6-6 0z" /></svg>
        <strong>{label}</strong>
      </motion.div>
    </div>
  )

  return (
    <section id="bonus" className="section bonus">
      <div className="container bonus-grid">
        <div className="bonus-copy">
          <Reveal as="p" className="eyebrow"><Sparkle size={10} /> {t.bonus.eyebrow}</Reveal>
          <Reveal as="h2" className="h2" delay={0.06}>{t.bonus.title}<span className="script"> {t.bonus.titleScript}</span></Reveal>
          <Reveal as="p" className="body" delay={0.12}>{t.bonus.text}</Reveal>
          <Reveal delay={0.18} className="bonus-steps">
            <div><strong>4×</strong><span>→ −25%</span></div>
            <div><strong>8×</strong><span>→ −50%</span></div>
          </Reveal>
          <Reveal as="p" className="note" delay={0.24}>{t.bonus.note}</Reveal>
        </div>

        <Reveal className="bc-stage" y={80}>
          <motion.div
            className="bc marble"
            style={{ rotateX: rx, rotateY: ry, '--glare': glare }}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height) }}
            onMouseLeave={() => { mx.set(0.5); my.set(0.5) }}
          >
            <span className="bc-glare" />
            <img className="bc-lily" src="/img/lily.jpg" alt="" />
            <div className="bc-head">
              <Monogram size={46} />
              <span className="bc-name">BEAUTYLICIOUS</span>
              <span className="bc-city"><i />HAMBURG<i /></span>
              <span className="bc-title">♡ {t.bonus.cardTitle} ♡</span>
            </div>
            <div className="bc-rows">
              {row(0, r25, '-25%', count >= 4)}
              {row(4, r50, '-50%', count >= 8)}
            </div>
          </motion.div>
          <div className="bc-ctrl">
            <span className="bc-hint">{t.bonus.hint} · {count}/8</span>
            <button className="btn btn-ghost sm" onClick={() => { countRef.current = 0; setCount(0); setMsg(null) }}>{t.bonus.reset}</button>
          </div>
          <AnimatePresence mode="wait">
            {msg && (
              <motion.p key={msg} className="bc-msg" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ ease }}>
                <Sparkle size={12} /> {t.bonus[msg]}
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
