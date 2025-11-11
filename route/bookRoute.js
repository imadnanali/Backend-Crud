import mongoose from "mongoose";
import express from "express"
import { findBook, getBooks, newBook } from "../controller/bookController.js";

const router = express.Router()


router.get("/books", getBooks);
router.post("/book", newBook)
router.get("/book/:id", findBook)

export default router