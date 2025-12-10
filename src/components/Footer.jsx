import React, { useState } from 'react';

const Footer = ({ onOpenModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();

    // Email validation
    if (!newsletterEmail) {
      showNotification("Please enter your email address.", true);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newsletterEmail)) {
      showNotification("Please enter a valid email address.", true);
      return;
    }

    setIsSubmitting(true);

    const newsletterEndpoint = 'https://formspree.io/f/xeozqnja';

    try {
      const response = await fetch(newsletterEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email: newsletterEmail })
      });

      if (response.ok) {
        showNotification("Thank you for subscribing to our newsletter!");
        setNewsletterEmail('');
      } else {
        const errorText = await response.text();
        showNotification(`Failed to subscribe. Please try again. Error: ${errorText}`, true);
        console.error('Newsletter submission error:', response.status, errorText);
      }
    } catch (error) {
      showNotification("An error occurred. Please check your internet connection and try again.", true);
      console.error('Network or submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-white border-t-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 lg:py-24">

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">

          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <span className="text-2xl font-extrabold text-purple-800" style={{ fontFamily: 'var(--font-heading)' }}>Tibzee</span>
            </div>
            <p className="text-purple-700 text-lg leading-relaxed mb-8 max-w-md">
              Transforming preschool education through gamified learning experiences that delight children and empower teachers.
            </p>

            {/* Newsletter Signup */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-purple-200">
              <h4 className="font-bold text-purple-800 text-lg mb-3">Stay Updated</h4>
              <p className="text-purple-600 text-sm mb-4">Get the latest updates and educational insights</p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-2xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  className="btn-bubble bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold px-6 py-3 rounded-2xl hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-extrabold text-purple-800 text-lg mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <a href="#hero" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  About
                </a>
              </li>
              <li>
                <a href="#features" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Features
                </a>
              </li>
              <li>
                <a href="#contact" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal();
                  }}
                  className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group"
                >
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Free Trial
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Social */}
          <div>
            <h4 className="font-extrabold text-purple-800 text-lg mb-6">Connect</h4>
            <ul className="space-y-4 mb-6">
              <li>
                <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Resources
                </a>
              </li>
              <li>
                <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors font-medium flex items-center group">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:bg-purple-600 transition-colors"></span>
                  Terms
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="https://x.com/Tibzeeedtech" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-purple-300 hover:bg-purple-400 rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-twitter text-purple-800"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-purple-300 hover:bg-purple-400 rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-linkedin text-purple-800"></i>
              </a>
              <a href="https://www.instagram.com/tibzeeedtech/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-purple-300 hover:bg-purple-400 rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-instagram text-purple-800"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl p-8 lg:p-12 text-center text-white mb-16 shadow-2xl">
          <h3 className="text-2xl lg:text-3xl font-extrabold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Join the future of playful learning with Tibzee
          </h3>
          <p className="text-purple-100 text-lg mb-6 max-w-2xl mx-auto">
            Ready to transform your classroom? Request your 14-day free trial or contact us to learn more about how Tibzee can help your students learn through play.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal();
              }}
              className="btn-bubble bg-white text-purple-600 font-bold px-8 py-4 rounded-3xl hover:bg-purple-50 transition-all transform hover:scale-105 shadow-2xl"
            >
              Request Free Trial
            </a>
            <a href="mailto:contact@tibzee.com" className="btn-bubble bg-purple-400 text-white font-bold px-8 py-4 rounded-3xl hover:bg-purple-300 transition-all transform hover:scale-105 shadow-2xl">
              Email Us
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-purple-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6 text-purple-700">
              <span className="font-medium">© 2025 Tibzee</span>
              <span className="hidden md:block">•</span>
              <span className="text-sm">Built with ❤️ for amazing teachers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
