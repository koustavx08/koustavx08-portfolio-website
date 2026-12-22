"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Send, CheckCircle, Loader2 } from "lucide-react"
import { Section, linkClass } from "@/components/section"
import { DATA } from "@/data/resume"

type FormErrors = {
  name?: string
  email?: string
  message?: string
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-card px-3.5 py-2.5 text-base sm:text-[15px] text-foreground caret-[var(--taxi-ink)] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
    hasError ? "border-destructive" : "border-input"
  }`

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const validateField = (field: keyof typeof formData, value: string): string | undefined => {
    switch (field) {
      case "name":
        if (!value.trim()) return "Name is required"
        if (value.trim().length < 2) return "Name must be at least 2 characters"
        break
      case "email":
        if (!value.trim()) return "Email is required"
        if (!/^\S+@\S+\.\S+$/.test(value)) return "Please enter a valid email"
        break
      case "message":
        if (!value.trim()) return "Message is required"
        if (value.trim().length < 10) return "Message must be at least 10 characters"
        break
    }
    return undefined
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    setSubmitError(null)
  }

  const handleBlur = (field: keyof typeof formData) => {
    const error = validateField(field, formData[field])
    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: FormErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    }

    setErrors(newErrors)

    if (newErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (newErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (newErrors.message) {
      messageRef.current?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ name: "", email: "", message: "" })
      } else {
        const data = await response.json()
        setSubmitError(data?.error || "couldn't send that :( please try again.")
      }
    } catch {
      setSubmitError("network hiccup :( check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section
      id="contact"
      title="Say hi"
      aside="chai sometime?"
      note="Hiring, building something, or running an event? Say hi :)"
    >
      <p className="mb-5 text-[15px] text-muted-foreground">
        Email{" "}
        <a href={`mailto:${DATA.contact.email}`} className={linkClass}>
          {DATA.contact.email}
        </a>{" "}
        or call{" "}
        <a href={`tel:${DATA.contact.tel.replace(/[^+\d]/g, "")}`} className={`${linkClass} tabular-nums`}>
          {DATA.contact.tel}
        </a>
        , or use the form.
      </p>

      <div>
          {isSubmitted ? (
            <div className="flex flex-col items-start rounded-2xl border border-border bg-card p-6" role="status" aria-live="polite">
              <CheckCircle className="mb-3 size-6 text-taxi-ink" aria-hidden />
              <h3 className="font-semibold text-foreground">Message sent ^_^</h3>
              <p className="mt-1 text-sm text-muted-foreground">Thanks! I&apos;ll reply within 48 hours.</p>
              <button
                type="button"
                className="mt-5 rounded-full border border-border px-4 py-1.5 text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onClick={() => setIsSubmitted(false)}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  ref={nameRef}
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass(!!errors.name)}
                  placeholder="Your name"
                />
              </Field>

              <Field id="email" label="Email" error={errors.email}>
                <input
                  ref={emailRef}
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass(!!errors.email)}
                  placeholder="your@email.com"
                />
              </Field>
              </div>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  ref={messageRef}
                  id="message"
                  name="message"
                  autoComplete="off"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`resize-none ${inputClass(!!errors.message)}`}
                  placeholder="Your message…"
                />
              </Field>

              {submitError && (
                <div className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
      </div>
    </Section>
  )
}
