// This section was done by Yassin Ayman, ID: 19004185 - His account is suspended.

// PulseEd team contribution — split from the original app.js without changing its code.

// Create a bar chart inside the requested HTML container using the supplied data.
function drawBarChart(containerId, items, suffix = "", readoutId = "") {
  // Locate the chart area and optional hover-information area.
  const host = document.getElementById(containerId);
  const readout = readoutId ? document.getElementById(readoutId) : null;

  // Build one bar for each data item, including its value, color, and label.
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

  // When a readout exists, show the hovered bar’s details.
  if (readout) {
    host.querySelectorAll(".bar-col").forEach((col) => {
      col.addEventListener("mouseenter", () => {
        readout.textContent = col.dataset.info;
      });
    });
  }
}

// Display the selected application page and update the active navigation item.
function navigateTo(viewName) {
  // Hide all page sections before showing the requested one.
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById("view-" + viewName).classList.remove("hidden");

  // Highlight the tab that corresponds to the selected page.
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });

  // Dashboard filters should only appear on the dashboard page.
  document.getElementById("dashboard-filters").classList.toggle("hidden", viewName !== "dashboards");

  // Set the page heading using the current language.
  const dict = i18n[lang];
  const titles = {
    dashboards: lang === "ar" ? "لوحة المتابعة الرئيسية" : "Main Dashboard",
    students: dict.navStudents,
    reports: dict.reportsTitle,
    settings: dict.settingsTitle
  };
  document.getElementById("view-heading").textContent = titles[viewName] || "PulseEd";

  // When opening Students, show the list view first.
  if (viewName === "students") {
    showStudentList();
  }
}
