function Projects({ projects }) {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">Projects</h2>
        <p className="text-sm text-slate-500">All project cards link to GitHub repositories.</p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex h-full flex-col rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{project.summary}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
