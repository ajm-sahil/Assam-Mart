import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    const emailTrimmed = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
      'Form inputs validated successfully. Sign-in is not active in this frontend-only prototype until connected to a backend authentication API.'
    );
  };

  return (
    <section className="auth-section" aria-labelledby="login-heading">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="section-kicker">Assam Mart Account</span>
            <h1 id="login-heading">Sign In</h1>
            <p>Access your Assam Mart profile once backend authentication is connected.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
              {errors.email && (
                <p id="login-email-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <div className="password-input-wrap">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className={`form-input password-input ${
                    errors.password ? 'is-invalid' : ''
                  }`}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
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
                <p id="login-password-error" className="field-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary auth-submit-btn">
              Validate &amp; Continue
            </button>
          </form>

          {submittedNotice && (
            <div className="auth-info-banner" role="status">
              <Info size={16} className="auth-info-icon" aria-hidden="true" />
              <span>{submittedNotice}</span>
            </div>
          )}

          <p className="auth-disclaimer">
            Frontend UI form only. No user credentials are stored or authenticated on a server yet.
          </p>

          <div className="auth-footer-link">
            <span>New to Assam Mart?</span>{' '}
            <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
