import "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      userId: string;
      companyId: string | null;
      role: "COMPANY_USER" | "ADMIN";
    };
  }
}
