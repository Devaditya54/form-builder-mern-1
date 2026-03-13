const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  fields: [
    {
      label: String,
      type: { type: String, enum: ["text", "number", "dropdown", "radio", "checkbox"] },
      options: [String], // Sirf dropdown aur radio ke liye kaam aayega
      required: Boolean
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Form", FormSchema);