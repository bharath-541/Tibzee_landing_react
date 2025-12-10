import React, { useEffect, useRef } from 'react';
import CircularGallery from './CircularGallery';
import card1 from '../assets/cards/card1.png';
import card2 from '../assets/cards/card2.png';
import card3 from '../assets/cards/card3.png';
import card4 from '../assets/cards/card4.png';
import card5 from '../assets/cards/card5.png';
import card6 from '../assets/cards/card6.png';
import card7 from '../assets/cards/card7.png';
import card8 from '../assets/cards/card8.png';
import card9 from '../assets/cards/card9.png';

const Features = ({ onOpenModal }) => {
  const observerRef = useRef(null);

  const galleryItems = [
    { image: card1, text: 'Parent Communication Hub' },
    { image: card2, text: 'Personal Messages' },
    { image: card3, text: 'Classroom Broadcast' },
    { image: card4, text: 'Smart Attendance' },
    { image: card5, text: 'Star Rewards' },
    { image: card6, text: 'Enhanced Learning' },
    { image: card7, text: 'Easy-Peasy Builder' },
    { image: card8, text: 'Smarty Reports' },
    { image: card9, text: 'Plays Anywhere' }
  ];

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
    <>
      {/* Circular Gallery Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="scroll-animate text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">Experience Interactive Learning</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Discover how our platform brings learning to life with engaging, interactive experiences</p>
          </div>
          
          <div style={{ height: '600px', position: 'relative' }} className="scroll-animate">
            <CircularGallery items={galleryItems} bend={0} textColor="#ffffff" borderRadius={0.05} scrollSpeed={2} scrollEase={0.13}/>
          </div>
        </div>
      </section>

      {/* Why Teachers Love Tibzee Section */}
      <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="scroll-animate text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">Why Teachers Love Tibzee</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real results from educators who've transformed their classrooms with our all-in-one platform</p>
          </div>

          {/* Teacher Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {/* Time Savings Card */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-green-200 hover:border-green-300 group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-clock text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">5+ hrs saved/week</h3>
                  <p className="text-sm text-gray-600">on lesson planning</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Create engaging activities in minutes, not hours. Less paperwork, more teaching.</p>
            </div>

            {/* Engagement Stats */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-blue-200 hover:border-blue-300 group" style={{ transitionDelay: '50ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-chart-line text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">60% higher engagement</h3>
                  <p className="text-sm text-gray-600">in learning activities</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Interactive games keep children focused and excited about learning every day.</p>
            </div>

            {/* Parent Satisfaction */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-purple-200 hover:border-purple-300 group" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-heart text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">95% parent satisfaction</h3>
                  <p className="text-sm text-gray-600">with communication</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Real-time updates keep parents connected to their child's learning journey.</p>
            </div>

            {/* No Tech Stress */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-yellow-200 hover:border-yellow-300 group" style={{ transitionDelay: '150ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-magic-wand-sparkles text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-yellow-600 transition-colors duration-300">No Tech Stress</h3>
                  <p className="text-sm text-gray-600">designed for teachers</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Intuitive interface means you can start creating on day one - no training required.</p>
            </div>

            {/* Perfect for Every Child */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-pink-200 hover:border-pink-300 group" style={{ transitionDelay: '200ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-user-graduate text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-pink-600 transition-colors duration-300">Perfect for Every Child</h3>
                  <p className="text-sm text-gray-600">AI-powered insights</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Understand each child's learning style and make differentiated instruction effortless.</p>
            </div>

            {/* Feel Like a Superhero */}
            <div className="scroll-animate bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-3 border-teal-200 hover:border-teal-300 group" style={{ transitionDelay: '250ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-trophy text-xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors duration-300">Feel Like a Superhero</h3>
                  <p className="text-sm text-gray-600">rediscover teaching joy</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">Watch children's faces light up with every lesson. Make magic happen daily.</p>
            </div>
          </div>

          {/* Teacher Testimonial Highlight */}
          <div className="scroll-animate bg-gradient-to-r from-pink-200 to-rose-300 rounded-3xl p-8 lg:p-12 text-gray-800 text-center" style={{ transitionDelay: '600ms' }}>
            <div className="flex items-center justify-center mb-6">
              <div className="flex space-x-1">
                <i className="fas fa-star text-yellow-500 text-2xl"></i>
                <i className="fas fa-star text-yellow-500 text-2xl"></i>
                <i className="fas fa-star text-yellow-500 text-2xl"></i>
                <i className="fas fa-star text-yellow-500 text-2xl"></i>
                <i className="fas fa-star text-yellow-500 text-2xl"></i>
              </div>
            </div>
            <blockquote className="text-2xl lg:text-3xl font-bold mb-6 leading-relaxed">
              "Tibzee transformed my classroom from chaos to magic. Kids are engaged, parents are happy, and I actually have time to focus on teaching instead of paperwork!"
            </blockquote>
            <cite className="text-xl opacity-90">
              — Priya Sharma, Preschool Teacher, 15+ years experience
            </cite>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 scroll-animate" style={{ transitionDelay: '700ms' }}>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Join over <span className="font-bold text-purple-600">10,000+ teachers</span> who've already transformed their classrooms with Tibzee
            </p>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal();
              }}
              className="inline-block bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold text-xl px-10 py-5 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
            >
              Start Your Free Trial Today
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;