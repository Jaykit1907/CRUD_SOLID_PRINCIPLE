const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const apiRoutes = require("./routes/apiRoutes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());
console.log("hhii");
app.use("/", apiRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});