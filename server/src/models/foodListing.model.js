import mongoose from "mongoose";

const foodListingSchema= new mongoose.Schema(
    {
        restaurantId:{
                type :mongoose.Schema.Types.ObjectId,
                ref:"User",
                required : true,
                 index: true
        },
        foodName:{
            type: String,
            required : true,
            trim : true
        },
        description :{
            type:String,
            trim: true,
            default :""
        },
        quantity:{
            type: Number,
            required: true,
            min:1,
            validate:Number.isInteger
        },
        availableQuantity:{
            type:Number,
            required : true,
                min:0,
                validate:{
                    validator:Number.isInteger,
                    message:"Available quantity must be a whole number"
                }
        },
        pickupAddress:{
            type:String,
            required: true,
            trim: true
        },
        expiryTime:{
            type: Date,
            required: true
        }
    },
    {
        timestamps:true
    }
);

const FoodListing = mongoose.model("FoodListing",foodListingSchema);
export default FoodListing;