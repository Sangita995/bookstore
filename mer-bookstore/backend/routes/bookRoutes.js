const express = require('express');
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const { auth, adminAuth } = require('../middleware/auth');
const { validateBook, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Public routes - anyone can access
// GET /api/books - Get all books (with search and filter)
router.get('/', getAllBooks);

// GET /api/books/:id - Get single book by ID
router.get('/:id', getBookById);

// Admin only routes - require admin authentication
// POST /api/books - Create new book
router.post('/', adminAuth, validateBook, handleValidationErrors, createBook);

// PUT /api/books/:id - Update book
router.put('/:id', adminAuth, validateBook, handleValidationErrors, updateBook);

// DELETE /api/books/:id - Delete book
router.delete('/:id', adminAuth, deleteBook);

module.exports = router;