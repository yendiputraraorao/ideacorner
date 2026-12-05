import { about } from '../data/ideacorner'

export default function AboutSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-title"
      className="scroll-mt-16 border-b border-white/10 bg-slate-950 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
              Profil Singkat
            </p>
            <h2
              id="tentang-title"
              className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {about.heading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 sm:p-8 lg:mt-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
              Komitmen Kami
            </p>
            <p className="mt-3 text-pretty text-lg leading-relaxed text-slate-100">
              {about.commitment}
            </p>
          </aside>
        </div>

        <div className="mt-12 sm:mt-14">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
            Nilai Inti
          </h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {about.values.map((value, index) => (
              <li
                key={value.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-amber-400/30 hover:bg-white/10"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400/10 text-sm font-bold text-amber-300"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-white">{value.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
