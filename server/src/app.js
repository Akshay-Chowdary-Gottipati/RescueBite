import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import foodListingRoutes from "./routes/foodListing.routes.js";
import reservationRoutes from "./routes/reservation.routes.js";

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/food-listings", foodListingRoutes);
app.use("/api/reservations", reservationRoutes);

app.get("/api/health", (req,res)=>{
    res.status(200).json({
        success:true,
        message:"RescueBite backend is running.."
    });
});

export default app;