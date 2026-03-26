function Footer({ profile }) {
  const links = [
    {
      label: 'GitHub',
      href: profile.socials.github,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 1.5a10.5 10.5 0 0 0-3.32 20.47c.53.1.72-.23.72-.51v-1.82c-2.95.64-3.57-1.25-3.57-1.25-.48-1.22-1.18-1.55-1.18-1.55-.96-.66.07-.65.07-.65 1.07.07 1.63 1.1 1.63 1.1.95 1.62 2.49 1.15 3.1.88.1-.69.37-1.15.67-1.41-2.35-.27-4.83-1.18-4.83-5.24 0-1.16.42-2.1 1.1-2.84-.11-.27-.48-1.37.1-2.85 0 0 .9-.29 2.95 1.08a10.2 10.2 0 0 1 5.37 0c2.05-1.37 2.95-1.08 2.95-1.08.58 1.48.21 2.58.1 2.85.68.74 1.1 1.68 1.1 2.84 0 4.07-2.49 4.97-4.86 5.23.38.33.72.97.72 1.95v2.9c0 .28.19.62.73.51A10.5 10.5 0 0 0 12 1.5Z"
          />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: profile.socials.linkedin,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46a2.48 2.48 0 0 0-.02-4.96ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4 0 4.74 2.64 4.74 6.07V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z"
          />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: `mailto:${profile.email}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.2-.25 6.8 5.44 6.8-5.44H5.2Zm13.3 11a.25.25 0 0 0 .25-.25V8.47l-6.28 5.03a.75.75 0 0 1-.94 0L5.25 8.47v8.78c0 .14.11.25.25.25h13Z"
          />
        </svg>
      ),
    },
    {
      label: 'GitLab',
      href: profile.socials.gitlab,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="m12 22 3.68-11.3H8.32L12 22Zm0 0L8.32 10.7H3.2L12 22Zm-8.8-11.3a.8.8 0 0 0 .3.9L12 22 3.2 10.7Zm0 0h5.12L6.2 4.2a.4.4 0 0 0-.76 0L3.2 10.7Zm8.8 11.3 3.68-11.3h5.12L12 22Zm8.8-11.3a.8.8 0 0 1-.3.9L12 22l8.8-11.3Zm0 0h-5.12l2.12-6.5a.4.4 0 0 1 .76 0l2.24 6.5Z"
          />
        </svg>
      ),
    },
  ]

  return (
    <footer className="border-t border-rose-100/80 bg-white/75">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 md:flex-row md:px-8">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} {profile.name}</p>
        <ul className="flex items-center gap-2">
          {links.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.label === 'Email' ? undefined : '_blank'}
                rel={item.label === 'Email' ? undefined : 'noreferrer'}
                aria-label={item.label}
                title={item.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 text-rose-700 transition hover:bg-rose-50"
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
