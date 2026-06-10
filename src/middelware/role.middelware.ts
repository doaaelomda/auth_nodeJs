import type { Response, NextFunction } from "express";

interface authRequest extends Request {
  user?: any;
}
export const allowTo = (roles: string[]) => {
  return (req: authRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
};
