import { workflow } from '../data/ideacorner'

export default function WorkflowSection() {
  return (
    <section
      id="alur-kerja"
      aria-labelledby="alur-kerja-title"
      className="scroll-mt-16 border-b border-white/10 bg-slate-950 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
            Alur Kerja
          </p>
          <h2
            id="alur-kerja-title"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Empat Langkah Kerja yang Jelas dan Terarah
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
            Setiap tahap disusun agar lingkup kerja, peran, dan kebutuhan acara dapat dipahami
            sejak awal hingga evaluasi setelah kegiatan.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 lg:grid-cols-4 lg:gap-5">
          {workflow.map((step, index) => (
            <li key={step.code} className="relative flex">
              <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-amber-400/30 hover:bg-white/10">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-base font-bold text-amber-300"
                >
                  {step.code}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </article>

              {index < workflow.length - 1 ? (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-4 left-12 h-4 w-px bg-amber-400/25 lg:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-5 top-12 hidden h-px w-5 bg-amber-400/25 lg:block"
                  />
                </>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
