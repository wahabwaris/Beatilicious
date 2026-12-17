import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Icon, Lotus, Reveal, Sparkle, ease } from './ui.jsx'
import { useLang, SITE } from '../i18n.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Marquee() {
  const { t } = useLang()
  const row = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tween = gsap.to('.mq-track', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
      ScrollTrigger.create({
        trigger: row.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity() / 300
          gsap.to(tween, { timeScale: self.direction * Math.max(1, Math.min(Math.abs(v), 5)), duration: 0.3, overwrite: true })
          gsap.to(tween, { timeScale: self.direction, duration: 1.2, delay: 0.3 })
        },
      })
    }, row)
    return () => ctx.revert()
  }, [])
  const items = [...t.marquee, ...t.marquee]
  return (
    <div className="marquee" ref={row} aria-hidden="true">
      <div className="mq-track">
        {[0, 1].map((k) => (
          <div className="mq-group" key={k}>
            {items.map((m, i) => (
              <span key={i} className={i % 2 ? 'mq-item script' : 'mq-item'}>{m}<Sparkle size={16} /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const { t } = useLang()
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-img-inner', { clipPath: 'inset(0 0 100% 0)' }, {
        clipPath: 'inset(0 0 0% 0)', ease: 'expo.inOut', duration: 1.6,
        scrollTrigger: { trigger: '.about-media', start: 'top 75%' },
      })
      gsap.fromTo('.about-img-inner img', { scale: 1.3, yPercent: -8 }, {
        scale: 1.05, yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.about-media', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.about-float', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } })
      gsap.from('.about-sig path', {
        strokeDashoffset: 400, duration: 2, ease: 'power2.inOut',
        scrollTrigger: { trigger: '.about-sig', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section about" ref={root}>
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-img-inner"><img src="/img/business-card.jpg" alt="Beautylicious Hamburg business card" /></div>
          <div className="about-float glass">
            <Lotus size={34} />
            <div>
              <strong className="script">{SITE.owner}</strong>
              <span>{t.hero.badgeRole}</span>
            </div>
          </div>
          <div className="about-ring" aria-hidden="true" />
        </div>

        <div className="about-copy">
          <Reveal as="p" className="eyebrow"><Sparkle size={10} /> {t.about.eyebrow}</Reveal>
          <Reveal as="h2" className="h2" delay={0.06}>
            {t.about.title}<br /><span className="script">{t.about.titleScript}</span>
          </Reveal>
          <Reveal as="p" className="body" delay={0.12}>{t.about.p1}</Reveal>
          <Reveal as="p" className="body" delay={0.18}>{t.about.p2}</Reveal>
          <ul className="creds">
            {t.about.creds.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.7, ease }}
              >
                <span className="cred-check"><Icon name="check" size={14} /></span>{c}
              </motion.li>
            ))}
          </ul>
          <svg className="about-sig" viewBox="0 0 220 60" aria-hidden="true">
            <path d="M10 40 C 40 10, 60 10, 50 40 S 90 50, 110 30 S 150 20, 160 40 S 200 45, 212 22" fill="none" stroke="url(#gold)" strokeWidth="1.6" strokeDasharray="400" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="container values">
        {t.about.values.map((v, i) => (
          <Reveal key={i} delay={i * 0.1} className="value-card">
            <span className="value-icon"><Icon name={['shield', 'aqua', 'heart'][i]} size={26} /></span>
            <h3>{v.t}</h3>
            <p>{v.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
