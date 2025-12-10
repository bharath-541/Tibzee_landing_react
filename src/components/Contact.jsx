import React, { useEffect, useRef } from 'react';

const Contact = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    // Scroll animations setup
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    // Observe all scroll animation elements
    document.querySelectorAll('.scroll-animate').forEach(el => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <div className="scroll-animate bg-white p-10 lg:p-16 rounded-3xl shadow-2xl border-4 border-gray-100">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-8" style={{ color: 'var(--c-purple)' }}>Get in Touch</h2>
          <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">Ready to transform learning in your classroom? We'd love to hear from you!</p>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <i className="fas fa-envelope text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">Email Us</h3>
                <p className="text-gray-600">We'll get back to you soon!</p>
              </div>
            </div>
            <a href="mailto:contact@tibzee.com" className="text-2xl lg:text-3xl font-bold text-purple-600 hover:text-purple-800 transition-colors">
              contact@tibzee.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
