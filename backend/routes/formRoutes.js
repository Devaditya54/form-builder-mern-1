const express = require("express");
const router = express.Router();
const Form = require("../models/Form");

// 1. GET: Saare forms fetch karne ke liye (List dikhane ke liye)
router.get("/", async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 }); // Latest forms upar dikhenge
    res.json(forms);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ error: "Forms load nahi ho paye" });
  }
});

// 2. POST: Naya form create karne ke liye
router.post("/", async (req, res) => {
  try {
    const { title, fields } = req.body;
    const newForm = new Form({
      title,
      fields
    });
    await newForm.save();
    res.status(201).json(newForm);
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ error: "Form save nahi ho paya" });
  }
});

// 3. DELETE: Saare forms ek sath delete karne ke liye (Option 1)
// NOTE: Isko single delete wale route se upar rakhna zaroori hai
router.delete("/delete/all", async (req, res) => {
  try {
    await Form.deleteMany({});
    res.json({ message: "Sare forms delete ho gaye!" });
  } catch (err) {
    res.status(500).json({ error: "Sare forms delete karne mein error aaya" });
  }
});

// 4. DELETE: Ek single form delete karne ke liye (Option 2)
router.delete("/:id", async (req, res) => {
  try {
    const deletedForm = await Form.findByIdAndDelete(req.params.id);
    if (!deletedForm) {
      return res.status(404).json({ error: "Form nahi mila" });
    }
    res.json({ message: "Form delete ho gaya!" });
  } catch (err) {
    res.status(500).json({ error: "Form delete karne mein error aaya" });
  }
});

module.exports = router;