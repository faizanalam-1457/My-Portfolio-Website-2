import { z } from 'zod';
import { inquiries } from './content';
const field = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} must have at least ${min} characters.`)
    .max(max, `${label} must have no more than ${max} characters.`);
export const contactSchema = z.object({
  name: field('Name', 2, 100),
  email: z.string().trim().max(254).pipe(z.email('Enter a valid email address.')),
  company: field('Organization', 0, 120),
  inquiry: z.enum(inquiries),
  subject: field('Subject', 3, 150).refine(
    (value) => !/[\r\n]/.test(value),
    'Use a single line for the subject.',
  ),
  message: field('Message', 10, 4000),
  website: z.string().max(0),
});
export type ContactInput = z.input<typeof contactSchema>;
