const { sendEmail } = require('../config/email');
const multer = require('multer');

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only PDF and DOC files are allowed.'));
        }
    }
});

const submitJobApplication = async (req, res) => {
    try {
        const { fullName, email, phone, linkedin, yearsExperience, coverLetter, position } = req.body;
        const resume = req.file;

        // Validate required fields
        if (!fullName || !email || !phone || !yearsExperience || !position) {
            return res.status(400).json({
                error: 'Missing required fields'
            });
        }

        const recipientEmail = process.env.EMAIL_USER || 'aaglesharamesh7@gmail.com';

        const attachments = resume ? [{
            filename: resume.originalname,
            content: resume.buffer
        }] : [];

        await sendEmail({
            to: recipientEmail,
            subject: `New Job Application: ${position} - ${fullName}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <h2 style="color: #002147; border-bottom: 3px solid #002147; padding-bottom: 10px;">
            New Job Application Received
          </h2>
          
          <div style="margin: 20px 0; padding: 15px; background-color: #f0f7ff; border-left: 4px solid #002147; border-radius: 5px;">
            <p style="margin: 0; font-size: 18px; font-weight: bold; color: #002147;">Position: ${position}</p>
          </div>
          
          <h3 style="color: #002147; margin-top: 20px;">Candidate Information</h3>
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong style="color: #002147;">Full Name:</strong> ${fullName}</p>
            <p style="margin: 10px 0;"><strong style="color: #002147;">Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong style="color: #002147;">Phone:</strong> ${phone}</p>
            <p style="margin: 10px 0;"><strong style="color: #002147;">LinkedIn:</strong> ${linkedin || 'Not provided'}</p>
            <p style="margin: 10px 0;"><strong style="color: #002147;">Years of Experience:</strong> ${yearsExperience}</p>
          </div>
          
          ${coverLetter ? `
          <div style="margin: 20px 0; padding: 15px; background-color: #f9fafb; border-left: 4px solid #002147; border-radius: 5px;">
            <p style="margin: 0;"><strong style="color: #002147;">Cover Letter:</strong></p>
            <p style="margin: 10px 0; line-height: 1.6;">${coverLetter}</p>
          </div>
          ` : ''}
          
          <div style="margin: 20px 0; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
            <p style="margin: 0;"><strong>Resume:</strong> ${resume ? `Attached (${resume.originalname})` : 'Not provided'}</p>
          </div>
          
          <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #e0e0e0; color: #666; font-size: 12px;">
            <p>Submitted on: ${new Date().toLocaleString('en-US', {
                dateStyle: 'full',
                timeStyle: 'long'
            })}</p>
          </div>
        </div>
      `,
            attachments: attachments
        });

        console.log(`✅ Job application received from ${fullName} for ${position}`);

        return res.status(200).json({
            message: 'Application submitted successfully',
            success: true
        });

    } catch (error) {
        console.error('Error processing job application:', error);
        return res.status(500).json({
            error: 'Failed to submit application',
            details: error.message
        });
    }
};

module.exports = { submitJobApplication, upload };
