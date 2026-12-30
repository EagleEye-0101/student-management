const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// let the page talk to us, but only from port 5500
app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"]
  })
);

// our students. we keep them in a list, not in a database
const students = [
  { id: 1, name: "Rahul", course: "MERN", status: "Active" },
  { id: 2, name: "Priya", course: "Java", status: "Active" },
  { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
  { id: 4, name: "Sneha", course: "Python", status: "Active" }
];

// give back all the students
app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

// give back only the active students
app.get("/api/students/active", (req, res) => {
  const activeStudents = students.filter((student) => student.status === "Active");
  res.status(200).json(activeStudents);
});

// give back only the inactive students
app.get("/api/students/inactive", (req, res) => {
  const inactiveStudents = students.filter((student) => student.status === "Inactive");
  res.status(200).json(inactiveStudents);
});

// say how many students we have
app.get("/api/students/count", (req, res) => {
  res.status(200).json({ count: students.length });
});

// if the address is not known, say "not found"
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
