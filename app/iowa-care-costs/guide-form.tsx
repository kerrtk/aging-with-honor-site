"use client"

import { useState } from "react"
import { FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

type State =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "done" }
  | { status: "failed"; message: string }

const inputClass =
  "w-full rounded-lg border border-cream-dark bg-white px-3.5 py-2.5 font-lato text-charcoal placeholder:text-charcoal/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25"

export function GuideForm() {
  const [email, setEmail] = useState("")
  const [question, setQuestion] = useState("")
  const [state, setState] = useState<State>({ status: "idle" })

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setState({ status: "sending" })

    try {
      const response = await fetch("/api/iowa-guide", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, question }),
      })
      const data = await response.json().catch(() => ({}))

      if (response.ok && data.ok) {
        setState({ status: "done" })
        return
      }

      setState({
        status: "failed",
        message:
          data.error ??
          "Something went wrong on our end. Please email kerr.systems@gmail.com.",
      })
    } catch {
      setState({
        status: "failed",
        message: "We could not reach the server. Check your connection and try again.",
      })
    }
  }

  if (state.status === "done") {
    return (
      <div className="text-center py-6" role="status">
        <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-7 h-7 text-teal" />
        </div>
        <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">Got it. You are on the list.</h3>
        <p className="font-lato text-sm text-charcoal/65 max-w-sm mx-auto">
          The guide is with an Iowa elder-law attorney for review right now. As soon as
          that review is done, we will email the PDF to you.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <label htmlFor="guide-email" className="text-sm font-lato font-semibold text-charcoal mb-1.5 block">
          Email address
        </label>
        <input
          id="guide-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
          placeholder="you@email.com"
        />
      </div>

      <div>
        <label htmlFor="guide-question" className="text-sm font-lato font-semibold text-charcoal mb-1.5 block">
          What&apos;s your biggest question right now?{" "}
          <span className="font-normal text-charcoal/45">(optional)</span>
        </label>
        <textarea
          id="guide-question"
          name="question"
          rows={3}
          maxLength={1000}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className={inputClass}
          placeholder="For example: Mom's savings are almost gone. Will they come after the house?"
        />
      </div>

      {state.status === "failed" && (
        <div role="alert" className="flex gap-2.5 rounded-lg border border-terracotta/40 bg-terracotta/5 px-3.5 py-3">
          <AlertCircle className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" />
          <p className="font-lato text-sm text-charcoal/80">{state.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-lato font-semibold text-white transition-colors hover:bg-terracotta-dark focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:ring-offset-2 disabled:opacity-70"
      >
        {state.status === "sending" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            <FileText className="w-4 h-4" aria-hidden="true" />
            Send me the free guide
          </>
        )}
      </button>

      <p className="font-lato text-xs text-charcoal/50 text-center">
        The guide is in attorney review now. We will email it once that review is done.
        Your question helps decide what we write next. Unsubscribe any time.
      </p>
    </form>
  )
}
