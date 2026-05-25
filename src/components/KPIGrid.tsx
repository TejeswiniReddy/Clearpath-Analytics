// src/components/KPIGrid.tsx
import type { FacilityKPIs } from '@/lib/types';

interface KPICardProps {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
}

function KPICard({ label, value, delta, deltaPositive }: KPICardProps) {
  return (
    <div className="bg-gray-50 dark:bg-zinc-800 rounded-xl p-4">
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-medium text-gray-900 dark:text-white">{value}</p>
      {delta && (
        <p className={`text-xs mt-1 ${deltaPositive ? 'text-emerald-600' : 'text-orange-600'}`}>
          {delta}
        </p>
      )}
    </div>
  );
}

interface Props {
  kpis: FacilityKPIs;
}

export function KPIGrid({ kpis }: Props) {
  const capacityPct = Math.round((kpis.activeCensus / kpis.capacity) * 100);

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
      <KPICard
        label="Total admissions"
        value={kpis.totalAdmissions.toLocaleString()}
        delta="↑ +14% vs prior quarter"
        deltaPositive
      />
      <KPICard
        label="Avg length of stay"
        value={`${kpis.avgLengthOfStay}d`}
        delta="↓ −1.2d vs target"
        deltaPositive={false}
      />
      <KPICard
        label="Discharge success"
        value={`${kpis.dischargeSuccessRate}%`}
        delta="↑ +3% vs last month"
        deltaPositive
      />
      <KPICard
        label="30-day readmission"
        value={`${kpis.readmissionRate30Day}%`}
        delta="↓ −2% vs benchmark"
        deltaPositive
      />
      <KPICard
        label="Active census"
        value={kpis.activeCensus.toString()}
        delta={`${capacityPct}% capacity`}
      />
    </div>
  );
}
