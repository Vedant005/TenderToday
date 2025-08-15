// backend/src/middlewares/authMiddleware.ts
import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { ForbiddenError, UnauthorizedError } from "../utils/errors";
import User from "../models/user";

// Extend Express Request type to include user data
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        companyId?: number; // Include companyId if needed for quick access
      };
    }
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedError("No token provided."));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token); // This throws UnauthorizedError if invalid
    // Optionally, fetch user from DB to ensure they still exist and are active
    const user = await User.findByPk(decoded.id, {
      attributes: ["id", "email", "companyId"], // Select only necessary fields
    });

    if (!user) {
      return next(new UnauthorizedError("User not found."));
    }

    req.user = {
      id: user.id,
      email: user.email,
      companyId: user.companyId,
    }; // Attach user info to request
    next();
  } catch (error) {
    next(error); // Pass the UnauthorizedError from verifyToken or any other error
  }
};

// Middleware to check if user is associated with a company
export const companyOwnerMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || !req.user.companyId) {
    return next(new ForbiddenError("User is not associated with a company."));
  }
  next();
};

// Middleware to check if user owns a specific resource (e.g., tender, application)
// This will be used in controllers
// export const ownsResource = (resourceModel: any) => {
//   return async (req: Request, res: Response, next: NextFunction) => {
//     const resourceId = parseInt(req.params.id, 10);
//     if (isNaN(resourceId)) {
//       return next(new BadRequestError('Invalid resource ID.'));
//     }
//     const resource = await resourceModel.findByPk(resourceId);
//     if (!resource) {
//       return next(new NotFoundError('Resource not found.'));
//     }
//     // Assuming the resource has a 'companyId' or 'userId' that links to the owner
//     if (resource.companyId !== req.user?.companyId || resource.userId !== req.user?.id) {
//       return next(new ForbiddenError('You do not have permission to access this resource.'));
//     }
//     req.resource = resource; // Attach resource for controller
//     next();
//   };
// };
