import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
    {
        foodListingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FoodListing",
            required: true
        },
        ngoId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be a whole number"
            }
        },
        status: {
            type: String,
            enum: ["reserved", "collected"],
            default: "reserved"
        }
    },
    {
        timestamps: true
    }
);

reservationSchema.index(
    { foodListingId: 1, ngoId: 1 },
    { unique: true }
);

const Reservation = mongoose.model(
    "Reservation",
    reservationSchema
);

export default Reservation;