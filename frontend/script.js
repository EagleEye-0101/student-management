// where our server lives
const API = "http://localhost:3000/api";

// the parts of the page we change
const totalEl = document.getElementById("total-count");
const msgEl = document.getElementById("message");
const rowsEl = document.getElementById("students-body");
const titleEl = document.getElementById("list-title");
const buttons = document.querySelectorAll("button");

// lock all buttons while we wait, then unlock them
function setBusy(busy) {
  buttons.forEach((b) => (b.disabled = busy));
}

// write a message on the page
// kind can be "loading", "success", "error" or empty
function setMessage(text, kind = "") {
  msgEl.textContent = text;
  msgEl.className = kind;
}

// ask the server for data
async function get(path) {
  const res = await fetch(API + path);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

// get the total number of students
async function refreshTotal() {
  try {
    const data = await get("/students/count");
    totalEl.textContent = data.count;
    return true;
  } catch {
    totalEl.textContent = "--";
    return false;
  }
}

// put one line of text in the table
function showRow(text) {
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 4;
  td.textContent = text;
  tr.appendChild(td);
  rowsEl.replaceChildren(tr);
}

// put the students in the table
function showStudents(students) {
  if (students.length === 0) {
    showRow("No students found.");
    return;
  }

  rowsEl.replaceChildren();
  for (const s of students) {
    const tr = document.createElement("tr");

    // id, name and course go in the first three boxes
    for (const value of [s.id, s.name, s.course]) {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    }

    // the last box shows the status, in green or red
    const statusTd = document.createElement("td");
    statusTd.textContent = s.status;
    statusTd.className = s.status === "Active" ? "status-active" : "status-inactive";
    tr.appendChild(statusTd);

    rowsEl.appendChild(tr);
  }
}

// ask the server for a list and show it
async function loadStudents(path, title) {
  setBusy(true);
  setMessage("Loading students...", "loading");
  showRow("Loading...");

  try {
    const students = await get(path);
    showStudents(students);
    titleEl.textContent = title;
    setMessage(
      students.length === 1 ? "1 student loaded." : students.length + " students loaded.",
      "success"
    );
  } catch {
    titleEl.textContent = "Student List";
    showRow("Could not load students. Please try again.");
    setMessage("Error: Could not load students. Make sure the backend server is running.", "error");
  }

  setBusy(false);
}

// what each button does
document.getElementById("load-all-btn").addEventListener("click", () => {
  refreshTotal();
  loadStudents("/students", "All Students");
});

document.getElementById("active-btn").addEventListener("click", () => {
  loadStudents("/students/active", "Active Students");
});

document.getElementById("inactive-btn").addEventListener("click", () => {
  loadStudents("/students/inactive", "Inactive Students");
});

// when the page opens, show the total right away
async function init() {
  setBusy(true);
  setMessage("Loading total students...", "loading");

  const ok = await refreshTotal();
  setBusy(false);

  if (ok) {
    setMessage("Ready. Click Load Students to see the list.");
  } else {
    setMessage(
      "Error: Could not load the total number of students. Make sure the backend server is running.",
      "error"
    );
  }
}

init();
