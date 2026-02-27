const express = require('express');
const router = express.Router();
router.get("/", (req, res) => {
    res.json({ message: "Hello World" });
}
); // this file for defining the routes and exporting the router to be used in app.js