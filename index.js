const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;
const YOUR_DOMAIN = process.env.DOMAIN || `http://localhost:${PORT}`; // Set dynamically based on environment
console.log(`Running on ${YOUR_DOMAIN}`);

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Route for the homepage (optional if using static serving)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// This is your test secret API key.
require("dotenv").config(); // Load environment variables from .env file
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // Use environment variable for your secret key

app.use(express.static("public"));

app.post("/create-checkout-session", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    line_items: [
      {
        // Provide the exact Price ID (for example, pr_1234) of the product you want to sell
        price: "price_1QOGsrJ5d4Jgirvk8QT2ViVN",
        quantity: 1,
      },
    ],
    mode: "payment",
    return_url: `${YOUR_DOMAIN}/return.html?session_id={CHECKOUT_SESSION_ID}`,
    automatic_tax: { enabled: true },
  });

  res.send({ clientSecret: session.client_secret });
});

app.get("/session-status", async (req, res) => {
  const session = await stripe.checkout.sessions.retrieve(req.query.session_id);

  res.send({
    status: session.status,
    customer_email: session.customer_details.email,
  });
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
