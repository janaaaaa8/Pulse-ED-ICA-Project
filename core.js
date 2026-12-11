// PulseEd team contribution — split from the original app.js without changing its code.
// Shared application state: current language, theme, selected student, and simulator label.
let lang = "en";
let isDarkMode = false;
let activeStudent = students[0];
let simulatedModuleLabel = "Overall Student Standing";

// Display a temporary notification message to confirm an action to the user.
function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

// Compute weighted course score (40% Midterm, 25% Quizzes, 35% Labs/Assignments) & risk tier
// Calculate a course weighted grade and classify its academic risk level.
function evaluateCourse(c) {
  const weighted = Math.round(c.midterm * 0.4 + c.quizzes * 0.25 + c.labs * 0.35);

  // Check whether the midterm and attendance are below the project warning thresholds.
  const lowMid = c.midterm < 50;
  const lowAtt = c.attendance < 75;

  // Both failed thresholds mean HIGH risk; one failed threshold or a low average means MEDIUM.
  let risk = "LOW";
  if (lowMid && lowAtt) risk = "HIGH";
  else if (lowMid || lowAtt || weighted < 60) risk = "MEDIUM";
  return { weighted, risk };
}

// Calculate the selected student’s average marks and attendance across all courses.
function getStudentAverages(student) {
  const count = student.courses.length;

  // Add the values from each course to running totals.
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

  // Divide each total by the number of courses and round the results.
  return {
    attendance: Math.round(sum.attendance / count),
    midterm: Math.round(sum.midterm / count),
    quizzes: Math.round(sum.quizzes / count),
    labs: Math.round(sum.labs / count)
  };
}

// Update both theme buttons so their labels match the current theme.
function updateThemeButtons() {
  const dict = i18n[lang];
  const label = isDarkMode ? dict.lightModeBtn : dict.darkModeBtn;
  document.getElementById("login-theme-btn").textContent = label;
  document.getElementById("app-theme-btn").textContent = label;
}

// Switch dark mode on or off and apply the matching CSS class to the page.
function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("dark-mode", isDarkMode);
  updateThemeButtons();
}

// Change the interface language and refresh all currently visible translated content.
function setLanguage(newLang) {
  lang = newLang === "ar" ? "ar" : "en";
  const dict = i18n[lang];

  // Set the page language and direction, including right-to-left layout for Arabic.
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Replace text in elements that have a translation key.
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  // Translate input placeholders as well as normal page text.
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dict[key]) node.placeholder = dict[key];
  });

  // Refresh the password toggle label, theme buttons, and visible student/simulator content.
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