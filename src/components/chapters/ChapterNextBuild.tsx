"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQS, type FaqItem } from "@/data/journey";
import { PROFILE } from "@/data/profile";
import { SERVICES } from "@/data/skills";
import {
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  Bot,
} from "lucide-react";

interface ChapterNextBuildProps {
  onNavigate?: (chapterId: string) => void;
  onOpenCore?: () => void;
}

const FAQ_CATEGORIES: Array<"All" | FaqItem["category"]> = [
  "All",
  "General",
  "WordPress & CMS",
  "Shopify",
  "Design & Process",
];

export function ContactSubmissionForm({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, subject, and message.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          service,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            `Unable to submit right now. Please email ${PROFILE.email} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your inquiry has been received by Dheeraj."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Network unavailable. Please email ${PROFILE.email} or call ${PROFILE.phone} directly.`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-[#8995A7] uppercase"
          >
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-[#263244] bg-[#080B12]/90 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#8995A7]/60 focus:border-[#54D9E8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-[#8995A7] uppercase"
          >
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={180}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-[#263244] bg-[#080B12]/90 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#8995A7]/60 focus:border-[#54D9E8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-subject"
            className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-[#8995A7] uppercase"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="New website, Shopify store, redesign..."
            className="w-full rounded-lg border border-[#263244] bg-[#080B12]/90 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#8995A7]/60 focus:border-[#54D9E8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-[#8995A7] uppercase"
          >
            Service Focus
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-[#263244] bg-[#080B12]/90 px-4 py-3 text-sm text-[#F5F7FA] focus:border-[#54D9E8] focus:outline-none"
          >
            <option value="">General Inquiry</option>
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-[#8995A7] uppercase"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your goals, timeline, or product..."
          className="w-full rounded-lg border border-[#263244] bg-[#080B12]/90 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#8995A7]/60 focus:border-[#54D9E8] focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-[#54D9E8]/50 bg-[#54D9E8]/10 p-3.5 text-xs text-[#F5F7FA]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#54D9E8]" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-400/50 bg-red-500/10 p-3.5 text-xs text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4285FF] px-6 py-3.5 text-sm font-medium text-[#F5F7FA] transition-colors hover:bg-[#54D9E8] hover:text-[#080B12] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{status === "submitting" ? "Transmitting..." : "Send Message"}</span>
      </button>
    </form>
  );
}

export function ChapterNextBuild({ onNavigate, onOpenCore }: ChapterNextBuildProps) {
  const [faqCategory, setFaqCategory] = useState<"All" | FaqItem["category"]>("All");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const visibleFaqs =
    faqCategory === "All"
      ? FAQS
      : FAQS.filter((f) => f.category === faqCategory);

  return (
    <section
      id="next-build"
      data-chapter="next-build"
      aria-labelledby="next-build-heading"
      className="relative px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#263244]/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#54D9E8] uppercase">
              09 // THE NEXT BUILD
            </span>
            <span className="text-xs text-[#8995A7]">
              Common Questions &amp; Collaboration
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#54D9E8]">
            {PROFILE.availability.toUpperCase()}
          </span>
        </div>

        {/* FAQ Documentation Layer */}
        <div className="mb-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-[#8995A7]">
                Clear answers on availability, remote collaboration, platforms, and ongoing
                maintenance.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  aria-pressed={faqCategory === cat}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    faqCategory === cat
                      ? "border-[#54D9E8] bg-[#151C29] text-[#F5F7FA]"
                      : "border-[#263244] bg-[#0B1220]/70 text-[#8995A7] hover:text-[#F5F7FA]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#263244] rounded-2xl border border-[#263244] bg-[#0B1220]/75">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="px-5 py-4 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="font-mono-tech mr-3 text-[10px] tracking-wider text-[#54D9E8] uppercase">
                        {faq.category}
                      </span>
                      <span className="font-display text-base font-semibold text-[#F5F7FA]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8995A7] transition-transform ${
                        isOpen ? "rotate-180 text-[#54D9E8]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#8995A7]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Environment */}
        <div className="arch-surface rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info & Direct Channels */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="font-mono-tech text-xs tracking-[0.18em] text-[#54D9E8] uppercase">
                  INITIATE COLLABORATION
                </span>
                <h2
                  id="next-build-heading"
                  className="font-display mt-3 text-3xl leading-[1.1] font-bold text-[#F5F7FA] sm:text-4xl"
                >
                  EVERY GREAT PRODUCT STARTS WITH A CONVERSATION.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#8995A7]">
                  Have an idea, a challenge or a product worth building? Let&apos;s turn it
                  into something real.
                </p>

                <div className="mt-8 space-y-4 border-t border-[#263244] pt-6">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-sm text-[#F5F7FA] transition-colors hover:text-[#54D9E8]"
                  >
                    <Mail className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 text-sm text-[#F5F7FA] transition-colors hover:text-[#54D9E8]"
                  >
                    <Phone className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[#8995A7] transition-colors hover:text-[#54D9E8]"
                  >
                    <MapPin className="h-4 w-4 text-[#4285FF]" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#263244] pt-6">
                {PROFILE.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#263244] bg-[#080B12] px-3.5 py-1.5 text-xs text-[#F5F7FA] transition-colors hover:border-[#54D9E8] hover:text-[#54D9E8]"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <ContactSubmissionForm />
            </div>
          </div>
        </div>

        {/* Final Converging Ecosystem Moment */}
        <footer className="mt-20 border-t border-[#263244] pt-16 pb-10 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#54D9E8]/40 bg-[#0B1220]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#54D9E8]" aria-hidden="true" />
            </div>

            <p className="font-display text-sm font-bold tracking-[0.26em] text-[#54D9E8] uppercase">
              {PROFILE.brandName}
            </p>
            <p className="font-display mt-3 text-2xl leading-snug font-bold tracking-[-0.02em] text-[#F5F7FA] sm:text-3xl">
              &ldquo;{PROFILE.closingQuote}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate("signal")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#263244] bg-[#0B1220] px-5 py-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#54D9E8] hover:text-[#54D9E8]"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Signal</span>
                </button>
              ) : (
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#263244] bg-[#0B1220] px-5 py-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#54D9E8] hover:text-[#54D9E8]"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Signal</span>
                </Link>
              )}

              {onOpenCore && (
                <button
                  type="button"
                  onClick={onOpenCore}
                  className="inline-flex items-center gap-2 rounded-full border border-[#4285FF]/50 bg-[#4285FF]/15 px-5 py-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:bg-[#4285FF]/30"
                >
                  <Bot className="h-3.5 w-3.5 text-[#54D9E8]" aria-hidden="true" />
                  <span>Ask CORE Assistant</span>
                </button>
              )}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#263244]/70 pt-6 text-xs text-[#8995A7]">
              <span>© 2026 {PROFILE.name} · {PROFILE.shortLocation}</span>
              <div className="flex flex-wrap items-center gap-5">
                <Link href="/about" className="hover:text-[#F5F7FA]">
                  About
                </Link>
                <Link href="/portfolio" className="hover:text-[#F5F7FA]">
                  Portfolio
                </Link>
                <Link href="/services" className="hover:text-[#F5F7FA]">
                  Services
                </Link>
                <Link href="/blog" className="hover:text-[#F5F7FA]">
                  Journal
                </Link>
                <Link href="/contact" className="hover:text-[#F5F7FA]">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
