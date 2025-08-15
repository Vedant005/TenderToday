// backend/src/utils/jwt.ts
import jwt from "jsonwebtoken";
import config from "../config";
import { UnauthorizedError } from "./errors";

const JWT_SECRET = config.JWT_SECRET;
const JWT_EXPIRES_IN = "1h"; // Example: Token expires in 1 hour

interface JwtPayload {
  id: number;
  email: string;
  companyId?: number; // Optional, if you want to include company ID in token
  // Add other necessary payload data
}

export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = (token: string): JwtPayload => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch (error) {
    throw new UnauthorizedError("Invalid or expired token.");
  }
};
