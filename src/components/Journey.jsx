import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Icon, Lotus, Sparkle } from './ui.jsx'
import { useLang } from '../i18n.jsx'

gsap.registerPlugin(ScrollTrigger)
const stepIcons = ['heart', 'micro', 'aqua', 'shield']

export default function Journey() {
  const { t } = useLang()
  const root = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const dist = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: root.current, pin: true, scrub: 1, start: 'top top',
          end: () => `+=${dist()}`, invalidateOnRefresh: true,
        },
      })
      gsap.fromTo('.jr-progress i', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: true },
      })
      gsap.utils.toArray('.jr-step').forEach((el) => {
        gsap.from(el.querySelectorAll('.jr-num, h3, p, .jr-icon'), {
          y: 60, opacity: 0, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 85%', end: 'left 45%', scrub: 1 },
        })
        gsap.to(el.querySelector('.jr-num'), {
          xPercent: -30, ease: 'none',
          scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
    })
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray('.jr-step').forEach((el) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="journey" className="journey" ref={root}>
      <div className="jr-track" ref={track}>
        <div className="jr-intro">
          <p className="eyebrow"><Sparkle size={10} /> {t.journey.eyebrow}</p>
          <h2 className="h2">{t.journey.title}<span className="script">{t.journey.titleScript}</span></h2>
          <p className="lead">{t.journey.hint}</p>
          <span className="jr-arrow"><Icon name="arrow" size={28} /></span>
        </div>
        {t.journey.steps.map((s, i) => (
          <article className="jr-step" key={i}>
            <span className="jr-num">0{i + 1}</span>
            <span className="jr-icon"><Icon name={stepIcons[i]} size={34} /></span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
            <Lotus size={40} />
          </article>
        ))}
      </div>
      <div className="jr-progress"><i /></div>
    </section>
  )
}
