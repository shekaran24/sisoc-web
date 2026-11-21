import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { industries } from "@/lib/site-data";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | SiSoC Engineering Solutions LLP" },
      {
        name: "description",
        content:
          "Industrial automation, semiconductor technology, custom machines, life sciences, energy sector and heavy engineering — engineering support across design, manufacturing, software, testing and documentation.",
      },
      { property: "og:title", content: "Industries We Serve | SiSoC Engineering Solutions LLP" },
      {
        property: "og:description",
        content:
          "Engineering support across industrial automation, semiconductors, custom machines, life sciences, energy and heavy engineering.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Industries,
});

function Industries() {
  return (
    <div>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Where We Work
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Innovation is our brain, execution is our heartbeat, yield is our soul
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              We pave the way for possibilities in every sector, and capability formulates the
              future.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.title} delay={(i % 3) * 90}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <industry.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold">{industry.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {industry.blurb}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-10 text-center">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Your sector not listed?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Our disciplines transfer across industries — tell us your challenge and we'll bring
              the right mix of design, manufacturing, software, testing and documentation expertise.
            </p>
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
