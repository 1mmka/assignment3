const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Server is running");
})

app.get("/hello", (req, res) => {
    res.json([{message: "Hello from server!"}])
})

app.get("/time", (req, res) => {
    const currentServerTime = new Date().toDateString();
    res.send(currentServerTime);
})

app.get("/status", (req, res) => {
    res.status(200).json([{message: "OK"}]);
})

app.listen(3030, () => {
    console.log("Server started");
})