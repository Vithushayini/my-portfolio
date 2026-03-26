function Skills({ skillGroups }) {
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
      <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">Skills</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm"
          >
            <h3 className="text-base font-semibold text-slate-900">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
