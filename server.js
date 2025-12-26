const express = require("express");
const app = express();

// 🔥 YE LINE ROUTES SE PEHLE HONI CHAHIYE
app.use(express.json());

const resultRoute = require("./routes/result");
app.use("/result", resultRoute);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
