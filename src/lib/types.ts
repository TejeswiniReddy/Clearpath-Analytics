// src/lib/types.ts

export type DiagnosisCode =
  | 'opioid_sud'
  | 'alcohol_sud'
  | 'stimulant_sud'
  | 'cannabis_sud'
  | 'dual_diagnosis'
  | 'other';

export type InsuranceType =
  | 'medicaid'
  | 'medicare'
  | 'bcbs'
  | 'aetna'
  | 'self_pay'
  | 'other_commercial';

export type DischargeOutcome = 'completed' | 'ama' | 'transferred' | 'medical' | 'other';

export interface Patient {
  id: string;
  admissionDate: string;
  dischargeDate?: string;
  primaryDiagnosis: DiagnosisCode;
  dualDiagnosis: boolean;
  lengthOfStay?: number;
  insurance: InsuranceType;
  outcome?: DischargeOutcome;
  counselorId: string;
  facilityId: string;
}

export interface Counselor {
  id: string;
  name: string;
  successRate: number;
  activePatients: number;
}

export interface FacilityKPIs {
  totalAdmissions: number;
  avgLengthOfStay: number;
  dischargeSuccessRate: number;
  readmissionRate30Day: number;
  activeCensus: number;
  capacity: number;
  admissionsByMonth: { month: string; count: number }[];
  diagnosisBreakdown: { diagnosis: string; count: number; percentage: number }[];
  insuranceMix: { type: string; percentage: number }[];
  counselors: Counselor[];
}

export interface QueryRequest {
  question: string;
}

export interface QueryResponse {
  answer: string;
  dataPoints?: string[];
}
