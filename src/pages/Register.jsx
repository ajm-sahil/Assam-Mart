import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = formData.fullName.trim();
    const emailTrimmed = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameTrimmed) {
      nextErrors.fullName = 'Full name is required.';
    } else if (nameTrimmed.length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!emailTrimmed) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedNotice) {
      setSubmittedNotice('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice('');
      return;
    }

    setErrors({});
    setSubmittedNotice(
      'Registration form inputs validated successfully. Account creation requires a backend API (Spring Boot & MySQL) and is not persisted in this frontend-only phase.'
    );
  };

  return (
    <section className="auth-section" aria-labelledby="register-heading">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="section-kicker">Join Assam Mart</span>
            <h1 id="register-heading">Create Account</h1>
            <p>Prepare your registration details for upcoming Assam Mart account features.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="register-name" className="form-label">
                Full Name <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="register-name"
                name="fullName"
                type="text"
                autoComplete="name"
                className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
                placeholder="e.g., Ananya Baruah"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'register-name-error' : undefined}
              />
              {errors.fullName && (
                <p id="register-name-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-email" className="form-label">
                Email Address <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
              />
              {errors.email && (
                <p id="register-email-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-password" className="form-label">
                Password <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <div className="password-input-wrap">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`form-input password-input ${
                    errors.password ? 'is-invalid' : ''
                  }`}
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'register-password-error' : undefined}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="register-password-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm-password" className="form-label">
                Confirm Password <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <div className="password-input-wrap">
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`form-input password-input ${
                    errors.confirmPassword ? 'is-invalid' : ''
                  }`}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword ? 'register-confirm-error' : undefined
                  }
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  aria-pressed={showConfirmPassword}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p id="register-confirm-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary auth-submit-btn">
              Validate Registration Form
            </button>
          </form>

          {submittedNotice && (
            <div className="auth-info-banner" role="status">
              <Info size={16} className="auth-info-icon" aria-hidden="true" />
              <span>{submittedNotice}</span>
            </div>
          )}

          <p className="auth-disclaimer">
            Frontend UI form only. No user accounts are created or saved on a server yet.
          </p>

          <div className="auth-footer-link">
            <span>Already have an account?</span>{' '}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
