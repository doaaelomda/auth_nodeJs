import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.route.js";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
connectDB();

// MiddleWare
app.use(express.json());

app.get('/',(req,res)=>{
  res.send('hello in my first app by node js')
})
app.use('/api/auth',authRouter)
app.listen(port, () => {
  console.log("Server work on Port :" + port);
});
