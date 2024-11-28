const sgMail = require("@sendgrid/mail");

// Function to send email
const sendEmail = async (session) => {
  console.log("creating options Email:");

  console.log("CustomerEmail:", session.customer_details.email);
  console.log(process.version);

  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  console.log(process.env.SENDGRID_API_KEY);
  try {
    console.log("after try");

    const msg = {
      to: session.customer_details.email, // Recipient email
      from: "pixel@pixel-dsp.com", // Sender email
      subject: "Your pixel.clip Download Link",
      text: `To ${session.customer_details.name},

      Thank you for purchasing pixel.clip! Your purchase will be reinvested into future pixel products.
          
      Keep your license stored for future product discounts.  
          
      To download the installer, click the link below:
      [Download pixel.clip](https://www.dropbox.com/scl/fi/vv73wl6ngs4s5k15ifl1b/pixel.clip_installer.pkg?rlkey=g7c8xco0crmk57zoiskzm0m9u&st=qzeugbud&dl=1)
          
      If you have any questions, feel free to reach out!
          
      License: 44e214d751b6a453e25ca2cf33a9c54b94cf5c4a29d8824a064feb14a696c1fc
          
      Best regards,  
      pixel.dsp`,
      html: `
      <p>To ${session.customer_details.name},</p>
      <p>Thank you for purchasing Pixel.Clip!</p>
      <p>Your purchase will be reinvested into future Pixel products.</p>
      <p>Keep your license stored for future product discounts.</p>
      <p>To download the installer, click the link below:</p>
      <p><a href="https://www.dropbox.com/scl/fi/vv73wl6ngs4s5k15ifl1b/pixel.clip_installer.pkg?rlkey=g7c8xco0crmk57zoiskzm0m9u&st=qzeugbud&dl=1" class="link" target="_blank">Download Pixel.Clip</a></p>
      <p>If you have any questions, feel free to reach out!</p>
      <p>Your license key is: <strong>"44e214d751b6a453e25ca2cf33a9c54b94cf5c4a29d8824a064feb14a696c1fc"</strong>. However, the installer will automatically install your personal license key, so you should only need to use this key in edge cases.</p>
      <p>Best regards,<br>pixel.dsp</p>
    `,
    };

    await sgMail.send(msg); // This waits for the email to be sent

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

    console.log("Session contents:", session);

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
