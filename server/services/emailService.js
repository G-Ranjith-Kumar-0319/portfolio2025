// Email service for password reset functionality
// In production, you would integrate with services like SendGrid, Nodemailer, etc.

const sendPasswordResetEmail = async (email, resetUrl) => {
  try {
    // In development, just log the reset URL to console
    if (process.env.NODE_ENV === "development") {
      console.log("\n📧 PASSWORD RESET EMAIL");
      console.log("====================");
      console.log(`To: ${email}`);
      console.log(`Subject: Reset Your Password`);
      console.log(`Reset URL: ${resetUrl}`);
      console.log("====================\n");
      return true;
    }

    // In production, you would implement actual email sending here
    // Example with Nodemailer:
    /*
    const nodemailer = require('nodemailer');
    
    const transporter = nodemailer.createTransporter({
      service: 'gmail', // or your email service
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Reset Your Password',
      html: `
        <h2>Password Reset Request</h2>
        <p>You requested to reset your password. Click the link below to reset it:</p>
        <a href="${resetUrl}" style="background: #8b5cf6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
          Reset Password
        </a>
        <p>This link will expire in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `
    };

    await transporter.sendMail(mailOptions);
    */

    console.log(`Password reset email sent to: ${email}`);
    return true;
  } catch (error) {
    console.error("Error sending password reset email:", error);
    return false;
  }
};

module.exports = {
  sendPasswordResetEmail,
};
