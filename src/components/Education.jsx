function Education({ education }) {
  return (
    <section id="education" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
      <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">Education</h2>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {education.map((item) => (
          <article
            key={`${item.level}-${item.year}`}
            className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-rose-700">{item.level}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.institution}</h3>
            <p className="mt-1 text-sm font-medium text-slate-500">{item.year}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.details}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
