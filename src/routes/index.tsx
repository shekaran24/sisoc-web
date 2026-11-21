import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Globe2, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/components/reveal";
import { company, industries, services } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "SES | Industrial Automation Engineering Solutions for Global Technology Corporations",
      },
      {
        name: "description",
        content:
          "End-to-end engineering, manufacturing, software, testing and technical publication solutions for global industries. Turn complexity into competitive advantage with SiSoC Engineering.",
      },
      {
        property: "og:title",
        content:
          "SiSoC Engineering Solutions LLP | Engineering Solutions That Turn Complexity Into Competitive Advantage",
      },
      {
        property: "og:description",
        content:
          "End-to-end engineering, manufacturing, software, testing and technical publication solutions for global industries.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-blueprint absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                SiSoC Engineering Solutions LLP
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-hero-gradient">
                  Engineering Solutions That Turn Complexity Into Competitive Advantage
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                End-to-end engineering, manufacturing, software, testing, and technical publication solutions for global
                industries.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/what-we-do"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-input bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  Request a Consultation
                </Link>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <p className="mt-10 max-w-md border-l-2 border-primary/40 pl-4 text-sm italic leading-relaxed text-muted-foreground">
                {company.tagline}
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-primary/5">
              <img
                src={heroImg}
                alt="Modern automated production facility with robotic arms"
                width={1600}
                height={912}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-lg sm:block">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Core Positioning</p>
              <p className="mt-1 max-w-[16rem] text-sm font-medium leading-snug">
                End-to-end solutions crafted to meet rigorous industrial standards.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Welcome to SiSoC Engineering Solutions
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Breakthrough engineering, tailored to your unique vision
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            At SES, we deliver cutting-edge, breakthrough engineering solutions tailored to your unique vision. With a
            team of seasoned professionals, we excel at actualizing concepts into reality across a multitude of
            industries on a global scale. Our unwavering passion for perfection and exacting creativity consistently
            achieves superlative results. Trust us to empower and manifest your vision.
          </p>
        </Reveal>
      </section>

      {/* Services bento */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What We Do</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Six disciplines, one accountable partner
              </h2>
            </div>
            <Link
              to="/what-we-do"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 80}>
              <article
                className={`group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 ${
                  i === 0 ? "sm:col-span-2 bg-gradient-to-br from-accent/60 to-card" : ""
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Industries We Serve</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Deep expertise across six sectors
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Explore industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {industries.map((industry, i) => (
              <Reveal key={industry.title} delay={i * 60}>
                <Link
                  to="/industries"
                  className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <industry.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold leading-snug">{industry.title}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why Choose SiSoC</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            A partner built for precision and progress
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: CheckCircle2,
              title: "Experienced professionals",
              text: "Seasoned engineers who turn complex concepts into practical, scalable solutions.",
            },
            {
              icon: Globe2,
              title: "Global industry experience",
              text: "Delivery experience across a multitude of industries on a worldwide scale.",
            },
            {
              icon: ShieldCheck,
              title: "Quality, precision & innovation",
              text: "Rigorous standards and exacting creativity on every engagement.",
            },
            {
              icon: Handshake,
              title: "Partnership-driven approach",
              text: "Your vision, empowered — progress fueled by genuine collaboration.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-sky-soft/70 to-card p-10 text-center sm:p-16">
            <div className="bg-blueprint absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to engineer your next breakthrough?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Tell us about your product, machine or system — our team will map the fastest path from concept to
                reality.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                Request a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
