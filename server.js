const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(
  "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"
);
// const msg = {
//   to: "christophershih2@gmail.com", // Change to your recipient
//   from: "pixel@pixel-dsp.com", // Change to your verified sender
//   subject: "Sending with SendGrid is Fun",
//   text: "and easy to do anywhere, even with Node.js",
//   html: "<strong>and easy t
//o do anywhere, even with Node.js</strong>",
// };

const msg = {
  to: "christophershih2@gmail.com", // Change to your recipient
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
