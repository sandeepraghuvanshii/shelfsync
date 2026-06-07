const Book = require("../models/Book");
const bookController = {
  postBook: async (req, res) => {
    const { title, author } = req.body;
    const userId = req.user.userId;

    const book = new Book({
      title,
      author,
      userId,
    });
    await book.save();

    res.status(201).json({
      message: "book added successfully",
      book,
    });
  },
  getBookByUserId: async (req, res) => {
    const books = await Book.find({ userId: req.user.userId });
    res.status(200).json({
      message: "books retrieved successfully",
      books,
    });
  },
  getBooks: async (req, res) => {
    const books = await Book.find();
    res.status(200).json({
      message: "books retrieved successfully",
      books,
    });
  },
  deleteBookByUserId: async (req, res) => {
    const userId = req.user.userId;
    const { id } = req.params;
    await Book.deleteMany({ userId, _id: id });
    res.status(200).json({
      message: "books deleted successfully",
    });
  },
};
module.exports = bookController;
