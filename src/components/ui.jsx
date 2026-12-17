import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7c48d" />
          <stop offset=".45" stopColor="#b98a4e" />
          <stop offset="1" stopColor="#7f5226" />
        </linearGradient>
        <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b98a4e" stopOpacity="0" />
          <stop offset=".2" stopColor="#e9c792" />
          <stop offset=".55" stopColor="#b98a4e" />
          <stop offset=".85" stopColor="#f3d9a8" />
          <stop offset="1" stopColor="#b98a4e" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* BL monogram with face profile, matching the card logo */
export function Monogram({ size = 64, className = '', draw = false }) {
  return (
    <svg className={`monogram ${className}`} viewBox="0 0 120 100" width={size} height={size * 0.84} aria-hidden="true">
      <text x="6" y="78" className="mono-b" fill="url(#gold)">B</text>
      <text x="42" y="86" className="mono-l" fill="url(#gold)">L</text>
      <path
        className={draw ? 'profile draw' : 'profile'}
        fill="none" stroke="url(#gold)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        d="M74 4 C90 6 98 18 96 30 C95 36 100 41 104 47 C105 49 102 50 99 51 C100 53 101 55 98 56 C100 58 99 61 96 61 C97 65 95 69 89 70 C84 71 82 75 82 81 C82 88 79 93 72 97"
      />
    </svg>
  )
}

export function Logo({ compact = false, onClick }) {
  return (
    <a href="#home" className={`logo ${compact ? 'compact' : ''}`} onClick={onClick} aria-label="Beautylicious Hamburg">
      <Monogram size={compact ? 46 : 64} />
      <span className="logo-text">
        <span className="logo-name">Beautylicious</span>
        <span className="logo-city"><i />Hamburg<i /></span>
      </span>
    </a>
  )
}

export function Lotus({ size = 30 }) {
  return (
    <svg viewBox="0 0 48 32" width={size} height={size * 0.67} fill="none" stroke="url(#gold)" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 4c4 5 5 12 0 22-5-10-4-17 0-22z" />
      <path d="M24 26c2-8 7-13 13-14 0 8-5 13-13 14z" />
      <path d="M24 26c-2-8-7-13-13-14 0 8 5 13 13 14z" />
      <path d="M24 26c6-2 12-2 20 0-6 3-13 3-20 0zM24 26c-6-2-12-2-20 0 6 3 13 3 20 0z" />
    </svg>
  )
}

export function Sparkle({ size = 14, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8Z" fill="url(#gold)" />
    </svg>
  )
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span /><Sparkle size={12} /><span />
    </div>
  )
}

const icons = {
  aqua: <><path d="M24 6c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z" /><path d="M18 30a6 6 0 0 0 6 6" /></>,
  micro: <><circle cx="24" cy="24" r="14" /><g strokeWidth="2.4">{[[17,17],[24,15],[31,17],[15,24],[24,24],[33,24],[17,31],[24,33],[31,31]].map(([x, y], i) => <path key={i} d={`M${x} ${y}h.01`} />)}</g></>,
  rf: <><circle cx="24" cy="24" r="5" /><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18M10 10a20 20 0 0 0 0 28M38 10a20 20 0 0 1 0 28" /></>,
  cut: <><circle cx="14" cy="34" r="5" /><circle cx="34" cy="34" r="5" /><path d="M17 30 34 8M31 30 14 8" /></>,
  color: <><path d="M24 6a18 18 0 1 0 0 36c3 0 4-2 3-4s0-5 3-5h4a8 8 0 0 0 8-8C42 14 34 6 24 6z" /><circle cx="15" cy="21" r="2" /><circle cx="22" cy="14" r="2" /><circle cx="31" cy="15" r="2" /></>,
  event: <><path d="M8 34 12 14l8 8 4-12 4 12 8-8 4 20z" /><path d="M8 38h32" /></>,
  phone: <path d="M14 6h6l3 9-4 3a24 24 0 0 0 11 11l3-4 9 3v6a4 4 0 0 1-4 4C21 38 10 27 10 10a4 4 0 0 1 4-4z" />,
  whatsapp: <><path d="M24 6a18 18 0 0 0-15.6 27L6 42l9.3-2.4A18 18 0 1 0 24 6z" /><path d="M18 16c-1 0-2 1-2 3 0 5 7 12 12 12 2 0 3-1 3-2v-2l-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" /></>,
  insta: <><rect x="8" y="8" width="32" height="32" rx="9" /><circle cx="24" cy="24" r="7.5" /><circle cx="33.5" cy="14.5" r="1.2" /></>,
  pin: <><path d="M24 42s-13-12-13-22a13 13 0 0 1 26 0c0 10-13 22-13 22z" /><circle cx="24" cy="20" r="5" /></>,
  clock: <><circle cx="24" cy="24" r="17" /><path d="M24 14v10l7 5" /></>,
  arrow: <path d="M10 24h28M28 14l10 10-10 10" />,
  close: <path d="M12 12l24 24M36 12 12 36" />,
  check: <path d="M10 25l9 9 19-20" />,
  shield: <><path d="M24 6l15 6v10c0 10-7 17-15 20-8-3-15-10-15-20V12z" /><path d="M17 24l5 5 9-10" /></>,
  heart: <path d="M24 40S7 29 7 17a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23z" />,
}

export function Icon({ name, size = 28, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </M>
  )
}

export function SectionHead({ eyebrow, title, script, sub, center = true }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      <Reveal as="p" className="eyebrow"><Sparkle size={10} /> {eyebrow} <Sparkle size={10} /></Reveal>
      <Reveal as="h2" delay={0.08} className="h2">
        {title} <span className="script">{script}</span>
      </Reveal>
      {center && <Reveal delay={0.14}><Divider /></Reveal>}
      {sub && <Reveal as="p" delay={0.2} className="lead">{sub}</Reveal>}
    </div>
  )
}
