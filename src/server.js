import express from "express";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";
import taskRoutes from "./routes/task.routes.js";

import { swaggerDocs } from "./docs/swagger.js";

dotenv.config();

const app = express();

app.use(express.json());

/**
 * TEST ROUTE
 */
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

/**
 * ROUTES
 */
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

/**
 * SWAGGER / OPENAPI DOCS
 * Must be AFTER routes
 */
swaggerDocs(app);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});