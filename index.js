const express = require("express");
const bodyParser = require("body-parser"); // Import body-parser

const awsServerlessExpress = require("aws-serverless-express");

const path = require("path");

// This is your test secret API key.
require("dotenv").config(); // Load environment variables from .env file
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // Use environment variable for your secret key

const app = express();
const PORT = process.env.PORT || 8080;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Route for the homepage (optional if using static serving)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
//

// Use body parser to parse JSON payloads
app.use(bodyParser.raw({ type: "application/json" }));

app.post("/webhook", (req, res) => {
  console.log("Webhook received:", req.body);
  res.status(200).send("Webhook received");
});

//wxx
// // Endpoint to handle webhooks
// app.post("/webhook", (req, res) => {
//   const sig = req.headers["stripe-signature"];
//   const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

//   let event;

//   try {
//     // Verify the webhook signature to ensure it's from Stripe
//     event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
//   } catch (err) {
//     return res.status(400).send(`Webhook error: ${err.message}`);
//   }

//   // Check if the event is payment_intent.succeeded or checkout.session.completed
//   if (
//     event.type === "payment_intent.succeeded" ||
//     event.type === "checkout.session.completed"
//   ) {
//     const paymentIntent = event.data.object;

//     // Send a confirmation email after payment success
//     sendEmail(session);
//   }
//   res.status(200).send("Webhook received");
// });

const nodemailer = require("nodemailer");

// Create a transporter object using SMTP
const transporter = nodemailer.createTransport({
  service: "gmail", // You can use other email services like Mailgun or SendGrid
  auth: {
    user: "pixel.dsp.audio@gmail.com", // Your email address
    pass: process.env.EMAIL_PASSWORD, // Your email password (consider using environment variables for security)
  },
});

const sendEmail = (session) => {
  // Set up the email content
  const mailOptions = {
    from: "pixel.dsp.audio@gmail.com", // Sender's email
    to: session.customer_email, // Recipient's email from Stripe session
    subject: "Payment Confirmation and Download Link", // Subject of the email
    text: `Thank you for your payment! Your payment ID is ${
      session.id
    }. You paid a total of ${session.amount_total / 100} USD.`, // Email body
  };

  // Send the email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log("Error sending email:", error);
    }
    console.log("Email sent: " + info.response); // Logs email sent confirmation
  });
};

module.exports = sendEmail;

// // Function to send email (you can use Nodemailer or another email service)
// const sendEmail = (paymentIntent) => {
//   // Logic to send an email
//   console.log("Payment successful:", paymentIntent);
//   // You can use services like SendGrid, Mailgun, or SMTP to send the email.
// };
// app.listen(PORT, () => console.log(`Running on port ${PORT}`));

const server = awsServerlessExpress.createServer(app);

// Export the handler function for AWS Lambda
exports.handler = (event, context) => {
  awsServerlessExpress.proxy(server, event, context);
};
