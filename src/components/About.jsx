function About({ profile }) {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
      <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">About</h2>
      <p className="mt-5 max-w-full text-base leading-relaxed text-slate-600 md:text-lg">{profile.about}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">User-First Thinking</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Every interface decision is shaped by usability, clarity, and accessibility.
          </p>
        </article>
        <article className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Maintainable Code</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            I prioritize clean architecture, reusable components, and predictable state.
          </p>
        </article>
        <article className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Delivery Focused</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            I enjoy collaborating cross-functionally to deliver polished, on-time releases.
          </p>
        </article>
      </div>
    </section>
  )
}

export default About
