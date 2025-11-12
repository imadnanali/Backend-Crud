import mongoose from "mongoose";
import express from "express"
import { deleteBook, editBook, findBook, getBooks, newBook } from "../controller/bookController.js";

const router = express.Router()


router.get("/books", getBooks);
router.post("/book", newBook)
router.get("/book/:id", findBook)
router.put("/book/:id", editBook)
router.delete("/book/:id", deleteBook)

export default router