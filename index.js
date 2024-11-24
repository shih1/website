const express = require("express");
const path = require("path");

// This is your test secret API key.
require("dotenv").config(); // Load environment variables from .env file
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // Use environment variable for your secret key

const app = express();
const PORT = process.env.PORT || 8080;
const YOUR_DOMAIN = process.env.DOMAIN || `http://localhost:${PORT}`; // Set dynamically based on environment

console.log(`hello world`);
console.log(`Running on ${YOUR_DOMAIN}`);
console.log("Environment Variables:", process.env);

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Route for the homepage (optional if using static serving)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// app.use(express.static("public"));

app.post("/create-checkout-session", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      line_items: [
        {
          price: "price_1QOGsrJ5d4Jgirvk8QT2ViVN", // Ensure this price ID is correct
          quantity: 1,
        },
      ],
      mode: "payment",
      return_url: `${YOUR_DOMAIN}/return.html?session_id={CHECKOUT_SESSION_ID}`,
      automatic_tax: { enabled: true },
    });

    res.send({ clientSecret: session.client_secret });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    res.status(500).send({ error: "Failed to create checkout session" });
  }
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
