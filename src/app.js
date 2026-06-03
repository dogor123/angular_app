const express = require("express");
const cors = require("cors");
const personaRoutes = require("./routes/persona.routes");

const app = express();

app.use(express.json());
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type"],
    })
);

app.use("/api/personas", personaRoutes);

module.exports = app;