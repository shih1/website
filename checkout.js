// This is your test secret API key.
const stripe = Stripe(
  "pk_test_51QOCfyJ5d4Jgirvkl7SLNDgneXWZGnbFmvHVtr87diZiZ7SOorE08wT2r102msF6RuRwWDluFJSUblqtZbbgDTHw00Ep72VI9g"
);

initialize();

// Create a Checkout Session
async function initialize() {
  const fetchClientSecret = async () => {
    const response = await fetch("/create-checkout-session", {
      method: "POST",
    });
    const { clientSecret } = await response.json();
    return clientSecret;
  };

  const checkout = await stripe.initEmbeddedCheckout({
    fetchClientSecret,
  });

  // Mount Checkout
  checkout.mount("#checkout");
}
