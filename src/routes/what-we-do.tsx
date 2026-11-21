import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do | SiSoC Engineering Solutions LLP" },
      {
        name: "description",
        content:
          "Design & engineering, manufacturing engineering, system engineering, software engineering, product testing and technical publication — end-to-end services meeting rigorous industrial standards.",
      },
      {
        property: "og:title",
        content: "What We Do | SiSoC Engineering Solutions LLP",
      },
      {
        property: "og:description",
        content:
          "End-to-end engineering and product solutions meticulously crafted to meet rigorous industrial standards.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WhatWeDo,
});

function WhatWeDo() {
  return (
    <div>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              What We Do
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Shaping your foresight is our insight
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              End-to-end engineering and product solutions meticulously crafted to meet rigorous
              industrial standards.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 2) * 100}>
              <article className="flex h-full gap-5 rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <service.icon className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border border-border bg-accent/40 p-10 text-center">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              From a single deliverable to a full development cycle, we scale to your needs.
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
