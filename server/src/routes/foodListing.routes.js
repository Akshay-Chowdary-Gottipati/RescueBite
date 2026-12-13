import express from "express";
import {
    createFoodListing,
    getAvailableFoodListings,
    getMyFoodListings
} from "../controllers/foodListing.controller.js";
import {
    authenticate,
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("restaurant"), createFoodListing);

router.get("/", authenticate, authorize("restaurant", "ngo"), getAvailableFoodListings);

router.get("/my-listings", authenticate, authorize("restaurant"), getMyFoodListings);

export default router;