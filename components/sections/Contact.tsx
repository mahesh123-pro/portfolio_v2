"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Send, CalendarClock } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";

type Status = "idle" | "sending" | "sent" | "error";

// One field style, so the three inputs cannot drift apart. The border firms up
// under the pointer and goes to full contrast on focus — a field that only
// reacts once you are already typing in it gives no affordance at all.
const FIELD =
  "rounded-[var(--r-sm)] border border-[var(--rule-strong)] bg-transparent px-4 py-3 outline-none transition-colors duration-[var(--t-mid)] placeholder:text-[var(--muted)] hover:border-[var(--rule-interactive)] focus:border-[var(--foreground)]";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a Formspree ID, fall back to composing an email.
    if (!siteConfig.formspreeId) {
      const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
      const body = encodeURIComponent(
        `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
      );
      window.location.href = `${siteConfig.socials.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${siteConfig.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const details = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: siteConfig.socials.email },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: siteConfig.socials.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: `@${siteConfig.githubUsername}`,
      href: siteConfig.socials.github,
    },
    { icon: MapPin, label: "Location", value: siteConfig.location },
  ];

  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHeading
          section="contact"
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project, an opportunity, or just want to talk tech? My inbox is open."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[2fr_3fr]">
          {/* Details */}
          <div className="flex flex-col gap-3">
            {details.map((d, i) => {
              const body = (
                <>
                  <span className="hl-tile grid h-11 w-11 shrink-0 place-items-center rounded-[var(--r-sm)] border border-[var(--rule)] text-[var(--muted)]">
                    <d.icon size={17} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label block">{d.label}</span>
                    <span className="mt-1 block truncate text-sm font-medium">{d.value}</span>
                  </span>
                  {d.href && (
                    <ArrowUpRight
                      size={15}
                      className="hl-arrow-ne shrink-0 text-[var(--muted)]"
                      aria-hidden
                    />
                  )}
                </>
              );

              return (
                <GlassCard
                  key={d.label}
                  delay={i * 0.06}
                  hover={Boolean(d.href)}
                  className="p-5"
                >
                  {d.href ? (
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{body}</div>
                  )}
                </GlassCard>
              );
            })}

            <GlassCard delay={0.3} hover={false} className="p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--r-sm)] border border-[var(--rule)] text-[var(--muted)]">
                  <CalendarClock size={17} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="label block">Availability</span>
                  <span className="mt-1 flex items-center gap-2 text-sm font-medium">
                    <span className="dot-live" aria-hidden />
                    {siteConfig.seekingStatus}
                  </span>
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Form. No hover treatment on the panel itself — a surface the reader
              is typing into should not move or light up while they work. */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_REVEAL }}
            className="surface p-8 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                <span className="label">Your name</span>
                <input name="name" required autoComplete="name" className={FIELD} placeholder="Jane Doe" />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="label">Your email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={FIELD}
                  placeholder="jane@company.com"
                />
              </label>
            </div>
            <label className="mt-5 flex flex-col gap-2 text-sm">
              <span className="label">Message</span>
              <textarea
                name="message"
                required
                rows={6}
                className={`${FIELD} resize-none`}
                placeholder="Tell me about your project…"
              />
            </label>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton type="submit">
                {status === "sending" ? "Sending…" : "Send message"}
                <Send size={15} className="hl-arrow" aria-hidden />
              </MagneticButton>
              {/* aria-live so the outcome is announced, not just painted. */}
              <p role="status" aria-live="polite" className="text-sm">
                {status === "sent" && (
                  <span className="text-[var(--ok)]">Message sent — I&apos;ll reply soon.</span>
                )}
                {status === "error" && (
                  <span className="text-[var(--foreground)]">
                    Something went wrong — email me directly instead.
                  </span>
                )}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
