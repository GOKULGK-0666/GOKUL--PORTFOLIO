import {
  FileText,
  Github,
  Instagram,
  Linkedin,
  MoveUpRight,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import AnimatedLetters from './AnimatedLetters'

const systemErrors = [
  'FATAL: service handshake failed',
  'ERROR 0x4D45524E: route unavailable',
  'WARNING: render process unstable',
  'CRITICAL: memory threshold exceeded',
  'ERROR: database connection lost',
  'FAULT: interface integrity compromised',
]

const heroTechnologies = ['MongoDB', 'Express', 'React', 'Node.js']

function GreetingLine({ text, className }) {
  return (
    <div className={`hero-greeting ${className}`} aria-label={text}>
      {Array.from(text.toUpperCase()).map((letter, index) => (
        <span
          aria-hidden="true"
          className="hero-greeting-letter"
          key={`${letter}-${index}`}
          style={{
            '--greeting-index': index,
            '--break-x': `${(index % 2 === 0 ? -1 : 1) * (8 + (index % 4) * 5)}px`,
            '--break-rotate': `${(index % 3 - 1) * 14}deg`,
          }}
        >
          {letter === ' ' ? '\u00a0' : letter}
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  const portraitMotionRef = useRef(null)
  const [showSystemIntro, setShowSystemIntro] = useState(false)
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    setShowSystemIntro(true)
    const introTimer = window.setTimeout(() => {
      setShowSystemIntro(false)
      setIntroComplete(true)
    }, 6000)
    return () => window.clearTimeout(introTimer)
  }, [])

  const skipSystemIntro = () => {
    setShowSystemIntro(false)
    setIntroComplete(true)
  }

  const handlePortraitMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    portraitMotionRef.current?.style.setProperty('--tilt-x', `${y * -2.5}deg`)
    portraitMotionRef.current?.style.setProperty('--tilt-y', `${x * 2.5}deg`)
  }

  const resetPortraitTilt = () => {
    portraitMotionRef.current?.style.setProperty('--tilt-x', '0deg')
    portraitMotionRef.current?.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section className={`hero section${introComplete ? ' intro-complete' : ''}`} id="home">
      {showSystemIntro && (
        <div className="system-intro" role="region" aria-label="Animated portfolio introduction">
          <div className="system-intro-screen" aria-hidden="true">
            <div className="system-intro-topline">
              <span>GOKUL S / SYSTEM DIAGNOSTICS</span>
              <span>STATUS: UNSTABLE</span>
            </div>
            <div className="system-intro-errors">
              {Array.from({ length: 30 }, (_, index) => (
                <span
                  key={index}
                  className="system-intro-error"
                  style={{
                    '--error-index': index,
                    left: `${(index * 29) % 82 + 4}%`,
                    top: `${(index * 17) % 76 + 12}%`,
                  }}
                >
                  {systemErrors[index % systemErrors.length]}
                </span>
              ))}
            </div>
            <div className="system-intro-failure">
              <span>FATAL SYSTEM FAILURE</span>
              <strong>IDENTITY NOT FOUND</strong>
            </div>
            <div className="system-intro-reveal">
              <span>CONNECTION RESTORED</span>
              <strong>GOKUL S</strong>
              <b>MERN STACK DEVELOPER</b>
            </div>
          </div>
          <button
            className="system-intro-skip"
            type="button"
            onClick={skipSystemIntro}
          >
            Skip intro
          </button>
        </div>
      )}
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> Available for project work ·
        </div>
        <p className="hero-name hero-reveal">
          <AnimatedLetters text="HELLO, I'M" />
        </p>
        <h1 className="hero-reveal">
          <span className="hero-title-letters hero-name-main">
            <AnimatedLetters text="GOKUL S" />
          </span>
          <br />
          <em className="hero-role">
            <AnimatedLetters text="MERN Stack Developer." />
          </em>
        </h1>
        <p className="hero-intro hero-reveal">
          <AnimatedLetters text="Computer Science graduate creating responsive, scalable web applications with a focus on thoughtful user experiences." />
        </p>
        <div className="hero-actions hero-reveal">
          <a href="#work" className="button button-dark">
            Explore my work <MoveUpRight size={17} />
          </a>
          <a href="#contact" className="text-link">
            Get in touch <span>↗</span>
          </a>
        </div>
        <div className="hero-socials" aria-label="Social links">
          <a
            href="https://github.com/GOKULGK-0666"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/gokul006"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} /> LinkedIn
          </a>
          <a
            href="https://www.instagram.com/just_misuhh/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={17} /> Instagram
          </a>
          <a href="#resume" className="resume-link">
            <FileText size={16} /> View resume
          </a>
        </div>
      </div>
      <div className="hero-art" aria-label="Profile photo section">
        <div
          className="portrait-motion"
          ref={portraitMotionRef}
          onMouseMove={handlePortraitMove}
          onMouseLeave={resetPortraitTilt}
        >
          <div className="portrait-frame">
            <img
              className="portrait-photo"
              src={`${import.meta.env.BASE_URL}assets/img.png`}
              alt="Gokul S profile"
            />
            <div className="portrait-hud" aria-hidden="true">
              <span className="portrait-scanline" />
              <span className="portrait-status">PROFILE / 01</span>
            </div>
            <div className="portrait-caption">
              Gokul S<br />
              <small>Developer / maker</small>
            </div>
          </div>
        </div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-greeting-signoff">
          <GreetingLine text="Hey hii" className="hero-greeting-primary" />
          <GreetingLine text="Vanakkam Makkalaeyy" className="hero-greeting-secondary" />
        </div>
      </div>
      <div className="hero-tech-bubbles" aria-hidden="true">
        {heroTechnologies.map((technology, bubbleIndex) => (
          <div
            className="hero-tech-bubble"
            key={technology}
            style={{ '--bubble-index': bubbleIndex }}
          >
            <div className="hero-tech-bubble-shell">
              <span>{technology}</span>
            </div>
            <div className="hero-tech-confetti">
              {Array.from(technology).map((letter, letterIndex) => (
                <span
                  className="hero-tech-confetti-letter"
                  key={`${technology}-${letterIndex}`}
                  style={{
                    '--confetti-index': letterIndex,
                    '--fall-x': `${(letterIndex % 2 === 0 ? -1 : 1) * (18 + (letterIndex % 3) * 12)}px`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="scroll-cue">
        Scroll to explore <span>↓</span>
      </div>
    </section>
  )
}
