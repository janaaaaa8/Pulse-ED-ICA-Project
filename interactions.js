// PulseEd team contribution — split from the original app.js without changing its code.

// Recalculate and display the risk level based on the simulator slider values.
function updateSimulator() {
  // Read the current attendance and midterm values from the sliders.
  const att = Number(document.getElementById("sim-att-slider").value);
  const mid = Number(document.getElementById("sim-mid-slider").value);

  document.getElementById("sim-att-label").textContent = att + "%";
  document.getElementById("sim-mid-label").textContent = mid + "%";
  document.getElementById("sim-active-course-label").textContent =
    (lang === "ar" ? "اختبار العتبات لـ: " : "Testing thresholds for: ") + simulatedModuleLabel;

  // Record which warning thresholds are currently not being met.
  const triggers = [];
  if (mid < 50) triggers.push(lang === "ar" ? "درجة منتصف الفصل < 50%" : "Midterm < 50%");
  if (att < 75) triggers.push(lang === "ar" ? "نسبة الحضور < 75%" : "Attendance < 75%");

  // Convert the number of failed thresholds into LOW, MEDIUM, or HIGH risk.
  let level = lang === "ar" ? "منخفض" : "LOW RISK";
  if (triggers.length === 2) level = lang === "ar" ? "مرتفع" : "HIGH RISK";
  else if (triggers.length === 1) level = lang === "ar" ? "متوسط" : "MEDIUM RISK";

  // Prepare a short explanation of the failed thresholds or safe result.
  const detail = triggers.length
    ? triggers.join(" + ")
    : lang === "ar"
    ? "جميع المؤشرات ضمن الحد الآمن"
    : "All thresholds within safe range";

  document.getElementById("sim-output-box").textContent = `${level} — ${detail}`;
}

// Get the current Cairo temperature from the Open-Meteo public weather API.
async function loadCampusApi() {
  const pill = document.getElementById("live-api-pill");
  try {
    // Request current temperature data and read the returned JSON response.
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current=temperature_2m"
    );
    const json = await res.json();
    pill.textContent = `Cairo · ${json.current.temperature_2m}°C`;
  // Use a fallback label if the API or internet connection is unavailable.
  } catch (err) {
    pill.textContent = "Live API Ready";
  }
}

// Connect the page controls to the functions that handle their actions.
function setupListeners() {
  // Theme buttons switch the page between light and dark mode.
  document.getElementById("login-theme-btn").addEventListener("click", toggleDarkMode);
  document.getElementById("app-theme-btn").addEventListener("click", toggleDarkMode);

  // Changing the language refreshes the visible interface text.
  document.getElementById("lang-select").addEventListener("change", (e) => {
    setLanguage(e.target.value);
  });

  // Fill the login form with demonstration credentials for testing.
  document.getElementById("demo-fill-btn").addEventListener("click", () => {
    document.getElementById("login-email").value = "reham@giu-uni.de";
    document.getElementById("login-password").value = "pulse2026";
    document.getElementById("login-error").classList.add("hidden");
  });

  // Toggle password visibility and update the button label.
  document.getElementById("toggle-pass-btn").addEventListener("click", () => {
    const input = document.getElementById("login-password");
    const dict = i18n[lang];
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    document.getElementById("toggle-pass-btn").textContent = isHidden ? dict.hideBtn : dict.showBtn;
  });

  // Validate the login form before opening the main dashboard.
  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-password").value;
    const errBox = document.getElementById("login-error");
    const dict = i18n[lang];

    // Show an error if the email format is invalid or the password is too short.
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

    // A valid login hides the login screen and opens the dashboard.
    errBox.classList.add("hidden");
    document.getElementById("settings-prof-email").textContent = email;
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    navigateTo("dashboards");
  });

  // Display a demo confirmation when the forgot-password control is clicked.
  document.getElementById("forgot-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم إرسال رابط استعادة كلمة المرور" : "Password reset link sent");
  });

  // Navigation tabs and shortcut buttons open the selected page.
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => navigateTo(tab.dataset.view));
  });

  document.getElementById("brand-home-btn").addEventListener("click", () => navigateTo("dashboards"));
  document.getElementById("goto-students-btn").addEventListener("click", () => navigateTo("students"));
  document.getElementById("avatar-settings-btn").addEventListener("click", () => navigateTo("settings"));
  document.getElementById("back-to-list-btn").addEventListener("click", showStudentList);

  // Update dashboard summary numbers when the selected year group changes.
  document.getElementById("year-filter").addEventListener("change", (e) => {
    const val = e.target.value;
    document.getElementById("kpi-monitored").textContent = val === "ALL" ? "1,420" : val === "Year 2" ? "740" : "680";
    document.getElementById("kpi-high").textContent = val === "ALL" ? "84" : val === "Year 2" ? "49" : "35";
  });

  // Redraw the student table whenever the search or risk filter changes.
  document.getElementById("student-search").addEventListener("input", renderStudentsTable);
  document.getElementById("risk-filter-select").addEventListener("change", renderStudentsTable);

  // Recalculate the simulator when sliders move; Reset restores overall averages.
  document.getElementById("sim-att-slider").addEventListener("input", updateSimulator);
  document.getElementById("sim-mid-slider").addEventListener("input", updateSimulator);
  document.getElementById("sim-reset-btn").addEventListener("click", () => {
    const avgs = getStudentAverages(activeStudent);
    simulatedModuleLabel = lang === "ar" ? "المتوسط الفصلي العام" : "Overall Semester Average";
    document.getElementById("sim-att-slider").value = avgs.attendance;
    document.getElementById("sim-mid-slider").value = avgs.midterm;
    updateSimulator();
  });

  // Intervention buttons show confirmation messages in this demonstration app.
  document.getElementById("assign-ta-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم تعيين ساعات مكتبية مع المعيد" : "TA office hours assigned");
  });

  document.getElementById("schedule-adv-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم حجز موعد المرشد الأكاديمي" : "Advisor meeting scheduled");
  });

  document.getElementById("log-sms-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "تم تسجيل التنبيه النصي (عرض تجريبي)" : "Demo SMS reminder logged");
  });

  // Export all student course results into a CSV file the user can download.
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

  // Update the report chart readout when the user hovers over a trend point.
  document.querySelectorAll(".trend-pt").forEach((pt) => {
    pt.addEventListener("mouseenter", () => {
      document.getElementById("trend-hover-readout").textContent = pt.dataset.label;
    });
  });

  // Show the selected settings panel and hide the other settings panels.
  document.querySelectorAll(".settings-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".settings-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".stab-content").forEach((c) => c.classList.add("hidden"));
      document.getElementById("stab-" + btn.dataset.stab).classList.remove("hidden");
    });
  });

  // Open the profile editor and save updated name or role values.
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

  // Log out by returning to the login screen and clearing the password field.
  document.getElementById("logout-btn").addEventListener("click", () => {
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    document.getElementById("login-password").value = "";
  });

  // Show a demonstration notification message when the bell is clicked.
  document.getElementById("bell-btn").addEventListener("click", () => {
    showToast(lang === "ar" ? "لديك 3 تنبيهات أكاديمية نشطة" : "3 active student risk alerts");
  });
}

// Wait until the HTML is loaded before drawing charts and attaching event listeners.
document.addEventListener("DOMContentLoaded", () => {
  // Draw the dashboard and report charts using the data from Member 2.
  drawBarChart("triggers-chart", triggerBars, "", "triggers-hover-readout");
  drawBarChart("distribution-chart", distributionBars, "", "dist-hover-readout");
  drawBarChart("course-risk-chart", courseRiskBars, "%", "course-hover-readout");

  // Render the initial student list, connect controls, set English, and load the API.
  renderStudentsTable();
  setupListeners();
  setLanguage("en");
  loadCampusApi();
});
