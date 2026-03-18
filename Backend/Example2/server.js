require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/api", userRoutes);
// Replace with your MongoDB Atlas connection string
mongoose.connect("mongodb+srv://Nikhil:evHlCoqOHw0PMHZ2@backend.pjxs8ay.mongodb.net/?appName=backend")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
   console.log("Server running on port 5000");
});