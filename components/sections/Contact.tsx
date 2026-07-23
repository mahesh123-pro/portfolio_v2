"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CalendarClock } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/config";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a Formspree ID, fall back to composing an email.
    if (!siteConfig.formspreeId) {
      const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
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
    { icon: Linkedin, label: "LinkedIn", value: "Connect with me", href: siteConfig.socials.linkedin },
    { icon: Github, label: "GitHub", value: `@${siteConfig.githubUsername}`, href: siteConfig.socials.github },
    { icon: MapPin, label: "Location", value: siteConfig.location },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          index="13"
          title="Let's build something together"
          description="Have a project, an opportunity, or just want to talk tech? My inbox is open."
        />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          {/* Details */}
          <div className="flex flex-col gap-4">
            {details.map((d, i) => (
              <GlassCard key={d.label} delay={i * 0.06} className="p-5">
                {d.href ? (
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                    <span className="rounded-xl bg-gradient-to-br from-[var(--primary)]/30 to-[var(--electric)]/20 p-3 text-[var(--cyan)]">
                      <d.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-[var(--muted)]">{d.label}</span>
                      <span className="mt-0.5 block text-sm font-medium">{d.value}</span>
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-gradient-to-br from-[var(--primary)]/30 to-[var(--electric)]/20 p-3 text-[var(--cyan)]">
                      <d.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-[var(--muted)]">{d.label}</span>
                      <span className="mt-0.5 block text-sm font-medium">{d.value}</span>
                    </span>
                  </div>
                )}
              </GlassCard>
            ))}
            <GlassCard delay={0.3} className="p-5">
              <div className="flex items-center gap-4">
                <span className="relative rounded-xl bg-gradient-to-br from-[var(--primary)]/30 to-[var(--electric)]/20 p-3 text-[#34d399]">
                  <CalendarClock size={18} />
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse rounded-full bg-[#34d399]" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-[var(--muted)]">Availability</span>
                  <span className="mt-0.5 block text-sm font-medium">
                    Open for freelance projects & collaborations
                  </span>
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass gradient-border rounded-3xl p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-[var(--muted)]">Your name</span>
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="rounded-xl border border-[var(--glass-border)] bg-transparent px-4 py-3 outline-none transition-colors focus:border-[var(--primary-soft)]"
                  placeholder="Jane Doe"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-[var(--muted)]">Your email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="rounded-xl border border-[var(--glass-border)] bg-transparent px-4 py-3 outline-none transition-colors focus:border-[var(--primary-soft)]"
                  placeholder="jane@company.com"
                />
              </label>
            </div>
            <label className="mt-5 flex flex-col gap-2 text-sm">
              <span className="text-[var(--muted)]">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                className="resize-none rounded-xl border border-[var(--glass-border)] bg-transparent px-4 py-3 outline-none transition-colors focus:border-[var(--primary-soft)]"
                placeholder="Tell me about your project…"
              />
            </label>
            <div className="mt-6 flex items-center gap-4">
              <MagneticButton type="submit">
                {status === "sending" ? "Sending…" : "Send Message"} <Send size={15} />
              </MagneticButton>
              {status === "sent" && (
                <p className="text-sm text-[#34d399]">Message sent — I&apos;ll reply soon!</p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong — email me directly instead.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
