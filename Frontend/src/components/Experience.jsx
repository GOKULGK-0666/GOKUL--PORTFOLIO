import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { education, experience } from '../data/portfolio'

const journey = [...experience, ...education]

export default function Experience() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const handlePanelPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return

    const panel = event.currentTarget
    const bounds = panel.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    panel.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`)
    panel.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`)
    panel.style.setProperty('--tilt-x', `${((0.5 - y) * 3).toFixed(2)}deg`)
    panel.style.setProperty('--tilt-y', `${((x - 0.5) * 3).toFixed(2)}deg`)
  }

  const resetPanelPointer = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section
      className={`certificates section experience-section${isVisible ? ' is-visible' : ''}`}
      id="experience"
      ref={sectionRef}
    >
      <div className="section-label">03 — Experience & education</div>
      <div className="experience-layout">
        <h2>
          Growing
          <br />
          <em>through practice.</em>
        </h2>
        <div className="experience-timeline">
          <div className="experience-stream-header">
            <span>CAREER SIGNAL / ARCHIVE</span>
            <span>{String(journey.length).padStart(2, '0')} LOG ENTRIES</span>
          </div>
          <ol className="experience-stream">
            {journey.map(([title, organization, period, description], index) => {
              const isEducation = index >= experience.length
              const RecordIcon = isEducation ? GraduationCap : BriefcaseBusiness

              return (
                <li
                  className="experience-record"
                  key={title}
                  style={{ '--record-index': index }}
                >
                  <span className="experience-record-marker" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <article
                    className="experience-record-panel"
                    onPointerMove={handlePanelPointerMove}
                    onPointerLeave={resetPanelPointer}
                  >
                    <div className="experience-record-meta">
                      <span className="experience-record-category">
                        <RecordIcon size={12} aria-hidden="true" />
                        {isEducation ? 'EDUCATION' : 'PROFESSIONAL EXPERIENCE'}
                      </span>
                      <span>{period}</span>
                    </div>
                    <h3>{title}</h3>
                    <p className="experience-record-organization">{organization}</p>
                    <p className="experience-record-description">{description}</p>
                    <span className="experience-record-footer">
                      <span className="experience-record-light" />
                      CAREER LOG / ENTRY {String(index + 1).padStart(2, '0')}
                    </span>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
