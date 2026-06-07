const express = require("express");
const bookController = require("../controller/book.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/book", authMiddleware, bookController.postBook);
router.get("/books", bookController.getBooks);
router.get("/user/books/", authMiddleware, bookController.getBookByUserId);
router.delete(
  "/user/delete/book/:id",
  authMiddleware,
  bookController.deleteBookByUserId,
);

module.exports = router;
