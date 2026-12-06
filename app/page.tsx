"use client"
import { useEffect, useRef } from "react"
import "./landing.css"

const INSTAGRAM = "https://www.instagram.com/tarasitaraa_/"

const projects = [
  { title: "NeoSOFT Technologies", tags: "identity/ rebrand/ interface", img: "/landing/work/neosoft.jpg", h: 1032, href: "https://www.behance.net/gallery/250008129/NeoSOFT-Technology-Rebrand?platform=direct" },
  { title: "Ella Stein/AI+", tags: "art direction/ packaging/ UI", img: "/landing/work/ella-stein.jpg", h: 1032, href: "https://www.behance.net/gallery/254791293/AI-Branding" },
  { title: "Lenskart", tags: "identity/ motion graphic", img: "/landing/work/lenskart.jpg", h: 1028, href: "https://www.behance.net/gallery/250008239/Lenskart-Vincent-Chase?platform=direct" },
  { title: "Source Bound", tags: "game design", img: "/landing/work/source-bound.jpg", h: 1028, href: "https://www.behance.net/gallery/250009095/SourceBound-Game-Design?platform=direct" },
  { title: "Production Design Journal", tags: "art direction/ film production design", img: "/landing/work/production-design.jpg", h: 1032, href: "https://www.behance.net/gallery/250085367/Art-Direction-Films?platform=direct" },
  { title: "IKEA Graphic Communication", tags: "graphic/ editorial", img: "/landing/work/ikea.jpg", h: 1032, href: "https://www.behance.net/gallery/250085833/IKEA" },
]

// top row uses the lighter gradient, bottom row the darker one (as in the design)
const reels = [
  { src: "/landing/play/reel-1.jpg" },
  { src: "/landing/play/reel-2.jpg" },
  { src: "/landing/play/reel-3.jpg" },
  { src: "/landing/play/reel-4.jpg", pos: "50% 34.6%" },
  { src: "/landing/play/reel-5.jpg", dark: true },
  { src: "/landing/play/reel-6.jpg", dark: true },
  { src: "/landing/play/reel-7.jpg", dark: true },
  { src: "/landing/play/reel-8.jpg", dark: true },
]

const links = [
  { label: "instagram", href: INSTAGRAM },
  { label: "behance", href: "https://www.behance.net/mansishinde18" },
  { label: "linkedin", href: "https://www.linkedin.com/in/mansi-shinde-8a03291a6" },
]

function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor")
    const play = document.getElementById("play-box")
    if (!cursor) return
    let x = -100
    let y = -100
    const updateColor = () => {
      if (!play) return
      const r = play.getBoundingClientRect()
      const inPlay = y >= r.top && y <= r.bottom && x >= r.left && x <= r.right
      cursor.style.background = inPlay ? "#FFFFFF" : "#034CDA"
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

function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return null
}

function useScrolled(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const onScroll = () => ref.current?.classList.toggle("scrolled", window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [ref])
}

function scrollToSection(id: string) {
  if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" })
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export default function Home() {
  const navRef = useRef<HTMLElement>(null)
  useScrolled(navRef)

  return (
    <main className="lp">
      <div id="custom-cursor" />
      <CustomCursor />
      <RevealOnScroll />

      <nav ref={navRef} className="lp-nav">
        <div className="lp-nav-inner">
          <button type="button" onClick={() => scrollToSection("top")}>
            <span className="lp-nav-name">mansi shinde</span> | portfolio
          </button>
          <div className="lp-nav-links">
            {["about", "work", "play", "contact"].map((id) => (
              <button key={id} type="button" onClick={() => scrollToSection(id)}
                className={id === "about" || id === "work" ? "on-dog" : undefined}>{id}</button>
            ))}
          </div>
        </div>
      </nav>

      <div className="lp-inner">
        <section className="lp-hero">
          <img src="/landing/balloon-dog.png" alt="" className="lp-hero-dog" />
          <h1 className="lp-hero-title">designed<br />to tell a story</h1>
          <div id="about" className="lp-about-text">
            <p>creativity to me is vital, so is my growing fascination towards creative minds. I wish to expand my learning experiences through ways which serve art in all its forms. i&rsquo;m a visual designer with expertise in brand identity, visual communication and storytelling</p>
            <p className="wide">four plus years of professional experience spanning from Art Direction for productions on platforms like Amazon Prime, Netflix, Zee Studios to Branding, Packaging and Communications across corporate environments, global brands like IKEA and Maersk, and emerging businesses.</p>
            <p className="wide">with a foundation in Design from NIFT and a focus on Visual Communication Design at Politecnico di Milano.</p>
          </div>
        </section>

        <section id="work" className="lp-work">
          <h2 className="lp-h">work</h2>
          <div className="lp-grid">
            {projects.map((p, i) => (
              <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className="lp-card reveal">
                <div className="lp-card-frame">
                  <img src={p.img} alt={p.title} width={1526} height={p.h} className="lp-card-img" />
                </div>
                <div className="lp-card-label">
                  <span className="lp-card-num">{i + 1}.</span>
                  <span className="lp-card-title">{p.title}</span>
                  <span className="lp-card-tags">{p.tags}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="play" className="lp-play reveal">
          <div id="play-box" className="lp-play-box">
            <p className="lp-play-display lp-play-top">
              here&rsquo;s my digital footprint where my storytelling and conceptual side comes through more freely
            </p>
            <div className="lp-reels">
              {reels.map((r, i) => (
                <a key={r.src} href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                  className={`lp-reel${r.dark ? " dark" : ""}`} aria-label={`instagram post ${i + 1}`}>
                  <img src={r.src} alt="" style={r.pos ? { objectPosition: r.pos } : undefined} />
                  <span className="lp-reel-views">
                    <span className="lp-eye" aria-hidden="true">
                      <img className="outline" src="/landing/eye-outline.svg" alt="" />
                      <img className="pupil" src="/landing/eye-pupil.svg" alt="" />
                    </span>
                    views
                  </span>
                </a>
              ))}
            </div>
            <div className="lp-play-bottom">
              <p className="lp-play-display">take a break,<br />check it out</p>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="lp-ig">
                <img src="/landing/instagram.svg" alt="" />
                <span>tarasitaraa_</span>
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="lp-contact reveal">
          <div className="lp-contact-big">
            <a href="tel:+393927603015">+39 39276 03015</a>
            <a href="mailto:mansis86@ymail.com">mansis86@ymail.com</a>
          </div>
          <div className="lp-contact-links">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <img src="/landing/arrow.svg" alt="" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
