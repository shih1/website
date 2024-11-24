initialize();

require("dotenv").config(); // Load environment variables from .env file

const YOUR_DOMAIN = process.env.DOMAIN || `http://localhost:${PORT}`; // Set dynamically based on environment

async function initialize() {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  const sessionId = urlParams.get("session_id");
  const response = await fetch(`/session-status?session_id=${sessionId}`);
  const session = await response.json();

  if (session.status == "open") {
    // window.replace("http://localhost:8080/checkout.html");
    window.replace("${process.env.DOMAIN}/checkout.html");
  } else if (session.status == "complete") {
    document.getElementById("success").classList.remove("hidden");
    document.getElementById("customer-email").textContent =
      session.customer_email;
  }
}
