import nodemailer from 'nodemailer';

export interface InquiryData {
  name: string;
  email: string;
  subject: string;
  description: string;
}

export interface MailResult {
  success: boolean;
  message: string;
  messageId?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generateEmailHtml(data: InquiryData): string {
  const cleanEmail = data.email.trim();
  const safeName = escapeHtml(data.name.trim());
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(data.subject.trim());
  const formattedDescription = escapeHtml(data.description).replace(/\n/g, '<br/>');
  const timestamp = new Date().toUTCString();

  // Ensure '@' is unencoded in mailto: so mail apps populate the 'To' compose field
  const encodedSubject = encodeURIComponent(`Re: ${data.subject.trim()}`);
  const mailtoReply = `mailto:${cleanEmail}?subject=${encodedSubject}`;
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>InviSurf Inquiry from ${safeEmail}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #060608;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #E2E8F0;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #060608;
      padding: 30px 10px;
    }
    .main-table {
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
      background-color: #0F0F14;
      border: 1px solid #272738;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
    }
    .accent-bar {
      height: 4px;
      background: linear-gradient(90deg, #6D28D9, #8B5CF6, #A78BFA, #6D28D9);
      width: 100%;
    }
    .header-cell {
      padding: 28px 32px 20px 32px;
      border-bottom: 1px solid #1E1E2D;
    }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #A78BFA;
      background-color: rgba(139, 92, 246, 0.15);
      border: 1px solid rgba(139, 92, 246, 0.3);
      border-radius: 20px;
      margin-bottom: 12px;
    }
    .brand-title {
      font-size: 22px;
      font-weight: 800;
      color: #FFFFFF;
      margin: 0;
      letter-spacing: -0.02em;
    }
    .content-cell {
      padding: 32px;
    }
    .info-card {
      background-color: #15151F;
      border: 1px solid #232333;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 24px;
    }
    .info-row {
      margin-bottom: 12px;
    }
    .info-row:last-child {
      margin-bottom: 0;
    }
    .info-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #717188;
      margin-bottom: 4px;
    }
    .info-value {
      font-size: 14px;
      font-weight: 500;
      color: #F1F5F9;
      word-break: break-all;
    }
    .info-value a {
      color: #A78BFA;
      text-decoration: none;
    }
    .message-container {
      background-color: #12121B;
      border-left: 4px solid #8B5CF6;
      border-top: 1px solid #21212E;
      border-right: 1px solid #21212E;
      border-bottom: 1px solid #21212E;
      border-radius: 0 12px 12px 0;
      padding: 20px;
      margin-bottom: 28px;
    }
    .message-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #A78BFA;
      margin-top: 0;
      margin-bottom: 10px;
    }
    .message-body {
      font-size: 14px;
      line-height: 1.6;
      color: #E2E8F0;
      margin: 0;
      white-space: pre-wrap;
    }
    .cta-container {
      text-align: center;
      margin-bottom: 28px;
    }
    .cta-button {
      display: inline-block;
      padding: 12px 24px;
      background: linear-gradient(135deg, #7C3AED, #6D28D9);
      color: #FFFFFF !important;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      border-radius: 10px;
      box-shadow: 0 4px 14px rgba(109, 40, 217, 0.4);
      margin: 4px;
    }
    .cta-button-gmail {
      display: inline-block;
      padding: 12px 24px;
      background-color: #1A1A26;
      border: 1px solid #3E2975;
      color: #D8B4FE !important;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      border-radius: 10px;
      margin: 4px;
    }
    .footer-cell {
      padding: 24px 32px 32px 32px;
      background-color: #0A0A0E;
      border-top: 1px solid #1A1A26;
      text-align: center;
    }
    .footer-text {
      font-size: 11px;
      line-height: 1.6;
      color: #64748B;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <table role="presentation" class="main-table" cellpadding="0" cellspacing="0">
      <tr>
        <td class="accent-bar"></td>
      </tr>
      <tr>
        <td class="header-cell">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td>
                <span class="badge">InviSurf Portal Inquiry</span>
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="vertical-align: middle; padding-right: 14px;">
                      <!-- InviSurf SVG Logo -->
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="center" valign="middle" style="width: 44px; height: 44px; background-color: #1A132F; padding: 4px; text-align: center;">
                            <img src='https://invisurf.vercel.app/purple-light.svg' height="100%"/>
                          </td>
                        </tr>
                      </table>
                    </td>
                    <td style="vertical-align: middle;">
                      <h1 class="brand-title">InviSurf</h1>
                      <div style="font-size: 11px; color: #94A3B8;">Invisible Browser Inquiry System</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td class="content-cell">
          
          <div style="margin-bottom: 20px;">
            <div style="font-size: 16px; font-weight: 700; color: #FFFFFF; margin-bottom: 4px;">
              New Customer Message
            </div>
            <div style="font-size: 12px; color: #94A3B8;">
              A user submitted a confidential inquiry via the official InviSurf website contact form.
            </div>
          </div>

          <!-- Form Details Card -->
          <div class="info-card">
            <div class="info-row">
              <div class="info-label">Customer Name</div>
              <div class="info-value"><strong>${safeName}</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">Customer Email Address</div>
              <div class="info-value">
                <a href="mailto:${safeEmail}">${safeEmail}</a>
              </div>
            </div>
            <div class="info-row">
              <div class="info-label">Subject / Topic</div>
              <div class="info-value">${safeSubject}</div>
            </div>
            <div class="info-row">
              <div class="info-label">Submission Date & Time (UTC)</div>
              <div class="info-value" style="font-size: 12px; color: #94A3B8;">${timestamp}</div>
            </div>
          </div>

          <!-- Description Box -->
          <div class="message-container">
            <div class="message-title">Inquiry Details</div>
            <div class="message-body">${formattedDescription}</div>
          </div>

          <!-- Quick Action Reply Button -->
          <div class="cta-container">
            <div style="margin-bottom: 12px;">
              <a href="${mailtoReply}" class="cta-button" target="_blank">
                Reply to ${safeName}
              </a>
            </div>
          </div>

        </td>
      </tr>
      <tr>
        <td class="footer-cell">
          <p class="footer-text">
            <br>
            &copy; ${new Date().getFullYear()} InviSurf. All rights reserved.
          </p>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>
  `.trim();
}

export function generateEmailText(data: InquiryData): string {
  const timestamp = new Date().toUTCString();
  const cleanEmail = data.email.trim();
  const encodedSubject = encodeURIComponent(`Re: ${data.subject.trim()}`);
  return `
===================================================
INVISURF - NEW CUSTOMER INQUIRY
===================================================

A new inquiry has been submitted through the InviSurf website contact portal:

Customer Name:  ${data.name.trim()}
Customer Email: ${cleanEmail}
Subject:        ${data.subject.trim()}
Received At:    ${timestamp}

---------------------------------------------------
INQUIRY DETAILS:
---------------------------------------------------
${data.description}

---------------------------------------------------
Reply directly to customer:
mailto:${cleanEmail}?subject=${encodedSubject}

Or via Gmail Web Compose:
https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cleanEmail)}&su=${encodedSubject}
===================================================
  `.trim();
}

export async function sendInquiryEmail(data: InquiryData): Promise<MailResult> {
  const { name, email, subject, description } = data;

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !description?.trim()) {
    return {
      success: false,
      message: 'All fields (name, email, subject, description) are required.',
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return {
      success: false,
      message: 'Please provide a valid customer email address.',
    };
  }

  const fromEmail = process.env.GMAIL_USER || 'contact2mayurkukadiya@gmail.com';
  const targetEmail = process.env.INQUIRY_RECIPIENT || 'invisibalsurface@gmail.com';
  const rawPassword =
    process.env.GMAIL_APP_PASSWORD ||
    process.env.EMAIL_APP_PASSWORD ||
    process.env.APP_PASSWORD ||
    process.env.SMTP_PASS ||
    '';

  const appPassword = rawPassword.replace(/\s+/g, '');

  if (!appPassword) {
    console.warn(
      '[InviSurf Mailer] GMAIL_APP_PASSWORD is not set in environment variables.'
    );
    return {
      success: false,
      message:
        'GMAIL_APP_PASSWORD environment variable is not configured. Please set your 16-character Gmail App Password in your Vercel Project Settings.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: fromEmail,
        pass: appPassword,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const emailSubject = `Inquiry from ${email.trim()}`;
    const htmlBody = generateEmailHtml(data);
    const textBody = generateEmailText(data);

    const sanitizedName = name.trim().replace(/[<>"'\\]/g, '');
    const cleanCustomerEmail = email.trim();
    const replyToHeader = sanitizedName ? `"${sanitizedName}" <${cleanCustomerEmail}>` : cleanCustomerEmail;

    const info = await transporter.sendMail({
      from: `"InviSurf Inquiry" <${fromEmail}>`,
      to: targetEmail,
      replyTo: replyToHeader,
      subject: emailSubject,
      text: textBody,
      html: htmlBody,
    });

    console.log(`[InviSurf Mailer] Email dispatched successfully. Message ID: ${info.messageId}`);

    return {
      success: true,
      message: 'Inquiry transmitted successfully.',
      messageId: info.messageId,
    };
  } catch (error: any) {
    console.error('[InviSurf Mailer] Error sending email via Gmail SMTP:', {
      code: error?.code,
      command: error?.command,
      response: error?.response,
      responseCode: error?.responseCode,
      message: error?.message,
    });

    let friendlyMessage = error?.message || 'Failed to transmit inquiry via email service.';
    if (error?.code === 'EAUTH' || error?.responseCode === 535) {
      friendlyMessage = 'Gmail authentication failed. Please check that your 16-character Google App Password in Vercel is correct.';
    } else if (error?.code === 'ESOCKET' || error?.code === 'ETIMEDOUT') {
      friendlyMessage = 'Email server connection timed out. Please check your network or try again.';
    }

    return {
      success: false,
      message: friendlyMessage,
    };
  }
}

export default async function handler(req: any, res: any) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Robust body parsing: works with pre-parsed object or raw JSON string
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { name, email, subject, description } = body || {};

  if (!name || !email || !subject || !description) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, subject, description) are required.'
    });
  }

  try {
    const result = await sendInquiryEmail({ name, email, subject, description });
    if (!result.success) {
      const statusCode = result.message.includes('GMAIL_APP_PASSWORD') ? 503 : 400;
      return res.status(statusCode).json(result);
    }

    return res.status(200).json({
      success: true,
      message: 'Inquiry transmitted successfully to invisibalsurface@gmail.com'
    });
  } catch (err: any) {
    console.error('[Vercel /api/contact] Internal Error:', err);
    return res.status(500).json({
      success: false,
      message: 'An unexpected error occurred while sending your inquiry.'
    });
  }
}


