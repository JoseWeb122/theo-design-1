import { useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, SEASONAL } from "../lib/data";
import { RailSection, SectionMark } from "../components/Editorial";
import { MaskLines } from "../lib/motion";
import { cn } from "../utils/cn";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function Field({
  label,
  id,
  type = "text",
  value,
  onChange,
  error,
  textarea = false,
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  textarea?: boolean;
  placeholder?: string;
}) {
  const shared =
    "w-full border-b bg-transparent px-0 py-3 text-[15px] outline-none transition-colors placeholder:text-taupe/70";
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-taupe">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            shared,
            "resize-y",
            error ? "border-[#9B4A3F]" : "border-ink/25 focus:border-forest"
          )}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            shared,
            error ? "border-[#9B4A3F]" : "border-ink/25 focus:border-forest"
          )}
        />
      )}
      {error && <p className="mt-1.5 text-[12.5px] text-[#9B4A3F]">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
    setSent(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Please choose a subject.";
    if (form.message.trim().length < 10)
      next.message = "A little more detail, please (10 characters or more).";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-4 pt-16 sm:px-8 md:pt-24">
        <SectionMark n="17" label="Contact & customer care" />
        <MaskLines
          lines={["LET’S TALK.", "WE READ EVERY MESSAGE."]}
          delay={0.08}
          className="display mt-6 max-w-[18ch] text-[clamp(2.1rem,6vw,5rem)] text-ink"
        />
      </section>

      <RailSection folio="17" title="Contact" className="pb-20 pt-10 md:pb-28">
        <div className="grid grid-cols-12 gap-10 lg:gap-14">
          {/* form */}
          <div className="col-span-12 lg:col-span-7">
            {sent ? (
              <div className="border border-forest/30 bg-ivory p-8 sm:p-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-oat">
                  <Check size={18} strokeWidth={2} />
                </span>
                <h2 className="display mt-5 text-[32px] leading-tight text-ink">
                  Thank you, {form.name.split(" ")[0]}.
                </h2>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink/75">
                  Your message has been received in this demonstration. A live
                  site would route it to{" "}
                  <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
                    {CONTACT.email}
                  </a>
                  . We normally reply within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="eyebrow mt-7 border border-forest px-6 py-3.5 text-forest hover:bg-forest hover:text-oat"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-7">
                <div className="grid gap-7 sm:grid-cols-2">
                  <Field
                    label="Name"
                    id="name"
                    value={form.name}
                    onChange={set("name")}
                    error={errors.name}
                    placeholder="Your full name"
                  />
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="eyebrow text-taupe">
                    Subject
                  </label>
                  <select
                    id="subject"
                    value={form.subject}
                    onChange={(e) => set("subject")(e.target.value)}
                    className={cn(
                      "w-full border-b bg-transparent py-3 text-[15px] outline-none",
                      errors.subject ? "border-[#9B4A3F]" : "border-ink/25 focus:border-forest"
                    )}
                  >
                    <option value="">Please choose…</option>
                    <option>Order enquiry</option>
                    <option>Sizing & fit</option>
                    <option>Returns & exchanges</option>
                    <option>Retailer / wholesale</option>
                    <option>Press & partnerships</option>
                    <option>Something else</option>
                  </select>
                  {errors.subject && (
                    <p className="mt-1.5 text-[12.5px] text-[#9B4A3F]">
                      {errors.subject}
                    </p>
                  )}
                </div>
                <Field
                  label="Message"
                  id="message"
                  value={form.message}
                  onChange={set("message")}
                  error={errors.message}
                  textarea
                  placeholder="How can we help?"
                />
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    type="submit"
                    className="eyebrow bg-forest px-9 py-4 text-oat transition-colors duration-500 hover:bg-ink"
                  >
                    Send message
                  </button>
                  <p className="text-[12.5px] text-taupe">
                    Demonstration form — no data leaves your browser.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* details */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="border-t border-line pt-6">
              <p className="eyebrow text-taupe">Contact information</p>
              <ul className="mt-5 space-y-5">
                <li className="flex items-start gap-4">
                  <Mail size={16} strokeWidth={1.4} className="mt-1 text-forest" />
                  <div>
                    <p className="eyebrow text-taupe">Email</p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="ul-link text-[15px] text-ink hover:text-forest"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone size={16} strokeWidth={1.4} className="mt-1 text-forest" />
                  <div>
                    <p className="eyebrow text-taupe">Phone</p>
                    <a
                      href="tel:4702229453"
                      className="ul-link tabular text-[15px] text-ink hover:text-forest"
                    >
                      {CONTACT.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={16} strokeWidth={1.4} className="mt-1 text-forest" />
                  <div>
                    <p className="eyebrow text-taupe">Mailing address</p>
                    <address className="text-[15px] not-italic leading-relaxed text-ink/80">
                      {CONTACT.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-9 border-t border-line pt-6">
              <p className="eyebrow text-taupe">Seasonal locations</p>
              <ul className="mt-4 space-y-4">
                {SEASONAL.map((s) => (
                  <li key={s.place}>
                    <p className="font-display text-[23px] leading-none text-forest">
                      {s.place}
                    </p>
                    <p className="mt-1.5 text-[13.5px] text-ink/70">{s.dates}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-line pt-6">
              <p className="eyebrow text-taupe">Customer care</p>
              <ul className="mt-4 space-y-2.5">
                {[
                  ["Shipping information", "/shipping"],
                  ["Returns & exchanges", "/returns"],
                  ["Satisfaction guarantee", "/guarantee"],
                  ["FAQs", "/faqs"],
                  ["Retailers", "/retailers"],
                ].map(([l, to]) => (
                  <li key={l}>
                    <a href={`#${to}`} className="ul-link text-[14.5px] text-ink hover:text-forest">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RailSection>
    </>
  );
}
