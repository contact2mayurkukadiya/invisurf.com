import { sendInquiryEmail } from '../src/server/mailer';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, email, subject, description } = req.body || {};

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

