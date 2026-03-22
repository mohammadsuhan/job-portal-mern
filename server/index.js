// index.js

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/job");
const applicationRoutes = require("./routes/application");


const app = express();

// ================= MIDDLEWARE =================
app.use(express.json());   // read JSON body
app.use(cors());           // allow requests

// ================= DATABASE =================
connectDB();

// ================= ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// ================= TEST ROUTES =================
app.get("/", (req, res) => {
    res.send("API is running...");
});

app.get("/about", (req, res) => {
    res.send("This is job portal backend");
});

// ================= SERVER =================
app.listen(5001, () => {
    console.log("Server running on port 5001");
});