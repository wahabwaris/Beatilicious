import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Icon, Lotus, SectionHead, ease } from './ui.jsx'
import { useLang, SITE } from '../i18n.jsx'

function TiltCard({ item, index, onOpen, label }) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 })
  const gx = useTransform(x, (v) => `${v * 100}%`)
  const gy = useTransform(y, (v) => `${v * 100}%`)

  return (
    <motion.article
      className="svc-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay: (index % 3) * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, '--gx': gx, '--gy': gy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width); y.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => { x.set(0.5); y.set(0.5) }}
      onClick={() => onOpen(item)}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(item))}
      role="button"
      aria-label={`${item.name}: ${label}`}
    >
      <span className="svc-shine" />
      <span className="svc-num">0{index + 1}</span>
      <motion.span layoutId={`icon-${item.id}`} className="svc-icon"><Icon name={item.id} size={30} /></motion.span>
      <p className="svc-tag">{item.tag}</p>
      <motion.h3 layoutId={`title-${item.id}`}>{item.name}</motion.h3>
      <p className="svc-short">{item.short}</p>
      <span className="svc-more">{label} <Icon name="arrow" size={16} /></span>
    </motion.article>
  )
}

export default function Services({ lenis }) {
  const { t } = useLang()
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    lenis.current?.stop()
    const esc = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', esc)
    return () => { lenis.current?.start(); window.removeEventListener('keydown', esc) }
  }, [open, lenis])

  // keep modal content in current language
  const current = open && t.services.items.find((i) => i.id === open.id)

  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} script={t.services.titleScript} sub={t.services.sub} />
        <div className="svc-grid">
          {t.services.items.map((item, i) => (
            <TiltCard key={item.id} item={item} index={i} onOpen={setOpen} label={t.services.discover} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              className="modal marble"
              role="dialog" aria-modal="true" aria-label={current.name}
              initial={{ y: 80, opacity: 0, scale: 0.94 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <button className="modal-close" onClick={() => setOpen(null)} aria-label={t.services.close}><Icon name="close" size={20} /></button>
              <motion.span layoutId={`icon-${current.id}`} className="svc-icon big"><Icon name={current.id} size={40} /></motion.span>
              <p className="svc-tag">{current.tag}</p>
              <motion.h3 layoutId={`title-${current.id}`} className="modal-title">{current.name}</motion.h3>
              <p className="modal-text">{current.short}</p>
              <p className="modal-sub"><Lotus size={22} /> {t.services.benefits}</p>
              <ul className="modal-list">
                {current.list.map((b, i) => (
                  <motion.li key={b} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07, ease }}>
                    <span className="cred-check"><Icon name="check" size={14} /></span>{b}
                  </motion.li>
                ))}
              </ul>
              <div className="modal-foot">
                <span className="modal-price">{t.services.price}</span>
                <a className="btn btn-gold" target="_blank" rel="noreferrer"
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.contact.waQuick(current.name))}`}>
                  <Icon name="whatsapp" size={20} /> {t.services.book}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
