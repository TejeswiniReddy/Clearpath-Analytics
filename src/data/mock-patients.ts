// src/data/mock-patients.ts
// De-identified demo data — safe for development and portfolio demos
// In production this would query Azure SQL via parameterized stored procedures

import type { Patient, Counselor } from '@/lib/types';

export const MOCK_PATIENTS: Patient[] = [
  { id: 'PT-4821', admissionDate: '2024-05-02', dischargeDate: '2024-06-02', primaryDiagnosis: 'opioid_sud', dualDiagnosis: false, lengthOfStay: 31, insurance: 'medicaid', outcome: 'completed', counselorId: 'C-01', facilityId: 'FAC-OH-001' },
  { id: 'PT-4820', admissionDate: '2024-05-10', dischargeDate: '2024-06-01', primaryDiagnosis: 'alcohol_sud', dualDiagnosis: true, lengthOfStay: 22, insurance: 'aetna', outcome: 'ama', counselorId: 'C-02', facilityId: 'FAC-OH-001' },
  { id: 'PT-4818', admissionDate: '2024-03-20', dischargeDate: '2024-05-04', primaryDiagnosis: 'dual_diagnosis', dualDiagnosis: true, lengthOfStay: 45, insurance: 'bcbs', outcome: 'completed', counselorId: 'C-01', facilityId: 'FAC-OH-001' },
  { id: 'PT-4815', admissionDate: '2024-05-15', dischargeDate: '2024-06-02', primaryDiagnosis: 'stimulant_sud', dualDiagnosis: false, lengthOfStay: 18, insurance: 'self_pay', outcome: 'transferred', counselorId: 'C-03', facilityId: 'FAC-OH-001' },
  { id: 'PT-4812', admissionDate: '2024-04-30', dischargeDate: '2024-05-29', primaryDiagnosis: 'opioid_sud', dualDiagnosis: false, lengthOfStay: 29, insurance: 'medicaid', outcome: 'completed', counselorId: 'C-02', facilityId: 'FAC-OH-001' },
  { id: 'PT-4810', admissionDate: '2024-04-01', dischargeDate: '2024-05-01', primaryDiagnosis: 'alcohol_sud', dualDiagnosis: false, lengthOfStay: 30, insurance: 'medicaid', outcome: 'completed', counselorId: 'C-04', facilityId: 'FAC-OH-001' },
  { id: 'PT-4808', admissionDate: '2024-05-20', primaryDiagnosis: 'opioid_sud', dualDiagnosis: true, insurance: 'bcbs', counselorId: 'C-01', facilityId: 'FAC-OH-001' },
  { id: 'PT-4806', admissionDate: '2024-06-01', primaryDiagnosis: 'stimulant_sud', dualDiagnosis: false, insurance: 'medicaid', counselorId: 'C-03', facilityId: 'FAC-OH-001' },
];

export const MOCK_COUNSELORS: Counselor[] = [
  { id: 'C-01', name: 'M. Torres', successRate: 78, activePatients: 12 },
  { id: 'C-02', name: 'J. Patel', successRate: 74, activePatients: 14 },
  { id: 'C-03', name: 'R. Chen', successRate: 66, activePatients: 11 },
  { id: 'C-04', name: 'D. Kim', successRate: 70, activePatients: 13 },
];
