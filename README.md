
# Clearpath-Analytics
Healthcare operations dashboard for a behavioral health facility 


I built ClearPath Analytics — a healthcare operations dashboard for a behavioral health facility — using Next.js 14, TypeScript, and an AI query layer backed by Claude. The entire project was built with Claude Code: I used a CLAUDE.md file to maintain persistent context about the data model, HIPAA constraints, and component conventions across sessions, which let Claude Code make consistent architecture decisions (e.g. keeping chart components as 'use client' and everything else server-side). The AI query bar lets operators ask plain-English questions like "which counselor has the best discharge outcomes?" and gets back specific, scoped answers — not a generic chat wrapper, but a domain-constrained analyst that flags out-of-scope questions. Claude Code cut what would've been a 3-day build to about 6 hours, and the CLAUDE.md-driven workflow is something I'd use on every production project going forward. 
=======
# ClearPath Analytics

Healthcare operations dashboard for behavioral health / drug rehabilitation facilities. Built with Next.js 14, TypeScript, and an AI-powered natural language query layer using Claude.

## What it does

- **KPI dashboard** — admissions, average length of stay, discharge outcomes, 30-day readmission rate, census vs capacity
- **AI query bar** — ask plain-English questions about facility data; Claude answers with specific numbers drawn from the dataset, and flags questions outside its scope
- **Charts** — monthly admissions bar chart (Recharts), diagnosis breakdown
- **Discharge table** — recent patient discharges with outcome badges, counselor attribution, and insurance type

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| UI | Tailwind CSS |
| Charts | Recharts |
| AI | Anthropic SDK → `claude-sonnet-4-20250514` |
| Data (dev) | De-identified JSON mock data |
| Data (prod) | Azure SQL via parameterized stored procedures |
| AI (prod) | AWS Bedrock |

## Getting started

```bash
npm install

# Add your Anthropic API key
cp .env.example .env.local
# edit .env.local → ANTHROPIC_API_KEY=sk-ant-...

npm run dev
# → http://localhost:3000
```

## How Claude Code was used

This project was built using Claude Code as the primary development workflow:

- `CLAUDE.md` gives Claude persistent context about the data model, naming conventions, HIPAA rules (no PHI logging), and file structure — so it can make consistent decisions across sessions without re-explaining the codebase
- TypeScript interfaces were scaffolded by Claude Code first, then data and component files built against them
- The AI system prompt in `src/lib/ai-system-prompt.ts` was iteratively refined through Claude Code — prompting it to tighten scope, add data boundaries, and format responses consistently
- Component boundaries (server vs client) were decided collaboratively: Claude Code suggested keeping `DischargeTable` and `KPIGrid` as server components and only adding `'use client'` to `AIQueryBar` and `AdmissionsChart`

## HIPAA notes

- All patient data in this repo is de-identified demo data — no real PHI
- API key is server-side only (`/api/query` route) — never exposed to client
- Production deployment would add: audit logging, role-based access, encrypted connections to Azure SQL, and BAA with cloud providers

## Project structure

```
src/
  app/
    page.tsx                  # Dashboard home (server component)
    api/query/route.ts        # AI query endpoint (Anthropic SDK)
  components/
    KPIGrid.tsx
    AdmissionsChart.tsx       # 'use client' — Recharts
    DischargeTable.tsx
    AIQueryBar.tsx            # 'use client' — fetch + state
  data/
    mock-patients.ts          # Dev demo patient records
    aggregates.ts             # Pre-computed facility KPIs
  lib/
    ai-system-prompt.ts       # Claude system prompt builder
    types.ts                  # Shared TypeScript interfaces
```

