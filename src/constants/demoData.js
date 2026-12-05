export const initialMedicines = [
  { id: "med-1", name: "Vitamin D3", dosage: "1 capsule · 1000 IU", time: "08:00", note: "After breakfast", frequency: "Daily" },
  { id: "med-2", name: "Metformin", dosage: "1 tablet · 500 mg", time: "13:00", note: "After lunch", frequency: "Daily" },
  { id: "med-3", name: "Omega 3", dosage: "1 softgel · 1000 mg", time: "20:00", note: "After dinner", frequency: "Daily" },
];
export const initialAppointments = [
  { id: "appt-1", title: "General check-up", doctor: "Dr. Sarah Ahmed", date: "2026-12-12", time: "10:30", location: "City Medical Centre" },
  { id: "appt-2", title: "Dental follow-up", doctor: "Dr. Ali Hassan", date: "2026-12-18", time: "16:00", location: "Smile Care Clinic" },
];
export const initialDoseHistory = [
  { id: "dose-1", medicineId: "med-1", name: "Vitamin D3", date: "2026-12-01", time: "08:00", status: "Taken" },
  { id: "dose-2", medicineId: "med-2", name: "Metformin", date: "2026-12-01", time: "13:00", status: "Taken" },
  { id: "dose-3", medicineId: "med-3", name: "Omega 3", date: "2026-11-30", time: "20:00", status: "Missed" },
  { id: "dose-4", medicineId: "med-1", name: "Vitamin D3", date: "2026-11-30", time: "08:00", status: "Taken" },
];
