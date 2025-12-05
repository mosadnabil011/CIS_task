import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/db.js";
import articleroutes from "./Routes/articale.Routes.js";
const app = express();
dotenv.config();
connectDB();

const PORT = process.env.PORT || 3000;  
// Middleware : JSON parsing 
app.use(express.json());
// Routes
app.use("/",articleroutes);


app.listen(PORT, () => {    
    console.log(`Server is running on port ${PORT}`);
});


