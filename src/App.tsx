import { useState } from "react";

const ArrowUpRight = ({ className = "size-4" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
);

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
    {open ? (
      <path
        d="m7 7 10 10M17 7 7 17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    ) : (
      <path
        d="M5 8h14M5 16h14"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    )}
  </svg>
);

const features = [
  {
    number: "01",
    title: "01 Thoughtful by default",
    description:
      "A flexible foundation with every essential already considered, so you can focus on what makes your product unique.",
  },
  {
    number: "02",
    title: "02Built to move quickly",
    description:
      "Responsive layouts, clear hierarchy, and reusable patterns make iteration feel effortless from the very first draft.",
  },
  {
    number: "03",
    title: "03Ready to make yours",
    description:
      "A restrained visual system that is simple to adapt, scale, and evolve as your ideas become something real.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f5f0] text-[#162217]">
      <header className="relative z-20 border-b border-[#162217]/10">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
          <a className="flex items-center gap-3" href="#" aria-label="North home">
            <span className="grid size-8 place-items-center rounded-full bg-[#162217] text-[#dfff5f]">
              <span className="size-2.5 rotate-45 border-r border-t border-current" />
            </span>
            <span className="text-lg font-bold tracking-[-0.04em]">North</span>
          </a>

          <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
            <a className="nav-link" href="#approach">
              Approach
            </a>
            <a className="nav-link" href="#work">
              Work
            </a>
            <a className="nav-link" href="#about">
              About
            </a>
          </nav>

          <a
            className="hidden items-center gap-2 rounded-full bg-[#162217] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29402b] md:flex"
            href="#contact"
          >
            Start a project
            <ArrowUpRight />
          </a>

          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="grid size-10 place-items-center rounded-full border border-[#162217]/15 md:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            type="button"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {menuOpen && (
          <nav className="absolute inset-x-0 top-20 flex flex-col gap-5 border-b border-[#162217]/10 bg-[#f5f5f0] px-6 py-6 text-lg font-semibold md:hidden">
            <a href="#approach" onClick={() => setMenuOpen(false)}>
              Approach
            </a>
            <a href="#work" onClick={() => setMenuOpen(false)}>
              Work
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a className="text-[#57711b]" href="#contact" onClick={() => setMenuOpen(false)}>
              Start a project
            </a>
          </nav>
        )}
      </header>

      <section className="relative mx-auto max-w-[1440px] px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:px-16 lg:pt-28">
        <div className="hero-glow" />
        <div className="relative z-10 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10">
          <div>
            <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#57711b]">
              <span className="h-px w-9 bg-current" />
              Independent creative studio
            </div>
            <h1 className="max-w-[860px] text-[clamp(4rem,9.3vw,8.6rem)] font-semibold leading-[0.84] tracking-[-0.075em]">
              Ideas that
              <span className="block pl-[0.38em] italic text-[#627d1d]">move forward.</span>
            </h1>
          </div>

          <div className="max-w-md pb-2 lg:ml-auto lg:pb-3">
            <p className="text-lg leading-8 text-[#465147]">
              Shape bold ideas into clear, useful, and memorable digital
              experiences for ambitious teams.
            </p>
            <a
              className="group mt-8 inline-flex items-center gap-4 border-b border-[#162217] pb-2 text-sm font-bold"
              href="#work"
            >
              Explore what we do
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>

        <div
          className="relative z-10 mt-16 overflow-hidden rounded-[1.75rem] bg-[#162217] p-3 shadow-[0_30px_90px_rgba(22,34,23,0.16)] md:mt-24 md:rounded-[2.25rem] md:p-4"
          id="work"
        >
          <div className="relative min-h-[430px] overflow-hidden rounded-[1.15rem] bg-[#dfff5f] p-6 md:min-h-[580px] md:rounded-[1.5rem] md:p-10 lg:p-12">
            <div className="absolute -right-20 -top-36 size-[480px] rounded-full border-[80px] border-[#162217]/10 md:size-[650px]" />
            <div className="absolute -bottom-36 left-[24%] size-[420px] rounded-full border-[70px] border-[#162217]/10 md:size-[560px]" />

            <div className="relative flex items-start justify-between">
              <div className="rounded-full bg-[#162217] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">
                Featured project
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.14em]">
                2025 / Digital product
              </span>
            </div>

            <div className="relative mx-auto mt-14 max-w-3xl rounded-[1.5rem] bg-[#f8f8f3] p-3 shadow-[0_30px_70px_rgba(22,34,23,0.18)] md:mt-16 md:rotate-[-2deg] md:p-4">
              <div className="overflow-hidden rounded-[1rem] border border-[#162217]/10 bg-white">
                <div className="flex h-11 items-center gap-2 border-b border-[#162217]/10 px-4">
                  <span className="size-2 rounded-full bg-[#ff816f]" />
                  <span className="size-2 rounded-full bg-[#f6c95e]" />
                  <span className="size-2 rounded-full bg-[#95c56d]" />
                  <span className="ml-auto h-2 w-20 rounded-full bg-[#162217]/10" />
                </div>
                <div className="grid min-h-[245px] grid-cols-[72px_1fr] md:min-h-[340px] md:grid-cols-[180px_1fr]">
                  <aside className="border-r border-[#162217]/10 bg-[#f3f3ee] p-4">
                    <div className="mb-8 h-5 w-6 rounded bg-[#162217] md:w-20" />
                    <div className="space-y-3">
                      {[75, 60, 82, 52].map((width) => (
                        <div
                          className="h-2 rounded-full bg-[#162217]/10"
                          key={width}
                          style={{ width: `${width}%` }}
                        />
                      ))}
                    </div>
                  </aside>
                  <div className="p-5 md:p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#627d1d]">
                      Weekly overview
                    </p>
                    <div className="mt-3 h-6 w-2/3 rounded-full bg-[#162217]" />
                    <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
                      {[58, 76, 43].map((height, index) => (
                        <div
                          className={`${index === 2 ? "hidden md:block" : ""} rounded-xl bg-[#f3f3ee] p-3`}
                          key={height}
                        >
                          <div className="h-2 w-1/2 rounded-full bg-[#162217]/15" />
                          <div className="mt-5 flex h-24 items-end gap-1.5">
                            {[0.55, 0.78, 0.42, 1, 0.68].map((factor, bar) => (
                              <div
                                className="flex-1 rounded-t-sm bg-[#627d1d]"
                                key={bar}
                                style={{ height: `${height * factor}%` }}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-10 md:left-10 md:right-10 lg:left-12 lg:right-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em]">Atlas / Platform</p>
                <p className="mt-1 text-sm text-[#162217]/65">Strategy, identity, product</p>
              </div>
              <a
                aria-label="View Atlas project"
                className="grid size-12 place-items-center rounded-full bg-[#162217] text-white transition hover:rotate-6 hover:bg-[#29402b]"
                href="#approach"
              >
                <ArrowUpRight className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t border-[#162217]/10 bg-[#ebece5] px-6 py-20 md:px-10 md:py-28 lg:px-16"
        id="approach"
      >
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-8 border-b border-[#162217]/15 pb-14 lg:grid-cols-2 lg:items-end">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#627d1d]">
              How we work
            </p>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.045em] md:text-6xl">
              Less noise.
              <br />
              More momentum.
            </h2>
          </div>

          <div className="grid md:grid-cols-3">
            {features.map((feature) => (
              <article
                className="border-b border-[#162217]/15 py-10 md:border-b-0 md:border-r md:px-8 md:py-14 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                key={feature.number}
              >
                <span className="font-mono text-xs text-[#627d1d]">{feature.number}</span>
                <h3 className="mt-16 text-xl font-bold tracking-[-0.03em]">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-sm leading-7 text-[#5b645c]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-[#162217] px-6 py-20 text-white md:px-10 md:py-28 lg:px-16"
        id="about"
      >
        <div className="mx-auto grid max-w-[1312px] gap-14 lg:grid-cols-[0.75fr_1.25fr]">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#dfff5f]">
            A useful place to begin
          </p>
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] md:text-6xl">
              Your next good idea deserves a strong start.
            </h2>
            <div
              className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between"
              id="contact"
            >
              <p className="max-w-md text-base leading-7 text-white/60">
                Use this flexible template as your foundation, then shape it
                into something unmistakably yours.
              </p>
              <a
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#dfff5f] px-6 py-4 text-sm font-bold text-[#162217] transition hover:bg-white"
                href="mailto:hello@example.com"
              >
                hello@example.com
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#162217] px-6 py-8 text-white/50 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 North Studio. Built with intention.</p>
          <div className="flex gap-6">
            <a className="transition hover:text-white" href="#">
              Instagram
            </a>
            <a className="transition hover:text-white" href="#">
              LinkedIn
            </a>
            <a className="transition hover:text-white" href="#">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
