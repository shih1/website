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

    console.log("Webhook received:", body);

    return {
      statusCode: 200,
      body: "Webhook received",
    };
  } catch (error) {
    console.error("Error processing webhook:", error);
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid JSON payload" }),
    };
  }
};
