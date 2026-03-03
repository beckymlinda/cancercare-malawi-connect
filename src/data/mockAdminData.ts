export interface Patient {
  id: string;
  name: string;
  age: number;
  district: string;
  referralStatus: "active" | "completed" | "lost-to-follow-up";
  cancerType: string;
  referredBy: string;
  referredDate: string;
  facility: string;
  stage: "early" | "late";
  notes: string;
}

export interface HSAReferral {
  hsaName: string;
  district: string;
  totalReferred: number;
  activeReferrals: number;
  completedReferrals: number;
  lostToFollowUp: number;
}

export interface CostItem {
  id: string;
  testName: string;
  estimatedCostMwk: string;
  transportRange: string;
  facility: string;
}

export const mockPatients: Patient[] = [
  { id: "P-001", name: "Grace Banda", age: 45, district: "Lilongwe", referralStatus: "active", cancerType: "Breast", referredBy: "HSA Chimwemwe", referredDate: "2026-02-15", facility: "Kamuzu Central Hospital", stage: "early", notes: "Awaiting biopsy results" },
  { id: "P-002", name: "James Phiri", age: 62, district: "Blantyre", referralStatus: "completed", cancerType: "Prostate", referredBy: "HSA Mwale", referredDate: "2026-01-20", facility: "Queen Elizabeth Central Hospital", stage: "late", notes: "Treatment completed" },
  { id: "P-003", name: "Mary Kamanga", age: 38, district: "Zomba", referralStatus: "active", cancerType: "Cervical", referredBy: "HSA Ngoma", referredDate: "2026-02-28", facility: "Zomba Central Hospital", stage: "early", notes: "Scheduled for screening" },
  { id: "P-004", name: "John Mkandawire", age: 55, district: "Mzuzu City", referralStatus: "lost-to-follow-up", cancerType: "Lung", referredBy: "HSA Tembo", referredDate: "2025-12-10", facility: "Mzuzu Central Hospital", stage: "late", notes: "Patient unreachable" },
  { id: "P-005", name: "Agnes Chirwa", age: 50, district: "Mangochi", referralStatus: "active", cancerType: "Breast", referredBy: "HSA Jere", referredDate: "2026-03-01", facility: "Mangochi District Hospital", stage: "early", notes: "Initial consultation scheduled" },
  { id: "P-006", name: "Peter Gondwe", age: 67, district: "Kasungu", referralStatus: "completed", cancerType: "Colon", referredBy: "HSA Phiri", referredDate: "2025-11-05", facility: "Kasungu District Hospital", stage: "late", notes: "Referred to KCH for chemo" },
  { id: "P-007", name: "Esther Nkhata", age: 42, district: "Dedza", referralStatus: "active", cancerType: "Cervical", referredBy: "HSA Banda", referredDate: "2026-02-20", facility: "Dedza District Hospital", stage: "early", notes: "VIA positive, awaiting LEEP" },
  { id: "P-008", name: "Samuel Mbewe", age: 58, district: "Blantyre", referralStatus: "completed", cancerType: "Kaposi Sarcoma", referredBy: "HSA Mwale", referredDate: "2025-10-15", facility: "International Blantyre Cancer Centre", stage: "early", notes: "Chemo cycle completed" },
];

export const mockHSAReferrals: HSAReferral[] = [
  { hsaName: "HSA Chimwemwe", district: "Lilongwe", totalReferred: 24, activeReferrals: 8, completedReferrals: 14, lostToFollowUp: 2 },
  { hsaName: "HSA Mwale", district: "Blantyre", totalReferred: 31, activeReferrals: 5, completedReferrals: 22, lostToFollowUp: 4 },
  { hsaName: "HSA Ngoma", district: "Zomba", totalReferred: 18, activeReferrals: 6, completedReferrals: 10, lostToFollowUp: 2 },
  { hsaName: "HSA Tembo", district: "Mzuzu City", totalReferred: 15, activeReferrals: 3, completedReferrals: 9, lostToFollowUp: 3 },
  { hsaName: "HSA Jere", district: "Mangochi", totalReferred: 12, activeReferrals: 4, completedReferrals: 6, lostToFollowUp: 2 },
  { hsaName: "HSA Phiri", district: "Kasungu", totalReferred: 20, activeReferrals: 7, completedReferrals: 11, lostToFollowUp: 2 },
  { hsaName: "HSA Banda", district: "Dedza", totalReferred: 9, activeReferrals: 3, completedReferrals: 5, lostToFollowUp: 1 },
];

export const mockCostItems: CostItem[] = [
  { id: "C-1", testName: "VIA Screening", estimatedCostMwk: "Free – 5,000", transportRange: "500 – 3,000", facility: "District Hospitals" },
  { id: "C-2", testName: "Pap Smear", estimatedCostMwk: "3,000 – 10,000", transportRange: "500 – 5,000", facility: "Central Hospitals" },
  { id: "C-3", testName: "Mammography", estimatedCostMwk: "15,000 – 35,000", transportRange: "2,000 – 10,000", facility: "Cancer Centres" },
  { id: "C-4", testName: "Biopsy", estimatedCostMwk: "10,000 – 50,000", transportRange: "2,000 – 10,000", facility: "Central Hospitals" },
  { id: "C-5", testName: "PSA Test", estimatedCostMwk: "5,000 – 15,000", transportRange: "1,000 – 5,000", facility: "District Hospitals" },
  { id: "C-6", testName: "CT Scan", estimatedCostMwk: "50,000 – 150,000", transportRange: "5,000 – 20,000", facility: "Cancer Centres" },
  { id: "C-7", testName: "Chemotherapy (per cycle)", estimatedCostMwk: "100,000 – 500,000", transportRange: "5,000 – 25,000", facility: "Cancer Centres" },
];

export const referralTrendsByDistrict = [
  { district: "Lilongwe", jan: 12, feb: 15, mar: 18 },
  { district: "Blantyre", jan: 20, feb: 18, mar: 22 },
  { district: "Zomba", jan: 8, feb: 10, mar: 12 },
  { district: "Mzuzu", jan: 6, feb: 8, mar: 9 },
  { district: "Mangochi", jan: 4, feb: 5, mar: 7 },
  { district: "Kasungu", jan: 5, feb: 7, mar: 8 },
];

export const stageData = [
  { name: "Early Stage", value: 58 },
  { name: "Late Stage", value: 42 },
];

export const adminCredentials = {
  email: "admin@cancercare.mw",
  password: "admin123",
};
