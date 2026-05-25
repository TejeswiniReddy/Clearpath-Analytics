# ClearPath Analytics — Claude Code Context

## Project Overview
Healthcare operations dashboard for behavioral health / drug rehab facilities.
Built with Claude Code as the primary development workflow.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict)
- **UI**: shadcn/ui + Tailwind CSS
- **Charts**: Recharts
- **AI Layer**: Anthropic SDK → claude-sonnet-4-20250514
- **Backend**: AWS Bedrock (prod), Azure SQL (prod), demo JSON data (dev)
- **Compliance**: HIPAA-aware — all patient references use de-identified IDs only

## Data Model

### Patient Record
```typescript
interface Patient {
  id: string;              // PT-XXXX format
  admissionDate: string;   // ISO 8601
  dischargeDate?: string;
  primaryDiagnosis: DiagnosisCode;
  dualDiagnosis: boolean;
  lengthOfStay?: number;   // days
  insurance: InsuranceType;
  outcome: DischargeOutcome;
  counselorId: string;
  facilityId: string;
}
```

### Enums
```typescript
type DiagnosisCode = 'opioid_sud' | 'alcohol_sud' | 'stimulant_sud' | 'cannabis_sud' | 'dual_diagnosis' | 'other';
type InsuranceType = 'medicaid' | 'medicare' | 'bcbs' | 'aetna' | 'self_pay' | 'other_commercial';
type DischargeOutcome = 'completed' | 'ama' | 'transferred' | 'medical' | 'other';
```

## AI Query System
The natural-language query bar uses Claude with a structured system prompt that includes:
- Aggregated facility metrics (never individual records)
- Specific data boundaries (Claude must flag out-of-scope questions)
- Response format requirements (concise, cite numbers)

**System prompt lives in**: `src/lib/ai-system-prompt.ts`
**API route**: `src/app/api/query/route.ts`

## Key Rules for Claude Code
1. **Never log PHI** — patient IDs are safe, but never log names, DOBs, or SSNs
2. **API keys in env** — `ANTHROPIC_API_KEY` always from `.env.local`, never hardcoded
3. **Types first** — always define or import TypeScript interfaces before using data
4. **Server components by default** — only add `'use client'` when interactivity requires it
5. **API routes for AI calls** — never call Anthropic API client-side

## File Structure
```
src/
  app/
    page.tsx                  # Dashboard home
    api/
      query/route.ts          # AI query endpoint
  components/
    KPIGrid.tsx               # Summary metric cards
    AdmissionsChart.tsx       # Monthly bar chart
    DiagnosisBreakdown.tsx    # Doughnut chart
    DischargeTable.tsx        # Recent discharges table
    AIQueryBar.tsx            # Natural language query UI
  data/
    mock-patients.ts          # Dev demo data
    aggregates.ts             # Pre-computed KPIs
  lib/
    ai-system-prompt.ts       # Claude system prompt
    types.ts                  # Shared TypeScript types
```

## Dev Commands
```bash
npm run dev        # Start at localhost:3000
npm run build      # Production build
npm run lint       # ESLint check
```

## Environment Variables
```
ANTHROPIC_API_KEY=sk-ant-...   # Required for AI query bar
```
