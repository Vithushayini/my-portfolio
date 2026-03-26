import { useState } from 'react'
import fallbackPhoto from '../assets/profile.png'

function Hero({ profile, onShare, shareMessage }) {
  const [photoSrc, setPhotoSrc] = useState(profile.photo || fallbackPhoto)

  return (
    <section id="hero" className="mx-auto w-full max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pt-20">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="mb-3 inline-block rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-rose-700">
            Software Developer Portfolio
          </p>
          <h1 className="max-w-xl font-['Manrope'] text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-rose-700">{profile.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
            >
              Contact Me
            </a>
            <button
              type="button"
              onClick={onShare}
              className="rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              Share Portfolio
            </button>
            <a
              href="/cv.pdf"
              download
              className="rounded-full border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
            >
              Download CV
            </a>
          </div>

          {shareMessage ? <p className="mt-4 text-sm text-slate-500">{shareMessage}</p> : null}
        </div>

        <div className="relative mx-auto h-96 w-full max-w-md overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-100 via-orange-50 to-pink-100 shadow-xl shadow-rose-100/60">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-rose-200/60 blur-2xl" />
          <div className="absolute -bottom-8 -left-10 h-40 w-40 rounded-full bg-orange-200/60 blur-2xl" />
          <div className="relative flex h-full items-center justify-center p-6">
            <div className="h-72 w-72 overflow-hidden rounded-3xl border border-white/70 bg-white shadow-lg shadow-rose-200/70 md:h-80 md:w-80">
              <img
                src={photoSrc}
                alt={profile.photoAlt || `Portrait of ${profile.name}`}
                onError={() => setPhotoSrc(fallbackPhoto)}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
