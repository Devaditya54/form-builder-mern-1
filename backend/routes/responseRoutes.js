const express = require("express");
const router = express.Router();
const Response = require("../models/Response");

// POST: Response save karne ke liye
router.post("/", async (req, res) => {
  try {
    console.log("Saving Response:", req.body); // Terminal mein check karne ke liye
    const newResponse = new Response(req.body);
    await newResponse.save();
    res.status(201).json(newResponse);
  } catch (err) {
    console.error("Save Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET: Saare responses dekhne ke liye (Isi se Table dikhega)
router.get("/", async (req, res) => {
  try {
    const responses = await Response.find();
    res.json(responses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;