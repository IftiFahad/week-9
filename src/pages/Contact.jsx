import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Modal from '../components/Modal';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@example.com).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Subject is required.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

/**
 * Contact / Inquiry page with controlled inputs, validation, reset confirmation, and official YSSE channels.
 */
function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const hasFormInput = Object.values(formData).some((val) => val.trim() !== '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedInfo) {
      setSubmittedInfo(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedInfo(null);
      return;
    }

    setSubmittedInfo({
      fullName: formData.fullName.trim(),
      subject: formData.subject.trim(),
    });
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  const handleRequestReset = () => {
    if (!hasFormInput) return;
    setConfirmResetOpen(true);
  };

  const handleConfirmReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setConfirmResetOpen(false);
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 border-[1.5px] rounded-lg text-ysse-ink transition-colors duration-200 focus:outline-none focus:ring-3 focus:ring-ysse-flag/20';
  const getInputClass = (hasError) =>
    `${inputBaseClass} ${
      hasError
        ? 'border-red-600 bg-red-50 focus:border-red-600'
        : 'border-ysse-border bg-white hover:border-ysse-leaf focus:border-ysse-flag'
    }`;

  return (
    <div>
      <PageHeader
        badge="Contact &amp; Inquiry"
        title="Get in Touch With YSSE"
        subtitle="Have questions about YSSE programs, virtual internships, or partnerships? Send us an inquiry or connect through our official channels."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Reach Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink mb-3">
              Official Contact Details
            </h2>
            <p className="text-ysse-muted leading-relaxed mb-6">
              Connect with the Youth School for Social Entrepreneurs team in
              Dhaka or reach out via email and phone for general, HR, or
              program inquiries.
            </p>

            <div className="flex flex-col gap-4">
              <div className="bg-ysse-mint border border-ysse-border rounded-xl p-4.5">
                <h3 className="text-base font-bold text-ysse-flag mb-1">
                  Office Address
                </h3>
                <p className="text-sm text-ysse-muted">
                  House 6, Road 3, Senpara Parbata, Mirpur 10, Dhaka 1216,
                  Bangladesh
                </p>
              </div>
              <div className="bg-ysse-mint border border-ysse-border rounded-xl p-4.5">
                <h3 className="text-base font-bold text-ysse-flag mb-1">
                  Email Addresses
                </h3>
                <p className="text-sm text-ysse-muted">
                  ysseglobal@gmail.com &bull; ysse.hrd@gmail.com
                </p>
              </div>
              <div className="bg-ysse-mint border border-ysse-border rounded-xl p-4.5">
                <h3 className="text-base font-bold text-ysse-flag mb-1">
                  Phone
                </h3>
                <p className="text-sm text-ysse-muted">
                  +880 1770-243987 &bull; +880 1716-222537
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-ysse-border rounded-xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold text-ysse-ink mb-5">
              Send an Inquiry
            </h2>

            {submittedInfo && (
              <div
                className="p-4 rounded-lg mb-5 text-[0.95rem] bg-[#e6f7ed] text-ysse-flag border border-[#a7f3d0]"
                role="status"
              >
                <strong>Thank you, {submittedInfo.fullName}!</strong> Your
                inquiry regarding &ldquo;{submittedInfo.subject}&rdquo; has been
                validated in your browser and the form has been cleared. For
                direct follow-up, you may also write to{' '}
                <a
                  href="mailto:ysseglobal@gmail.com"
                  className="underline font-semibold"
                >
                  ysseglobal@gmail.com
                </a>
                .
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="fullName"
                  className="font-semibold text-[0.94rem] text-ysse-ink"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={getInputClass(Boolean(errors.fullName))}
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
                {errors.fullName && (
                  <p id="fullName-error" className="text-sm text-red-600 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="font-semibold text-[0.94rem] text-ysse-ink"
                >
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={getInputClass(Boolean(errors.email))}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-sm text-red-600 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="subject"
                  className="font-semibold text-[0.94rem] text-ysse-ink"
                >
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={getInputClass(Boolean(errors.subject))}
                  placeholder="What is your inquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="text-sm text-red-600 font-medium">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="font-semibold text-[0.94rem] text-ysse-ink"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className={`${getInputClass(Boolean(errors.message))} resize-y min-h-[120px]`}
                  placeholder="Write your message here (minimum 10 characters)..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-sm text-red-600 font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button type="submit" variant="primary" size="lg">
                  Submit Inquiry
                </Button>
                {hasFormInput && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={handleRequestReset}
                  >
                    Clear Form
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <Modal
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Clear Inquiry Form?"
        badge="Confirmation"
        footer={
          <div className="flex gap-2.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmResetOpen(false)}
            >
              Keep Editing
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmReset}>
              Yes, Clear Form
            </Button>
          </div>
        }
      >
        <p>
          Are you sure you want to clear all entered fields in your inquiry form?
        </p>
      </Modal>
    </div>
  );
}

export default Contact;
