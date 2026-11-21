import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Clock3, Mail } from "lucide-react";
import careersImg from "@/assets/careers.jpg";
import { Reveal } from "@/components/reveal";
import { openings } from "@/lib/site-data";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | SiSoC Engineering Solutions LLP" },
      {
        name: "description",
        content:
          "Build the future with SiSoC Engineering. We are continuously hiring talented engineers and professionals to join our growing team in Bengaluru.",
      },
      { property: "og:title", content: "Careers | SiSoC Engineering Solutions LLP" },
      {
        property: "og:description",
        content: "Build the future with SiSoC Engineering — join our growing team.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Careers,
});

function Careers() {
  const active = openings.filter((o) => o.active);
  const upcoming = openings.filter((o) => !o.active);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-blueprint absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Careers
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Build the Future With SiSoC Engineering
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Great teams build global success through growth, passion, and culture. We are
                continuously hiring talented engineers and professionals to join our growing team.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-primary/5">
              <img
                src={careersImg}
                alt="Engineer testing electronics in a bright modern laboratory"
                width={1408}
                height={912}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Briefcase className="h-5 w-5" />
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight">Current Openings</h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {active.map((opening) => (
            <Reveal key={opening.title}>
              <article className="flex h-full flex-col rounded-2xl border border-primary/25 bg-card p-7 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-semibold">{opening.title}</h3>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    Hiring now
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {opening.description}
                </p>
                <a
                  href={`mailto:info@sisocengg.com?subject=${encodeURIComponent(
                    `Application — ${opening.title}`,
                  )}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Mail className="h-4 w-4" />
                  Apply Now
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Clock3 className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              More openings coming soon
            </h2>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((opening, i) => (
            <Reveal key={opening.title} delay={(i % 3) * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-dashed border-border bg-secondary/40 p-6">
                <h3 className="font-display text-base font-semibold text-muted-foreground">
                  {opening.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground/80">Details coming soon.</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
