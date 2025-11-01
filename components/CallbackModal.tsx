'use client';

import { useState, useEffect, FormEvent } from 'react';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedNumber, setConfirmedNumber] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = [
    '+91 98765 43210',
    '+1 (555) 123-4567',
    '+44 20 7123 4567',
  ];

  // Rotate placeholder every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const handleClose = () => {
    onClose();
    // Reset form after animation
    setTimeout(() => {
      setPhoneNumber('');
      setPhoneError('');
      setShowSuccess(false);
      setIsLoading(false);
    }, 300);
  };

  const formatPhoneNumber = (phone: string): string => {
    if (!phone) return '';

    // Remove + for processing
    const digits = phone.replace('+', '');

    // Indian format: +91 98765 43210
    if (phone.startsWith('+91') && digits.length === 12) {
      return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
    }

    // US format: +1 (987) 654-3210
    if (phone.startsWith('+1') && digits.length === 11) {
      return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    }

    // Default: +XX XXXXX...
    if (digits.length > 5) {
      return `+${digits.slice(0, 2)} ${digits.slice(2)}`;
    }

    return phone;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPhoneError('');

    if (!phoneNumber.trim()) {
      setPhoneError('Phone number is required');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/request-callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to request callback');
      }

      console.log('Callback requested successfully:', data);

      // Show success message
      setConfirmedNumber(phoneNumber);
      setShowSuccess(true);

      // Auto-close modal after 3 seconds
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error: any) {
      setPhoneError(error.message || 'Failed to request callback. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneBlur = () => {
    if (phoneNumber.trim()) {
      // Auto-format phone number
      let formatted = phoneNumber.trim().replace(/[^\d+]/g, '');
      if (!formatted.startsWith('+') && /^\d+$/.test(formatted)) {
        formatted = '+' + formatted;
      }
      setPhoneNumber(formatted);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`modal ${isOpen ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="modal-content">
        <button className="modal-close" onClick={handleClose}>
          &times;
        </button>

        {!showSuccess ? (
          <>
            <h2 className="modal-title">Need More Help?</h2>
            <p className="modal-subtitle">Request a callback and we'll call you shortly</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    setPhoneError('');
                  }}
                  onBlur={handlePhoneBlur}
                  placeholder={placeholders[placeholderIndex]}
                  className={phoneError ? 'error' : ''}
                  required
                  disabled={isLoading}
                />
                <span className="error-message">{phoneError}</span>
              </div>

              <button
                type="submit"
                className={`submit-button ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {!isLoading && (
                  <>
                    <span className="button-icon">📞</span>
                    <span className="button-text">Request Callback</span>
                  </>
                )}
              </button>

              <p className="callback-time">We'll call you within 2 minutes</p>
            </form>
          </>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Callback Requested!</h3>
            <p>
              We'll call you shortly at{' '}
              <span id="confirmedNumber">{formatPhoneNumber(confirmedNumber)}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
