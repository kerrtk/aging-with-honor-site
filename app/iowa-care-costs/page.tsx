import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AlertTriangle, ArrowRight, ClipboardList, Home, Clock, Shield, HandHeart, CalendarSearch } from "lucide-react"
import { GuideForm } from "./guide-form"

// ─── Smoke-test landing page for the Iowa Long-Term Care guide ──────────────
//
// Unlisted: not in the header, footer, or sitemap, and always noindex.
//
// Launch flag: on Vercel production this page returns 404 until
// IOWA_CARE_COSTS_LIVE=true is set (then redeploy). Preview deployments and
// local dev always show it, so TK can review it before it goes live.
//
// Configuration (Vercel → Settings → Environment Variables):
//   IOWA_CARE_COSTS_LIVE       "true" to serve the page on production
//   STRIPE_PREORDER_URL        Stripe Payment Link for the $29 pre-order
//   IOWA_GUIDE_FORM_ENDPOINT   JSON webhook that receives email signups
//   TALLY_FORM_ID              optional; if set, a Tally embed replaces the form

const isLive =
  process.env.VERCEL_ENV !== "production" || process.env.IOWA_CARE_COSTS_LIVE === "true"

const stripeUrl = (() => {
  const url = process.env.STRIPE_PREORDER_URL?.trim()
  return url && url.startsWith("https://") ? url : null
})()

const tallyFormId = process.env.TALLY_FORM_ID?.trim() || null

export const metadata: Metadata = {
  title: "When Long-Term Care Money Runs Out in Iowa | Aging With Honor",
  description:
    "A plain-language Iowa guide to Medicaid spend-down, the 5-year look-back, estate recovery, VA benefits, paying a family caregiver, and stalled applications.",
  robots: { index: false, follow: false },
}

const inside = [
  {
    icon: Clock,
    title: "The 5-year look-back",
    body: "Iowa reviews gifts and transfers from the 60 months before an application. How the penalty is figured, the exceptions families ask about most, and why a well-meant gift can cost months of coverage.",
  },
  {
    icon: Home,
    title: "The house and estate recovery",
    body: "When the home counts and when it doesn't, why keeping it for eligibility is not the same as protecting it later, and when repayment can be delayed or waived.",
  },
  {
    icon: CalendarSearch,
    title: "Stalled applications and “Medicaid pending” billing",
    body: "What to check when an application sits undecided, how retroactive coverage works, and the questions to ask the facility billing office while you wait.",
  },
  {
    icon: Shield,
    title: "VA Aid and Attendance",
    body: "Who qualifies, the published pension ceilings, VA's own 3-year look-back, and the separate VA programs for family caregivers.",
  },
  {
    icon: HandHeart,
    title: "Getting paid as a family caregiver",
    body: "How Iowa's Elderly Waiver lets a parent self-direct care and hire a worker, what has changed in 2026, and why an informal family pay arrangement can look like a gift.",
  },
]

function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex gap-3 rounded-xl border border-terracotta/40 bg-white/90 px-4 py-3 text-left ${className}`}
    >
      <AlertTriangle className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
      <p className="font-lato text-sm text-charcoal/85 leading-relaxed">
        <strong className="text-charcoal">Information only. Not legal, tax, benefits, or financial advice.</strong>{" "}
        Rules depend on your family&apos;s facts and change often. Before you move money, transfer a
        house, or file an application, talk with Iowa HHS and an Iowa elder-law attorney.
      </p>
    </div>
  )
}

export default function IowaCareCostsPage() {
  if (!isLive) notFound()

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero + primary CTA */}
      <section className="bg-gradient-to-br from-teal to-teal-dark px-4 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <span className="text-terracotta-light text-sm font-lato font-semibold uppercase tracking-widest block mb-4">
              Iowa Long-Term Care Guide
            </span>
            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              What happens to the house and savings when long-term care money runs out in Iowa?
            </h1>
            <p className="font-lato text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              Plain-language Iowa guide covering Medicaid spend-down, the 5-year look-back, estate
              recovery, VA benefits, getting paid as a family caregiver, and what to do if a
              Medicaid application stalls.
            </p>
            <Disclaimer className="max-w-xl" />
          </div>

          <div id="get-the-guide" className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 scroll-mt-28">
            <h2 className="font-playfair text-2xl font-bold text-charcoal mb-2">
              Get the free 15-page Iowa Long-Term Care Guide (PDF)
            </h2>
            <p className="font-lato text-sm text-charcoal/65 mb-6">
              Written from Iowa HHS, Iowa Code, and VA sources, with every source named.
            </p>
            {tallyFormId ? (
              <iframe
                src={`https://tally.so/embed/${encodeURIComponent(tallyFormId)}?hideTitle=1&transparentBackground=1`}
                title="Get the free Iowa Long-Term Care Guide"
                loading="lazy"
                className="w-full min-h-[420px] border-0"
              />
            ) : (
              <GuideForm />
            )}
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="px-4 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-playfair text-3xl font-bold text-charcoal mb-3">What&apos;s inside</h2>
          <p className="font-lato text-charcoal/70 leading-relaxed mb-10 max-w-2xl">
            The questions families ask after a hospital stay, a new diagnosis, or a facility bill
            that is burning through savings. Answered in plain words, with the 2026 Iowa figures
            and where each one comes from.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {inside.map(({ icon: Icon, title, body }) => (
              <article key={title} className="bg-white rounded-2xl border border-cream-dark p-6 sm:p-7">
                <div className="w-11 h-11 rounded-full bg-teal/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-teal" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">{title}</h3>
                <p className="font-lato text-charcoal/70 leading-relaxed">{body}</p>
              </article>
            ))}
            <a
              href="#get-the-guide"
              className="flex flex-col justify-center rounded-2xl bg-teal-dark p-6 sm:p-7 text-white hover:bg-teal transition-colors"
            >
              <span className="font-playfair text-xl font-bold mb-2">Plus free local help</span>
              <span className="font-lato text-white/80 leading-relaxed mb-4">
                Where Iowa&apos;s Area Agencies on Aging and LifeLong Links fit, before any lawyer
                or application.
              </span>
              <span className="inline-flex items-center gap-2 font-lato font-semibold">
                Get the free guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Secondary CTA: pre-order demand test */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto rounded-2xl border-2 border-terracotta/50 bg-white p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-terracotta/10 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-terracotta-dark" aria-hidden="true" />
            </div>
            <span className="font-lato text-sm font-semibold uppercase tracking-widest text-terracotta-dark">
              Pre-order
            </span>
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-charcoal mb-3">
            Want a personalized Iowa CareCost Checklist? Pre-order for $29
          </h2>
          <p className="font-lato text-charcoal/70 leading-relaxed mb-6">
            A checklist built around your parent&apos;s situation: what to gather, what to ask, and in
            what order. It isn&apos;t built yet. Pre-orders tell us whether enough families want it
            for us to make it.
          </p>
          {stripeUrl ? (
            <a
              href={stripeUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-lato font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              Pre-order for $29 <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center rounded-full bg-charcoal/10 px-7 py-3.5 font-lato font-semibold text-charcoal/50"
            >
              Pre-orders open soon
            </span>
          )}
          <p className="font-lato text-sm text-charcoal/60 mt-4">
            Refundable anytime before it ships, no questions asked. Just reply to your receipt.
          </p>
        </div>
      </section>

      {/* Page footer disclaimer */}
      <section className="px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <Disclaimer />
        </div>
      </section>
    </div>
  )
}
