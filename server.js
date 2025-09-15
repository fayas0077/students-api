const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Path to students.json
const dataPath = path.join(__dirname, "data", "students.json");

// Ensure file exists
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]");
}

// ✅ Task 1: Add a new student (POST)
app.post("/api/students", (req, res) => {
  const { name, age, course, year, status } = req.body;

  if (!name || !age || !course || !year) {
    return res.status(400).json({ error: "All required fields must be provided" });
  }
  if (typeof age !== "number" || age <= 0) {
    return res.status(400).json({ error: "Age must be a number greater than 0" });
  }

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course,
    year,
    status: status || "active",
  };

  let students = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  students.push(newStudent);
  fs.writeFileSync(dataPath, JSON.stringify(students, null, 2));

  res.status(201).json(newStudent);
});

// ✅ Task 2: Get all students (GET)
app.get("/api/students", (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to read students data" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
