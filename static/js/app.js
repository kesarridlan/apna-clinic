let currentDoctor = "";

const views = document.querySelectorAll(".view");
function show(id) {
  views.forEach(v => v.classList.remove("view-active"));
  document.getElementById("view-" + id).classList.add("view-active");
}

document.querySelectorAll("[data-role]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.role === "patient" ? "patient-menu" : "doctor-login"));
});
document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.goto));
});
document.querySelectorAll("[data-back]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.back));
});

function statusRow(a) {
  const cls = a.status === "Booked" ? "status-booked" : "status-cancelled";
  return `
    <div class="result-row">
      <div class="result-main">
        <span class="label">Doctor</span>${a.doctor ?? ""}
        ${a.patient !== undefined ? `&nbsp;&nbsp;<span class="label">Patient</span>${a.patient}` : ""}
        &nbsp;&nbsp;<span class="label">Time</span>${a.time}
      </div>
      <span class="status-pill ${cls}">${a.status}</span>
    </div>`;
}

// ---- Patient: book ----
document.getElementById("form-book").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const statusEl = document.getElementById("book-status");
  statusEl.textContent = "";
  statusEl.className = "form-status";

  const payload = {
    patient_name: form.patient_name.value.trim(),
    doctor_name: form.doctor_name.value.trim(),
    time_slot: form.time_slot.value.trim(),
  };

  try {
    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    statusEl.textContent = data.message;
    statusEl.classList.add(data.ok ? "ok" : "error");
    if (data.ok) form.reset();
  } catch (err) {
    statusEl.textContent = "Couldn't reach the server. Is app.py running?";
    statusEl.classList.add("error");
  }
});

// ---- Patient: my bookings ----
document.getElementById("form-lookup-patient").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = e.target.patient_name.value.trim();
  const container = document.getElementById("patient-results");
  container.innerHTML = "";

  try {
    const res = await fetch(`/api/my-bookings?patient_name=${encodeURIComponent(name)}`);
    const data = await res.json();
    container.innerHTML = data.appointments.length
      ? data.appointments.map(statusRow).join("")
      : `<p class="empty-state">No appointments found under your name.</p>`;
  } catch (err) {
    container.innerHTML = `<p class="empty-state">Couldn't reach the server. Is app.py running?</p>`;
  }
});

// ---- Doctor: login ----
document.getElementById("form-doctor-login").addEventListener("submit", (e) => {
  e.preventDefault();
  currentDoctor = e.target.doctor_name.value.trim();
  document.getElementById("doctor-menu-heading").textContent = `Dr. ${currentDoctor}`;
  show("doctor-menu");
});

// ---- Doctor: schedule ----
document.querySelector('[data-goto="schedule"]').addEventListener("click", async () => {
  document.getElementById("schedule-heading").textContent = `Dr. ${currentDoctor}'s schedule`;
  const container = document.getElementById("schedule-results");
  container.innerHTML = "";

  try {
    const res = await fetch(`/api/schedule?doctor_name=${encodeURIComponent(currentDoctor)}`);
    const data = await res.json();
    container.innerHTML = data.appointments.length
      ? data.appointments.map(statusRow).join("")
      : `<p class="empty-state">You have no appointments scheduled.</p>`;
  } catch (err) {
    container.innerHTML = `<p class="empty-state">Couldn't reach the server. Is app.py running?</p>`;
  }
});

// ---- Doctor: cancel ----
document.getElementById("form-cancel").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const statusEl = document.getElementById("cancel-status");
  statusEl.textContent = "";
  statusEl.className = "form-status";

  try {
    const res = await fetch("/api/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctor_name: currentDoctor,
        time_slot: form.time_slot.value.trim(),
      }),
    });
    const data = await res.json();
    statusEl.textContent = data.message;
    statusEl.classList.add(data.ok ? "ok" : "error");
    if (data.ok) form.reset();
  } catch (err) {
    statusEl.textContent = "Couldn't reach the server. Is app.py running?";
    statusEl.classList.add("error");
  }
});
