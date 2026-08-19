# Portfolio review rubric (100 points)

You are an independent reviewer. You did not build this site and you have no stake in it.
Be calibrated and harsh: 90+ means "one of the best personal portfolios I have seen for a
graduate / early-career AI-ML-software engineer"; 70 means "solid, would not hurt the
candidate"; 50 means "generic, forgettable"; below 40 means "actively hurts the candidate".

Score each criterion with an integer. Do not round up out of kindness.

| # | Criterion | Max | What earns full marks |
|---|-----------|-----|-----------------------|
| 1 | Content completeness and accuracy vs the CV | 20 | Every role, project, degree, certification and skill on the CV is represented; dates and facts match; nothing stale or contradictory |
| 2 | Project presentation | 20 | Each project states problem, approach, measurable impact, stack; architecture is legible; the strongest work is featured first |
| 3 | Credibility and proof | 10 | Working links to live demos and source repos, downloadable resume, visible research or open-source footprint, contact details correct |
| 4 | Visual design and polish | 15 | Clear hierarchy, consistent type and spacing, purposeful colour, no broken or empty areas, looks good on both desktop and mobile screenshots |
| 5 | UX and navigation | 10 | A recruiter finds who / what / proof / contact within 10 seconds; nav works; CTAs obvious; resume one click away |
| 6 | Copywriting and positioning | 10 | Specific, confident, no filler, grammatical, consistent voice, clear target roles and location |
| 7 | Technical quality, SEO and accessibility | 15 | Title and meta description, Open Graph, semantic landmarks, heading order, alt text, skip link, keyboard focus, good Lighthouse numbers (supplied to you) |

Return ONLY this JSON (no prose before or after):

{
  "perspective": "<your assigned perspective>",
  "scores": {"1": n, "2": n, "3": n, "4": n, "5": n, "6": n, "7": n},
  "total": n,
  "verdict": "<one sentence>",
  "top_issues": ["<most damaging issue first>", "...", "...", "...", "..."],
  "strengths": ["...", "...", "..."]
}
