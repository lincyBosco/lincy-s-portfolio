export const sendEmail = async (formData) => {
  try {
    const { name, email, subject, message } = formData;

    // Validation
    if (!name || !email || !subject || !message) {
      return { 
        success: false, 
        message: 'Please fill in all fields' 
      };
    }

    // Email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return { 
        success: false, 
        message: 'Please enter a valid email address' 
      };
    }

    // Send email via Vercel serverless API
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to send email');
    }

    return data;

  } catch (error) {
    console.error('[Contact Error]', error);
    return { 
      success: false, 
      message: error.message || 'Server error. Please try again later.' 
    };
  }
};
