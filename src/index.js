const express = require("express");
const fs = require("fs");
const app = express();

let books = JSON.parse(fs.readFileSync("../data/data.json"));
app.use(express.json());

// get all books
app.get("/books", (req, res) => {
    res.json(books);
})

// get concrete book by id
app.get("/books/:id", (req, res) => {
    const bookID = parseInt(req.params.id);
    const book = books.find(b => b.id === bookID);

    if (!book) {
        return res.status(404).json([{ message: "Book not found" }]);
    } else {
        res.json(book);
    }
})

// post book in data.json
app.post("/create", (req, res) => {

    const body = req.body;
    const name = body.name;
    const author = body.author;

    if (!name || !author) {
        return res.status(400).json({ message: "Name and author are required" });
    }

    newBook = {
        id: books[books.length-1].id + 1,
        name: name,
        author: author,
    };

    books.push(newBook);
    fs.writeFileSync("../data/data.json", JSON.stringify(books));

    res.status(201).send("Successfully created book");
})

// update book
app.put("/update/:id", (req, res) => {

    const updatedName = req.body.updatedName;

    if (!updatedName) {
        return res.status(400).json({ message: "Updated name required" });
    }

    const bookID = parseInt(req.params.id);
    const book = books.find(book => book.id === bookID);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.name = updatedName;
    fs.writeFileSync("../data/data.json", JSON.stringify(books));

    res.status(201).send("Successfully updated book");
})

// delete book
app.delete("/delete/:id", (req, res) => {
    const bookID = parseInt(req.params.id);
    book = books.find(book => book.id === bookID);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    books = books.filter(book => book.id !== bookID);
    fs.writeFileSync("../data/data.json", JSON.stringify(books));

    res.json([{success: true}]);
})

app.listen(3030, () => {
    console.log("Server started");
})