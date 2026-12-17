import { createContext, useContext, useEffect, useState } from 'react'

/* ---------- Business details: edit here ---------- */
export const SITE = {
  name: 'Beautylicious Hamburg',
  owner: 'Chanda',
  phoneDisplay: '0177 7840370',
  phoneIntl: '+491777840370',
  whatsapp: '491777840370',
  instagram: 'beautylicious.hamburg',
  // TODO: replace with the salon's street address once known
  address: { line1: 'Hamburg', line2: 'Germany / Deutschland' },
  mapsQuery: 'Hamburg',
}

const en = {
  langName: 'English',
  gate: { welcome: 'Welcome', choose: 'Please choose your language', sub: 'Bitte wähle deine Sprache' },
  nav: { home: 'Home', about: 'About', services: 'Treatments', journey: 'Journey', bonus: 'Bonus card', contact: 'Contact', book: 'Book now' },
  hero: {
    eyebrow: 'Beauty salon · Hamburg',
    title: ['Radiant skin.', 'Beautiful hair.'],
    script: 'Pure you.',
    sub: 'Certified Aquafacial, Microneedling & RF-Microneedling treatments and expert hairdressing by Chanda, in a calm, personal atmosphere in Hamburg.',
    cta1: 'Book via WhatsApp',
    cta2: 'Explore treatments',
    badgeRole: 'Trained hairdresser',
    scroll: 'Scroll',
    ring: 'BEAUTYLICIOUS · HAMBURG · SKIN & HAIR · ',
  },
  marquee: ['Aquafacial', 'Microneedling', 'RF-Microneedling', 'Haircut & Styling', 'Colour & Care', 'Occasion Styling', 'Glow'],
  about: {
    eyebrow: 'Meet Chanda',
    title: 'Hands that know hair.',
    titleScript: 'A heart for skin.',
    p1: "I'm Chanda, a trained hairdresser and the face behind Beautylicious Hamburg. What began with scissors and colour grew into a passion for skin, so I completed certified specialist training in Aquafacial, Microneedling and RF-Microneedling.",
    p2: 'Every appointment starts with listening. Together we find what your skin and hair really need: no rush, no standard programme, just honest advice and results you can see.',
    creds: ['Trained hairdresser', 'Certified in Aquafacial', 'Certified in Microneedling', 'Certified in RF-Microneedling'],
    values: [
      { t: 'Certified expertise', d: 'Specialist training in modern skin treatments, carried out with precision.' },
      { t: 'Clean & calm', d: 'A spotless, peaceful space where you can fully relax.' },
      { t: 'Made for you', d: 'Every treatment is planned around your skin, your hair and your goals.' },
    ],
  },
  services: {
    eyebrow: 'Treatments',
    title: 'Skin & hair,',
    titleScript: 'perfected.',
    sub: 'Choose a treatment to learn more. Not sure which is right for you? Ask for a free consultation.',
    discover: 'Discover',
    book: 'Book this treatment',
    price: 'Price on request',
    benefits: 'What you can expect',
    close: 'Close',
    items: [
      { id: 'aqua', name: 'Aquafacial', tag: 'Deep cleanse & glow', short: 'A multi-step hydradermabrasion facial that cleanses, exfoliates and floods your skin with moisture.', list: ['Deep-cleanses pores', 'Gentle exfoliation', 'Intense hydration', 'Instant glow, no downtime'] },
      { id: 'micro', name: 'Microneedling', tag: 'Renew & refine', short: "Fine micro-channels stimulate your skin's own collagen production for a smoother, firmer complexion.", list: ['Refines pores & texture', 'Softens fine lines', 'Improves acne scars', 'Boosts absorption of active ingredients'] },
      { id: 'rf', name: 'RF-Microneedling', tag: 'Lift & firm', short: 'Microneedling combined with radiofrequency warmth that works in deeper layers to tighten and firm.', list: ['Visible skin tightening', 'Firmer contours', 'Reduces wrinkles & scars', 'Long-lasting results'] },
      { id: 'cut', name: 'Haircut & Styling', tag: 'Cut · Blow-dry · Finish', short: 'Precision cuts and styling from a trained hairdresser, tailored to your face shape and lifestyle.', list: ['Personal style consultation', 'Wash, cut & blow-dry', 'Fringe & contour trims', 'Everyday styling'] },
      { id: 'color', name: 'Colour & Care', tag: 'Colour · Highlights · Care', short: 'From a soft refresh to radiant highlights: colour that shines and care that keeps your hair healthy.', list: ['Full colour & root touch-up', 'Highlights & balayage', 'Gloss & shine treatments', 'Intensive hair care'] },
      { id: 'event', name: 'Occasion Styling', tag: 'Weddings & events', short: 'Elegant updos, soft waves and finished looks for your special day.', list: ['Bridal & guest hairstyles', 'Updos & braids', 'Hollywood waves', 'Trial appointment on request'] },
    ],
  },
  journey: {
    eyebrow: 'How it works',
    title: 'Your beauty',
    titleScript: 'journey',
    hint: 'Four calm steps to your glow',
    steps: [
      { t: 'Consultation', d: 'We talk about your goals, your skin type and your hair history.' },
      { t: 'Analysis', d: 'A careful look at your skin or hair to choose exactly the right treatment.' },
      { t: 'Treatment', d: 'Lean back and relax while precise, gentle hands do the work.' },
      { t: 'Aftercare', d: 'Personal tips so your results last long after you leave.' },
    ],
  },
  bonus: {
    eyebrow: 'Loyalty pays off',
    title: 'Your Beauty',
    titleScript: 'Bonus Card',
    text: 'Collect a stamp with every visit. After four stamps your next treatment is 25% off, and after eight stamps you get 50% off.',
    cardTitle: 'Your Beauty Bonus Card',
    hint: 'Tap the circles to try it',
    reset: 'Reset',
    reward25: 'Well done! Your next treatment is 25% off.',
    reward50: 'Amazing! Enjoy 50% off your next treatment.',
    note: 'Ask for your card at your next appointment.',
  },
  contact: {
    eyebrow: 'Book your appointment',
    title: "Let's make you",
    titleScript: 'glow.',
    sub: 'Send a request by WhatsApp or give me a call. I usually reply the same day.',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    address: 'Location',
    hours: 'Opening hours',
    hoursVal: 'By appointment',
    maps: 'Open in Google Maps',
    form: { name: 'Your name', treatment: 'Treatment', choose: 'Please choose', date: 'Preferred date', msg: 'Message (optional)', send: 'Send via WhatsApp', note: 'Opens WhatsApp with your request pre-filled.' },
    waQuick: (tr) => `Hello Chanda! I would like to book an appointment for ${tr}.`,
    waMsg: (n, tr, d, m) => `Hello Chanda! My name is ${n}. I would like to book: ${tr}${d ? ` (preferred date: ${d})` : ''}.${m ? `\n${m}` : ''}`,
  },
  footer: { rights: 'All rights reserved.', imprint: 'Imprint', privacy: 'Privacy', love: 'Made with love in Hamburg', top: 'Back to top' },
}

const de = {
  langName: 'Deutsch',
  gate: en.gate,
  nav: { home: 'Start', about: 'Über mich', services: 'Behandlungen', journey: 'Ablauf', bonus: 'Bonuskarte', contact: 'Kontakt', book: 'Termin buchen' },
  hero: {
    eyebrow: 'Beauty-Salon · Hamburg',
    title: ['Strahlende Haut.', 'Schönes Haar.'],
    script: 'Ganz du.',
    sub: 'Zertifizierte Aquafacial-, Microneedling- & RF-Microneedling-Behandlungen und professionelles Friseurhandwerk von Chanda, in ruhiger, persönlicher Atmosphäre in Hamburg.',
    cta1: 'Termin per WhatsApp',
    cta2: 'Behandlungen entdecken',
    badgeRole: 'Gelernte Friseurin',
    scroll: 'Scrollen',
    ring: 'BEAUTYLICIOUS · HAMBURG · HAUT & HAAR · ',
  },
  marquee: ['Aquafacial', 'Microneedling', 'RF-Microneedling', 'Haarschnitt & Styling', 'Farbe & Pflege', 'Event-Styling', 'Glow'],
  about: {
    eyebrow: 'Das ist Chanda',
    title: 'Hände, die Haare verstehen.',
    titleScript: 'Ein Herz für Haut.',
    p1: 'Ich bin Chanda, gelernte Friseurin und das Gesicht hinter Beautylicious Hamburg. Was mit Schere und Farbe begann, wurde zur Leidenschaft für Haut. Deshalb habe ich zertifizierte Fachschulungen in Aquafacial, Microneedling und RF-Microneedling absolviert.',
    p2: 'Jeder Termin beginnt mit Zuhören. Gemeinsam finden wir heraus, was deine Haut und dein Haar wirklich brauchen: ohne Eile, ohne Standardprogramm, mit ehrlicher Beratung und sichtbaren Ergebnissen.',
    creds: ['Gelernte Friseurin', 'Zertifiziert: Aquafacial', 'Zertifiziert: Microneedling', 'Zertifiziert: RF-Microneedling'],
    values: [
      { t: 'Zertifizierte Expertise', d: 'Fachschulungen in modernen Hautbehandlungen, präzise umgesetzt.' },
      { t: 'Sauber & ruhig', d: 'Ein makelloser, ruhiger Ort, an dem du ganz entspannen kannst.' },
      { t: 'Für dich gemacht', d: 'Jede Behandlung wird auf deine Haut, dein Haar und deine Wünsche abgestimmt.' },
    ],
  },
  services: {
    eyebrow: 'Behandlungen',
    title: 'Haut & Haar,',
    titleScript: 'vollendet.',
    sub: 'Wähle eine Behandlung für mehr Details. Unsicher, was zu dir passt? Frag nach einer kostenlosen Beratung.',
    discover: 'Entdecken',
    book: 'Diese Behandlung buchen',
    price: 'Preis auf Anfrage',
    benefits: 'Das erwartet dich',
    close: 'Schließen',
    items: [
      { id: 'aqua', name: 'Aquafacial', tag: 'Tiefenreinigung & Glow', short: 'Eine mehrstufige Hydrodermabrasion, die die Haut reinigt, sanft peelt und mit Feuchtigkeit durchflutet.', list: ['Reinigt die Poren in der Tiefe', 'Sanftes Peeling', 'Intensive Feuchtigkeit', 'Sofortiger Glow, ohne Ausfallzeit'] },
      { id: 'micro', name: 'Microneedling', tag: 'Erneuern & verfeinern', short: 'Feine Mikrokanäle regen die hauteigene Kollagenbildung an, für ein glatteres, festeres Hautbild.', list: ['Verfeinert Poren & Hautstruktur', 'Mildert feine Linien', 'Verbessert Aknenarben', 'Steigert die Wirkstoffaufnahme'] },
      { id: 'rf', name: 'RF-Microneedling', tag: 'Straffen & festigen', short: 'Microneedling kombiniert mit Radiofrequenz-Wärme, die in tieferen Hautschichten strafft und festigt.', list: ['Sichtbare Hautstraffung', 'Festere Konturen', 'Reduziert Falten & Narben', 'Langanhaltende Ergebnisse'] },
      { id: 'cut', name: 'Haarschnitt & Styling', tag: 'Schnitt · Föhnen · Finish', short: 'Präzise Haarschnitte und Styling von der gelernten Friseurin, abgestimmt auf Gesichtsform und Alltag.', list: ['Persönliche Stilberatung', 'Waschen, Schneiden & Föhnen', 'Pony- & Konturschnitt', 'Styling für jeden Tag'] },
      { id: 'color', name: 'Farbe & Pflege', tag: 'Farbe · Strähnen · Pflege', short: 'Vom sanften Auffrischen bis zu strahlenden Strähnen: Farbe, die leuchtet, und Pflege, die dein Haar gesund hält.', list: ['Komplettfarbe & Ansatz', 'Strähnen & Balayage', 'Glossing & Glanzbehandlung', 'Intensive Haarpflege'] },
      { id: 'event', name: 'Event-Styling', tag: 'Hochzeiten & Events', short: 'Elegante Hochsteckfrisuren, sanfte Wellen und perfekte Looks für deinen besonderen Tag.', list: ['Braut- & Gästefrisuren', 'Hochsteck- & Flechtfrisuren', 'Hollywood Waves', 'Probetermin auf Anfrage'] },
    ],
  },
  journey: {
    eyebrow: 'So läuft es ab',
    title: 'Deine Beauty-',
    titleScript: 'Reise',
    hint: 'Vier ruhige Schritte zu deinem Glow',
    steps: [
      { t: 'Beratung', d: 'Wir sprechen über deine Wünsche, deinen Hauttyp und deine Haargeschichte.' },
      { t: 'Analyse', d: 'Ein genauer Blick auf Haut oder Haar, um genau die richtige Behandlung zu wählen.' },
      { t: 'Behandlung', d: 'Lehn dich zurück und entspanne, während präzise, sanfte Hände arbeiten.' },
      { t: 'Nachsorge', d: 'Persönliche Tipps, damit deine Ergebnisse lange halten.' },
    ],
  },
  bonus: {
    eyebrow: 'Treue lohnt sich',
    title: 'Deine Beauty-',
    titleScript: 'Bonuskarte',
    text: 'Sammle bei jedem Besuch einen Stempel. Nach vier Stempeln erhältst du 25 % auf deine nächste Behandlung, nach acht Stempeln sogar 50 %.',
    cardTitle: 'Deine Beauty-Bonuskarte',
    hint: 'Tippe auf die Kreise und probier es aus',
    reset: 'Zurücksetzen',
    reward25: 'Super! Deine nächste Behandlung ist 25 % günstiger.',
    reward50: 'Wunderbar! Genieße 50 % auf deine nächste Behandlung.',
    note: 'Frag bei deinem nächsten Termin nach deiner Karte.',
  },
  contact: {
    eyebrow: 'Termin vereinbaren',
    title: 'Lass dich',
    titleScript: 'strahlen.',
    sub: 'Sende mir eine Anfrage per WhatsApp oder ruf mich an. Ich antworte meist noch am selben Tag.',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    address: 'Standort',
    hours: 'Öffnungszeiten',
    hoursVal: 'Nach Vereinbarung',
    maps: 'In Google Maps öffnen',
    form: { name: 'Dein Name', treatment: 'Behandlung', choose: 'Bitte wählen', date: 'Wunschtermin', msg: 'Nachricht (optional)', send: 'Per WhatsApp senden', note: 'Öffnet WhatsApp mit deiner vorausgefüllten Anfrage.' },
    waQuick: (tr) => `Hallo Chanda! Ich möchte gern einen Termin für ${tr} buchen.`,
    waMsg: (n, tr, d, m) => `Hallo Chanda! Ich heiße ${n} und möchte gern einen Termin buchen: ${tr}${d ? ` (Wunschtermin: ${d})` : ''}.${m ? `\n${m}` : ''}`,
  },
  footer: { rights: 'Alle Rechte vorbehalten.', imprint: 'Impressum', privacy: 'Datenschutz', love: 'Mit Liebe in Hamburg gemacht', top: 'Nach oben' },
}

const dict = { en, de }
const LangCtx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem('bl-lang') || 'de')
  const setLang = (l) => { setLangState(l); localStorage.setItem('bl-lang', l) }
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return <LangCtx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
