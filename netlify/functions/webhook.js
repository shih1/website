// Import Nodemailer for sending emails
const nodemailer = require("nodemailer");
const sgMail = require("@sendgrid/mail");

// Function to send email
const sendEmail = async (session) => {
  console.log("creating options Email:");

  console.log("CustomerEmail:", session.customer_details.email);
  console.log(process.version);

  sgMail.setApiKey(
    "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"
  );
  const msg = {
    to: session.customer_details.email, // Recipient email
    from: "pixel@pixel-dsp.com", // Sender email
    subject: "Your pixel.clip Download Link",
    text: `Thank you for legally purchasing Pixel.Clip! 
  
  To download the installer, click the link below:
  [Download Pixel.Clip](https://example.com/download)
  
  Your license key is: "44e214d751b6a453e25ca2cf33a9c54b94cf5c4a29d8824a064feb14a696c1fc". However, the installer will automatically install your personal license key, so you should only need to use this key in edge cases.
  
  If you have any questions, feel free to reach out!
  
  Best regards,  
  pixel.dsp`,
    html: `<p>Thank you for legally purchasing Pixel.Clip!</p>
  <p>To download the installer, click the link below:</p>
  <p><a href="https://example.com/download">Download Pixel.Clip</a></p>
  <p>Your license key is: <strong>"44e214d751b6a453e25ca2cf33a9c54b94cf5c4a29d8824a064feb14a696c1fc"</strong>. However, the installer will automatically install your personal license key, so you should only need to use this key in edge cases.</p>
  <p>If you have any questions, feel free to reach out!</p>
  <p>Best regards,<br>pixel.dsp</p>`,
  };
  console.log("before try");

  try {
    console.log("after try");

    await sgMail.send(msg); // This waits for the email to be sent
    sleep(3000);

    console.log("Email sent successfully!");
    return { success: true }; // Return a success object or status if needed
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: error.message }; // Return error status and message
  }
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

  console.log(process.version);

  try {
    // Parse the raw JSON body
    const body = JSON.parse(event.body);
    const session = body.data.object;

    // Check if the event is payment_intent.succeeded or checkout.session.completed
    if (
      body.type === "payment_intent.succeeded" ||
      body.type === "checkout.session.completed"
    ) {
      // const session = body.data.object;
      console.log("trying to send email");

      // Send a confirmation email after payment success
      await sendEmail(session);
    }

    // console.log("Webhook received and email sent if payment successful");

    return {
      statusCode: 200,
      body: "Webhook received and email sent if payment successful",
    };
  } catch (error) {
    console.log("Error processing webhook:", error);
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid JSON payload" }),
    };
  }
};
