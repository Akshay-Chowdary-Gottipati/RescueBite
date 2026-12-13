import mongoose from "mongoose";
import Reservation from "../models/reservation.model.js";
import FoodListing from "../models/foodListing.model.js";

export const createReservation = async (req, res) => {
    let session;

    try {
        const { foodListingId, quantity } = req.body;

        if (!mongoose.isObjectIdOrHexString(foodListingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid food listing ID"
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        session = await mongoose.startSession();

        let reservation;

        await session.withTransaction(async () => {
            const existingReservation = await Reservation.findOne({
                foodListingId,
                ngoId: req.user.id
            }).session(session);

            if (existingReservation) {
                throw new Error("Food already reserved by this NGO");
            }

            const foodListing = await FoodListing.findOneAndUpdate(
                {
                    _id: foodListingId,
                    availableQuantity: { $gte: quantity },
                    expiryTime: { $gt: new Date() }
                },
                {
                    $inc: { availableQuantity: -quantity }
                },
                {
                    new: true,
                    session
                }
            );

            if (!foodListing) {
                throw new Error("Food unavailable, expired or insufficient quantity");
            }

            reservation = new Reservation({
                foodListingId,
                ngoId: req.user.id,
                quantity
            });

            await reservation.save({ session });
        });

        return res.status(201).json({
            success: true,
            message: "Food reserved successfully",
            reservation
        });

    } catch (error) {
        if (
            error.code === 11000 ||
            error.message === "Food already reserved by this NGO"
        ) {
            return res.status(409).json({
                success: false,
                message: "Food already reserved by this NGO"
            });
        }

        if (error.message === "Food unavailable, expired or insufficient quantity") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
};

export const getMyReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find({
            ngoId: req.user.id
        })
        .populate({
            path: "foodListingId",
            populate: {
                path: "restaurantId",
                select: "name"
            }
        })
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: reservations.length,
            reservations
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getReceivedReservations = async (req, res) => {
    try {
        const foodListings = await FoodListing.find({
            restaurantId: req.user.id
        }).select("_id");

        const foodListingIds = foodListings.map(
            listing => listing._id
        );

        const reservations = await Reservation.find({
            foodListingId: { $in: foodListingIds }
        })
        .populate("foodListingId", "foodName pickupAddress expiryTime")
        .populate("ngoId", "name email")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: reservations.length,
            reservations
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const markAsCollected = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        const reservation = await Reservation.findById(id);

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found"
            });
        }

        const foodListing = await FoodListing.findById(
            reservation.foodListingId
        );

        if (!foodListing) {
            return res.status(404).json({
                success: false,
                message: "Food listing not found"
            });
        }

        if (foodListing.restaurantId.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You cannot update this reservation"
            });
        }

        const updatedReservation = await Reservation.findOneAndUpdate(
            {
                _id: id,
                status: "reserved"
            },
            {
                $set: { status: "collected" }
            },
            {
                new: true
            }
        );

        if (!updatedReservation) {
            return res.status(409).json({
                success: false,
                message: "Reservation already collected"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Reservation marked as collected",
            reservation: updatedReservation
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};