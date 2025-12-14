"use client";

import Image from 'next/image';
import Navbar2 from '../components/Navbar2';
import Footer from '../components/Footer';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <Navbar2 />
      <div className="bg-white text-black min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen w-full -mt-[66px] pt-[70px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 z-10 flex items-center justify-center">
            <div className="text-center px-4 max-w-4xl mx-auto">
              <div className="relative">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tight mb-6 relative">
                  IT IS FINISHED
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white"></div>
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide mt-8">
                  John 19:30
                </p>
                <div className="mt-12 flex justify-center">
                  <div className="px-6 py-3 border-2 border-white/30 rounded-full backdrop-blur-sm">
                    <p className="text-white/90 text-sm font-medium">
                      Proclaiming Christ through Fashion
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Image 
            src="/images/pic2.jpg"
            alt="John 19:30 - It is finished"
            fill
            className="object-cover"
            priority
          />
          
          {/* Decorative scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
              <div className="relative">
                <Image 
                  src="/images/pic3.jpg"
                  alt="Thomas - Disciple & Founder"
                  width={600}
                  height={700}
                  className="rounded-2xl shadow-2xl object-cover w-full h-[500px] lg:h-[600px]"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <p className="font-bold text-gray-900">Thomas</p>
                  <p className="text-sm text-gray-600">Founder & Disciple</p>
                  <p className="text-xs text-gray-500 mt-1">University of Cape Town</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <div className="inline-block mb-4">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Our Mission</span>
                  <div className="w-16 h-0.5 bg-black mt-2"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
                  To God Be The Glory
                </h2>
              </div>
              
              <div className="space-y-6 text-lg leading-relaxed text-gray-700">
                <p className="text-xl font-medium text-gray-900">
                  &quot;It Is Finished&quot; echoes Christ&apos;s victory on the cross (John 19:30).
                </p>
                <p>
                  We exist to proclaim this truth through apparel that sparks Gospel conversations 
                  and declares the finished work of Jesus Christ.
                </p>
                <p>
                  Founded by Thomas at the University of Cape Town, our designs merge 
                  contemporary streetwear with Scripture—each piece intentionally pointing 
                  to Jesus&#39; completed sacrifice.
                </p>
              </div>

              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-black to-gray-400"></div>
                <div className="bg-gradient-to-r from-gray-50 to-white p-8 ml-6 rounded-r-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✝</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg italic leading-relaxed">
                        &quot;He must increase, but I must decrease.&quot;
                      </p>
                      <p className="text-sm text-gray-600 font-medium mt-2">— John 3:30</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-24 px-6 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white rounded-full"></div>
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Our Foundation</span>
              <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">Our Pillars</h2>
              <div className="w-24 h-1 bg-white mx-auto"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "✝️",
                  title: "Gospel-Centric",
                  desc: "Every design proclaims Christ's sacrifice and points to the cross",
                  accent: "border-t-4 border-t-white"
                },
                {
                  icon: "🕊️",
                  title: "Spirit-Led",
                  desc: "Creativity surrendered to the Holy Spirit's guidance and inspiration",
                  accent: "border-t-4 border-t-gray-300"
                },
                {
                  icon: "🌍",
                  title: "Local Focus",
                  desc: "Serving Cape Town first with free UCT delivery and community impact",
                  accent: "border-t-4 border-t-gray-500"
                }
              ].map((item, index) => (
                <div key={index} className={`bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl text-center hover:from-gray-700 hover:to-gray-800 transition-all duration-300 transform hover:-translate-y-2 shadow-xl ${item.accent}`}>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">{item.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 px-6 bg-gradient-to-r from-gray-50 to-white">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "2025", label: "Founded" },
                { number: "UCT", label: "Home Base" },
                { number: "100%", label: "Gospel Focused" },
                { number: "∞", label: "Glory to God" }
              ].map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-3xl md:text-4xl font-black text-gray-900">{stat.number}</div>
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 px-6 max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <div>
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Join The Mission</span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-6">
                Wear The Word
              </h2>
              <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
            </div>
            
            <div className="max-w-2xl mx-auto space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed">
                Our clothing isn&#39;t just fabric—it&#39;s a testimony.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Explore collections designed to make much of Jesus and spark 
                conversations about the Gospel in your daily life.
              </p>
            </div>

            <div className="pt-8">
              <Link href="/shop">
              <button className="group relative px-12 py-4 bg-black text-white rounded-xl font-bold text-lg border-2 border-black hover:bg-transparent hover:text-black transition-all duration-300 overflow-hidden">
                <span className="relative z-10">Shop Now</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
              </Link>
              
              <p className="text-sm text-gray-500 mt-4">
                Free delivery to UCT campus • Worldwide shipping not available for now
              </p>
            </div>
          </div>
        </section>

        {/* Closing Scripture */}
        <section className="py-16 px-6 bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-light italic leading-relaxed mb-6">
              &quot;Therefore, whether you eat or drink, or whatever you do, 
              do all to the glory of God.&quot;
            </blockquote>
            <cite className="text-gray-400 font-medium">— 1 Corinthians 10:31</cite>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}