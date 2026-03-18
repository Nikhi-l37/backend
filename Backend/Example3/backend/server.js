require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use("/uploads", express.static("uploads"));
const authRoutes = require("./routes/authRoutes");

// const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use("/auth", authRoutes);
    
app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});