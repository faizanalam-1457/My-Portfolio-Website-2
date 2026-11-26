import { contactSchema } from '../../../lib/contact-schema';
import { profile } from '../../../lib/content';
import { apiFailure, contactConfig, RequestError, safeJSON } from '../../../lib/server-guards';
export async function POST(request: Request) {
  try {
    const input = contactSchema.safeParse(await safeJSON(request, 'contact', 5, 24_000));
    if (!input.success) throw new RequestError('Check the form fields and try again.', 400);
    const config = contactConfig();
    if (!config) throw new RequestError('Form delivery is currently unconfigured.', 503);
    const { name, email, company, inquiry, subject, message } = input.data;
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(12_000),
      headers: { Authorization: `Bearer ${config.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: config.from,
        to: [profile.email],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nOrganization: ${company || '—'}\nInquiry: ${inquiry}\n\n${message}`,
      }),
    });
    if (!response.ok || !(await response.json()).id)
      throw new RequestError('The email provider did not accept this message.', 502);
    return Response.json({ accepted: true });
  } catch (error) {
    return apiFailure(error);
  }
}
