"use client";

import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/lib/config';

type Scripture = {
  reference: string;
  book: string;
  chapter: number;
  verse: string;
  text: string;
  category: string;
};

export default function ScriptureSection() {
  const [scriptures, setScriptures] = useState<Scripture[]>([]);
  const [selectedScripture, setSelectedScripture] = useState<Scripture | null>(null);
  const [loading, setLoading] = useState(true);

  // Function to get a consistent random seed based on current date
  const getDailySeed = () => {
    const today = new Date();
    const dateString = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      const char = dateString.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  };

  // Seeded random number generator
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  useEffect(() => {
    // Fisher-Yates shuffle with seeded random (moved inside useEffect)
    const shuffleWithSeed = (array: Scripture[], seed: number) => {
      const shuffled = [...array];
      let currentSeed = seed;
      
      for (let i = shuffled.length - 1; i > 0; i--) {
        currentSeed = (currentSeed * 9301 + 49297) % 233280;
        const j = Math.floor(seededRandom(currentSeed) * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      
      return shuffled;
    };

    const fetchScriptures = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/scripture`, { cache: 'no-store' })
        const allScriptures: Scripture[] = await res.json()
        
        // Get today's seed and shuffle scriptures
        const seed = getDailySeed();
        const shuffled = shuffleWithSeed(allScriptures, seed);
        
        // Take first 10 scriptures
        setScriptures(shuffled.slice(0, 4));
      } catch (error) {
        console.error("Error loading scriptures:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchScriptures();
  }, []);

  const getCategoryColor = (category: string) => {
    const colors = {
      'Comfort': 'bg-blue-50 text-blue-800 border-blue-200',
      'Encouragement': 'bg-green-50 text-green-800 border-green-200',
      'Faith': 'bg-purple-50 text-purple-800 border-purple-200',
      'Hope': 'bg-yellow-50 text-yellow-800 border-yellow-200',
      'Love': 'bg-red-50 text-red-800 border-red-200',
      'Peace': 'bg-indigo-50 text-indigo-800 border-indigo-200',
      'Strength': 'bg-orange-50 text-orange-800 border-orange-200',
      'Wisdom': 'bg-teal-50 text-teal-800 border-teal-200',
      'Guidance': 'bg-cyan-50 text-cyan-800 border-cyan-200',
      'Joy': 'bg-pink-50 text-pink-800 border-pink-200'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-50 text-gray-800 border-gray-200';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 bg-gradient-to-br from-gray-50 to-white">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-gray-900"></div>
          <div className="absolute inset-2 rounded-full border-2 border-gray-100"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="relative inline-block">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Daily Scripture
              </h2>
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900 rounded-full"></div>
            </div>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              Four carefully selected verses to inspire and guide your day, refreshed daily
            </p>
            <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600 font-medium">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          </div>

          {/* Scripture Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {scriptures.map((scripture, index) => (
              <div
                key={`${scripture.reference}-${index}`}
                onClick={() => setSelectedScripture(scripture)}
                className="group cursor-pointer bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(scripture.category)}`}>
                    {scripture.category}
                  </span>
                  <div className="text-gray-400 group-hover:text-gray-600 transition-colors duration-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>

                {/* Scripture Text */}
                <div className="mb-4">
                  <p className="text-gray-800 text-sm leading-relaxed line-clamp-4 group-hover:text-gray-900 transition-colors duration-200">
                    &quot;{scripture.text}&quot;
                  </p>
                </div>

                {/* Reference */}
                <div className="flex items-center justify-between">
                  <p className="text-gray-900 font-semibold text-sm">
                    {scripture.reference}
                  </p>
                  <div className="w-8 h-8 bg-gray-100 group-hover:bg-gray-900 rounded-full flex items-center justify-center transition-colors duration-200">
                    <svg className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Book Indicator */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                    {scripture.book}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Scripture selection refreshes daily • Click any verse for details
            </p>
          </div>
        </div>
      </section>

      {/* Modal for Scripture Details */}
      {selectedScripture && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${getCategoryColor(selectedScripture.category)}`}>
                    {selectedScripture.category}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedScripture(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="px-8 py-8">
              {/* Scripture Text */}
              <div className="mb-8">
                <blockquote className="text-2xl md:text-3xl font-serif text-gray-900 leading-relaxed italic">
                  &quot;{selectedScripture.text}&quot;
                </blockquote>
              </div>

              {/* Reference Details */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center md:text-left">
                    <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-1">Reference</p>
                    <p className="text-lg font-bold text-gray-900">{selectedScripture.reference}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-1">Book</p>
                    <p className="text-lg font-bold text-gray-900">{selectedScripture.book}</p>
                  </div>
                  <div className="text-center md:text-right">
                    <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-1">Chapter:Verse</p>
                    <p className="text-lg font-bold text-gray-900">{selectedScripture.chapter}:{selectedScripture.verse}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`"${selectedScripture.text}" - ${selectedScripture.reference}`);
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors duration-200 font-medium"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy Verse</span>
                </button>
                
                <button
                  onClick={() => setSelectedScripture(null)}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors duration-200 font-medium"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
