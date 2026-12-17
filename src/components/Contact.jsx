import { useState } from 'react'
import { motion } from 'framer-motion'
import { Icon, Logo, Reveal, SectionHead, Sparkle, ease } from './ui.jsx'
import { useLang, SITE } from '../i18n.jsx'

export default function Contact() {
  const { t } = useLang()
  const f = t.contact.form
  const [form, setForm] = useState({ name: '', treatment: '', date: '', msg: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = t.contact.waMsg(form.name.trim(), form.treatment, form.date, form.msg.trim())
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const cards = [
    { icon: 'phone', label: t.contact.phone, value: SITE.phoneDisplay, href: `tel:${SITE.phoneIntl}` },
    { icon: 'whatsapp', label: t.contact.whatsapp, value: SITE.phoneDisplay, href: `https://wa.me/${SITE.whatsapp}` },
    { icon: 'insta', label: t.contact.instagram, value: `@${SITE.instagram}`, href: `https://instagram.com/${SITE.instagram}` },
    { icon: 'pin', label: t.contact.address, value: `${SITE.address.line1}`, sub: t.contact.maps, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}` },
    { icon: 'clock', label: t.contact.hours, value: t.contact.hoursVal },
  ]

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHead eyebrow={t.contact.eyebrow} title={t.contact.title} script={t.contact.titleScript} sub={t.contact.sub} />
        <div className="contact-grid">
          <div className="contact-cards">
            {cards.map((c, i) => {
              const Tag = c.href ? motion.a : motion.div
              return (
                <Tag
                  key={c.icon}
                  className="c-card"
                  {...(c.href ? { href: c.href, target: c.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.8, ease }}
                  whileHover={c.href ? { x: 6 } : undefined}
                >
                  <span className="c-icon"><Icon name={c.icon} size={22} /></span>
                  <span className="c-text">
                    <small>{c.label}</small>
                    <strong>{c.value}</strong>
                    {c.sub && <em>{c.sub} →</em>}
                  </span>
                </Tag>
              )
            })}
          </div>

          <Reveal className="form-wrap" y={60}>
            <form className="book-form glass" onSubmit={submit}>
              <div className="field">
                <input id="f-name" required value={form.name} onChange={set('name')} placeholder=" " autoComplete="name" />
                <label htmlFor="f-name">{f.name}</label>
              </div>
              <div className="field">
                <select id="f-tr" required value={form.treatment} onChange={set('treatment')}>
                  <option value="" disabled>{f.choose}</option>
                  {t.services.items.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
                <label htmlFor="f-tr" className="up">{f.treatment}</label>
              </div>
              <div className="field">
                <input id="f-date" type="date" value={form.date} onChange={set('date')} min={new Date().toISOString().slice(0, 10)} />
                <label htmlFor="f-date" className="up">{f.date}</label>
              </div>
              <div className="field">
                <textarea id="f-msg" rows="3" value={form.msg} onChange={set('msg')} placeholder=" " />
                <label htmlFor="f-msg">{f.msg}</label>
              </div>
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn btn-gold full" type="submit">
                <Icon name="whatsapp" size={20} /> {f.send}
              </motion.button>
              <p className="form-note">{f.note}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer({ go }) {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">Beautylicious</div>
      <div className="container footer-inner">
        <Logo onClick={(e) => { e.preventDefault(); go('#home') }} />
        <div className="footer-links">
          {['about', 'services', 'bonus', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(`#${id}`) }}>{t.nav[id]}</a>
          ))}
        </div>
        <div className="footer-social">
          <a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="insta" size={20} /></a>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" size={20} /></a>
          <a href={`tel:${SITE.phoneIntl}`} aria-label="Phone"><Icon name="phone" size={20} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}</span>
        <span className="footer-legal"><a href="#impressum">{t.footer.imprint}</a><a href="#datenschutz">{t.footer.privacy}</a></span>
        <span><Sparkle size={10} /> {t.footer.love}</span>
      </div>
    </footer>
  )
}
