function Contact({ profile }) {
  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-5 py-14 pb-20 md:px-8">
      <div className="overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 via-orange-50 to-pink-50 p-7 md:p-10">
        <h2 className="font-['Manrope'] text-3xl font-bold text-slate-900 md:text-4xl">Contact</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
          I am open to software engineering opportunities, freelance work, and team collaborations.
          Reach out by email and I will respond as soon as possible.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Email Me
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            GitHub Profile
          </a>
        </div>

        <p className="mt-5 text-sm text-slate-500">{profile.email}</p>
      </div>
    </section>
  )
}

export default Contact
