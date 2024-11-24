// This is your test secret API key.

require("dotenv").config(); // Load environment variables from .env file
const PORT = process.env.PORT || 8080;

const Stripe = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY); // Use the environment variable

const express = require("express");
const app = express();
app.use(express.static("public"));

const YOUR_DOMAIN = process.env.DOMAIN || `http://localhost:${PORT}`; // Set dynamically based on environment

// app.listen(PORT, () => console.log(`Running on port ${PORT}`));

module.exports = app;
