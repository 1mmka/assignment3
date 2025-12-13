# Books API Project

## 1. Project Description
This project is a simple RESTful API for managing a collection of books.  
Each book has the following fields:
- `id` 
- `name` 
- `author` 

The API allows you to **Create, Read, Update, and Delete (CRUD)** books stored in a local `data.json` file.

---

## 2. How to Install Dependencies
Install [Node.js](https://nodejs.org/)
Clone the repository and install dependencies:
```bash
git clone <https://github.com/1mmka/assignment1.git>
cd <assignment1>
npm install
```

---

## 3. How to Run the Server
To start the server, run:
node index.js

---

## 4. List of API Routes
| Method | Route         | Description          | Body Example                          |
| ------ | ------------- | -------------------- | ------------------------------------- |
| GET    | `/books`      | Get all books        | -                                     |
| GET    | `/books/:id`  | Get book by id       | -                                     |
| POST   | `/create`     | Add a new book       | `{ "name": "Book Name", "author": "Author Name" }` |
| PUT    | `/update/:id` | Update a book's name | `{ "updatedName": "New Name" }` |
| DELETE | `/books/:id`  | Delete a book by id  | -                                     |

---

## 5. CRUD Examples

### GET ALL BOOKS:
![img.png](images/img.png)

### GET CONCRETE BOOK BY ID
![img.png](images/img2.png)

### POST NEW BOOK
![img.png](images/img3.png)
![img.png](images/img4.png)

### UPDATE BOOK NAME
![img.png](images/img5.png)
![img.png](images/img6.png)

## DELETE BOOK BY ID
![img.png](images/img7.png)
![img_1.png](images/img_8.png)