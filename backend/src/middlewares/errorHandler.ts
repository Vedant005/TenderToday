// // backend/src/middlewares/errorHandler.ts
// import { Request, Response, NextFunction } from "express";
// import { ZodError } from "zod"; // Import ZodError
// import {
//   CustomError,
//   UnauthorizedError,
//   ForbiddenError,
//   NotFoundError,
// } from "../utils/errors";

// export const errorHandler = (
//   err: Error,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   let statusCode = 500;
//   let message = "An unexpected error occurred";
//   let errors: any[] = [];

//   if (err instanceof ZodError) {
//     statusCode = 400; // Bad Request
//     message = "Validation Error";
//     errors = err.errors.map((error) => ({
//       path: error.path.join("."),
//       message: error.message,
//     }));
//   } else if (err instanceof CustomError) {
//     statusCode = err.statusCode;
//     message = err.message;
//   } else if (err instanceof Error) {
//     message = err.message; // General error message
//   }

//   // Log the error for debugging (in production, use a proper logging system)
//   console.error(
//     "API Error:",
//     statusCode,
//     message,
//     errors.length > 0 ? errors : err
//   );

//   res.status(statusCode).json({
//     success: false,
//     message,
//     errors: errors.length > 0 ? errors : undefined,
//     stack: process.env.NODE_ENV === "development" ? err.stack : undefined, // Only send stack in development
//   });
// };
