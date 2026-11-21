import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/about.jpg";
import { Reveal } from "@/components/reveal";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SES | SiSoC Engineering Solutions LLP" },
      {
        name: "description",
        content:
          "We are an Industrial Automation technology team working on conceptualization, design, engineering, manufacturing, integration and deployment of Automation Systems/Machines for global corporations.",
      },
      { property: "og:title", content: "About SES | SiSoC Engineering Solutions LLP" },
      {
        property: "og:description",
        content:
          "Experienced professionals, global industry experience and a partnership-driven approach to engineering.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: About,
});

const pillars = [
  {
    title: "Experienced engineering professionals",
    text: "Seasoned subject matter experts across mechanical, electrical, digital and software disciplines.",
  },
  {
    title: "Global industry experience",
    text: "Concepts actualized into reality for a multitude of industries on a worldwide scale.",
  },
  {
    title: "Quality, precision and innovation",
    text: "An unwavering passion for perfection, backed by exacting creativity on every engagement.",
  },
  {
    title: "Partnership-driven approach",
    text: "Progress fueled by collaboration — we empower and manifest your vision together.",
  },
  {
    title: "Complex concepts, practical solutions",
    text: "The ability to convert intricate ideas into scalable, production-ready outcomes.",
  },
];

function About() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-blueprint absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About SiSoC</p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Building Industrial Automation Systems...
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                At SES, we deliver cutting-edge, breakthrough engineering solutions tailored to your unique vision. With
                a team of seasoned professionals, we excel at actualizing concepts into reality across a multitude of
                industries on a global scale. Our unwavering passion for perfection and exacting creativity consistently
                achieves superlative results. Trust us to empower and manifest your vision.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 border-l-2 border-primary/40 pl-4 text-sm italic leading-relaxed text-muted-foreground">
                {company.tagline}
              </p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-primary/5">
              <img
                src={aboutImg}
                alt="SiSoC engineering team reviewing technical drawings together"
                width={1408}
                height={1008}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What Defines Us</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Built on expertise, precision and partnership
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={(i % 3) * 90}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-base font-semibold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border border-border bg-accent/40 p-10 text-center">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Let's build something precise together</h2>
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
