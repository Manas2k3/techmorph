const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Contact Form Submission
export const submitContactForm = async (formData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('Backend error details:', data);
            throw new Error(data.error || 'Failed to send message');
        }

        return data;
    } catch (error) {
        console.error('Contact form error:', error);
        throw error;
    }
};

// Job Application Submission
export const submitJobApplication = async (formData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/apply`, {
            method: 'POST',
            body: formData, // FormData object with file
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to submit application');
        }

        return data;
    } catch (error) {
        console.error('Job application error:', error);
        throw error;
    }
};
