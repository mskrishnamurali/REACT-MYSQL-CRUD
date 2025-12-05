const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const colors = require('colors');
const dotenv = require('dotenv');
const mySqlPool = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to Node.js CRUD</h1>");
});
app.use("/api/v1/student", require("./routes/studentRoutes"))

const PORT = process.env.PORT || 9090;

// MySQL connection and server start
mySqlPool.query("SELECT 1")
    .then(() => {
        // MySQL connected
        console.log("MY SQL DB CONNECTED".bgCyan.white);
        // Start server
        app.listen(PORT, () => {
            console.log(`Server is listening to ${PORT}`.bgMagenta.white);
        });
    })
    .catch((error) => {
        // Handle connection error
        console.log("Error connecting to MySQL:".bgRed.white, error.message);
    });

