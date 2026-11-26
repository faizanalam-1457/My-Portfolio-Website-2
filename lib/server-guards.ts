import { z } from 'zod';
const buckets = new Map<string, { hits: number; reset: number }>();
const windowMs = 60_000;
export class RequestError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function safeJSON(request: Request, scope: string, limit: number, maxBytes: number) {
  const origin = request.headers.get('origin');
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    new URL(origin).host !== request.headers.get('host')
  )
    throw new RequestError('Request origin was rejected.', 403);
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    throw new RequestError('Send an application/json request.', 415);
  const now = Date.now();
  for (const [key, bucket] of buckets) if (bucket.reset <= now) buckets.delete(key);
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const key = `${scope}:${ip}`;
  if (buckets.size >= 5000 && !buckets.has(key)) throw new RequestError('Try again in a minute.', 429);
  const bucket = buckets.get(key) ?? { hits: 0, reset: now + windowMs };
  if (bucket.hits >= limit) throw new RequestError('Too many requests. Try again in a minute.', 429);
  bucket.hits++;
  buckets.set(key, bucket);
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError('A JSON body is required.', 400);
  const decoder = new TextDecoder();
  let length = 0;
  let body = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBytes) {
      await reader.cancel();
      throw new RequestError('Request is too large.', 413);
    }
    body += decoder.decode(value, { stream: true });
  }
  try {
    return JSON.parse(body + decoder.decode()) as unknown;
  } catch {
    throw new RequestError('Invalid JSON body.', 400);
  }
}
export function apiFailure(error: unknown) {
  return Response.json(
    {
      error:
        error instanceof RequestError
          ? error.message
          : 'The service encountered an error. Try again shortly.',
    },
    { status: error instanceof RequestError ? error.status : 500 },
  );
}
const sender = z
  .string()
  .trim()
  .regex(/^(?:[^<>\r\n]+ <)?[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+>?$/);
export function contactConfig() {
  const result = z
    .object({ key: z.string().startsWith('re_'), from: sender })
    .safeParse({ key: process.env.RESEND_API_KEY, from: process.env.CONTACT_FROM });
  return result.success ? result.data : null;
}
export function geminiConfig() {
  const result = z
    .object({ key: z.string().trim().min(10), model: z.string().regex(/^gemini-[a-zA-Z0-9.-]+$/) })
    .safeParse({ key: process.env.GEMINI_API_KEY, model: process.env.GEMINI_MODEL });
  return result.success ? result.data : null;
}
