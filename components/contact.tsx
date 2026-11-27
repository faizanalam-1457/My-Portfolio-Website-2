'use client';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { inquiries, profile } from '../lib/content';
import { contactSchema, type ContactInput } from '../lib/contact-schema';

export function ContactForm({ initialInquiry }: { initialInquiry?: ContactInput['inquiry'] } = {}) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { company: '', website: '', inquiry: initialInquiry },
  });
  const id = useId();
  function field(name: keyof ContactInput) {
    return {
      id: `${id}-${name}`,
      'aria-invalid': !!errors[name],
      'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    };
  }
  async function submit(values: ContactInput) {
    setMessage('');
    setError(false);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Your message could not be sent.');
      setMessage('Your message was accepted for delivery.');
      reset();
    } catch (cause) {
      setError(true);
      setMessage(cause instanceof Error ? cause.message : 'Your message could not be sent.');
    }
  }
  return (
    <form className="contact-form panel" noValidate onSubmit={handleSubmit(submit)}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={field('name').id}>Full name</label>
          <input {...register('name')} {...field('name')} autoComplete="name" required />
          {errors.name && (
            <small role="alert" id={`${field('name').id}-error`}>
              {errors.name.message}
            </small>
          )}
        </div>
        <div className="form-field">
          <label htmlFor={field('email').id}>Email address</label>
          <input {...register('email')} {...field('email')} type="email" autoComplete="email" required />
          {errors.email && (
            <small role="alert" id={`${field('email').id}-error`}>
              {errors.email.message}
            </small>
          )}
        </div>
        <div className="form-field">
          <label htmlFor={field('company').id}>Company or organization</label>
          <input {...register('company')} {...field('company')} autoComplete="organization" />
          {errors.company && (
            <small role="alert" id={`${field('company').id}-error`}>
              {errors.company.message}
            </small>
          )}
        </div>
        <div className="form-field">
          <label htmlFor={field('inquiry').id}>Inquiry type</label>
          <select
            {...register('inquiry')}
            {...field('inquiry')}
            required
            defaultValue={initialInquiry ?? ''}
          >
            <option value="" disabled>
              Select an inquiry
            </option>
            {inquiries.map((inquiry) => (
              <option key={inquiry}>{inquiry}</option>
            ))}
          </select>
          {errors.inquiry && (
            <small role="alert" id={`${field('inquiry').id}-error`}>
              Select an inquiry type.
            </small>
          )}
        </div>
        <div className="form-field wide">
          <label htmlFor={field('subject').id}>Subject</label>
          <input {...register('subject')} {...field('subject')} required />
          {errors.subject && (
            <small role="alert" id={`${field('subject').id}-error`}>
              {errors.subject.message}
            </small>
          )}
        </div>
        <div className="form-field wide">
          <label htmlFor={field('message').id}>Message</label>
          <textarea {...register('message')} {...field('message')} rows={5} required />
          {errors.message && (
            <small role="alert" id={`${field('message').id}-error`}>
              {errors.message.message}
            </small>
          )}
        </div>
        <label className="honeypot" aria-hidden="true">
          Website
          <input {...register('website')} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="button primary" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send message'} <ArrowRight size={17} />
      </button>
      {message && (
        <p className={error ? 'error' : 'success'} role={error ? 'alert' : 'status'}>
          {message} {error && <a href={`mailto:${profile.email}`}>Email Faizan directly</a>}
        </p>
      )}
    </form>
  );
}
