import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Pause,
  Play,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'CyberIntel',
    type: 'AI-Powered Full-Stack Cybersecurity Platform',
    description:
      'A final-year team capstone full-stack platform for AI-driven cybersecurity intelligence gathering, real-time threat monitoring, data visualization, and structured reporting, built with React, TypeScript, Node.js, and MongoDB.',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    features: [
      'AI-driven cybersecurity intelligence gathering',
      'Real-time threat monitoring',
      'Data visualization',
      'Structured reporting',
    ],
    role: 'Final-year team capstone; individual responsibilities are not specified in the existing portfolio.',
    video: `${import.meta.env.BASE_URL}assets/project-videos/cyberintel.mp4`,
    sourceCode: 'https://github.com/GOKULGK-0666/Cyber-Intel.git',
  },
  {
    number: '02',
    title: 'E-commerce Website',
    type: 'Personal Full-Stack Project',
    description:
      'A responsive food ordering platform with menu listings, cart functionality, clean state management, and RESTful APIs for core commerce features.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Menu listings',
      'Cart functionality',
      'Clean state management',
      'RESTful APIs for core commerce features',
    ],
    role: 'Personal full-stack project.',
    video: `${import.meta.env.BASE_URL}assets/project-videos/e-commerce.mp4`,
    sourceCode: 'https://github.com/GOKULGK-0666/E-commerce-.git',
  },
  {
    number: '03',
    title: 'Weather App',
    type: 'TypeScript Weather Application',
    description:
      'A responsive weather application built with TypeScript that presents current conditions and forecast information through a clean, focused interface.',
    tags: ['TypeScript', 'React', 'API Integration', 'CSS3'],
    features: ['Current conditions', 'Forecast information', 'Responsive interface'],
    video: `${import.meta.env.BASE_URL}assets/project-videos/weather-app.mp4`,
    sourceCode: 'https://github.com/GOKULGK-0666/Weather-App.git',
  },
]

function ProjectPreview({ project, isPlaying, reducedMotion }) {
  const videoRef = useRef(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    if (!isPlaying) videoRef.current?.pause()
  }, [isPlaying])

  if (!project.video || unavailable) {
    return (
      <div className="project-carousel-preview-unavailable">
        <span className="project-carousel-preview-index">{project.number}</span>
        <span className="project-carousel-preview-title">{project.title}</span>
        <span className="project-carousel-preview-note">Project preview unavailable</span>
      </div>
    )
  }

  return (
    <video
      ref={videoRef}
      className="project-carousel-preview-video"
      src={project.video}
      autoPlay={isPlaying && !reducedMotion}
      loop
      muted
      playsInline
      controls={isPlaying && reducedMotion}
      preload={isPlaying ? 'metadata' : 'none'}
      aria-label={`${project.title} project preview`}
      onError={(event) => {
        if (event.currentTarget.error?.code !== 1) setUnavailable(true)
      }}
    />
  )
}

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches)
    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  const selectProject = (index) => {
    setActiveIndex((index + projects.length) % projects.length)
    setDetailsOpen(false)
  }

  const navigate = (direction) => selectProject(activeIndex + direction)

  const handleKeyDown = (event) => {
    if (event.target.closest('a')) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      navigate(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      navigate(1)
    }
  }

  const activeProject = projects[activeIndex]

  return (
    <section
      className="work section project-launch-section project-carousel-section project-dashboard-section"
      id="work"
      onKeyDown={handleKeyDown}
      aria-label="Selected projects"
    >
      <div className="project-carousel-heading">
        <div>
          <div className="section-label">SELECTED WORKS / 2026</div>
          <h2>Projects <span>in focus.</span></h2>
          <p>Select a project, explore its stack, and launch the live preview.</p>
        </div>
        <div className="project-carousel-count" aria-live="polite" aria-atomic="true">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <span>/ {String(projects.length).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="project-dashboard">
        <aside className="project-dashboard-index">
          <div className="project-dashboard-index-heading">
            <span>PROJECT DATABASE</span>
            <span>{String(projects.length).padStart(2, '0')} ITEMS</span>
          </div>
          <nav className="project-dashboard-project-list" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.number}
                className={`project-dashboard-project${index === activeIndex ? ' is-active' : ''}`}
                type="button"
                aria-label={`Show project ${project.number}: ${project.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => selectProject(index)}
              >
                <span className="project-dashboard-project-number">{project.number}</span>
                <span className="project-dashboard-project-copy">
                  <strong>{project.title}</strong>
                  <small>{project.type}</small>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}
          </nav>
          <div className="project-dashboard-index-status">
            <span className="project-dashboard-status-light" />
            ALL SYSTEMS OPERATIONAL
          </div>
        </aside>

        <div className="project-dashboard-workspace">
          <div className="project-dashboard-toolbar">
            <span>PORTFOLIO SYSTEM / PROJECT {activeProject.number}</span>
            <div className="project-dashboard-toolbar-actions">
              <button type="button" aria-label="Previous project" onClick={() => navigate(-1)}>
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <span
                className={`project-dashboard-status${previewOpen ? ' is-active' : ''}`}
                aria-live="polite"
              >
                <span className="project-dashboard-status-light" />
                {previewOpen ? 'PREVIEW ONLINE' : 'SYSTEM STANDBY'}
              </span>
              <button type="button" aria-label="Next project" onClick={() => navigate(1)}>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="project-dashboard-display" id="project-dashboard-display">
            <div className="project-dashboard-display-grid" aria-hidden="true" />
            <div className="project-dashboard-display-heading">
              <span>LIVE PROJECT FEED</span>
              <span>{activeProject.number} / {String(projects.length).padStart(2, '0')}</span>
            </div>
            <div className="project-dashboard-feed" aria-hidden={!previewOpen}>
              <ProjectPreview
                key={activeProject.video}
                project={activeProject}
                isPlaying={previewOpen}
                reducedMotion={reducedMotion}
              />
              {previewOpen && (
                <span className="project-dashboard-feed-title">{activeProject.title}</span>
              )}
            </div>
            {!previewOpen && (
              <div className="project-dashboard-placeholder">
                <span>FEED // READY TO INITIALIZE</span>
                <strong>{activeProject.title}</strong>
                <small>{activeProject.type}</small>
              </div>
            )}
            <div className="project-dashboard-display-footer" aria-hidden="true">
              <span>GOKUL S / PORTFOLIO</span>
              <span>SECURE PREVIEW · MUTED</span>
            </div>
          </div>

          <div className="project-dashboard-launch-row">
            <button
              className="project-dashboard-launch"
              type="button"
              aria-pressed={previewOpen}
              aria-controls="project-dashboard-display"
              onClick={() => setPreviewOpen((open) => !open)}
            >
              {previewOpen
                ? <Pause size={15} aria-hidden="true" />
                : <Play size={15} aria-hidden="true" />}
              {previewOpen ? 'Stop preview' : 'Launch preview'}
            </button>
            <span>Muted preview · loops automatically</span>
          </div>
        </div>

        <aside className="project-dashboard-info">
          <div className="project-dashboard-info-label">
            <span>PROJECT / {activeProject.number}</span>
            <span>OVERVIEW</span>
          </div>
          <h3>{activeProject.title}</h3>
          <p>{activeProject.description}</p>
          <div className="project-dashboard-tech-label">TECH STACK</div>
          <div className="project-dashboard-tags">
            {activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <button
            className="project-dashboard-details-toggle"
            type="button"
            aria-expanded={detailsOpen}
            aria-controls="project-dashboard-details"
            onClick={() => setDetailsOpen((open) => !open)}
          >
            {detailsOpen ? 'Hide project details' : 'View project details'}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </aside>
      </div>

      <article
        className="project-dashboard-details"
        id="project-dashboard-details"
        hidden={!detailsOpen}
      >
        <div className="project-dashboard-details-heading">
          <span>TECHNICAL SPECIFICATION / {activeProject.number}</span>
          <h3>{activeProject.title}</h3>
        </div>
        <div className="project-dashboard-details-content">
          <p className="project-carousel-category">{activeProject.type}</p>
          <p>{activeProject.description}</p>
          <h4>Key features</h4>
          <ul className="project-feature-list">
            {activeProject.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          {activeProject.role && (
            <>
              <h4>Contribution</h4>
              <p>{activeProject.role}</p>
            </>
          )}
          <div className="project-dashboard-actions">
            {activeProject.demo ? (
              <a href={activeProject.demo} target="_blank" rel="noreferrer">
                Live Demo <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <span>Live demo unavailable</span>
            )}
            {activeProject.sourceCode && (
              <a href={activeProject.sourceCode} target="_blank" rel="noreferrer">
                <Github size={15} aria-hidden="true" /> Source Code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  )
}

export default Projects
