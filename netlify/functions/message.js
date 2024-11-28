// message.js
export const createEmailMessage = (recipientEmail) => ({
  to: recipientEmail, // Recipient email
  from: "pixel@pixel-dsp.com", // Sender email
  subject: "Your pixel.clip Download Link",
  text: `Thank you for purchasing pixel.clip! Your purchase will reinvested into future pixel products.

  Keep your license stored for future product discounts.  
    
  To download the installer, click the link below:
  [Download pixel.clip](https://www.dropbox.com/scl/fi/vv73wl6ngs4s5k15ifl1b/pixel.clip_installer.pkg?rlkey=g7c8xco0crmk57zoiskzm0m9u&st=qzeugbud&dl=1)
  
  If you have any questions, feel free to reach out!

  License: 44e214d751b6a453e25ca2cf33a9c54b94cf5c4a29d8824a064feb14a696c1fc


  Best regards,  
  pixel.dsp`,
  html: `
  <p>Thank you for purchasing Pixel.Clip!</p>
  <p>Your purchase will be reinvested into future Pixel products.</p>
  <p>Keep your license stored for future product discounts.</p>
  <p>To download the installer, click the link below:</p>
  <p><a href="https://www.dropbox.com/scl/fi/vv73wl6ngs4s5k15ifl1b/pixel.clip_installer.pkg?rlkey=g7c8xco0crmk57zoiskzm0m9u&st=qzeugbud&dl=1" class="link" target="_blank">Download Pixel.Clip</a></p>
  <p>If you have any questions, feel free to reach out!</p>
  <p>Your license key is: <strong>"${licenseKey}"</strong>. However, the installer will automatically install your personal license key, so you should only need to use this key in edge cases.</p>
  <p>Best regards,<br>pixel.dsp</p>
`,
});
