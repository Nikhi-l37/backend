const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
    // 1. Create a transporter (Connection to Google's Post Office)
    const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: {
            user: process.env.EMAIL_USER, // Your Gmail
            pass: process.env.EMAIL_PASS  // The 16-letter App Password
        }
    });

    // 2. Define the email details
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: options.email,     // The destination email
        subject: options.subject,
        text: options.message
    };

    // 3. Send the email!
    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
