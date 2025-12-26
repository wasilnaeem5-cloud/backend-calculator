const express = require("express");
const router = express.Router();

router.post("/calculate", (req, res) => {
  // 🔍 DEBUG (temporary)
  console.log("BODY:", req.body);

  if (!req.body) {
    return res.status(400).json({
      message: "Request body missing"
    });
  }

  const { name, marks } = req.body;

  if (!name || !marks) {
    return res.status(400).json({
      message: "Name and marks are required"
    });
  }

  let total = 0;
  let subjects = Object.keys(marks);

  subjects.forEach(s => total += marks[s]);

  let percentage = (total / (subjects.length * 100)) * 100;

  let grade =
    percentage >= 80 ? "A" :
    percentage >= 60 ? "B" :
    percentage >= 40 ? "C" : "Fail";

  res.json({
    studentName: name,
    totalMarks: total,
    percentage: percentage.toFixed(2),
    grade
  });
});

module.exports = router;
