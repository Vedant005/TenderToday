// backend/src/types/express.d.ts
declare namespace Express {
  export interface Request {
    user?: {
      id: number;
      email: string;
      companyId?: number;
    };
    // If you implement a generic ownsResource middleware
    // resource?: any; // To attach fetched resource for convenience
  }
}
