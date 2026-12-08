import React, { FormEvent, useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { PulseLoader } from 'react-spinners';
import Swal from 'sweetalert2';
import ringsPattern from '../starter-code/assets/images/pattern-rings.svg';
import { FormField } from './FormField';
import { SectionHeader } from './SectionHeader';

const SERVICE_ID = process.env.REACT_APP_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_TEMPLATE_ID;
const USER_ID = process.env.REACT_APP_USER_ID;

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a brief message.';
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (USER_ID) {
      emailjs.init(USER_ID);
    }
  }, []);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !USER_ID) {
      await Swal.fire({
        title: 'Email Service Not Configured',
        text: 'Please set REACT_APP_SERVICE_ID, REACT_APP_TEMPLATE_ID, and REACT_APP_USER_ID in your .env file.',
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }

    setIsSending(true);
    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        to_name: values.name.trim(),
        from_name: values.email.trim(),
        message: values.message.trim(),
      });

      await Swal.fire({
        title: 'Message Sent',
        text: result?.text || 'Thanks for reaching out! I will get back to you soon.',
        icon: 'success',
        confirmButtonText: 'Ok',
      });

      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (err) {
      const errorMessage =
        err && typeof err === 'object' && 'text' in err
          ? String((err as { text: unknown }).text)
          : 'Failed to send message. Please try again.';

      await Swal.fire({
        title: 'Error',
        text: errorMessage,
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden surface-secondary py-20 sm:py-24"
    >
      <img
        src={ringsPattern}
        alt=""
        aria-hidden="true"
        className="pointer-events-none -left-44 bottom-10 hidden w-[380px] opacity-20 dark:opacity-35 lg:absolute lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-aos="fade-right" className="lg:col-span-5">
            <SectionHeader
              eyebrow="Get In Touch"
              title="Contact"
              description="I would love to hear about your project and how I could help. Fill in the form, and I will get back to you as soon as possible."
            />

            <div className="mt-8 rounded-2xl border border-subtle surface-primary p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Collaboration
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Available for front-end engineering roles, React/Next.js product builds, and UI refactoring projects.
              </p>
            </div>
          </div>

          <div data-aos="fade-left" className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-subtle surface-primary p-6 shadow-sm sm:p-8"
            >
              <div className="space-y-5">
                <FormField
                  id="contact-name"
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={values.name}
                  error={errors.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />

                <FormField
                  id="contact-email"
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  error={errors.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />

                <FormField
                  id="contact-message"
                  label="Message"
                  name="message"
                  multiline
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={values.message}
                  error={errors.message}
                  onChange={(e) => updateField('message', e.target.value)}
                />

                <div className="flex items-center justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex min-w-[160px] items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSending ? <PulseLoader size={8} color="#111113" /> : 'Send Message'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
