import React, { useState, useEffect } from 'react';

const FreeTrialModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    // Prevent body scroll when modal is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showNotification = (message, isError = false) => {
    const notification = document.createElement('div');
    notification.className = 'notification';
    if (isError) {
      notification.style.borderColor = 'var(--c-pink)';
      notification.style.boxShadow = '0 5px 0 var(--c-pink)';
    }
    notification.innerHTML = `<div class="notification-content"><span class="notification-message">${message}</span><button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button></div>`;
    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentElement) notification.remove();
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic client-side validation
    if (!formData.name || !formData.email || !formData.organization) {
      showNotification("Please fill in all required fields.", true);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      showNotification("Please enter a valid email address.", true);
      return;
    }

    setIsSubmitting(true);

    // Formspree Endpoint for the free trial form
    const endpoint = 'https://formspree.io/f/xeozqnja';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showNotification("Thank you! Your free trial request has been submitted. We'll be in touch soon!");
        setFormData({
          name: '',
          email: '',
          organization: '',
          message: ''
        });
        onClose();
      } else {
        const errorText = await response.text();
        showNotification(`Failed to submit request. Please try again. Error: ${errorText}`, true);
        console.error('Form submission error:', response.status, errorText);
      }
    } catch (error) {
      showNotification("An error occurred. Please check your internet connection and try again.", true);
      console.error('Network or submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className="modal-content">
        <button
          className="modal-close-button"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 text-gray-900">
          Request Your <span className="font-extrabold text-blue-600">14-Day Free Trial</span>
        </h2>
        <p className="text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
          Fill out the form below to get started. No credit card required!
        </p>
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border-2 border-blue-100">
            <div>
              <label htmlFor="name" className="block text-left text-gray-700 text-lg font-semibold mb-2">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-200 transition-all text-lg"
                placeholder="John Doe"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-gray-700 text-lg font-semibold mb-2">Work Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-200 transition-all text-lg"
                placeholder="john.doe@school.com"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label htmlFor="organization" className="block text-left text-gray-700 text-lg font-semibold mb-2">Organization/School Name</label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-200 transition-all text-lg"
                placeholder="Happy Kids Preschool"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-left text-gray-700 text-lg font-semibold mb-2">Anything else you'd like us to know?</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-200 transition-all text-lg"
                placeholder="e.g., We're interested in features for special needs students."
                disabled={isSubmitting}
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn-bubble bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-xl px-8 py-4 rounded-3xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-2xl w-full disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
              {!isSubmitting && <i className="fas fa-paper-plane ml-3"></i>}
            </button>
            <p className="text-sm text-gray-500 mt-4">
              By submitting, you agree to our <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>. We'll be in touch soon!
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FreeTrialModal;
