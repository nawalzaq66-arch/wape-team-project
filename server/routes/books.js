
const express = require("express");
const mongoose = require("mongoose");
const Book = require("../models/Book");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find()
      .populate("owner", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(books);
  } catch (error) {
    console.error("Get books error:", error);
    res.status(500).json({
      message: "Failed to retrieve books"
    });
  }
});

// GET one book
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await Book.findById(req.params.id)
      .populate("owner", "name");

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(book);
  } catch (error) {
    console.error("Get book error:", error);
    res.status(500).json({
      message: "Failed to retrieve book"
    });
  }
});

// CREATE a book
router.post("/", requireAuth, async (req, res) => {
  try {
    const { title, author, category } = req.body;

    if (
      typeof title !== "string" || !title.trim() ||
      typeof author !== "string" || !author.trim() ||
      typeof category !== "string" || !category.trim()
    ) {
      return res.status(400).json({
        message: "Title, author, and category are required"
      });
    }

    const rating = req.body.rating === undefined
      ? 0
      : Number(req.body.rating);

    if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 0 and 5"
      });
    }

    const newBook = await Book.create({
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      rating,
      owner: req.userId
    });

    res.status(201).json({
      message: "Book created successfully",
      book: newBook
    });
  } catch (error) {
    console.error("Create book error:", error);
    res.status(500).json({
      message: "Failed to create book"
    });
  }
});

// UPDATE a book - owner only
router.put("/:id", requireAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await Book.findOne({
      _id: req.params.id,
      owner: req.userId
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found or you are not its owner"
      });
    }

    const updates = {};

    for (const field of ["title", "author", "category"]) {
      if (req.body[field] !== undefined) {
        if (
          typeof req.body[field] !== "string" ||
          !req.body[field].trim()
        ) {
          return res.status(400).json({
            message: `${field} cannot be empty`
          });
        }

        updates[field] = req.body[field].trim();
      }
    }

    if (req.body.rating !== undefined) {
      const rating = Number(req.body.rating);

      if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
        return res.status(400).json({
          message: "Rating must be between 0 and 5"
        });
      }

      updates.rating = rating;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    Object.assign(book, updates);
    await book.save();

    res.status(200).json({
      message: "Book updated successfully",
      book
    });
  } catch (error) {
    console.error("Update book error:", error);
    res.status(500).json({
      message: "Failed to update book"
    });
  }
});

// DELETE a book - owner only
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const deletedBook = await Book.findOneAndDelete({
      _id: req.params.id,
      owner: req.userId
    });

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found or you are not its owner"
      });
    }

    res.status(200).json({
      message: "Book deleted successfully"
    });
  } catch (error) {
    console.error("Delete book error:", error);
    res.status(500).json({
      message: "Failed to delete book"
    });
  }
});

module.exports = router;
