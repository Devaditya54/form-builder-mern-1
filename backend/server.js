const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const formRoutes = require("./routes/formRoutes");
const responseRoutes = require("./routes/responseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
// Password encoded: Admin123@# -> Admin123%40%23
const MONGO_URI = "mongodb+srv://admin:Admin123%40%23@cluster0.k8xrzgr.mongodb.net/formbuilder?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Cloud MongoDB Atlas Connected Successfully!"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:");
    console.log(err.message);
  });

// --- API ROUTES ---
app.use("/api/forms", formRoutes);
app.use("/api/responses", responseRoutes);

app.get("/", (req, res) => {
  res.send("Form Builder Backend is Running! 🚀");
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});