export const kpis = {
  totalStudents: 528,
  pendingFees: 125000,
  newLeads: 43,
  todayAttendance: "87%",
  monthRevenue: 372000,
  renewalsDue: 18
};

export const admissionsByMonth = [
  { month: "Jan", value: 21 },
  { month: "Feb", value: 30 },
  { month: "Mar", value: 26 },
  { month: "Apr", value: 34 },
  { month: "May", value: 39 },
  { month: "Jun", value: 44 }
];

export const collectionsByMonth = [
  { month: "Jan", value: 240000 },
  { month: "Feb", value: 265000 },
  { month: "Mar", value: 280000 },
  { month: "Apr", value: 301000 },
  { month: "May", value: 334000 },
  { month: "Jun", value: 372000 }
];

export const leadsSeed = [
  {
    id: "L-101",
    studentName: "Aarav Sharma",
    courseInterest: "JEE",
    phone: "+91 98765 11001",
    status: "New",
    followUpDate: "2026-04-24"
  },
  {
    id: "L-102",
    studentName: "Ananya Verma",
    courseInterest: "NEET",
    phone: "+91 98111 22203",
    status: "Follow-up Pending",
    followUpDate: "2026-04-23"
  },
  {
    id: "L-103",
    studentName: "Rohan Gupta",
    courseInterest: "Banking",
    phone: "+91 99555 44102",
    status: "Demo Scheduled",
    followUpDate: "2026-04-25"
  },
  {
    id: "L-104",
    studentName: "Sana Khan",
    courseInterest: "Spoken English",
    phone: "+91 88222 11089",
    status: "New",
    followUpDate: "2026-04-22"
  }
];

export const studentsSeed = [
  {
    id: "S-2101",
    name: "Priya Nair",
    batch: "Morning A",
    course: "NEET",
    joinDate: "2025-12-08",
    feesStatus: "Paid"
  },
  {
    id: "S-2102",
    name: "Vikram Singh",
    batch: "Evening C",
    course: "JEE",
    joinDate: "2026-01-11",
    feesStatus: "Due"
  },
  {
    id: "S-2103",
    name: "Sneha Iyer",
    batch: "Weekend B",
    course: "SSC",
    joinDate: "2026-02-16",
    feesStatus: "Partially Paid"
  },
  {
    id: "S-2104",
    name: "Rahul Mishra",
    batch: "Morning D",
    course: "Banking",
    joinDate: "2026-03-04",
    feesStatus: "Paid"
  },
  {
    id: "S-2105",
    name: "Megha Joshi",
    batch: "Evening A",
    course: "Spoken English",
    joinDate: "2026-03-21",
    feesStatus: "Due"
  }
];

export const feesSeed = [
  {
    receiptNo: "BF-5001",
    studentName: "Vikram Singh",
    totalFees: 68000,
    paidAmount: 40000,
    dueAmount: 28000,
    installment: "2/3",
    status: "Due"
  },
  {
    receiptNo: "BF-5002",
    studentName: "Priya Nair",
    totalFees: 72000,
    paidAmount: 72000,
    dueAmount: 0,
    installment: "3/3",
    status: "Paid"
  },
  {
    receiptNo: "BF-5003",
    studentName: "Sneha Iyer",
    totalFees: 36000,
    paidAmount: 24000,
    dueAmount: 12000,
    installment: "2/3",
    status: "Due"
  },
  {
    receiptNo: "BF-5004",
    studentName: "Rahul Mishra",
    totalFees: 42000,
    paidAmount: 42000,
    dueAmount: 0,
    installment: "3/3",
    status: "Paid"
  }
];

export const attendanceSeed = [
  { id: "S-2101", name: "Priya Nair", batch: "Morning A", present: true },
  { id: "S-2102", name: "Vikram Singh", batch: "Evening C", present: false },
  { id: "S-2103", name: "Sneha Iyer", batch: "Weekend B", present: true },
  { id: "S-2104", name: "Rahul Mishra", batch: "Morning D", present: true },
  { id: "S-2105", name: "Megha Joshi", batch: "Evening A", present: false }
];

export const noticeTemplates = [
  "Fee Due Reminder",
  "Holiday Notice",
  "Exam Notice"
];
