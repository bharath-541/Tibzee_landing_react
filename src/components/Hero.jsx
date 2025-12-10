import { useState, useEffect } from 'react';

const Hero = ({ onOpenModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [0, 1, 2, 3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
          {/* Left Side: Text Content */}
          <div className="flex-1 text-center md:text-left flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              <span className="block">All-in-One</span>
              <span className="block"><span className="highlight">Preschool Platform</span></span>
              <span className="block">for Modern Learning</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-2xl mx-auto md:mx-0 font-medium leading-relaxed mb-8">
              Interactive games, smart communication, secure payments, AI insights, and seamless classroom management—all in one vibrant platform.
            </p>
            <div className="flex justify-center md:justify-start">
              <button
                onClick={onOpenModal}
                className="inline-block text-white font-bold text-xl px-8 py-4 rounded-xl shadow-md hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: '#9333ea' }}
              >
                Start Your Free Trial Today!
              </button>
            </div>
          </div>

          {/* Right Side: Platform Preview */}
          <div className="flex-1 max-w-lg mx-auto">
            <div className="relative w-full floating-video">
              <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-purple-100">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center relative">
                  <div className="absolute inset-4 bg-white rounded-lg shadow-inner overflow-hidden">
                    <div className="relative w-full h-full">
                      {/* Slide 1: Instagram-Style Feed */}
                      <div className={`carousel-slide flex flex-col items-center justify-center p-6 absolute inset-0 ${currentSlide === 0 ? 'active' : ''}`}>
                        <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <span className="text-2xl">📸</span>
                        </div>
                        <h3 className="text-lg font-bold text-pink-800 mb-2">Classroom Feed</h3>
                        <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-3 mb-4 w-full max-w-32">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-4 h-4 bg-pink-400 rounded-full"></div>
                            <div className="text-xs text-pink-700">Ms. Sarah</div>
                          </div>
                          <div className="text-xs text-pink-600 mb-1">Art time! 🎨</div>
                          <div className="flex gap-1">
                            <span className="text-xs">❤️</span>
                            <span className="text-xs">👏</span>
                            <span className="text-xs">🌟</span>
                          </div>
                        </div>
                        <div className="w-24 h-3 bg-pink-200 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-pink-500 rounded-full"></div>
                        </div>
                      </div>

                      {/* Slide 2: Smart Communication */}
                      <div className={`carousel-slide flex flex-col items-center justify-center p-6 absolute inset-0 ${currentSlide === 1 ? 'active' : ''}`}>
                        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <span className="text-2xl">💬</span>
                        </div>
                        <h3 className="text-lg font-bold text-blue-800 mb-2">Smart Chat</h3>
                        <div className="space-y-2 mb-4 w-full max-w-32">
                          <div className="bg-blue-100 rounded-lg p-2 text-xs text-blue-700">Hello parents! 👋</div>
                          <div className="bg-green-100 rounded-lg p-2 text-xs text-green-700 ml-4">Thanks for the update!</div>
                          <div className="flex gap-1 justify-center">
                            <span className="text-xs">😊</span>
                            <span className="text-xs">👍</span>
                            <span className="text-xs">❤️</span>
                          </div>
                        </div>
                        <div className="w-24 h-3 bg-blue-200 rounded-full overflow-hidden">
                          <div className="w-18 h-full bg-blue-500 rounded-full"></div>
                        </div>
                      </div>

                      {/* Slide 3: Star Rewards */}
                      <div className={`carousel-slide flex flex-col items-center justify-center p-6 absolute inset-0 ${currentSlide === 2 ? 'active' : ''}`}>
                        <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <span className="text-2xl">⭐</span>
                        </div>
                        <h3 className="text-lg font-bold text-yellow-800 mb-2">Star Rewards</h3>
                        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-3 mb-4 w-full max-w-32">
                          <div className="text-center mb-2">
                            <span className="text-lg">👦</span>
                            <div className="text-xs text-yellow-700">Tommy</div>
                          </div>
                          <div className="flex justify-center gap-1 mb-1">
                            <span className="text-sm">⭐</span>
                            <span className="text-sm">⭐</span>
                            <span className="text-sm">⭐</span>
                          </div>
                          <div className="text-xs text-yellow-600 text-center">Great sharing!</div>
                        </div>
                        <div className="w-24 h-3 bg-yellow-200 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-yellow-500 rounded-full"></div>
                        </div>
                      </div>

                      {/* Slide 4: Payment & Management */}
                      <div className={`carousel-slide flex flex-col items-center justify-center p-6 absolute inset-0 ${currentSlide === 3 ? 'active' : ''}`}>
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <span className="text-2xl">💳</span>
                        </div>
                        <h3 className="text-lg font-bold text-green-800 mb-2">Easy Payments</h3>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3 mb-4 w-full max-w-32">
                          <div className="text-center mb-2">
                            <div className="w-6 h-4 bg-green-400 rounded mx-auto mb-1"></div>
                            <div className="text-xs text-green-700">Fee Payment</div>
                          </div>
                          <div className="text-xs text-green-600 text-center mb-1">✅ Completed</div>
                          <div className="text-xs text-green-500 text-center">Receipt sent!</div>
                        </div>
                        <div className="w-24 h-3 bg-green-200 rounded-full overflow-hidden">
                          <div className="w-16 h-full bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>

                    {/* Carousel Navigation Dots */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {slides.map((_, index) => (
                        <button
                          key={index}
                          className={`carousel-dot w-2 h-2 rounded-full ${currentSlide === index ? 'active bg-purple-400' : 'bg-gray-300'}`}
                          onClick={() => goToSlide(index)}
                        />
                      ))}
                    </div>
                  </div>
                  {/* Floating elements */}
                  <div className="absolute top-2 right-2 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                  <div className="absolute bottom-2 left-2 w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/3 left-2 w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
