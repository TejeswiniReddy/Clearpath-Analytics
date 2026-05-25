// src/components/DischargeTable.tsx
import { MOCK_PATIENTS } from '@/data/mock-patients';
import { MOCK_COUNSELORS } from '@/data/mock-patients';
import type { DischargeOutcome } from '@/lib/types';

const DIAGNOSIS_LABELS: Record<string, string> = {
  opioid_sud: 'Opioid SUD',
  alcohol_sud: 'Alcohol SUD',
  stimulant_sud: 'Stimulant SUD',
  dual_diagnosis: 'Dual diagnosis',
  other: 'Other',
};

const OUTCOME_STYLES: Record<DischargeOutcome, { label: string; className: string }> = {
  completed: { label: 'Completed', className: 'bg-emerald-50 text-emerald-700' },
  ama: { label: 'AMA Discharge', className: 'bg-amber-50 text-amber-700' },
  transferred: { label: 'Transferred', className: 'bg-red-50 text-red-700' },
  medical: { label: 'Medical', className: 'bg-blue-50 text-blue-700' },
  other: { label: 'Other', className: 'bg-gray-100 text-gray-600' },
};

export function DischargeTable() {
  const discharged = MOCK_PATIENTS.filter((p) => p.dischargeDate && p.outcome);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5">
      <p className="text-sm font-medium text-gray-500 mb-4">Recent discharges</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-zinc-800">
              {['Patient ID', 'Diagnosis', 'LOS', 'Insurance', 'Outcome', 'Counselor'].map((h) => (
                <th
                  key={h}
                  className="text-left py-2 px-3 text-xs font-medium text-gray-400 uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {discharged.map((p) => {
              const counselor = MOCK_COUNSELORS.find((c) => c.id === p.counselorId);
              const outcomeStyle = p.outcome ? OUTCOME_STYLES[p.outcome] : OUTCOME_STYLES.other;
              const insurance = p.insurance.replace('_', '-').toUpperCase().replace('SELF-PAY', 'Self-pay');

              return (
                <tr key={p.id} className="border-b border-gray-50 dark:border-zinc-800 last:border-none">
                  <td className="py-2.5 px-3 font-mono text-xs text-gray-600 dark:text-gray-300">{p.id}</td>
                  <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200">
                    {DIAGNOSIS_LABELS[p.primaryDiagnosis] ?? p.primaryDiagnosis}
                  </td>
                  <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200">{p.lengthOfStay}d</td>
                  <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200">
                    {p.insurance === 'self_pay' ? 'Self-pay' : p.insurance.toUpperCase()}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${outcomeStyle.className}`}>
                      {outcomeStyle.label}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200">
                    {counselor?.name ?? p.counselorId}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
