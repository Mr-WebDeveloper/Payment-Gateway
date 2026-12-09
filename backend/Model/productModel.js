import mongoose, { mongo } from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim:true
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 1
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    stock:{
        type: Number,
        required: true,
        min: 0,
        default: 0
    },
    isActive:{
        type: Boolean,
        default: true
    }

}, {timestamps: true});

export const Product = mongoose.model("product", productSchema);