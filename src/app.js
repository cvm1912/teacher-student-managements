const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Basic route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

module.exports = app;




