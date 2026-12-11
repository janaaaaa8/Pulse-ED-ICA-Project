// PulseEd team contribution — split from the original app.js without changing its code.
// Feature Owner: Marwan Ahmed Kamal Ragaie | BINF 301

// Sample student records used by the dashboard, risk table, and student profiles.
const students = [
  {
    id: "20250714",
    initials: "YK",
    name: "Youssef Karim",
    major: "Business Informatics",
    year: "Year 2",
    risk: "HIGH",
    statusNote: "High Risk — Midterm < 50% in BINF 301 & FINA 201 and Attendance < 75%",
    plan: "Mandatory TA office hours assigned with TA Iman and weekly advisor check-in.",
    courses: [
      { code: "BINF 301", title: "Data Structures & Algorithms", midterm: 42, quizzes: 54, labs: 68, attendance: 66 },
      { code: "FINA 201", title: "Financial Accounting", midterm: 46, quizzes: 60, labs: 74, attendance: 70 },
      { code: "BSIN 302", title: "Database Systems", midterm: 64, quizzes: 68, labs: 78, attendance: 76 },
      { code: "MATH 110", title: "Applied Statistics", midterm: 58, quizzes: 62, labs: 72, attendance: 74 }
    ]
  },
  // Student 2: medium risk, mainly because attendance is below the required threshold.
  {
    id: "20250482",
    initials: "LH",
    name: "Lina Haddad",
    major: "Business Informatics",
    year: "Year 2",
    risk: "MEDIUM",
    statusNote: "Medium Risk — Attendance below 75% threshold in BINF 301",
    plan: "Early advisor check-in scheduled to keep midterm momentum on track.",
    courses: [
      { code: "BINF 301", title: "Data Structures & Algorithms", midterm: 54, quizzes: 62, labs: 75, attendance: 70 },
      { code: "FINA 201", title: "Financial Accounting", midterm: 61, quizzes: 68, labs: 80, attendance: 76 },
      { code: "BSIN 302", title: "Database Systems", midterm: 68, quizzes: 72, labs: 84, attendance: 82 },
      { code: "MATH 110", title: "Applied Statistics", midterm: 52, quizzes: 60, labs: 74, attendance: 72 }
    ]
  },
  // Student 3: low risk because the supplied course results meet the thresholds.
  {
    id: "20250567",
    initials: "ON",
    name: "Omar Nabil",
    major: "Business Informatics",
    year: "Year 3",
    risk: "LOW",
    statusNote: "Low Risk — Meeting all attendance and coursework targets across modules",
    plan: "No intervention required; continues standard course schedule.",
    courses: [
      { code: "BINF 301", title: "Data Structures & Algorithms", midterm: 85, quizzes: 82, labs: 90, attendance: 92 },
      { code: "FINA 201", title: "Financial Accounting", midterm: 81, quizzes: 79, labs: 88, attendance: 90 },
      { code: "BSIN 302", title: "Database Systems", midterm: 88, quizzes: 86, labs: 92, attendance: 94 },
      { code: "MATH 110", title: "Applied Statistics", midterm: 82, quizzes: 80, labs: 86, attendance: 88 }
    ]
  },
  // Student 4: medium risk, including a low midterm result in Applied Statistics.
  {
    id: "20250319",
    initials: "MN",
    name: "Maya Nasser",
    major: "Business Informatics",
    year: "Year 3",
    risk: "MEDIUM",
    statusNote: "Medium Risk — Midterm borderline (< 50%) in Applied Statistics",
    plan: "Recommended for BINF 301 & MATH 110 problem-solving clinic before next quiz.",
    courses: [
      { code: "BINF 301", title: "Data Structures & Algorithms", midterm: 55, quizzes: 66, labs: 76, attendance: 78 },
      { code: "FINA 201", title: "Financial Accounting", midterm: 60, quizzes: 65, labs: 78, attendance: 80 },
      { code: "BSIN 302", title: "Database Systems", midterm: 62, quizzes: 70, labs: 80, attendance: 82 },
      { code: "MATH 110", title: "Applied Statistics", midterm: 46, quizzes: 58, labs: 70, attendance: 71 }
    ]
  }
];

// Dashboard chart data showing the relative values of early-warning trigger categories.
const triggerBars = [
  { label: "Attendance", value: 46, color: "bar-blue" },
  { label: "Grades", value: 84, color: "bar-orange" },
  { label: "Assignments", value: 52, color: "bar-green" },
  { label: "Quizzes", value: 74, color: "bar-orange" },
  { label: "Engagement", value: 28, color: "bar-green" },
  { label: "Alerts", value: 42, color: "bar-green" }
];

// Dashboard chart data for the academic risk distribution.
const distributionBars = [
  { label: "On Track", value: 48, color: "bar-blue" },
  { label: "Low Risk", value: 78, color: "bar-orange" },
  { label: "Watchlist", value: 32, color: "bar-green" },
  { label: "Moderate", value: 54, color: "bar-blue" },
  { label: "High Risk", value: 46, color: "bar-orange" },
  { label: "Critical", value: 22, color: "bar-green" }
];

// Report chart data comparing risk values across the listed course modules.
const courseRiskBars = [
  { label: "BINF 301", value: 72, color: "bar-blue" },
  { label: "FINA 201", value: 38, color: "bar-orange" },
  { label: "BSIN 302", value: 60, color: "bar-green" },
  { label: "MATH 110", value: 44, color: "bar-blue" }
];