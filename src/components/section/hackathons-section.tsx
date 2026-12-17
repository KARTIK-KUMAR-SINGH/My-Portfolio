import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";
import { Bot, Code2, Trophy } from "lucide-react";

function KindIcon({ kind }: { kind: string }) {
  const Icon = kind === "win" ? Trophy : kind === "robot" ? Bot : Code2;
  const color =
    kind === "win"
      ? "text-amber-500"
      : kind === "robot"
        ? "text-blue-500"
        : "text-muted-foreground";
  return (
    <div className="size-10 bg-card z-10 shrink-0 flex items-center justify-center border rounded-full shadow ring-2 ring-border flex-none">
      <Icon className={`size-5 ${color}`} aria-hidden />
    </div>
  );
}

export default function HackathonsSection() {
  const wins = DATA.hackathons.filter((h) => h.win.includes("1st")).length;
  return (
    <section id="hackathons" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Achievements</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Built, competed, won</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              I&apos;ve taken part in 30+ hackathons, robotics and electronics
              competitions, and won {wins} first places. Each one taught me to
              build fast, test under pressure and work as a team.
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.hackathons.map((hackathon) => (
            <TimelineItem key={hackathon.title} className="w-full flex items-start justify-between gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                <KindIcon kind={hackathon.kind} />
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {hackathon.dates && (
                    <time className="text-xs text-muted-foreground">{hackathon.dates}</time>
                  )}
                  {hackathon.win && (
                    <Badge
                      variant="outline"
                      className={
                        hackathon.kind === "win"
                          ? "text-[11px] border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          : "text-[11px]"
                      }
                    >
                      {hackathon.win}
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold leading-none">{hackathon.title}</h3>
                {hackathon.location && (
                  <p className="text-sm text-muted-foreground">{hackathon.location}</p>
                )}
                {hackathon.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                    {hackathon.description}
                  </p>
                )}
                {hackathon.links.length > 0 && (
                  <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                    {hackathon.links.map((link: { href: string; title: string }, idx: number) => (
                      <Link href={link.href} key={idx} target="_blank" rel="noopener noreferrer">
                        <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                          {link.title}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
