import express from "express";
import cors from "cors";
import helmet from "helmet";
import { NotFoundError } from "./utils/errors";
import { errorHandler } from "./middlewares/errorHandler";

// import authRoutes from "./modules/auth/auth.routes";
// import companyRoutes from "./modules/company/company.routes";
// import tenderRoutes from "./modules/tender/tender.routes";
// import applicationRoutes from "./modules/application/application.routes";

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());

// Health check route
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Register API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/companies", companyRoutes);
// app.use("/api/tenders", tenderRoutes);
// app.use("/api/applications", applicationRoutes);

// Handle 404 - Not Found
app.use((req, res, next) => {
  next(new NotFoundError(`Not Found - ${req.originalUrl}`));
});

// Centralized error handling
app.use(errorHandler);

export default app;
