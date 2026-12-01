import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import { profile } from "../data/site";
import { IconCheck, IconCopy, IconMail, IconPhone, IconPin, IconSend } from "./Icons";

const empty = { firstName: "", lastName: "", phone: "", email: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name";
  if (v.phone.trim() && !/^[+\d\s()-]{6,}$/.test(v.phone)) e.phone = "Enter a valid phone number";
  if (!/\S+@\S+\.\S+/.test(v.email)) e.email = "Enter a valid email address";
  if (!v.message.trim()) e.message = "Tell me a little about your project";
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [copied, setCopied] = useState(false);

  // Phone keeps only digits, spaces, ( ) - and a single leading +
  const cleanPhone = (raw) => {
    const stripped = raw.replace(/[^\d\s()+-]/g, "");
    const plus = stripped.trimStart().startsWith("+") ? "+" : "";
    return plus + stripped.replace(/\+/g, "");
  };

  // Clear the success or error message after a few seconds
  useEffect(() => {
    if (status.type !== "success" && status.type !== "error") return;
    const t = setTimeout(() => setStatus({ type: "idle", text: "" }), 6000);
    return () => clearTimeout(t);
  }, [status]);

  const set = (key) => (e) => {
    const value = key === "phone" ? cleanPhone(e.target.value) : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const inputProps = (key) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: set(key),
    className: "field",
    "aria-invalid": errors[key] ? "true" : "false",
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status.type === "sending") return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ type: "sending", text: "" });
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...values },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setValues(empty);
      setStatus({ type: "success", text: "Thanks! Your message is on its way. I'll get back to you soon." });
    } catch (err) {
      console.error("EmailJS error:", err?.status, err?.text ?? err);
      setStatus({
        type: "error",
        text: `Something went wrong sending your message. Please try again, or email me at ${profile.email}.`,
      });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  const details = [
    { icon: <IconPin />, label: "Based in", value: profile.location },
    { icon: <IconPhone />, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  ];

  return (
    <section id="contact" className="section bg-surface-2/60">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-3 max-w-2xl">Have a project in mind? Let's talk.</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I'm always excited to connect and collaborate on new projects. Whether you have a question, need design
            consultation, or want to discuss a potential partnership, feel free to reach out.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="space-y-4">
            <div className="card p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"><IconMail /></span>
                <p className="flex-1 text-xs uppercase tracking-widest text-muted">Email</p>
                <button type="button" onClick={copyEmail} className="icon-btn shrink-0" aria-label={copied ? "Email copied" : "Copy email address"}>
                  {copied ? <IconCheck className="text-green-500" /> : <IconCopy />}
                </button>
              </div>
              <a href={`mailto:${profile.email}`} className="mt-3 block text-[0.95rem] font-medium [overflow-wrap:anywhere] hover:text-accent">
                {profile.email}
              </a>
              <p className="sr-only" role="status">{copied ? "Email address copied to clipboard" : ""}</p>
            </div>

            {details.map((d) => (
              <div key={d.label} className="card flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">{d.icon}</span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="font-medium hover:text-accent">{d.value}</a>
                  ) : (
                    <p className="font-medium">{d.value}</p>
                  )}
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="firstName" label="First name" error={errors.firstName}>
                  <input {...inputProps("firstName")} type="text" autoComplete="given-name" placeholder="Jane" />
                </Field>
                <Field id="lastName" label="Last name" error={errors.lastName}>
                  <input {...inputProps("lastName")} type="text" autoComplete="family-name" placeholder="Doe" />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="email" label="Email" error={errors.email}>
                  <input {...inputProps("email")} type="email" autoComplete="email" placeholder="you@example.com" />
                </Field>
                <Field id="phone" label="Phone (optional)" error={errors.phone}>
                  <input {...inputProps("phone")} type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="+91 ..." />
                </Field>
              </div>
              <Field id="message" label="Message" error={errors.message}>
                <textarea {...inputProps("message")} rows={5} placeholder="Tell me about your project, goals and timeline..." />
              </Field>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary" disabled={status.type === "sending"}>
                  {status.type === "sending" ? "Sending..." : "Send message"}
                  <IconSend width={18} height={18} />
                </button>
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${status.type === "error" ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-green-400"}`}
                >
                  {status.text}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
