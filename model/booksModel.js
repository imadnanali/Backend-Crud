import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
    },
    author: {
        type: String,
        required: true,
        trim: true,
    },
    year: {
        type: Number,
        required: true,
    },
    price: {
        required: true,
        type: Number
    },
}, { timestamps: true })

export const Book = mongoose.model("Book", bookSchema)