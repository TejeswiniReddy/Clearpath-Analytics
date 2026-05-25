// src/data/aggregates.ts
// Pre-aggregated KPIs — mirrors what a SQL stored procedure would return from Azure SQL
// In production: SELECT ... FROM vw_FacilityKPIs WHERE facility_id = @facilityId

import type { FacilityKPIs } from '@/lib/types';

export const FACILITY_KPIS: FacilityKPIs = {
  totalAdmissions: 412,
  avgLengthOfStay: 28.4,
  dischargeSuccessRate: 71,
  readmissionRate30Day: 12,
  activeCensus: 84,
  capacity: 89,

  admissionsByMonth: [
    { month: 'Jan', count: 58 },
    { month: 'Feb', count: 63 },
    { month: 'Mar', count: 71 },
    { month: 'Apr', count: 69 },
    { month: 'May', count: 82 },
    { month: 'Jun', count: 69 },
  ],

  diagnosisBreakdown: [
    { diagnosis: 'Opioid SUD', count: 140, percentage: 34 },
    { diagnosis: 'Alcohol SUD', count: 115, percentage: 28 },
    { diagnosis: 'Stimulant SUD', count: 74, percentage: 18 },
    { diagnosis: 'Other / Dual', count: 83, percentage: 20 },
  ],

  insuranceMix: [
    { type: 'Medicaid', percentage: 48 },
    { type: 'BCBS', percentage: 19 },
    { type: 'Aetna', percentage: 14 },
    { type: 'Self-pay', percentage: 12 },
    { type: 'Other', percentage: 7 },
  ],

  counselors: [
    { id: 'C-01', name: 'M. Torres', successRate: 78, activePatients: 12 },
    { id: 'C-02', name: 'J. Patel', successRate: 74, activePatients: 14 },
    { id: 'C-03', name: 'R. Chen', successRate: 66, activePatients: 11 },
    { id: 'C-04', name: 'D. Kim', successRate: 70, activePatients: 13 },
  ],
};
