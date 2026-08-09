require("dotenv").config();
const express = require("express");
const cors = require("cors");
const tasksRoutes = require("./routes/tasks.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tasks", tasksRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Centralized error handler — every controller calls next(err) on failure
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
