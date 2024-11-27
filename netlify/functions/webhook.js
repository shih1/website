// Import Nodemailer for sending emails
const nodemailer = require("nodemailer");

// Function to send email
const sendEmail = (session) => {
  console.log("creating options Email:");

  console.log("CustomerEmail:", session.customer_details.email);

  // javascript;
  const sgMail = require("@sendgrid/mail");
  // console.log(process.env.SEND_GRID_API_KEY);
  sgMail.setApiKey(process.env.SEND_GRID_API_KEY);

  const msg = {
    to: session.customer_details.email, // Change to your recipient
    from: "pixel@pixel-dsp.com", // Change to your verified sender
    subject: "Sending with SendGrid is Fun",
    text: "and easy to do anywhere, even with Node.js",
    html: "<strong>and easy to do anywhere, even with Node.js</strong>",
  };

  sgMail
    .send(msg)
    .then(() => {
      console.log("Email sent");
    })
    .catch((error) => {
      console.error(error);
    });

  // // Create a transporter using SendGrid's SMTP settings

  // // Configure the transporter using SendGrid's SMTP settings
  // const transporter = nodemailer.createTransport({
  //   host: "smtp.sendgrid.net", // SendGrid SMTP server
  //   port: 587, // Port for TLS
  //   secure: false, // Set to true for port 465 (SSL), otherwise false
  //   auth: {
  //     user: "apikey", // Use 'apikey' as the username
  //     pass: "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", // API key
  //   },
  // });

  // // Def

  // console.log("CustomerEmail:", session.customer_details.email);

  // // Define email data
  // const mailOptions = {
  //   from: "pixel@pixel-dsp.com", // Sender address
  //   to: session.customer_details.email, // Recipient address
  //   subject: "Test Email", // Subject line
  //   text: "This is a test email sent using SendGrid and Nodemailer.", // Plain text body
  // };
  // console.log("CustomerEmail:", session.customer_details.email);

  // // Send the email
  // transporter.sendMail(mailOptions, function (error, info) {
  //   if (error) {
  //     console.log("Error:" + error);
  //   } else {
  //     console.log("Email sent: " + info.response);
  //   }
  // });
};

// Serverless function to handle webhook
exports.handler = async (event, context) => {
  // Ensure the request is a POST request
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405, // Method Not Allowed
      body: JSON.stringify({ error: "Only POST requests are allowed" }),
    };
  }

  try {
    // Parse the raw JSON body
    const body = JSON.parse(event.body);

    // Log the parsed body to confirm its structure
    // console.log("Parsed body:", body);

    // Log the session data
    // console.log("CustomerEmail:", body.data.object.customer_details.email);

    // // Parse the raw JSON body
    // const body = JSON.parse(event.body);

    // console.log("Webhook received:", body.data.object);
    // // console.log("Webhook received:", body.object);

    const session = body.data.object;
    sendEmail(session);

    // Check if the event is payment_intent.succeeded or checkout.session.completed
    if (
      body.type === "payment_intent.succeeded" ||
      body.type === "checkout.session.completed"
    ) {
      // const session = body.data.object;

      // Send a confirmation email after payment success
      sendEmail(session);
    }

    return {
      statusCode: 200,
      body: "Webhook received and email sent if payment successful",
    };
  } catch (error) {
    console.error("Error processing webhook:", error);
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid JSON payload" }),
    };
  }
};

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

// const nodemailer = require("nodemailer");

// // Create a transporter object using SMTP
// const transporter = nodemailer.createTransport({
//   service: "gmail", // You can use other email services like Mailgun or SendGrid
//   auth: {
//     user: "pixel.dsp.audio@gmail.com", // Your email address
//     pass: process.env.EMAIL_PASSWORD, // Your email password (consider using environment variables for security)
//   },
// });

// const sendEmail = (session) => {
//   // Set up the email content
//   const mailOptions = {
//     from: "pixel.dsp.audio@gmail.com", // Sender's email
//     to: session.customer_email, // Recipient's email from Stripe session
//     subject: "Payment Confirmation and Download Link", // Subject of the email
//     text: `Thank you for your payment! Your payment ID is ${
//       session.id
//     }. You paid a total of ${session.amount_total / 100} USD.`, // Email body
//   };

//   // Send the email
//   transporter.sendMail(mailOptions, (error, info) => {
//     if (error) {
//       return console.log("Error sending email:", error);
//     }
//     console.log("Email sent: " + info.response); // Logs email sent confirmation
//   });
// };

// module.exports = sendEmail;

// // // Function to send email (you can use Nodemailer or another email service)
// // const sendEmail = (paymentIntent) => {
// //   // Logic to send an email
// //   console.log("Payment successful:", paymentIntent);
// //   // You can use services like SendGrid, Mailgun, or SMTP to send the email.
// // };
