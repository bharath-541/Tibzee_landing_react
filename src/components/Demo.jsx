import React, { useEffect, useRef } from 'react';
import attendanceVideo from '../assets/app_videos/Attendance.mp4';
import broadcastVideo from '../assets/app_videos/Broadcast.mp4';
import starsVideo from '../assets/app_videos/Stars.mp4';

const Demo = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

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
    <section id="demo" className="py-20 lg:py-32 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">See Tibzee in Action!</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Watch how easy it is to manage your classroom with our powerful features</p>
        </div>

        {/* Feature 1: Smart Attendance - Video Left */}
        <div className="scroll-animate mb-20 lg:mb-32">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="max-w-xs mx-auto">
                <div className="relative bg-white rounded-2xl p-2 shadow-xl border-2 border-pink-200">
                  <video className="w-full rounded-xl" autoPlay loop muted playsInline>
                    <source src={attendanceVideo} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-clipboard-check text-3xl text-white"></i>
              </div>
              <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Smart Attendance Tracking</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Track attendance with a tap. Parents get instant notifications when their child arrives or leaves school. Simple, fast, and reliable.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-pink-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">One-tap check-in/check-out</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-pink-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Real-time parent notifications</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-pink-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Automated attendance reports</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Feature 2: Classroom Broadcast - Video Right */}
        <div className="scroll-animate mb-20 lg:mb-32">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-bullhorn text-3xl text-white"></i>
              </div>
              <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Classroom Broadcast</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Share announcements, reminders, and updates with all parents at once. Perfect for field trips, events, and important notices.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Instant group messaging</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Photo and video sharing</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Schedule messages in advance</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="max-w-xs mx-auto">
                <div className="relative bg-white rounded-2xl p-2 shadow-xl border-2 border-green-200">
                  <video className="w-full rounded-xl" autoPlay loop muted playsInline>
                    <source src={broadcastVideo} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Star Rewards - Video Left */}
        <div className="scroll-animate">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="max-w-xs mx-auto">
                <div className="relative bg-white rounded-2xl p-2 shadow-xl border-2 border-yellow-200">
                  <video className="w-full rounded-xl" autoPlay loop muted playsInline>
                    <source src={starsVideo} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-star text-3xl text-white"></i>
              </div>
              <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Star Rewards System</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Motivate students with digital stars for achievements, good behavior, and learning milestones. Parents see every celebration!
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-yellow-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Award stars instantly</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-yellow-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Parents get notifications</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-yellow-500 text-xl mr-3 mt-1"></i>
                  <span className="text-gray-700">Track progress over time</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;
