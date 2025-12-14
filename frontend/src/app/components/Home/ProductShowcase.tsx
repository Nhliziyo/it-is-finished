"use client";
import { useEffect, useRef, useState } from "react";

export default function ProductShowcase() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          await videoRef.current.play();
        } catch (err) {
          console.warn("Autoplay failed:", err);
        }
      }
    };
    playVideo();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-tl from-gray-100 to-gray-50 opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-gray-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/4 right-1/3 w-1 h-1 bg-gray-400 rounded-full animate-ping" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left partition - Video container */}
          <div 
            className={`relative flex items-center justify-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative group">
              <div className="rounded-3xl overflow-hidden border-2 border-black aspect-[9/16] h-full max-h-[600px] shadow-2xl transition-all duration-700 group-hover:shadow-3xl group-hover:scale-[1.02] group-hover:rotate-1">
                <video
                  ref={videoRef}
                  src="/images/home-video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  poster="/images/home-bg.jpg"
                >
                  Your browser does not support the video tag.
                </video>
                
                {/* Video overlay with pulse effect */}
                <div className="absolute inset-0 border-2 border-white/20 rounded-3xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Enhanced decorative elements with animations */}
              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 -z-10 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }}></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-gradient-to-tr from-gray-200 to-gray-100 -z-10 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4s' }}></div>
              
              {/* Floating particles */}
              <div className="absolute top-10 -left-2 w-3 h-3 bg-gray-300 rounded-full animate-ping opacity-60" style={{ animationDelay: '2s' }}></div>
              <div className="absolute bottom-20 -right-3 w-2 h-2 bg-gray-400 rounded-full animate-ping opacity-40" style={{ animationDelay: '4s' }}></div>
              
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent -z-20 animate-pulse"></div>
            </div>
          </div>

          {/* Right partition - Text content */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="relative space-y-12 bg-gradient-to-br from-black to-gray-900 h-[600px] flex flex-col justify-center text-white p-8 rounded-3xl shadow-2xl overflow-hidden group">
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent animate-pulse"></div>
                <div className="absolute top-10 right-10 w-32 h-32 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                <div className="absolute bottom-10 left-10 w-24 h-24 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
              </div>

              {/* Content with staggered animations */}
              <div className="relative z-10">
                <h2 
                  className={`font-bitcount text-5xl md:text-6xl font-bold text-white transition-all duration-800 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '0.6s' }}
                >
                  <span className="inline-block animate-pulse">Pixel</span>{' '}
                  <span className="inline-block animate-pulse" style={{ animationDelay: '0.2s' }}>Series</span>
                </h2>
                
                <p 
                  className={`text-xl text-gray-300 max-w-md transition-all duration-800 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '0.8s' }}
                >
                  Effortless fashion for every mood — light, calm, and a little
                  playful. Inspired by pastels, natural textures, and everyday
                  essentials.
                </p>

                {/* Enhanced animated button */}
                <button
                  ref={buttonRef}
                  className={`relative inline-flex items-center gap-3 px-8 py-4 mt-8 bg-transparent hover:bg-white hover:text-black transition-all duration-700 border-2 border-white/50 hover:border-white rounded-2xl text-white font-medium group overflow-hidden ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Button background animation */}
                  <span className="absolute inset-0 bg-white transform -translate-x-full transition-transform duration-500 group-hover:translate-x-0"></span>
                  
                  <span className="relative z-10 transition-colors duration-300">Explore Collection</span>
                  
                  <span className="relative z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110">
                    →
                  </span>

                  {/* Ripple effect */}
                  <span className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  
                  {/* Glow effect */}
                  <span className="absolute inset-0 rounded-2xl bg-white/10 blur-md transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:blur-lg"></span>
                </button>
              </div>

              {/* Subtle shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent -translate-x-full animate-shimmer group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </section>
  );
}