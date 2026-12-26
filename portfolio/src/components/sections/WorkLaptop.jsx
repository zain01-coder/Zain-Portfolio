import useReveal from '../ui/useReveal.js'

// A laptop that opens on first view. The projects' screens are stacked like a
// strip of film, which slides to the active one. Clicking it opens that
// project's live site, if it has one.
export default function WorkLaptop({ projects, active }) {
  const [ref, opened] = useReveal('30%')
  const live = projects[active]?.live

  return (
    <div ref={ref} data-opened={opened} className="laptop relative">
      <div className="laptop-lid">
        <div className="laptop-screen">
          <div className="laptop-strip" style={{ '--active': active }}>
            {projects.map((project, index) => (
              <div key={project.id} aria-hidden={index !== active} className="laptop-slide">
                {project.image ? (
                  <img src={project.image} alt={`${project.title}, main screen`} loading="lazy" />
                ) : (
                  // Until there is a screenshot
                  <p className="laptop-empty">
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {project.title}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="laptop-base" />
      {/* The same link as "Live site" beside it, so keyboards and screen readers skip this one */}
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0"
        />
      )}
    </div>
  )
}
