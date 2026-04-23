import express from 'express';
import UserRouter from "./route/userRoute.js";




const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/user",UserRouter);




export default app;