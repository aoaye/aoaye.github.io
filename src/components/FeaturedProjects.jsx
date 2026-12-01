import { useEffect, useRef, useState } from "react"
import ProjectCard from "./ProjectCard"

function RevealCard({ children, delayMs = 0 }) {
  const cardRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  )

  useEffect(() => {
    if (isVisible) return undefined
    const node = cardRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  )
}

function FeaturedProjects({ projects }) {
  return (
    <section id="featured-projects" className="scroll-mt-20 py-10 md:py-12" aria-labelledby="featured-projects-heading">
      <h2 id="featured-projects-heading" className="text-2xl md:text-3xl font-semibold text-zinc-950 dark:text-zinc-50">Featured Projects</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        {projects.map((project, index) => (
          <RevealCard key={project.title} delayMs={(index % 2) * 80}>
            <ProjectCard project={project} isFeatured />
          </RevealCard>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProjects
