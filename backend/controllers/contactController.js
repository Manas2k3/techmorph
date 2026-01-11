const { sendEmail } = require('../config/email');

const sendContactEmail = async (req, res) => {
    try {
        const { fullName, email, phone, company, role, message } = req.body;

        // Validate required fields
        if (!fullName || !email || !phone || !role || !message) {
            return res.status(400).json({
                error: 'Missing required fields'
            });
        }

        // Debug logging
        console.log('Contact API Hit');
        console.log('RESEND_API_KEY:', process.env.RESEND_API_KEY ? 'Defined' : 'Undefined');

        const recipientEmail = process.env.EMAIL_USER || 'aaglesharamesh7@gmail.com';

        await sendEmail({
            to: recipientEmail,
            subject: `New Contact Form Submission from ${fullName}`,
            html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company || 'N/A'}</p>
        <p><strong>Role:</strong> ${role}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
        });

        return res.status(200).json({
            message: 'Email sent successfully'
        });
    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({
            error: 'Failed to send email',
            details: error.message,
            debug: {
                hasApiKey: !!process.env.RESEND_API_KEY,
            }
        });
    }
};

module.exports = { sendContactEmail };
