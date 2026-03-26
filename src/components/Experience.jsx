function Experience({ experiences }) {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
      <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">Experience</h2>
      <div className="mt-8 space-y-5">
        {experiences.map((experience) => (
          <article
            key={`${experience.role}-${experience.company}`}
            className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold text-slate-900">{experience.role}</h3>
              <span className="text-sm font-medium text-rose-700">{experience.duration}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-500">{experience.company}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
