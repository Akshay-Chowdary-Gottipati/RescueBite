import express from "express";
import {
    createReservation,
    getMyReservations,
    getReceivedReservations,
    markAsCollected
} from "../controllers/reservation.controller.js";
import {
    authenticate,
    authorize
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("ngo"), createReservation);

router.get("/my-reservations", authenticate, authorize("ngo"), getMyReservations);

router.get("/received", authenticate, authorize("restaurant"), getReceivedReservations);

router.patch("/:id/collect", authenticate, authorize("restaurant"), markAsCollected);

export default router;