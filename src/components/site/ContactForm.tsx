import { useRef, useState } from "react";
import { Check, Send, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import { submitInquiry } from "@/lib/inquiry-client";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const idempotencyKeyRef = useRef<string | null>(null);
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="contact"
      className="section-dark relative py-20 sm:py-24 border-b border-[#1E293B] overflow-hidden"
    >
      <div
        ref={ref}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Let's Work Together
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            Ready to Start Your <br />
            <span className="text-[#2DD4BF]">Next Big Project?</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1] text-base leading-relaxed max-w-md">
            Schedule a free consultation call or send us your brief. We'll analyze your requirements and get back within 24 hours.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              "Guaranteed response within 24 hours",
              "Free initial consultation & cost estimate",
              "Direct access to Senior Creative Director & Engineers",
              "100% IP ownership & NDA security",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[#CBD5E1] text-sm">
                <span className="w-5 h-5 rounded-full bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 flex items-center justify-center shrink-0 p-0.5">
                  <Check className="w-3.5 h-3.5 text-[#2DD4BF] stroke-[3]" />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (submitting) return;
            setErrorMsg(null);
            setSubmitted(false);

            const form = e.currentTarget;
            const fd = new FormData(form);
            const honeypot = String(fd.get("website") || "").trim();
            if (honeypot) {
              setSubmitted(true);
              form.reset();
              return;
            }

            if (!idempotencyKeyRef.current && typeof crypto !== "undefined" && crypto.randomUUID) {
              idempotencyKeyRef.current = crypto.randomUUID();
            }

            setSubmitting(true);
            const first = String(fd.get("firstName") || "").trim();
            const last = String(fd.get("lastName") || "").trim();
            const email = String(fd.get("email") || "").trim();
            const phone = String(fd.get("phone") || "").trim();
            const subject = String(fd.get("subject") || "").trim();
            const message = String(fd.get("message") || "").trim();

            try {
              await submitInquiry({
                name: `${first} ${last}`.trim(),
                email,
                phone: phone || null,
                subject,
                message,
                idempotencyKey: idempotencyKeyRef.current ?? undefined,
              });
              idempotencyKeyRef.current = null;
              setSubmitted(true);
              form.reset();
            } catch (err) {
              setErrorMsg(
                err instanceof Error
                  ? err.message
                  : "Unable to submit your inquiry right now. Please retry."
              );
            } finally {
              setSubmitting(false);
            }
          }}
          className="relative p-6 sm:p-8 space-y-4 sm:space-y-5 rounded-2xl bg-[#111C38] border border-[#1E293B] shadow-lg"
        >
          <div className="text-lg sm:text-xl font-bold text-[#F8FAFC] mb-2">Send Us a Message</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input name="firstName" placeholder="First Name" />
            <Input name="lastName" placeholder="Last Name" />
          </div>
          <Input name="email" type="email" placeholder="Email Address" />
          <Input name="phone" placeholder="Phone Number (Optional)" required={false} />
          <Input name="subject" placeholder="Subject (e.g., WhatsApp AI Assistant, ERP Demo)" />

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <textarea
            required
            name="message"
            rows={4}
            placeholder="Tell us about your project requirements or budget..."
            className="w-full bg-[#091124] border border-[#1E293B] rounded-xl px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2DD4BF] focus:ring-1 focus:ring-[#2DD4BF] transition"
          />

          <button
            type="submit"
            disabled={submitting}
            className="arshio-btn-primary w-full py-3.5 text-sm font-bold disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
          >
            {submitting ? "Sending..." : errorMsg ? "Retry Submission" : "Submit Inquiry"}{" "}
            <Send className="w-4 h-4" />
          </button>

          {submitted && (
            <p
              role="status"
              className="text-sm font-semibold text-[#059669] bg-[#059669]/10 border border-[#059669]/30 rounded-lg py-2 px-3 text-center"
            >
              ✓ Thanks for reaching out! We will be in touch within 24 hours.
            </p>
          )}
          {errorMsg && (
            <p
              role="alert"
              className="text-sm font-semibold text-[#DC2626] bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-lg py-2 px-3 text-center"
            >
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      required
      {...props}
      className="w-full bg-[#091124] border border-[#1E293B] rounded-xl px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2DD4BF] focus:ring-1 focus:ring-[#2DD4BF] transition"
    />
  );
}
