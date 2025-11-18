import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import router from "./routes/route";

dotenv.config();

const app=express();

app.use(express.json());
app.use(cors());

app.get("/",(req,res)=>{
    res.send("Server")
})

//routes for book
app.use("/v1",router)

export default app;