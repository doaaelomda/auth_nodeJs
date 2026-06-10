import express from "express";
import { getUser, loginUser, registerUser } from "../controllers/auth.controll.js";
import { verifyToken } from "../middelware/auth.middelware.js";
import { allowTo } from "../middelware/role.middelware.js";

const authRouter = express.Router();

// registerUser
authRouter.post("/register", registerUser);

// loginUser
authRouter.post("/login", loginUser);

// protected
authRouter.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
  });
});

// roles
authRouter.get("/admin", verifyToken, allowTo(["admin"]), (req, res) => {
  res.json({
    message: "you are admin",
  });
});

// protected
authRouter.get("/me",verifyToken, getUser);
 
export default authRouter;
