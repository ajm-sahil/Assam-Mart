import { useState } from 'react';
import { AlertCircle, Clock, Info, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedNote, setSubmittedNote] = useState('');

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = formData.name.trim();
    const emailTrimmed = formData.email.trim();
    const subjectTrimmed = formData.subject.trim();
    const messageTrimmed = formData.message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameTrimmed) {
      nextErrors.name = 'Your name is required.';
    } else if (nameTrimmed.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!emailTrimmed) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!subjectTrimmed) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (subjectTrimmed.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!messageTrimmed) {
      nextErrors.message = 'Please enter your message.';
    } else if (messageTrimmed.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedNote) {
      setSubmittedNote('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNote('');
      return;
    }

    setErrors({});
    setSubmittedNote(
      'Your contact form passed frontend validation. No message was transmitted to a server because this frontend prototype is not yet connected to a backend API.'
    );
  };

  return (
    <div className="contact-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Reach Out</span>
          <h1>Contact Assam Mart</h1>
          <p className="page-banner-subtitle">
            Have questions about Assamese handloom weaves, single-origin tea lots,
            or artisan collaborations? Reach our team using the details or form below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          {/* Contact Information Panel */}
          <aside className="contact-info-card" aria-label="Contact information">
            <h2>Guwahati Office &amp; Studio</h2>
            <p className="contact-info-intro">
              We collaborate with weaving collectives in Sualkuchi and tea estates
              across Upper Assam.
            </p>

            <ul className="contact-details-list">
              <li className="contact-detail-item">
                <MapPin size={18} className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <strong>Address</strong>
                  <span>GS Road, Guwahati, Assam 781005, India</span>
                </div>
              </li>
              <li className="contact-detail-item">
                <Phone size={18} className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <strong>Phone</strong>
                  <span>+91 8811902440</span>
                </div>
              </li>
              <li className="contact-detail-item">
                <Mail size={18} className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <span>sahil.dev2911@gmail.com</span>
                </div>
              </li>
              <li className="contact-detail-item">
                <Clock size={18} className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <strong>Hours</strong>
                  <span>Monday – Saturday, 9:30 AM – 6:30 PM IST</span>
                </div>
              </li>
            </ul>
          </aside>

          {/* Contact Form Panel */}
          <div className="contact-form-card">
            <h2>Send an Inquiry</h2>
            <p className="contact-form-subtitle">
              All fields marked with <span className="required-mark">*</span> are required.
            </p>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'is-invalid' : ''}`}
                  placeholder="Product inquiry, bulk gifting, or artisan partnership"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="field-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-input form-textarea ${
                    errors.message ? 'is-invalid' : ''
                  }`}
                  placeholder="Write your message here (minimum 10 characters)..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                Validate Inquiry
              </button>
            </form>

            {submittedNote && (
              <div className="auth-info-banner" role="status">
                <Info size={16} className="auth-info-icon" aria-hidden="true" />
                <span>{submittedNote}</span>
              </div>
            )}

            <p className="contact-prototype-note">
              Frontend validation preview only — no messages are sent to a server yet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
