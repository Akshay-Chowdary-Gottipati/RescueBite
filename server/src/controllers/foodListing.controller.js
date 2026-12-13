import FoodListing from "../models/foodListing.model.js";

export const createFoodListing = async (req, res) => {
    try {
        const { foodName, description, quantity, pickupAddress, expiryTime } = req.body;

        if (!foodName || !quantity || !pickupAddress || !expiryTime) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        const expiry = new Date(expiryTime);

        if (isNaN(expiry.getTime()) || expiry <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Expiry time must be a valid future date"
            });
        }

        const foodListing = await FoodListing.create({
            restaurantId: req.user.id,
            foodName,
            description,
            quantity,
            availableQuantity: quantity,
            pickupAddress,
            expiryTime: expiry
        });

        return res.status(201).json({
            success: true,
            message: "Food listing created successfully",
            foodListing
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getAvailableFoodListings = async (req, res) => {
    try {
        const foodListings = await FoodListing.find({
            availableQuantity: { $gt: 0 },
            expiryTime: { $gt: new Date() }
        })
        .populate("restaurantId", "name")
        .sort({ expiryTime: 1 });

        return res.status(200).json({
            success: true,
            count: foodListings.length,
            foodListings
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getMyFoodListings = async (req, res) => {
    try {
        const foodListings = await FoodListing.find({
            restaurantId: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: foodListings.length,
            foodListings
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};