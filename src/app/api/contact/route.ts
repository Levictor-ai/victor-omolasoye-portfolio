import { Resend } from 'resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FROM = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio Contact <onboarding@resend.dev>';
const TO = process.env.CONTACT_TO_EMAIL ?? 'hello.creativictor@gmail.com';

export async function POST(req: Request) {
  try {
    const { name, email, message, company, project } = await req.json();

    if (company) {
      return Response.json({ ok: true });
    }

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return Response.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (!EMAIL_RE.test(email.trim())) {
      return Response.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    if (name.length > 120 || email.length > 200 || message.length > 4000) {
      return Response.json({ error: 'Message is too long' }, { status: 400 });
    }

    const projectSlug =
      typeof project === 'string' && /^[a-z0-9-]{1,80}$/i.test(project) ? project : '';

    if (!process.env.RESEND_API_KEY) {
      console.error('Contact form error: RESEND_API_KEY is not configured');
      return Response.json({ error: 'Email service is not configured' }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      subject: projectSlug
        ? `Portfolio project enquiry: ${projectSlug}`
        : `Portfolio message from ${name.trim()}`,
      replyTo: email.trim(),
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        ...(projectSlug ? [`Project: ${projectSlug}`] : []),
        '',
        'Message:',
        message.trim(),
      ].join('\n'),
    });

    if (error) {
      console.error('Contact form Resend error:', error);
      return Response.json(
        { error: error.message ?? 'Failed to send' },
        { status: 502 },
      );
    }

    return Response.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error('Contact form error:', err);
    return Response.json({ error: 'Failed to send' }, { status: 500 });
  }
}
