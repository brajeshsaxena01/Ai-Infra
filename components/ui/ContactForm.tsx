"use client";

import { type FormEvent, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { sendContactEmail } from "@/lib/emailjs";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const fields: { name: Field; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
];

function validate(data: FormData): Errors {
  const value = (field: Field) => String(data.get(field) ?? "").trim();
  const errors: Errors = {};
  if (!value("name")) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(value("email"))) errors.email = "Enter an email address I can reply to, like name@company.com.";
  if (value("message").length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}

/** Sends the message by email through EmailJS. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus("idle");
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }
    // Bots fill the hidden field; pretend it worked and send nothing.
    if (String(data.get("company") ?? "")) {
      setStatus("sent");
      form.current?.reset();
      return;
    }
    setStatus("sending");
    try {
      const value = (field: Field) => String(data.get(field) ?? "").trim();
      await sendContactEmail({ name: value("name"), email: value("email"), message: value("message") });
      setStatus("sent");
      form.current?.reset();
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const messages: Partial<Record<Status, string>> = {
    sent: "Message sent. I'll reply by email.",
    failed: `The message wasn't sent. Please email ${profile.email} instead.`,
  };

  const reply: Partial<Record<Status, string>> = {
    sent: "HTTP/1.1 200 OK",
    failed: "HTTP/1.1 502 Bad Gateway",
  };

  return (
    <form
      ref={form}
      name="contact"
      noValidate
      onSubmit={onSubmit}
      className="screen rounded-3xl font-mono text-[13.5px] shadow-2xl"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} aria-hidden className="size-2.5 rounded-full" style={{ background: color }} />
        ))}
        <span className="ml-2 text-[11px] text-white/55">POST /contact</span>
      </div>
      <div className="p-5 md:p-7">
        <p className="text-white/80">
          <span aria-hidden className="text-[#6ef2c5]">$ </span>curl -X POST /contact \
        </p>
        <input type="hidden" name="form-name" value="contact" />
        <p hidden>
          <label>
            Leave this empty <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <div className="mt-4 space-y-5 pl-4 md:pl-6">
          {fields.map(({ name, label, type, autoComplete }) => {
            const error = errors[name];
            const shared = {
              id: `contact-${name}`,
              name,
              required: true,
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `contact-${name}-error` : undefined,
              onChange: () => error && setErrors({ ...errors, [name]: undefined }),
              className:
                "mt-2 block w-full rounded-lg border border-white/20 bg-white/[0.04] px-4 py-3 font-sans text-base text-[#f4f1ea] transition-colors hover:border-white/40 focus:border-[#6ef2c5] focus:outline-none aria-invalid:border-[#fda4af]",
            };
            return (
              <div key={name}>
                <label htmlFor={shared.id} className="text-white/80">
                  <span className="text-white/60">-d </span>
                  <span className="text-[#b6a9ff]">{name}</span>
                  <span className="text-white/60">= </span>
                  <span className="font-sans text-white/60">{label}</span>
                </label>
                {name === "message" ? (
                  <textarea rows={5} {...shared} />
                ) : (
                  <input type={type ?? "text"} autoComplete={autoComplete} {...shared} />
                )}
                {error && (
                  <p id={`contact-${name}-error`} className="mt-2 font-sans text-sm text-[#fda4af]">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="min-h-12 rounded-full bg-[#6ef2c5] px-7 font-sans font-semibold text-[#0f1115] transition-colors hover:bg-white disabled:opacity-60"
          >
            {status === "sending" ? "Sending" : "Send request"}
          </button>
          <p role="status" className="text-[13px]">
            {reply[status] && (
              <span className={status === "failed" ? "text-[#fda4af]" : "text-[#6ef2c5]"}>{reply[status]} </span>
            )}
            <span className="font-sans text-white/80">{messages[status]}</span>
          </p>
        </div>
      </div>
    </form>
  );
}
