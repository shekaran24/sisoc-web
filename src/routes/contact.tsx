import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { submitContactEnquiry } from "@/lib/contact.functions";
import { Reveal } from "@/components/reveal";
import { company, services } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | SiSoC Engineering Solutions LLP" },
      {
        name: "description",
        content:
          "Contact SiSoC Engineering Solutions LLP in Bengaluru — request a consultation for design, manufacturing, software, testing or technical publication services.",
      },
      { property: "og:title", content: "Contact | SiSoC Engineering Solutions LLP" },
      {
        property: "og:description",
        content: "Request a consultation with SiSoC Engineering Solutions LLP.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const get = (k: string) => String(form.get(k) ?? "").trim();
    setStatus("sending");
    try {
      await submitContactEnquiry({
        data: {
          name: get("name"),
          company: get("company"),
          email: get("email"),
          phone: get("phone"),
          service: get("service"),
          message: get("message"),
          website: get("website"),
        },
      });
      formEl.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Contact
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Let's discuss your next engineering challenge
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Share a few details and our team will get back to you with the right experts.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-9"
            >
              <label className="sr-only" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <h2 className="font-display text-2xl font-semibold">Send an enquiry</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in the details below and our team will get back to you.
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Name
                  <input
                    name="name"
                    required
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Company
                  <input
                    name="company"
                    placeholder="Company name"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+91 ..."
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  />
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Service Required
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your project, timeline and requirements..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-7 disabled:opacity-60 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
                {status === "sending" ? "Sending..." : "Send Enquiry"}
              </button>
              {status === "sent" && (
                <p role="status" className="mt-4 rounded-xl bg-accent p-4 text-sm font-medium text-accent-foreground">
                  Thank you — your enquiry has been received. Our team will be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="mt-4 rounded-xl border border-destructive/40 p-4 text-sm text-destructive">
                  Sorry, something went wrong. Please try again or email us at {company.email}.
                </p>
              )}
              <p className="mt-5 rounded-xl bg-secondary/70 p-4 text-xs leading-relaxed text-muted-foreground">
                SiSoC Engineering is dedicated to safeguarding your privacy and maintaining the
                security of your data through robust protection measures.
              </p>
            </form>
          </Reveal>

          {/* Details */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-3xl border border-border bg-card p-7">
                <h2 className="font-display text-lg font-semibold">Reach us directly</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a href={`mailto:${company.email}`} className="font-medium hover:text-primary">
                      {company.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      {company.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                          className="block font-medium hover:text-primary"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{company.address}</span>
                  </li>
                </ul>
              </div>

              <div className="flex-1 overflow-hidden rounded-3xl border border-border bg-card">
                <iframe
                  title="SiSoC Engineering Solutions LLP location map"
                  src="https://www.google.com/maps?q=SiSoC%20Engineering%20Solutions%20LLP%2C%20Whitefield%2C%20Bengaluru&output=embed"
                  className="h-full min-h-[320px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
