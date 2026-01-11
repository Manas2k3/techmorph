const { Resend } = require('resend');

const getResendClient = () => {
    return new Resend(process.env.RESEND_API_KEY);
};

// Helper function to send email using Resend
const sendEmail = async ({ to, subject, html, attachments }) => {
    const resend = getResendClient();

    // Use Resend's onboarding email for testing, or your verified domain
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    const emailData = {
        from: fromEmail,
        to: to,
        subject: subject,
        html: html,
    };

    // Add attachments if present
    if (attachments && attachments.length > 0) {
        emailData.attachments = attachments.map(att => ({
            filename: att.filename,
            content: att.content.toString('base64'),
        }));
    }

    const { data, error } = await resend.emails.send(emailData);

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

module.exports = { getResendClient, sendEmail };
