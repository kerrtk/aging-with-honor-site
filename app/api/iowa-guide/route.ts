import { NextResponse } from "next/server"

// Email capture for the /iowa-care-costs smoke test.
//
// Forwards each signup as JSON to IOWA_GUIDE_FORM_ENDPOINT, which can be any
// webhook that accepts a JSON POST (Formspree, Make, Zapier, a Google Apps
// Script, and so on). Set it in Vercel. Until it is set, the form says plainly
// that sign-up is not switched on, the same way /api/subscribe does. It never
// reports a success it did not receive.

const FALLBACK = "kerr.systems@gmail.com"

export async function POST(request: Request) {
  const endpoint = process.env.IOWA_GUIDE_FORM_ENDPOINT

  if (!endpoint) {
    console.error("[iowa-guide] IOWA_GUIDE_FORM_ENDPOINT is not set")
    return NextResponse.json(
      {
        ok: false,
        error: `Sign-up for this guide is not switched on yet. Please email ${FALLBACK} and we will add you by hand.`,
      },
      { status: 503 },
    )
  }

  let payload: { email?: string; question?: string }
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: "We could not read that. Please try again." },
      { status: 400 },
    )
  }

  const email = String(payload.email ?? "").trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "That email address does not look quite right." },
      { status: 400 },
    )
  }

  const question = String(payload.question ?? "").trim().slice(0, 1000)

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email,
        question,
        source: "iowa-care-costs",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
    })

    if (response.ok) {
      return NextResponse.json({ ok: true })
    }

    console.error(`[iowa-guide] endpoint responded ${response.status}`)
  } catch (error) {
    console.error("[iowa-guide] request to endpoint failed", error)
  }

  return NextResponse.json(
    {
      ok: false,
      error: `We could not save that just now. Please try again, or email ${FALLBACK}.`,
    },
    { status: 502 },
  )
}
