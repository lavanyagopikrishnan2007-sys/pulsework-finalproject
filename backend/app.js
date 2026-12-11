import "dotenv/config";
import express from "express";  // routing
import helmet from "helmet";    // some security
import cookieParser from "cookie-parser"
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";
import cors from "cors";
 
const app = express();
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));
app.use(cookieParser()); //Read cookie
app.use(express.json()); //read json data from request body 
//app.use(helmet()); //add security header
app.use("/api/ai",aiRouter);
app.use(
    helmet({
        contentSecurityPolicy: false
    })
);
app.use("/api/students",studentRouter);

app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api"
    })
})  //simple api

app.get("/health",(req,res)=> {
    res.status(200).json({
        success:true,
        message:"backend is running"
    })
});

/*app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})*/
app.use(errorHandler);

export default app;
