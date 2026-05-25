// src/app/page.tsx
// Server component — fetches KPIs server-side, renders client chart components

import { KPIGrid } from '@/components/KPIGrid';
import { AdmissionsChart } from '@/components/AdmissionsChart';
import { DischargeTable } from '@/components/DischargeTable';
import { AIQueryBar } from '@/components/AIQueryBar';
import { FACILITY_KPIS } from '@/data/aggregates';

export default function DashboardPage() {
  const kpis = FACILITY_KPIS;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-sm">
            ♥
          </div>
          <div>
            <h1 className="text-base font-medium text-gray-900 dark:text-white">ClearPath Analytics</h1>
            <p className="text-xs text-gray-400">Behavioral Health Operations · FAC-OH-001</p>
          </div>
        </div>
        <span className="text-xs text-gray-400 border border-gray-200 dark:border-zinc-700 rounded-full px-3 py-1.5 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
          De-identified demo data · HIPAA-safe
        </span>
      </div>

      {/* KPI Cards */}
      <KPIGrid kpis={kpis} />

      {/* AI Query Bar */}
      <AIQueryBar />

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <AdmissionsChart data={kpis.admissionsByMonth} />

        {/* Diagnosis breakdown — static for now, could be recharts PieChart */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5">
          <p className="text-sm font-medium text-gray-500 mb-4">Diagnosis breakdown</p>
          <div className="space-y-3">
            {kpis.diagnosisBreakdown.map((d) => (
              <div key={d.diagnosis}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-200">{d.diagnosis}</span>
                  <span className="text-gray-500">{d.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${d.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Discharge Table */}
      <DischargeTable />
    </main>
  );
}
