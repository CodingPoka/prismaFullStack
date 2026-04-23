

import app from "./app.js";
import "dotenv/config";


const PORT=process.env.PORT || 3000;


app.get("/",(req,res)=>{
    res.send("This is Homepage");
})


app.listen(PORT,()=>{
    console.log(`Server is running successfully on http://localhost:${PORT}`);
})