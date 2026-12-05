import { eventCategories, flexibleScope, services } from '../data/ideacorner'

export default function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-title"
      className="scroll-mt-16 border-b border-white/10 bg-slate-950 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
            Layanan &amp; Jenis Acara
          </p>
          <h2
            id="layanan-title"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Dukungan Terarah untuk Setiap Tahap Kegiatan
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
            Tiga layanan inti IdeaCorner dapat digunakan secara terpisah maupun digabungkan,
            mengikuti skala, kebutuhan, dan anggaran kegiatan Anda.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id} className="flex">
              <article className="flex w-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-amber-400/30 hover:bg-white/10">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400/10 text-sm font-bold text-amber-300"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.summary}</p>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    Cocok untuk
                  </p>
                  <ul className="mt-3 space-y-2">
                    {service.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Cakupan
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {service.scope.map((item) => (
                      <li
                        key={item}
                        className="max-w-full rounded-full border border-white/10 bg-slate-950/50 px-2.5 py-1 text-xs leading-relaxed text-slate-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div>
            <h3 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Jenis Acara yang Relevan di Padang
            </h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-slate-300">
              Kategori berikut menjadi gambaran umum kegiatan yang dapat didukung. Lingkup kerja
              tetap disesuaikan dengan kebutuhan nyata di lapangan.
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {eventCategories.map((category) => (
                <li
                  key={category.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-amber-400/30 hover:bg-white/10"
                >
                  <h4 className="text-lg font-semibold text-white">{category.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {category.description}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-400">
                    {category.scaleNote}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside
            aria-labelledby="cakupan-fleksibel-title"
            className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 sm:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
              Sesuai Kebutuhan
            </p>
            <h3
              id="cakupan-fleksibel-title"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-white"
            >
              {flexibleScope.heading}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-200 sm:text-base">
              {flexibleScope.description}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {flexibleScope.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-100">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
    </svg>
  )
}
