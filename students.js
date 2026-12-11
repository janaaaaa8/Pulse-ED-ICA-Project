// PulseEd team contribution — split from the original app.js without changing its code.

// Switch from an individual student profile back to the full student list.
function showStudentList() {
  document.getElementById("student-detail-panel").classList.add("hidden");
  document.getElementById("student-list-panel").classList.remove("hidden");
}

// Build the student table using the current search text and risk-level filter.
function renderStudentsTable() {
  // Read the search phrase, risk filter, table element, and current translations.
  const query = document.getElementById("student-search").value.trim().toLowerCase();
  const riskFilter = document.getElementById("risk-filter-select").value;
  const tbody = document.getElementById("students-tbody");
  const dict = i18n[lang];

  // Keep only students whose name/ID and risk level match the selected filters.
  const filtered = students.filter((s) => {
    const matchesQuery = s.name.toLowerCase().includes(query) || s.id.includes(query);
    const matchesRisk = riskFilter === "ALL" || s.risk === riskFilter;
    return matchesQuery && matchesRisk;
  });

  // Convert each matching student into a row with risk status and a View button.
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

// Display the selected student’s course marks, weighted averages, and risk flags.
function renderCourseBreakdown(student) {
  const tbody = document.getElementById("course-breakdown-tbody");
  const dict = i18n[lang];

  // Update the number of courses shown above the breakdown table.
  document.getElementById("course-count-chip").textContent =
    lang === "ar"
      ? `${student.courses.length} مقررات مسجلة`
      : `${student.courses.length} Enrolled Modules`;

  // Create one table row per course and highlight marks below the thresholds.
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

// Copy one selected course’s attendance and midterm marks into the risk simulator.
window.loadCourseIntoSimulator = function (courseIndex) {
  // Find the course in the active student’s record and stop if it does not exist.
  const course = activeStudent.courses[courseIndex];
  if (!course) return;

  // Update the simulator sliders and recalculate the risk result for this course.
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

// Open a student profile and fill its fields using the selected student’s data.
window.openStudentProfile = function (studentId) {
  // Find the requested student; use the first record as a fallback.
  activeStudent = students.find((s) => s.id === studentId) || students[0];
  const avgs = getStudentAverages(activeStudent);

  // Display the student's name, initials, ID, major, and year.
  document.getElementById("detail-avatar").textContent = activeStudent.initials;
  document.getElementById("detail-name").textContent = activeStudent.name;
  document.getElementById("detail-meta").textContent =
    `ID: ${activeStudent.id} · ${activeStudent.major} · ${activeStudent.year} (Fall 2026)`;

  // Set the risk badge style and display the student’s academic averages and plan.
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

  // Refresh the course table and load the student’s overall averages into the simulator.
  renderCourseBreakdown(activeStudent);

  simulatedModuleLabel = lang === "ar" ? "المتوسط الفصلي العام" : "Overall Semester Average";
  document.getElementById("sim-att-slider").value = avgs.attendance;
  document.getElementById("sim-mid-slider").value = avgs.midterm;
  updateSimulator();

  // Hide the student list and show the selected profile.
  document.getElementById("student-list-panel").classList.add("hidden");
  document.getElementById("student-detail-panel").classList.remove("hidden");
};
