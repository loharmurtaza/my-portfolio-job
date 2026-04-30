const RESEND_API_KEY = process.env.NEXT_PUBLIC_RESEND_API_KEY;
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'loharmurtaza788@gmail.com';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const emailTemplate = (data: ContactFormData) => `
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
        line-height: 1.6;
        color: #0d1117;
      }
      .container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        background: #f6f8fa;
        border-radius: 8px;
      }
      .header {
        background: linear-gradient(135deg, #10b981 0%, #f59e0b 100%);
        color: white;
        padding: 20px;
        border-radius: 8px 8px 0 0;
        margin: -20px -20px 20px -20px;
      }
      .content {
        background: white;
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 20px;
      }
      .field {
        margin-bottom: 15px;
      }
      .label {
        font-weight: 600;
        color: #10b981;
        margin-bottom: 5px;
      }
      .footer {
        text-align: center;
        color: #666;
        font-size: 12px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h2>New Contact Message from Your Portfolio</h2>
      </div>
      <div class="content">
        <div class="field">
          <div class="label">From:</div>
          <div>${data.name}</div>
        </div>
        <div class="field">
          <div class="label">Email:</div>
          <div><a href="mailto:${data.email}">${data.email}</a></div>
        </div>
        <div class="field">
          <div class="label">Subject:</div>
          <div>${data.subject}</div>
        </div>
        <div class="field">
          <div class="label">Message:</div>
          <div>${data.message.replace(/\n/g, '<br>')}</div>
        </div>
      </div>
      <div class="footer">
        <p>Reply to this email to respond to the visitor.</p>
      </div>
    </div>
  </body>
</html>
`;

export async function sendContactEmail(data: ContactFormData) {
  if (!RESEND_API_KEY) {
    return { success: false, error: 'Resend API key not configured' };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: CONTACT_EMAIL,
        replyTo: data.email,
        subject: `Portfolio Contact: ${data.subject}`,
        html: emailTemplate(data),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Resend API error:', result);
      return { success: false, error: result.message || 'Failed to send email' };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: 'Failed to send email' };
  }
}
