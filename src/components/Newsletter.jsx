import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setStatus({
        type: 'error',
        message: 'Please enter your email address to subscribe.',
      });
      return;
    }

    if (!emailPattern.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address (e.g., name@example.com).',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Thank you! ${trimmed} has been noted for our seasonal Assam harvest updates (frontend preview only).`,
    });
    setEmail('');
  };

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter-box">
          <div className="newsletter-copy">
            <span className="section-kicker">Seasonal Dispatches</span>
            <h2 id="newsletter-heading">Stay Connected with Assam&apos;s Harvests</h2>
            <p>
              Receive notes on first-flush tea arrivals, Sualkuchi silk drops, and
              artisan craft stories from the Brahmaputra Valley.
            </p>
          </div>

          <div className="newsletter-form-wrap">
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.message) setStatus({ type: '', message: '' });
                }}
                aria-invalid={status.type === 'error'}
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>

            {status.message && (
              <p
                className={`form-feedback ${
                  status.type === 'error' ? 'is-error' : 'is-success'
                }`}
                role="status"
              >
                {status.type === 'error' ? (
                  <AlertCircle size={16} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={16} aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
