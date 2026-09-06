export default function handler(req: any, res: any) {
  if (req.method === 'POST') {
    const { name, email, subject, description } = req.body || {};
    console.log('Contact inquiry received via Vercel Serverless:', {
      name,
      email,
      subject,
      description,
      recipient: 'invisibalsurface@gmail.com'
    });
    return res.status(200).json({
      success: true,
      message: 'Inquiry received successfully'
    });
  }
  return res.status(405).json({ error: 'Method Not Allowed' });
}
