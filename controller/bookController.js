import { Book } from "../model/booksModel.js"

//      Get All Books
export const getBooks = async (req, res) => {
    const allBooks = await Book.find();
    console.log(allBooks)
    res.status(200).json(allBooks)
}


//       Add A New Book
export const newBook = async (req, res) => {
    const { title, author, year, price } = req.body
    if (!title || !author || !year || !price) {
        return res.status(400).json({ message: "Fill all required fields" })
    }
    const book = await Book.create({ title, author, year, price })
    console.log(book)
    res.status(200).json(book)
}

//      Find a book by id
export const findBook = async (req, res) => {
    const { id } = req.params
    console.log(id)
    if (!id) {
        return res.status(402).json({ message: "Id not provided" })
    }
    const book = await Book.findById(id)
    console.log(book)
    res.status(200).json(book)
}

//       Edit a book
export const editBook = async (req, res) => {
    try {
        const { id } = req.params
        const { title, author, year, price } = req.body
        const updateBook = await Book.findByIdAndUpdate(id, { title, author, year, price }, { new: true, runValidators: true });
        if (!updateBook) {
            return res.status(400).json({ message: "Book not found" })
        }
        console.log(updateBook)
        res.status(200).json(updateBook)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

//      Delete a book
export const deleteBook = async (req, res) => {
    try {
        const { id } = req.params
        const deletedBook = await Book.findByIdAndDelete(id)
        if (!deletedBook) {
            return res.status(400).json({ message: "Book not found" })
        }
        res.status(200).json({ message: "Book deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}