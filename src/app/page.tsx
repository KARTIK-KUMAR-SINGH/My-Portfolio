/* eslint-disable @next/next/no-img-element */
import CircuitBg from "@/components/tech/circuit-bg";
import { Avatar, Counter, Reveal, Typed } from "@/components/tech/client-bits";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Bot, Code2, Cpu, Mail, MapPin, Trophy } from "lucide-react";

type Project = {
  title: string; href: string; dates: string; description: string;
  technologies: readonly string[]; image: string; video: string;
  links: readonly { type: string; href: string }[];
};
type Event = { title: string; dates: string; location: string; description: string; win: string; kind: string };

const NAV = [
  ["about", "about"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["projects", "projects"],
  ["achievements", "achievements"],
  ["contact", "contact"],
] as const;

function SectionHead({ n, id, title, note }: { n: string; id: string; title: string; note?: string }) {
  return (
    <Reveal className="mb-10">
      <div className="font-mono text-sm text-acc">{`// ${n}. ${id}`}</div>
      <div className="mt-2 flex items-center gap-5">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-acc/50 to-transparent" />
      </div>
      {note && <p className="mt-3 max-w-2xl text-dim">{note}</p>}
    </Reveal>
  );
}

export default function Page() {
  const projects = DATA.projects as unknown as readonly Project[];
  const events = DATA.hackathons as unknown as readonly Event[];
  const wins = events.filter((e) => e.kind === "win");
  const selections = events.filter((e) => e.kind !== "win" && e.win);
  const log = events.filter((e) => !e.win);
  const [first, ...rest] = DATA.name.split(" ");

  return (
    <div className="relative z-10">
      {/* ---------- top bar ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-mono text-sm font-semibold text-white">
            <span className="text-acc">kartik</span>@sit<span className="text-dim">:~$</span>
          </a>
          <nav className="hidden items-center gap-6 font-mono text-xs md:flex">
            {NAV.map(([id, label], i) => (
              <a key={id} href={`#${id}`} className="text-dim transition-colors hover:text-acc">
                <span className="text-acc">0{i + 1}.</span>{label}
              </a>
            ))}
          </nav>
          <a href={`mailto:${DATA.contact.email}`} className="rounded-md border border-acc/60 px-3 py-1.5 font-mono text-xs text-acc transition-colors hover:bg-acc hover:text-ink">
            hire_me()
          </a>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section id="top" className="relative overflow-hidden pt-14">
        <CircuitBg />
        <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-acc/10 blur-[120px]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-dim">
              <span className="led" /> open to internships &amp; research
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="name-glow">{first}</span>
              <br />
              <span className="text-white">{rest.join(" ")}</span>
            </h1>
            <p className="mt-6 font-mono text-lg text-white sm:text-xl">
              <span className="text-dim">&gt; I build </span>
              <Typed words={DATA.roles} />
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-dim">{DATA.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="rounded-lg bg-acc px-5 py-3 font-mono text-sm font-semibold text-ink shadow-[0_0_30px_-6px_#86ff5c] transition-transform hover:-translate-y-0.5">
                view_projects()
              </a>
              <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 font-mono text-sm text-white transition-colors hover:border-acc/60">
                <Icons.github className="size-4" /> github
              </a>
              <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 font-mono text-sm text-white transition-colors hover:border-acc/60">
                <Icons.linkedin className="size-4" /> linkedin
              </a>
            </div>
            <div className="mt-6 flex items-center gap-1.5 font-mono text-xs text-dim">
              <MapPin className="size-3.5" aria-hidden /> {DATA.location}
            </div>
          </div>

          {/* terminal */}
          <div className="rounded-xl border border-line bg-panel/90 shadow-[0_30px_90px_-30px_rgba(134,255,92,.35)] backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-dim">kartik@jetson: ~</span>
            </div>
            <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
              <div className="flex items-center gap-4">
                <Avatar src={DATA.avatarUrl} initials={DATA.initials} />
                <div>
                  <div className="text-dim"><span className="text-acc">$</span> whoami</div>
                  <div className="text-white">{DATA.name}</div>
                  <div className="text-dim">ECE @ Siddaganga Institute of Technology</div>
                </div>
              </div>
              <div>
                <div className="text-dim"><span className="text-acc">$</span> cat highlights.log</div>
                <ul className="mt-1 space-y-1">
                  {DATA.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-white"><span className="text-acc">[ok]</span>{h}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-dim"><span className="text-acc">$</span> echo $TARGET</div>
                <div className="text-acc2">AI · Robotics · HPC @ NVIDIA</div>
              </div>
              <div className="text-dim"><span className="text-acc">$</span> <span className="caret" aria-hidden /></div>
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="relative mx-auto max-w-6xl px-5 pb-16">
          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-panel/80 backdrop-blur md:grid-cols-4">
            {DATA.stats.map((s, i) => (
              <div key={s.label} className={`p-6 ${i > 0 ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-line`}>
                <div className="font-mono text-4xl font-bold text-acc sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></div>
                <div className="mt-1 font-mono text-xs uppercase tracking-widest text-dim">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-28 px-5 py-20">
        {/* ---------- about ---------- */}
        <section id="about" className="scroll-mt-24">
          <SectionHead n="01" id="about" title="About me" />
          <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-dim">
              <p>I&apos;m an <span className="text-white">Electronics &amp; Communication Engineering</span> student at Siddaganga Institute of Technology. I like taking an idea all the way from circuit to working robot: wiring sensors, writing firmware, training vision models and running them on boards like the <span className="text-white">Raspberry Pi</span> and <span className="text-white">NVIDIA Jetson</span>.</p>
              <p>I&apos;ve won <span className="text-acc">5 first places</span> at hackathons and robotics competitions, led my team in the e-Yantra Robotics Competition, and my team was selected for the <span className="text-acc">ISRO Robotics Challenge</span>. My goal is to build low-cost, edge-based systems that solve real problems.</p>
            </div>
            <div className="card-tech p-6 font-mono text-sm">
              <div className="mb-3 text-xs text-dim">education.json</div>
              {DATA.education.map((e) => (
                <div key={e.school} className="space-y-1.5">
                  <div><span className="text-acc2">&quot;school&quot;</span>: <span className="text-white">&quot;{e.school}&quot;</span></div>
                  <div><span className="text-acc2">&quot;degree&quot;</span>: <span className="text-white">&quot;{e.degree}&quot;</span></div>
                  <div><span className="text-acc2">&quot;years&quot;</span>: <span className="text-acc">&quot;{e.start} – {e.end}&quot;</span></div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- experience ---------- */}
        <section id="experience" className="scroll-mt-24">
          <SectionHead n="02" id="experience" title="Experience & leadership" />
          <div className="relative space-y-5 border-l border-line pl-7">
            {DATA.work.map((w, i) => (
              <Reveal key={w.company} delay={i * 60} className="relative">
                <span className="absolute -left-[34px] top-6 size-3 rounded-sm border border-acc bg-ink shadow-[0_0_10px_#86ff5c]" aria-hidden />
                <div className="card-tech p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-white">{w.company}</h3>
                    <span className="font-mono text-xs text-acc">{w.start} → {w.end}</span>
                  </div>
                  <div className="mt-1 font-mono text-sm text-acc2">{w.title} <span className="text-dim">· {w.location}</span></div>
                  <p className="mt-3 leading-relaxed text-dim">{w.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- skills ---------- */}
        <section id="skills" className="scroll-mt-24">
          <SectionHead n="03" id="skills" title="Skills & tools" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DATA.skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 60}>
                <div className="card-tech h-full p-6">
                  <div className="flex items-center gap-2 font-mono text-sm text-acc"><Cpu className="size-4" aria-hidden />{g.title}/</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-xs text-white">{s}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- projects ---------- */}
        <section id="projects" className="scroll-mt-24">
          <SectionHead n="04" id="projects" title="Things I've built" note="From robots and embedded hardware to computer vision and deep learning." />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80}>
                <article className="card-tech flex h-full flex-col overflow-hidden">
                  <div className="relative">
                    {p.video ? (
                      <video src={p.video} autoPlay loop muted playsInline className="h-52 w-full object-cover" />
                    ) : (
                      <img src={p.image} alt="" className="h-52 w-full object-cover" />
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1215] to-transparent" />
                    <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md border border-line bg-ink/85 px-2 py-1 font-mono text-[11px] text-acc backdrop-blur">
                      <span className="led" /> PRJ_{String(i + 1).padStart(3, "0")}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                      {p.dates && <span className="shrink-0 font-mono text-xs text-dim">{p.dates}</span>}
                    </div>
                    <p className="mt-3 flex-1 leading-relaxed text-dim">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span key={t} className="rounded border border-acc/25 bg-acc/5 px-2 py-0.5 font-mono text-[11px] text-acc">{t}</span>
                      ))}
                    </div>
                    {p.links.length > 0 && (
                      <div className="mt-5 flex gap-4 border-t border-line pt-4">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-mono text-xs text-white hover:text-acc">
                            {l.type.toLowerCase()} <ArrowUpRight className="size-3.5" aria-hidden />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- achievements ---------- */}
        <section id="achievements" className="scroll-mt-24">
          <SectionHead n="05" id="achievements" title="Built, competed, won" note="30+ hackathons, robotics and electronics competitions. Here are the results." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {wins.map((e, i) => (
              <Reveal key={e.title} delay={(i % 3) * 60}>
                <div className="card-tech h-full p-6">
                  <div className="flex items-center justify-between">
                    <Trophy className="size-6 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,.6)]" aria-hidden />
                    <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">{e.win}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-white">{e.title}</h3>
                  <div className="mt-1 font-mono text-xs text-dim">{[e.location, e.dates].filter(Boolean).join(" · ")}</div>
                  <p className="mt-3 text-sm leading-relaxed text-dim">{e.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {selections.map((e) => (
              <Reveal key={e.title}>
                <div className="card-tech flex h-full gap-4 p-6">
                  <Bot className="mt-1 size-6 shrink-0 text-acc2 drop-shadow-[0_0_8px_rgba(56,225,255,.6)]" aria-hidden />
                  <div>
                    <span className="rounded border border-acc2/40 bg-acc2/10 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-acc2">{e.win}</span>
                    <h3 className="mt-3 text-lg font-semibold text-white">{e.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-dim">{e.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-4">
            <div className="overflow-hidden rounded-xl border border-line bg-panel">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-xs text-dim">
                <Code2 className="size-4 text-acc" aria-hidden /> more_events.log
              </div>
              <ul className="divide-y divide-line font-mono text-sm">
                {log.map((e) => (
                  <li key={e.title} className="grid gap-x-5 gap-y-1 px-4 py-3.5 sm:grid-cols-[190px_1fr]">
                    <span className="text-white"><span className="text-acc">&gt;</span> {e.title}</span>
                    <span className="text-dim">{e.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="scroll-mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-acc/30 bg-panel p-8 text-center sm:p-14">
              <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[520px] -translate-x-1/2 rounded-full bg-acc/15 blur-[90px]" aria-hidden />
              <div className="relative">
                <div className="font-mono text-sm text-acc">{"// 06. contact"}</div>
                <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Let&apos;s build something</h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-dim">Open to internships, research projects and robotics or AI collaborations.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href={`mailto:${DATA.contact.email}`} className="flex items-center gap-2 rounded-lg bg-acc px-5 py-3 font-mono text-sm font-semibold text-ink shadow-[0_0_30px_-6px_#86ff5c] transition-transform hover:-translate-y-0.5">
                    <Mail className="size-4" aria-hidden /> {DATA.contact.email}
                  </a>
                  <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-line bg-ink px-5 py-3 font-mono text-sm text-white hover:border-acc/60"><Icons.github className="size-4" /> github</a>
                  <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-line bg-ink px-5 py-3 font-mono text-sm text-white hover:border-acc/60"><Icons.linkedin className="size-4" /> linkedin</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-dim">
        © {new Date().getFullYear()} {DATA.name} <span className="text-acc">·</span> built with precision <span className="text-acc">·</span> targeting NVIDIA
      </footer>
    </div>
  );
}
