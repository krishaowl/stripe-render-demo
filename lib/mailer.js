const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendBookingConfirmation({ to, eventName, amount }) {
  const msg = {
    to,
    from: process.env.SENDGRID_FROM_EMAIL,
    subject: `Booking Confirmed: ${eventName}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;">
        <h2 style="color:#4f46e5;">Booking Confirmed!</h2>
        <p>Thank you for your booking.</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr>
            <td style="padding:8px 0;font-weight:bold;">Event</td>
            <td style="padding:8px 0;">${eventName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-weight:bold;">Amount Paid</td>
            <td style="padding:8px 0;">$${(amount / 100).toFixed(2)}</td>
          </tr>
        </table>
        <p style="color:#6b7280;font-size:14px;">This is a demo transaction — no real charges were made.</p>
      </div>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log(`Email sent to ${to}`);
  } catch (err) {
    console.error('SendGrid error:', err.response?.body || err.message);
  }
}

module.exports = { sendBookingConfirmation };
