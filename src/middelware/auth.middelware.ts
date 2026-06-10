import type { NextFunction, Request, Response,RequestHandler } from "express";
import jwt from "jsonwebtoken";

interface authRequest extends Request {
  user?: any;
}

export const verifyToken :RequestHandler = (
  req: authRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req?.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const token = authHeader?.split(" ")[1];

  try {
    const decoded = jwt.verify(token!, process.env.JWT_SECRET as string);
    (req as authRequest).user = decoded;
    next()
  } catch (error) {
    return res.status(403).json({message:'forbidden'})
  }
};

