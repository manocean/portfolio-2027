"use client"
import { useEffect, useState } from "react"
import type { CSSProperties } from "react"
import "./landing.css"

// phones, and upright tablets / narrow tall windows, get the stacked layout (keep in step with landing.css)
const STACKED = "(max-width: 768px), (max-aspect-ratio: 1/1) and (max-width: 1100px)"

const PORTFOLIO_PDF = "https://drive.google.com/file/d/1SJo8BOkUSId694QYLyvnFvyIbj2CRzFx/view?usp=sharing"
const INSTAGRAM = "https://www.instagram.com/tarasitaraa_/"

// Where each image sits inside its masked frame, in Figma pixels relative to the frame
// (work frame 775 × 1122, play cards 644 × 825.5). `rot` = the layer is turned 90° in Figma.
// `anchor` (work images only): when a screen is too short for the whole frame, which part stays
// in view — 0 keeps the top (crops the bottom), 0.5 the middle (default), 1 the bottom.
type Shot = { src?: string; x: number; y: number; w: number; h: number; r?: number; rot?: boolean; anchor?: number }

const projects: { title: string; tags: string; href: string; shot: Shot }[] = [
  { title: "NeoSOFT Technologies", tags: "identity/ rebrand/ interface",
    href: "https://www.behance.net/gallery/250008129/NeoSOFT-Technology-Rebrand?platform=direct",
    shot: { src: "/landing/work/neosoft.webp", x: -400, y: -141, w: 1284, h: 1287, r: 22, rot: true } },
  { title: "Ella Stein/AI+", tags: "art direction/ packaging/ UI",
    href: "https://www.behance.net/gallery/254791293/AI-Branding",
    shot: { src: "/landing/work/ella-stein.webp", x: 146, y: -319.24, w: 614.58, h: 1592.02 } },
  { title: "Lenskart", tags: "identity/ motion graphic",
    href: "https://www.behance.net/gallery/250008239/Lenskart-Vincent-Chase?platform=direct",
    shot: { src: "/landing/work/lenskart.webp", x: -538, y: -289, w: 2538, h: 1795, r: 22 } },
  { title: "Source Bound", tags: "game design",
    href: "https://www.behance.net/gallery/250009095/SourceBound-Game-Design?platform=direct",
    shot: { src: "/landing/work/source-bound.webp", x: 16, y: -260, w: 759, h: 1442, r: 22, rot: true } },
  { title: "Production Design Journal", tags: "art direction/ film production design",
    href: "https://www.behance.net/gallery/250085367/Art-Direction-Films?platform=direct",
    shot: { src: "/landing/work/production-design.webp", x: -923, y: -31, w: 1899.27, h: 1189.83, anchor: 0 } },
  { title: "IKEA Graphic Communication", tags: "graphic/ editorial",
    href: "https://www.behance.net/gallery/250085833/IKEA",
    shot: { src: "/landing/work/ikea.webp", x: -178, y: 44, w: 1525, h: 1091 } },
]

// Play cards: each image is a full-card export (1288 × 1652, twice the card size) from
// public/landing/play, compressed to webp. To swap one, replace the webp with the same name.
const card = (name: string): Shot => ({ src: `/landing/play/${name}.webp`, x: 0, y: 0, w: 643.8, h: 825.51 })
const playA: Shot[] = ["1-1", "1-2", "1-3", "1-4", "1-5"].map(card)
const playB: Shot[] = ["2-1", "2-2", "2-3", "2-4", "2-5"].map(card)

const links = [
  { label: "instagram", href: INSTAGRAM },
  { label: "behance", href: "https://www.behance.net/mansishinde18" },
  { label: "linkedin", href: "https://www.linkedin.com/in/mansi-shinde-8a03291a6" },
]

function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor")
    if (!cursor) return
    let x = -100
    let y = -100
    // white over the blue and dark areas, blue everywhere else
    const updateColor = () => {
      const el = document.elementFromPoint(x, y)
      cursor.style.background = el?.closest("[data-light]") ? "#FFFFFF" : "#3988F2"
    }
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      cursor.style.left = x + "px"
      cursor.style.top = y + "px"
      cursor.style.opacity = "1"
      updateColor()
    }
    window.addEventListener("mousemove", move)
    window.addEventListener("scroll", updateColor, { passive: true })
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("scroll", updateColor)
    }
  }, [])
  return null
}

// Load / scroll-in animation (after studiotyrsa.com):
//   data-reveal="lines"  text rises half a line and fades in, line after line
//   data-reveal="up"     the whole block does the same
//   data-reveal="rise"   a small, slow slide up (the play cards, all together)
//   data-reveal="strip"  the instagram strip slides in from the right, then its text fades in
//   data-delay="0.3"     extra delay in seconds
function wrapWords(el: HTMLElement) {
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment()
        for (const part of (child.textContent ?? "").split(/(\s+)/)) {
          if (!part) continue
          if (/^\s+$/.test(part)) frag.append(part)
          else {
            const w = document.createElement("span")
            w.className = "rv-w"
            w.textContent = part
            frag.append(w)
          }
        }
        child.replaceWith(frag)
      } else if (child.nodeType === Node.ELEMENT_NODE && child.nodeName !== "BR") walk(child)
    }
  }
  walk(el)
}

// number each word by the line it sits on, so lines come in one after another
function numberLines(el: HTMLElement) {
  let line = -1
  let last = -Infinity
  el.querySelectorAll<HTMLElement>(".rv-w").forEach((w) => {
    const top = w.getBoundingClientRect().top
    if (top > last + 4) { line++; last = top }
    w.style.setProperty("--i", String(line))
  })
}

function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const lines = els.filter((el) => el.dataset.reveal === "lines")
    els.forEach((el) => {
      if (el.dataset.delay) el.style.setProperty("--d", el.dataset.delay + "s")
      if (el.dataset.reveal === "lines" && !el.querySelector(".rv-w")) wrapWords(el)
    })
    lines.forEach(numberLines)
    els.forEach((el) => el.classList.add("rv-ready"))

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        // also reveal anything already scrolled past (e.g. reloading halfway down)
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          e.target.classList.add("rv-in")
          observer.unobserve(e.target)
        }
      }),
      { rootMargin: "0px 0px -3% 0px" }
    )
    els.forEach((el) => observer.observe(el))

    let t: ReturnType<typeof setTimeout>
    const onResize = () => { clearTimeout(t); t = setTimeout(() => lines.forEach(numberLines), 200) }
    window.addEventListener("resize", onResize)
    return () => { observer.disconnect(); window.removeEventListener("resize", onResize) }
  }, [])
  return null
}

function useCycle(length: number, ms: number) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % length), ms)
    return () => clearInterval(id)
  }, [length, ms])
  return i
}

function scrollToSection(id: string) {
  if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" })
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

// One layer of a crossfading stack. Sizes are in frame pixels, turned into
// container units by the CSS so the layer scales with its frame.
function Layer({ shot, on, children }: { shot: Shot; on: boolean; children?: React.ReactNode }) {
  const vars = {
    "--x": shot.x, "--y": shot.y, "--w": shot.w, "--h": shot.h, "--r": shot.r ?? 0,
    ...(shot.anchor !== undefined && { "--ay": shot.anchor }),
  } as CSSProperties
  return (
    <div className={`lp-layer${on ? " on" : ""}`} aria-hidden={!on} style={vars}>
      {shot.src ? (
        <div className={`lp-layer-box${shot.rot ? " rot" : ""}`}>
          <img src={shot.src} alt="" />
        </div>
      ) : (
        <div className="lp-layer-blank" />
      )}
      {children}
    </div>
  )
}

// round "open on instagram" badge that pops in when a play card is hovered
function CardBadge() {
  return (
    <span className="lp-card-badge" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9L9 3M4 3h5v5" />
      </svg>
    </span>
  )
}

function PlayCard({ shots, label }: { shots: Shot[]; label: string }) {
  const i = useCycle(shots.length, 2000)
  return (
    <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="lp-card lp-card-img" aria-label={label}>
      {shots.map((s, n) => (
        <Layer key={n} shot={s} on={n === i} />
      ))}
      <CardBadge />
    </a>
  )
}

export default function Home() {
  const [active, setActive] = useState(1) // Ella Stein is on top in the design

  // only a real pointer swaps the photo: on phones a tap that changed it would need a second tap to open the link
  const pick = (n: number) => { if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(n) }

  // iOS Safari only applies :active (the tap animation) when the page listens for touches
  useEffect(() => {
    const noop = () => {}
    document.addEventListener("touchstart", noop, { passive: true })
    return () => document.removeEventListener("touchstart", noop)
  }, [])

  // phones have no hover: the work photo steps through the projects on its own
  useEffect(() => {
    const mq = window.matchMedia(STACKED)
    let id: ReturnType<typeof setInterval> | undefined
    const sync = () => {
      clearInterval(id)
      if (!mq.matches) return
      setActive(0)
      id = setInterval(() => setActive((n) => (n + 1) % projects.length), 2500)
    }
    sync()
    mq.addEventListener("change", sync)
    return () => { clearInterval(id); mq.removeEventListener("change", sync) }
  }, [])

  return (
    <main className="lp">
      <div id="custom-cursor" />
      <CustomCursor />
      <Reveal />

      <nav className="lp-nav">
        <div className="lp-nav-inner">
          <button type="button" onClick={() => scrollToSection("top")}>
            <span data-reveal="up" style={{ display: "inline-block" }}><span className="lp-nav-name">mansi shinde</span> | portfolio</span>
          </button>
          <div className="lp-nav-links" data-reveal="up" data-delay="0.1">
            {["work", "about", "play", "contact"].map((id) => (
              <button key={id} type="button" onClick={() => scrollToSection(id)}>{id}</button>
            ))}
          </div>
        </div>
      </nav>

      <div className="lp-inner">
        <section id="work" className="lp-work">
          <div className="lp-stage" aria-hidden="true" data-reveal="wipe">
            {projects.map((p, n) => <Layer key={p.title} shot={p.shot} on={n === active} />)}
          </div>
          <div className="lp-work-panel" data-light>
            <h2 className="lp-h lp-work-h" data-reveal="lines" data-delay="0.75">work</h2>
            <ol className="lp-list">
              {projects.map((p, n) => (
                <li key={p.title} data-reveal="up" data-delay={String(0.8 + n * 0.07)}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer"
                    className={`lp-row${n === active ? " on" : ""}`}
                    onMouseEnter={() => pick(n)} onFocus={() => pick(n)}>
                    <span className="lp-row-title">
                      <span className="lp-row-num">{n + 1}.</span>{p.title}
                    </span>
                    <span className="lp-row-tags">{p.tags}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          {/* sticker: pops in once the blue panel has pulled back, then floats */}
          <a href={PORTFOLIO_PDF} target="_blank" rel="noopener noreferrer" className="lp-pdf"
            data-reveal="pop" aria-label="find case studies &amp; more work at portfolio.pdf">
            <span className="lp-pdf-press">
              <img src="/landing/portfolio-sticker.svg" alt="" />
            </span>
          </a>
        </section>

        <section id="about" className="lp-about" data-light>
          <div className="lp-paint" aria-hidden="true">
            <img src="/landing/paint.webp" alt="" />
            <div className="lp-shade" />
          </div>
          <h1 className="lp-h lp-about-title" data-reveal="lines">designed<br />to tell a story</h1>
          <div className="lp-about-main" data-reveal="lines" data-delay="0.15">
            <p>i&rsquo;m a visual designer with expertise in brand identity, visual communication and storytelling. four plus years of professional experience spanning from Art Direction for productions on platforms like Amazon Prime, Netflix, Zee Studios to Branding, Packaging and Communications across corporate environments, global brands like IKEA and Maersk, and emerging businesses.</p>
            <p>with a foundation in Design from NIFT and a focus on Visual Communication Design at Politecnico di Milano.</p>
          </div>
          <p className="lp-about-side" data-reveal="lines" data-delay="0.3">creativity to me is vital, so is my growing fascination towards creative minds. I wish to expand my learning experiences through ways which serve art in all its forms.</p>
        </section>

        <section id="play" className="lp-play">
          <h2 className="lp-h lp-play-h" data-reveal="lines">play</h2>
          <div className="lp-cards" data-reveal="rise">
            <div className="lp-slot-a"><PlayCard shots={playA} label="tarasitaraa_ on instagram" /></div>
            <div className="lp-slot-b">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="lp-card lp-card-blue" data-light>
                <p className="lp-card-kicker">Art Directory</p>
                <p className="lp-card-big">here&rsquo;s my digital footprint where my storytelling and conceptual side comes through more freely</p>
                <CardBadge />
              </a>
            </div>
            <div className="lp-slot-c">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="lp-card lp-card-blue" data-light>
                <p className="lp-card-big lp-card-cta">take a break,<br />check it out.</p>
                <div className="lp-card-body">
                  <p>blending visual storytelling, playfulness, personality, experiences, humour and introspection, tarasitara captures a colourful, candid perspective on life and individuality.</p>
                  <p>not simply documenting life, but turning a way of seeing life into its own creative language.</p>
                </div>
                <CardBadge />
              </a>
            </div>
            <div className="lp-slot-d"><PlayCard shots={playB} label="more from tarasitaraa_ on instagram" /></div>
          </div>
        </section>
      </div>

      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="lp-banner" data-light data-reveal="strip" aria-label="tarasitaraa_ on instagram">
        <span className="lp-banner-track" aria-hidden="true">
          {Array.from({ length: 24 }, (_, n) => (
            <span key={n} className="lp-banner-item">
              <img src="/landing/instagram-white.svg" alt="" />tarasitaraa_
            </span>
          ))}
        </span>
      </a>

      <footer id="contact" className="lp-contact" data-light>
        <div className="lp-contact-inner">
          <div className="lp-contact-big" data-reveal="lines">
            <a href="tel:+393927603015">+39 39276 03015</a>
            <a href="mailto:mansis86@ymail.com">mansis86@ymail.com</a>
          </div>
          <div className="lp-contact-row">
            <div className="lp-contact-links">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <img src="/landing/link-arrow.svg" alt="" />
                </a>
              ))}
            </div>
            <p className="lp-contact-place">milan, italy<br />mumbai, india</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
