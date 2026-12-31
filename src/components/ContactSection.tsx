"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Magnet from "./Magnet";
import FadeIn from "./FadeIn";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(20000),
      });

      if (!res.ok) {
        const text = await res.text();
        let errorData;
        try {
          errorData = JSON.parse(text);
        } catch {
          throw new Error(
            `Server Error (${res.status}): ${text.substring(0, 100)}...`,
          );
        }
        throw new Error(errorData.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setErrorMessage("");
    } catch (error: unknown) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Please try again or email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-transparent px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20"
    >
      {/* Heading */}
      <FadeIn y={80}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Get in touch
        </h2>
      </FadeIn>

      <div className="mx-auto flex flex-col lg:flex-row max-w-7xl gap-10 lg:gap-14">
        {/* Left side: Form */}
        <div className="w-full lg:w-3/5">
          <FadeIn delay={0.15} y={30}>
            <form
              onSubmit={handleSubmit}
              className="glass-card flex flex-col gap-6 sm:gap-8 rounded-[32px] sm:rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] p-8 sm:p-10 md:p-12"
            >
              <div className="flex flex-col gap-2 mb-2">
                <h3
                  className="font-medium text-[#D7E2EA]"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}
                >
                  Send a message
                </h3>
                <p
                  className="font-light text-[#D7E2EA]/60"
                  style={{ fontSize: "clamp(0.9rem, 1.2vw, 1rem)" }}
                >
                  I&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                <div className="flex flex-col gap-3 w-full">
                  <label
                    htmlFor="contact-name"
                    className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70 ml-1"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    maxLength={100}
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-[#D7E2EA] outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 placeholder:text-[#D7E2EA]/30 font-light"
                    placeholder="Muazam Ali"
                  />
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <label
                    htmlFor="contact-email"
                    className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70 ml-1"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    maxLength={254}
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-[#D7E2EA] outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 placeholder:text-[#D7E2EA]/30 font-light"
                    placeholder="mail@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label
                  htmlFor="contact-message"
                  className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70 ml-1"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  maxLength={5000}
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-[#D7E2EA] outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 placeholder:text-[#D7E2EA]/30 font-light resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Magnet padding={40} strength={3}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-8 py-5 text-sm font-medium uppercase tracking-[0.2em] text-[#D7E2EA] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300 hover:scale-[1.02] hover:bg-white/20 hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && (
                        <svg
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="22" y1="2" x2="11" y2="13"></line>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                      )}
                    </span>
                    <div className="absolute inset-0 z-0 h-full w-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full transition-transform duration-700 group-hover:translate-x-full" />
                  </button>
                </Magnet>
              </div>

              {submitStatus === "success" && (
                <p
                  role="status"
                  className="text-green-400 text-sm mt-2 text-center"
                >
                  Message sent successfully!
                </p>
              )}
              {submitStatus === "error" && (
                <p
                  role="alert"
                  className="text-red-400 text-sm mt-2 text-center"
                >
                  {errorMessage}
                </p>
              )}
            </form>
          </FadeIn>
        </div>

        {/* Right side: Contact Methods */}
        <div className="w-full lg:w-2/5 flex flex-col gap-4 sm:gap-5 md:gap-6">
          {PORTFOLIO_DATA.contact.map((method, i) => {
            const Icon = method.icon;
            const isExternal = method.href.startsWith("http");

            return (
              <FadeIn key={method.label} delay={i * 0.15} y={30}>
                <a
                  href={method.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="glass-card group relative flex h-full items-center gap-6 rounded-[28px] sm:rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] p-6 sm:p-7 md:p-8 transition-all duration-500 hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.05)]"
                >
                  <div className="rounded-full border border-[#D7E2EA]/20 p-4 transition-colors duration-300 group-hover:border-[#D7E2EA]/50 shrink-0">
                    <Icon
                      className="text-[#D7E2EA]"
                      size={24}
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="flex flex-col gap-1 sm:gap-2 flex-1 min-w-0">
                    <span
                      className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
                      style={{ fontSize: "clamp(0.7rem, 1vw, 0.85rem)" }}
                    >
                      {method.label}
                    </span>
                    <span
                      className="font-medium text-[#D7E2EA] truncate"
                      style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.2rem)" }}
                    >
                      {method.value}
                    </span>
                  </div>

                  <ArrowUpRight
                    className="text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-[#D7E2EA] group-hover:rotate-12 shrink-0 hidden sm:block"
                    size={20}
                    strokeWidth={1.5}
                  />
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Footer line */}
      <FadeIn delay={0.4} y={20}>
        <div className="mx-auto mt-20 sm:mt-24 md:mt-28 flex max-w-7xl flex-col items-center gap-3 border-t border-[#D7E2EA]/10 pt-8 text-center sm:flex-row sm:justify-between">
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: "clamp(0.7rem, 1.1vw, 0.9rem)" }}
          >
            © 2026 Muazam Ali
          </span>
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: "clamp(0.7rem, 1.1vw, 0.9rem)" }}
          >
            Designed and built by Muazam Ali
          </span>
        </div>
      </FadeIn>
    </section>
  );
};

export default ContactSection;
