"use client";

import { useRef } from 'react';
import { Image } from 'react-bootstrap';

export default function HeroSection() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="relative h-screen w-full overflow-hidden -mt-[66px] pt-[70px]">
      {/* Background image with dimming overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home-bg.jpg" // Replace with your image path
          alt="Modern essentials background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 "></div>
      </div>

      {/* Content container */}
      <div className="relative z-8 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-lg">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Live it, Believe it, Share It.
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Modern essentials in soft tones and timeless cuts — designed to feel good and look even better.
            </p>
            
            {/* Animated button */}
            <button
              ref={buttonRef}
              className="relative px-8 py-3 bg-transparent text-white border-2 font-medium rounded-2xl hover:scale-105 transition duration-300"
            >
              shop now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}