
let selectedAppId = null;
let applicationsData = [];

document.addEventListener("DOMContentLoaded", () => {
  loadApplications();
});

/* ================= SAVE / EDIT ================= */

document.getElementById("appForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const token = localStorage.getItem("token");

  const formData = new FormData(this);   //  IMPORTANT FIX

  let url = "/api/applications";
  let method = "POST";

  if (selectedAppId) {
    url = `/api/applications/${selectedAppId}`;
    method = "PUT";
  }

  await fetch(url, {
    method,
    headers: { "Authorization": "Bearer " + token },
    body: formData
  });

  selectedAppId = null;
  this.reset();
  loadApplications();
});

/* ================= LOAD APPLICATIONS ================= */

async function loadApplications() {
  const token = localStorage.getItem("token");

  const res = await fetch("/api/applications", {
    headers: { "Authorization": "Bearer " + token }
  });

  const data = await res.json();

  applicationsData = data;   // store globally

  appTable.innerHTML = "";

  data.forEach(app => {
    appTable.innerHTML += `
      <tr>
        <td>${app.jobTitle}</td>
        <td>${app.companyName}</td>
        <td>
          <span class="badge bg-${getStatusColor(app.status)}">
            ${app.status || "Unknown"}
          </span>
        </td>
        <td>
          <a href="/uploads/${app.resume}" target="_blank" class="btn btn-sm btn-outline-primary">View</a>
        </td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="editApp(${app.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteApp(${app.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

/* ================= STATUS BADGE ================= */

function getStatusColor(status) {
  if (!status) return "dark";
  if (status === "applied") return "secondary";
  if (status === "interviewed") return "primary";
  if (status === "offered") return "success";
  if (status === "rejected") return "danger";
  return "dark";
}

/* ================= EDIT ================= */

function editApp(id) {
  const app = applicationsData.find(a => a.id == id);

  if (!app) return;

  jobTitle.value = app.jobTitle;
  companyName.value = app.companyName;
  status.value = app.status;
  applicationDate.value = app.applicationDate;
  notes.value = app.notes;

  selectedAppId = id;
}

/* ================= DELETE ================= */

async function deleteApp(id) {
  const token = localStorage.getItem("token");

  await fetch(`/api/applications/${id}`, {
    method: "DELETE",
    headers: { "Authorization": "Bearer " + token }
  });

  loadApplications();
}

/* ================= LOGOUT ================= */

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
