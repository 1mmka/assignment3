require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// MONGODB ATLAS CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB Connected');
}) .catch(error => {
    console.log("Connection error: ", error);
})

// BOOK SCHEME(MODEL)
const BookScheme = new mongoose.Schema({
    name: {type: String, required: true},
    author: {type: String, required: true},
    genre: {type: String, required: true},
}, { timestamps: true });

const Book = mongoose.model("Book", BookScheme);

// ENDPOINTS
app.post('/create', async (req, res) => {
    const {name, author, genre} = req.body;

    if (!name || !author || !genre) {
        return res.status(400).json({message: 'name/author/genre are required'});
    }

    try {
        const existingBook = await Book.findOne({ name: name, author: author, genre: genre });
        if (existingBook) {
            return res.status(400).json({message: 'book already exists'});
        }

        const NewBook = new Book({name, author, genre});
        await NewBook.save();
        res.status(200).json({message: 'book created'});

    } catch (error) {
        return res.status(400).json({message: error.message});
    }
});

app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: "error fetching books" });
    }
});

app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "book not found" });
        }
        res.json(book);
    } catch (err) {
        res.status(400).json({ message: "invalid ID format" });
    }
});

app.put("/update/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name, author: req.body.author, genre: req.body.genre },
            { new: true}
        );

        if (!updatedBook) {
            return res.status(404).json({ message: "book not found" });
        }
        res.json(updatedBook);
    } catch (err) {
        res.status(400).json({ message: "update failed: " + err.message });
    }
})

app.delete("/delete/:id", async (req, res) => {
    try {
        const deleteBook = await Book.findByIdAndDelete(req.params.id);
        if (!deleteBook) {
            return res.status(404).json({ message: "book not found" });
        }
        res.json({ success: true, message: "book deleted" });
    } catch (err) {
        res.status(500).json({ message: "error deleting book" });
    }
});

// SERVER
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server started on http://localhost:${PORT}`);
});