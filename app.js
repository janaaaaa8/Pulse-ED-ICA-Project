// Feature Owner: Marwan Ahmed Kamal Ragaie | BINF 301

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

const triggerBars = [
  { label: "Attendance", value: 46, color: "bar-blue" },
  { label: "Grades", value: 84, color: "bar-orange" },
  { label: "Assignments", value: 52, color: "bar-green" },
  { label: "Quizzes", value: 74, color: "bar-orange" },
  { label: "Engagement", value: 28, color: "bar-green" },
  { label: "Alerts", value: 42, color: "bar-green" }
];

const distributionBars = [
  { label: "On Track", value: 48, color: "bar-blue" },
  { label: "Low Risk", value: 78, color: "bar-orange" },
  { label: "Watchlist", value: 32, color: "bar-green" },
  { label: "Moderate", value: 54, color: "bar-blue" },
  { label: "High Risk", value: 46, color: "bar-orange" },
  { label: "Critical", value: 22, color: "bar-green" }
];

const courseRiskBars = [
  { label: "BINF 301", value: 72, color: "bar-blue" },
  { label: "FINA 201", value: 38, color: "bar-orange" },
  { label: "BSIN 302", value: 60, color: "bar-green" },
  { label: "MATH 110", value: 44, color: "bar-blue" }
];

const i18n = {
  en: {
    brandSubtitle: "Academic Early Warning & Recovery Portal",
    darkModeBtn: "🌙 Dark Mode",
    lightModeBtn: "☀️ Light Mode",
    welcomeBack: "Welcome Back",
    loginPrompt: "Sign in with your university email and password to continue",
    emailPlaceholder: "University Email (e.g. reham@giu-uni.de)",
    passwordPlaceholder: "Password (min. 6 characters)",
    showBtn: "Show",
    hideBtn: "Hide",
    fillDemoBtn: "Fill Demo Advisor",
    forgotPassword: "Forget Password?",
    loginBtn: "Login",
    errEmail: "Please enter a valid university email address.",
    errPassword: "Password must be at least 6 characters.",
    instructorRole: "Instructor and Advisor",
    navDashboards: "Dashboards",
    navStudents: "Students",
    navReports: "Reports",
    navSettings: "Settings",
    yearAll: "Year Group: All Years",
    year2: "Year Group: Year 2",
    year3: "Year Group: Year 3",
    semFall: "Semester: Fall 2026",
    semSpring: "Semester: Spring 2026",
    kpiMonitored: "students monitored",
    kpiHighRisk: "at high risk",
    kpiPending: "pending interventions",
    kpiResolution: "Risk-Resolution Rate",
    chartTriggersTitle: "Early Warning System Triggers",
    chartTriggersSub: "Hover any bar to inspect active student counts per trigger",
    chartDistTitle: "Academic Risk Distribution",
    chartDistSub: "Cohort breakdown across non-overlapping risk tiers",
    bannerTitle: "Need to inspect individual student records?",
    bannerSub: "Open the Student List to view course-level grade breakdowns, attendance, and TA recovery actions.",
    openStudentsBtn: "Open Student List →",
    studentListTitle: "Student List",
    studentListSub: "Select View on any student row to inspect their course-level grades and risk simulator",
    filterAllRisk: "All Risk Levels",
    filterHighRisk: "High Risk",
    filterMedRisk: "Medium Risk",
    filterLowRisk: "Low Risk",
    searchStudentPlaceholder: "Search by name or Student ID...",
    colName: "Student Name",
    colId: "Student ID",
    colMajor: "Major",
    colFlaggedCourses: "Flagged Modules",
    colRisk: "Overall Status",
    colAction: "Action",
    viewBtn: "View",
    advisorText: "Advisor:",
    backToListBtn: "← Back to Student List",
    academicMetrics: "Semester Performance Summary",
    metricAttendance: "Avg. Attendance",
    metricMidterm: "Avg. Midterm",
    metricQuizzes: "Avg. Quizzes",
    metricAssign: "Avg. Labs/Assign.",
    courseBreakdownTitle: "Course-Level Grade Breakdown",
    courseBreakdownSub: "Module-by-module assessment standing (Midterm < 50% or Attendance < 75% triggers a flag)",
    colModule: "Course Module",
    colMidterm: "Midterm",
    colQuizzes: "Quizzes",
    colLabs: "Labs / Assign.",
    colAttendance: "Attendance",
    colWeighted: "Weighted Avg.",
    colStatus: "Module Flag",
    colTest: "Simulate",
    simBtnLabel: "Test",
    simTitle: "Rule-Based Risk Threshold Simulator",
    resetBtn: "Reset",
    interventionsTitle: "Interventions & Actions",
    assignTaBtn: "Assign TA Office Hours",
    scheduleAdvBtn: "Schedule Advisor Meeting",
    logSmsBtn: "Log SMS Reminder (Demo)",
    reportsTitle: "Reports and Analytics",
    reportsSub: "Course-level risk comparison and weekly post-midterm risk trend",
    exportReportBtn: "⬇ Export Report (CSV)",
    riskByCourseTitle: "Risk by Course",
    riskByCourseSub: "Percentage of enrolled students flagged at risk per module",
    riskTrendTitle: "Risk Trend Over Time",
    riskTrendSub: "Weekly flagged student index from Week 1 to Week 7",
    settingsTitle: "Settings",
    stabProfile: "Profile",
    stabNotif: "Notifications",
    stabSecurity: "Security",
    profileInfoTitle: "Profile Information",
    editProfileBtn: "Edit Profile",
    fullNameLabel: "Full Name",
    roleLabel: "Academic Role",
    saveChangesBtn: "Save Changes",
    notifPrefsTitle: "Alert & Notification Preferences",
    notifOpt1: "Email summary when a student drops below 50% on midterms",
    notifOpt2: "Flag students when attendance falls below 75%",
    notifOpt3: "Weekly digest of TA office-hour attendance",
    securityTitle: "Account & Session",
    securityDesc: "Signed in locally for BINF 301 client-side demonstration.",
    logoutBtn: "Log Out"
  },
  ar: {
    brandSubtitle: "بوابة الإنذار المبكر والمتابعة الأكاديمية للطلاب",
    darkModeBtn: "🌙 الوضع الليلي",
    lightModeBtn: "☀️ الوضع النهاري",
    welcomeBack: "مرحبًا بعودتك",
    loginPrompt: "سجّل الدخول بالبريد الجامعي وكلمة المرور للمتابعة",
    emailPlaceholder: "البريد الإلكتروني الجامعي (مثال: reham@giu-uni.de)",
    passwordPlaceholder: "كلمة المرور (6 أحرف على الأقل)",
    showBtn: "إظهار",
    hideBtn: "إخفاء",
    fillDemoBtn: "تعبئة بيانات تجريبية",
    forgotPassword: "هل نسيت كلمة المرور؟",
    loginBtn: "تسجيل الدخول",
    errEmail: "يرجى إدخال بريد إلكتروني جامعي صحيح.",
    errPassword: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
    instructorRole: "عضو هيئة تدريس ومرشد أكاديمي",
    navDashboards: "لوحة المتابعة",
    navStudents: "الطلاب",
    navReports: "التقارير",
    navSettings: "الإعدادات",
    yearAll: "الدفعة: جميع السنوات",
    year2: "الدفعة: السنة الثانية",
    year3: "الدفعة: السنة الثالثة",
    semFall: "الفصل الدراسي: خريف 2026",
    semSpring: "الفصل الدراسي: ربيع 2026",
    kpiMonitored: "طالبًا تحت المتابعة",
    kpiHighRisk: "في خطر أكاديمي مرتفع",
    kpiPending: "تدخلات قيد المتابعة",
    kpiResolution: "معدل معالجة المخاطر",
    chartTriggersTitle: "مؤشرات نظام الإنذار المبكر",
    chartTriggersSub: "مرّر المؤشر فوق أي عمود لعرض عدد الطلاب لكل مؤشر",
    chartDistTitle: "توزيع المخاطر الأكاديمية",
    chartDistSub: "توزيع الطلاب عبر مستويات الخطر غير المتداخلة",
    bannerTitle: "هل تريد مراجعة ملفات الطلاب الفردية؟",
    bannerSub: "افتح قائمة الطلاب لعرض تفصيل درجات المقررات والحضور وإجراءات الدعم.",
    openStudentsBtn: "فتح قائمة الطلاب ←",
    studentListTitle: "قائمة الطلاب",
    studentListSub: "اضغط على عرض بجانب أي طالب لفتح تفصيل درجات مقرراته",
    filterAllRisk: "جميع مستويات الخطر",
    filterHighRisk: "خطر مرتفع",
    filterMedRisk: "خطر متوسط",
    filterLowRisk: "خطر منخفض",
    searchStudentPlaceholder: "ابحث بالاسم أو الرقم الجامعي...",
    colName: "اسم الطالب",
    colId: "الرقم الجامعي",
    colMajor: "التخصص",
    colFlaggedCourses: "المقررات المحددة",
    colRisk: "الحالة العامة",
    colAction: "الإجراء",
    viewBtn: "عرض",
    advisorText: "المرشد الأكاديمي:",
    backToListBtn: "→ العودة إلى قائمة الطلاب",
    academicMetrics: "ملخص الأداء الفصلي",
    metricAttendance: "متوسط الحضور",
    metricMidterm: "متوسط منتصف الفصل",
    metricQuizzes: "متوسط الاختبارات",
    metricAssign: "متوسط المعامل",
    courseBreakdownTitle: "تفصيل الدرجات على مستوى المقررات",
    courseBreakdownSub: "أداء الطالب في كل مقرر (منتصف الفصل < 50% أو الحضور < 75% يفعّل التنبيه)",
    colModule: "المقرر الدراسي",
    colMidterm: "منتصف الفصل",
    colQuizzes: "الاختبارات",
    colLabs: "المعامل",
    colAttendance: "الحضور",
    colWeighted: "المجموع المرجح",
    colStatus: "حالة المقرر",
    colTest: "محاكاة",
    simBtnLabel: "اختبار",
    simTitle: "محاكي عتبات الخطر الأكاديمي",
    resetBtn: "إعادة ضبط",
    interventionsTitle: "التدخلات والإجراءات",
    assignTaBtn: "تعيين ساعات مكتبية مع المعيد",
    scheduleAdvBtn: "حجز لقاء مع المرشد الأكاديمي",
    logSmsBtn: "تسجيل تنبيه نصي (تجريبي)",
    reportsTitle: "التقارير والتحليلات",
    reportsSub: "مقارنة المخاطر حسب المقرر واتجاه المخاطر الأسبوعي",
    exportReportBtn: "⬇ تصدير التقرير (CSV)",
    riskByCourseTitle: "المخاطر حسب المقرر",
    riskByCourseSub: "نسبة الطلاب المحددين في دائرة الخطر لكل مقرر",
    riskTrendTitle: "تطور المخاطر بمرور الوقت",
    riskTrendSub: "مؤشر الطلاب المحددين أسبوعيًا من الأسبوع 1 إلى الأسبوع 7",
    settingsTitle: "الإعدادات",
    stabProfile: "الملف الشخصي",
    stabNotif: "الإشعارات",
    stabSecurity: "الأمان",
    profileInfoTitle: "معلومات الملف الشخصي",
    editProfileBtn: "تعديل الملف",
    fullNameLabel: "الاسم الكامل",
    roleLabel: "المسمى الأكاديمي",
    saveChangesBtn: "حفظ التغييرات",
    notifPrefsTitle: "تفضيلات التنبيهات والإشعارات",
    notifOpt1: "إرسال ملخص عند انخفاض درجة منتصف الفصل عن 50%",
    notifOpt2: "تنبيه عند انخفاض نسبة الحضور عن 75%",
    notifOpt3: "ملخص أسبوعي لحضور الساعات المكتبية",
    securityTitle: "الحساب والجلسة",
    securityDesc: "تم تسجيل الدخول محليًا لعرض مشروع مقرر BINF 301.",
    logoutBtn: "تسجيل الخروج"
  }
};

let lang = "en";
let isDarkMode = false;
let activeStudent = students[0];
let simulatedModuleLabel = "Overall Student Standing";

function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

// Compute weighted course score (40% Midterm, 25% Quizzes, 35% Labs/Assignments) & risk tier
function evaluateCourse(c) {
  const weighted = Math.round(c.midterm * 0.4 + c.quizzes * 0.25 + c.labs * 0.35);
  const lowMid = c.midterm < 50;
  const lowAtt = c.attendance < 75;
  let risk = "LOW";
  if (lowMid && lowAtt) risk = "HIGH";
  else if (lowMid || lowAtt || weighted < 60) risk = "MEDIUM";
  return { weighted, risk };
}

function getStudentAverages(student) {
  const count = student.courses.length;
  const sum = student.courses.reduce(
    (acc, c) => {
      acc.attendance += c.attendance;
      acc.midterm += c.midterm;
      acc.quizzes += c.quizzes;
      acc.labs += c.labs;
      return acc;
    },
    { attendance: 0, midterm: 0, quizzes: 0, labs: 0 }
  );
  return {
    attendance: Math.round(sum.attendance / count),
    midterm: Math.round(sum.midterm / count),
    quizzes: Math.round(sum.quizzes / count),
    labs: Math.round(sum.labs / count)
  };
}

function updateThemeButtons() {
  const dict = i18n[lang];
  const label = isDarkMode ? dict.lightModeBtn : dict.darkModeBtn;
  document.getElementById("login-theme-btn").textContent = label;
  document.getElementById("app-theme-btn").textContent = label;
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("dark-mode", isDarkMode);
  updateThemeButtons();
}

function setLanguage(newLang) {
  lang = newLang === "ar" ? "ar" : "en";
  const dict = i18n[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dict[key]) node.placeholder = dict[key];
  });

  const passInput = document.getElementById("login-password");
  document.getElementById("toggle-pass-btn").textContent =
    passInput.type === "password" ? dict.showBtn : dict.hideBtn;

  updateThemeButtons();
  renderStudentsTable();
  if (!document.getElementById("student-detail-panel").classList.contains("hidden")) {
    renderCourseBreakdown(activeStudent);
  }
  updateSimulator();
}

function drawBarChart(containerId, items, suffix = "", readoutId = "") {
  const host = document.getElementById(containerId);
  const readout = readoutId ? document.getElementById(readoutId) : null;

  host.innerHTML = items
    .map(
      (item) => `
      <div class="bar-col" data-info="${item.label}: ${item.value}${suffix}">
        <span class="bar-val-top">${item.value}${suffix}</span>
        <div class="bar-fill ${item.color}" style="height:${item.value * 1.45}px"></div>
        <span class="bar-caption">${item.label}</span>
      </div>
    `
    )
    .join("");

  if (readout) {
    host.querySelectorAll(".bar-col").forEach((col) => {
      col.addEventListener("mouseenter", () => {
        readout.textContent = col.dataset.info;
      });
    });
  }
}

function navigateTo(viewName) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById("view-" + viewName).classList.remove("hidden");

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });

  document.getElementById("dashboard-filters").classList.toggle("hidden", viewName !== "dashboards");

  const dict = i18n[lang];
  const titles = {
    dashboards: lang === "ar" ? "لوحة المتابعة الرئيسية" : "Main Dashboard",
    students: dict.navStudents,
    reports: dict.reportsTitle,
    settings: dict.settingsTitle
  };
  document.getElementById("view-heading").textContent = titles[viewName] || "PulseEd";

  if (viewName === "students") {
    showStudentList();
  }
}

function showStudentList() {
  document.getElementById("student-detail-panel").classList.add("hidden");
  document.getElementById("student-list-panel").classList.remove("hidden");
}

function renderStudentsTable() {
  const query = document.getElementById("student-search").value.trim().toLowerCase();
  const riskFilter = document.getElementById("risk-filter-select").value;
  const tbody = document.getElementById("students-tbody");
  const dict = i18n[lang];

  const filtered = students.filter((s) => {
    const matchesQuery = s.name.toLowerCase().includes(query) || s.id.includes(query);
    const matchesRisk = riskFilter === "ALL" || s.risk === riskFilter;
    return matchesQuery && matchesRisk;
  });

  tbody.innerHTML = filtered
    .map((s) => {
      const pillClass = s.risk === "HIGH" ? "high" : s.risk === "MEDIUM" ? "medium" : "low";
      const flagged = s.courses
        .filter((c) => evaluateCourse(c).risk !== "LOW")
        .map((c) => c.code);
      const flaggedLabel = flagged.length ? flagged.join(", ") : (lang === "ar" ? "لا يوجد" : "None");

      return `
        <tr>
          <td>
            <div class="student-name-cell">
              <span class="user-avatar">${s.initials}</span>
              <span>${s.name}</span>
            </div>
          </td>
          <td><strong>${s.id}</strong></td>
          <td>${s.major}</td>
          <td><span class="small-text">${flaggedLabel}</span></td>
          <td><span class="risk-pill ${pillClass}">${s.risk}</span></td>
          <td>
            <button type="button" class="outline-btn" onclick="openStudentProfile('${s.id}')">
              ${dict.viewBtn}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderCourseBreakdown(student) {
  const tbody = document.getElementById("course-breakdown-tbody");
  const dict = i18n[lang];

  document.getElementById("course-count-chip").textContent =
    lang === "ar"
      ? `${student.courses.length} مقررات مسجلة`
      : `${student.courses.length} Enrolled Modules`;

  tbody.innerHTML = student.courses
    .map((c, idx) => {
      const { weighted, risk } = evaluateCourse(c);
      const pillClass = risk === "HIGH" ? "high" : risk === "MEDIUM" ? "medium" : "low";
      const midClass = c.midterm < 50 ? "danger-text" : "";
      const attClass = c.attendance < 75 ? "danger-text" : "";

      return `
        <tr>
          <td>
            <span class="course-cell-title">${c.code}</span>
            <span class="course-cell-sub">${c.title}</span>
          </td>
          <td class="${midClass}">${c.midterm}%</td>
          <td>${c.quizzes}%</td>
          <td>${c.labs}%</td>
          <td class="${attClass}">${c.attendance}%</td>
          <td><strong>${weighted}%</strong></td>
          <td><span class="risk-pill ${pillClass}">${risk}</span></td>
          <td>
            <button type="button" class="mini-sim-btn" onclick="loadCourseIntoSimulator(${idx})">
              ${dict.simBtnLabel}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.loadCourseIntoSimulator = function (courseIndex) {
  const course = activeStudent.courses[courseIndex];
  if (!course) return;

  simulatedModuleLabel = `${course.code} (${course.title})`;
  document.getElementById("sim-att-slider").value = course.attendance;
  document.getElementById("sim-mid-slider").value = course.midterm;
  updateSimulator();

  showToast(
    lang === "ar"
      ? `تم تحميل مقرر ${course.code} في المحاكي`
      : `Loaded ${course.code} into threshold simulator`
  );
};

window.openStudentProfile = function (studentId) {
  activeStudent = students.find((s) => s.id === studentId) || students[0];
  const avgs = getStudentAverages(activeStudent);

  document.getElementById("detail-avatar").textContent = activeStudent.initials;
  document.getElementById("detail-name").textContent = activeStudent.name;
  document.getElementById("detail-meta").textContent =
    `ID: ${activeStudent.id} · ${activeStudent.major} · ${activeStudent.year} (Fall 2026)`;

  const badge = document.getElementById("detail-risk-badge");
  const pillClass = activeStudent.risk === "HIGH" ? "high" : activeStudent.risk === "MEDIUM" ? "medium" : "low";
  badge.className = `risk-pill ${pillClass}`;
  badge.textContent = `${activeStudent.risk} RISK`;

  document.getElementById("detail-att").textContent = avgs.attendance + "%";
  document.getElementById("detail-mid").textContent = avgs.midterm + "%";
  document.getElementById("detail-quiz").textContent = avgs.quizzes + "%";
  document.getElementById("detail-assign").textContent = avgs.labs + "%";
  document.getElementById("detail-status-note").textContent = activeStudent.statusNote;
  document.getElementById("detail-plan-text").textContent = activeStudent.plan;

  renderCourseBreakdown(activeStudent);

  simulatedModuleLabel = lang === "ar" ? "المتوسط الفصلي العام" : "Overall Semester Average";
  document.getElementById("sim-att-slider").value = avgs.attendance;
  document.getElementById("sim-mid-slider").value = avgs.midterm;
  updateSimulator();

  document.getElementById("student-list-panel").classList.add("hidden");
  document.getElementById("student-detail-panel").classList.remove("hidden");
};

function updateSimulator() {
  const att = Number(document.getElementById("sim-att-slider").value);
  const mid = Number(document.getElementById("sim-mid-slider").value);

  document.getElementById("sim-att-label").textContent = att + "%";
  document.getElementById("sim-mid-label").textContent = mid + "%";
  document.getElementById("sim-active-course-label").textContent =
    (lang === "ar" ? "اختبار العتبات لـ: " : "Testing thresholds for: ") + simulatedModuleLabel;

  const triggers = [];
  if (mid < 50) triggers.push(lang === "ar" ? "درجة منتصف الفصل < 50%" : "Midterm < 50%");
  if (att < 75) triggers.push(lang === "ar" ? "نسبة الحضور < 75%" : "Attendance < 75%");

  let level = lang === "ar" ? "منخفض" : "LOW RISK";
  if (triggers.length === 2) level = lang === "ar" ? "مرتفع" : "HIGH RISK";
  else if (triggers.length === 1) level = lang === "ar" ? "متوسط" : "MEDIUM RISK";

  const detail = triggers.length
    ? triggers.join(" + ")
    : lang === "ar"
    ? "جميع المؤشرات ضمن الحد الآمن"
    : "All thresholds within safe range";

  document.getElementById("sim-output-box").textContent = `${level} — ${detail}`;
}

async function loadCampusApi() {
  const pill = document.getElementById("live-api-pill");
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current=temperature_2m"
    );
    const json = await res.json();
    pill.textContent = `Cairo · ${json.current.temperature_2m}°C`;
  } catch (err) {
    pill.textContent = "Live API Ready";
  }
}

function setupListeners() {
  document.getElementById("login-theme-btn").addEventListener("click", toggleDarkMode);
  document.getElementById("app-theme-btn").addEventListener("click", toggleDarkMode);

  document.getElementById("lang-select").addEventListener("change", (e) => {
    setLanguage(e.target.value);
  });

  document.getElementById("demo-fill-btn").addEventListener("click", () => {
    document.getElementById("login-email").value = "reham@giu-uni.de";
    document.getElementById("login-password").value = "pulse2026";
    document.getElementById("login-error").classList.add("hidden");
  });

  document.getElementById("toggle-pass-btn").addEventListener("click", () => {
    const input = document.getElementById("login-password");
    const dict = i18n[lang];
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    document.getElementById("toggle-pass-btn").textContent = isHidden ? dict.hideBtn : dict.showBtn;
  });

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-password").value;
    const errBox = document.getElementById("login-error");
    const dict = i18n[lang];

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = dict.errEmail;
      errBox.classList.remove("hidden");
      return;
    }
    if (pass.length < 6) {
      errBox.textContent = dict.errPassword;
      errBox.classList.remove("hidden");
      return;
    }

    errBox.classList.add("hidden");
    document.getElementById("settings-prof-email").textContent = email;
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    navigateTo("dashboards");
  });

  document.getElementById("forgot-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم إرسال رابط استعادة كلمة المرور" : "Password reset link sent");
  });

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => navigateTo(tab.dataset.view));
  });

  document.getElementById("brand-home-btn").addEventListener("click", () => navigateTo("dashboards"));
  document.getElementById("goto-students-btn").addEventListener("click", () => navigateTo("students"));
  document.getElementById("avatar-settings-btn").addEventListener("click", () => navigateTo("settings"));
  document.getElementById("back-to-list-btn").addEventListener("click", showStudentList);

  document.getElementById("year-filter").addEventListener("change", (e) => {
    const val = e.target.value;
    document.getElementById("kpi-monitored").textContent = val === "ALL" ? "1,420" : val === "Year 2" ? "740" : "680";
    document.getElementById("kpi-high").textContent = val === "ALL" ? "84" : val === "Year 2" ? "49" : "35";
  });

  document.getElementById("student-search").addEventListener("input", renderStudentsTable);
  document.getElementById("risk-filter-select").addEventListener("change", renderStudentsTable);

  document.getElementById("sim-att-slider").addEventListener("input", updateSimulator);
  document.getElementById("sim-mid-slider").addEventListener("input", updateSimulator);
  document.getElementById("sim-reset-btn").addEventListener("click", () => {
    const avgs = getStudentAverages(activeStudent);
    simulatedModuleLabel = lang === "ar" ? "المتوسط الفصلي العام" : "Overall Semester Average";
    document.getElementById("sim-att-slider").value = avgs.attendance;
    document.getElementById("sim-mid-slider").value = avgs.midterm;
    updateSimulator();
  });

  document.getElementById("assign-ta-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم تعيين ساعات مكتبية مع المعيد" : "TA office hours assigned");
  });

  document.getElementById("schedule-adv-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم حجز موعد المرشد الأكاديمي" : "Advisor meeting scheduled");
  });

  document.getElementById("log-sms-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم تسجيل التنبيه النصي (عرض تجريبي)" : "Demo SMS reminder logged");
  });

  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const rows = ["Student ID,Name,Major,Course,Midterm,Quizzes,Labs,Attendance,Module Risk"];
    students.forEach((s) => {
      s.courses.forEach((c) => {
        const { risk } = evaluateCourse(c);
        rows.push(`${s.id},${s.name},${s.major},${c.code},${c.midterm}%,${c.quizzes}%,${c.labs}%,${c.attendance}%,${risk}`);
      });
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PulseEd_Course_Breakdown_Report.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.querySelectorAll(".trend-pt").forEach((pt) => {
    pt.addEventListener("mouseenter", () => {
      document.getElementById("trend-hover-readout").textContent = pt.dataset.label;
    });
  });

  document.querySelectorAll(".settings-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".settings-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".stab-content").forEach((c) => c.classList.add("hidden"));
      document.getElementById("stab-" + btn.dataset.stab).classList.remove("hidden");
    });
  });

  document.getElementById("edit-profile-btn").addEventListener("click", () => {
    document.getElementById("edit-profile-form").classList.toggle("hidden");
  });

  document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("edit-name-input").value.trim();
    const newRole = document.getElementById("edit-role-input").value.trim();
    if (newName) {
      document.getElementById("settings-prof-name").textContent = newName;
      document.getElementById("topbar-user-name").textContent = newName;
    }
    if (newRole) {
      document.getElementById("settings-prof-role").textContent = newRole;
    }
    document.getElementById("edit-profile-form").classList.add("hidden");
    showToast(lang === "ar" ? "تم تحديث الملف الشخصي" : "Profile updated");
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    document.getElementById("login-password").value = "";
  });

  document.getElementById("bell-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "لديك 3 تنبيهات أكاديمية نشطة" : "3 active student risk alerts");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  drawBarChart("triggers-chart", triggerBars, "", "triggers-hover-readout");
  drawBarChart("distribution-chart", distributionBars, "", "dist-hover-readout");
  drawBarChart("course-risk-chart", courseRiskBars, "%", "course-hover-readout");
  renderStudentsTable();
  setupListeners();
  setLanguage("en");
  loadCampusApi();
});