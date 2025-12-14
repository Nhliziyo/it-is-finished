"use client";


import { useState } from 'react';
import Navbar2 from '../components/Navbar2';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    agreeToPolicy: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validate South African phone number
  const validatePhone = (phone: string) => {
    const saPhoneRegex = /^(\+27|0)[6-8][0-9]{8}$/;
    return saPhoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.includes('@')) newErrors.email = "Valid email is required";
    if (!validatePhone(formData.phone)) newErrors.phone = "Valid SA phone number required (e.g. 0821234567)";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.agreeToPolicy) newErrors.agreeToPolicy = "You must agree to our policy";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit form logic here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll contact you soon.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <>
    <Navbar2/>
    <div className="isolate min-h-screen bg-gray-900 px-6 py-24 sm:py-32 lg:px-8 relative -mt-[70px] pt-[70px] overflow-hidden">
      {/* Background Image Overlay - Replace the src with your image path */}
      <div 
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: "url('/images/pic1.jpg')", // Replace with your image path
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      {/* Subtle animated background elements */}
      <div 
        aria-hidden="true" 
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[72.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-white/10 to-gray-400/10 opacity-20 sm:left-[calc(50%-40rem)] sm:w-[144.375rem]"
        />
      </div>

      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Contact Us
        </h2>
        <p className="mt-6 text-lg leading-8 text-gray-200">
          Have questions? We&apos;re here to serve. Based in Cape Town, delivering hope through fashion.
        </p>
      </div>

      {/* Main Form Container */}
      <div className="mx-auto mt-16 max-w-xl sm:mt-20">
        <div className="bg-transparent backdrop-blur-sm rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              
              {/* First Name */}
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-900 mb-2">
                  First name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset transition-all duration-300 ${
                    errors.firstName 
                      ? 'ring-red-400 focus:ring-red-500' 
                      : 'ring-gray-300 focus:ring-gray-900 hover:ring-gray-400'
                  } placeholder:text-gray-400 focus:ring-2 focus:ring-inset bg-white/90`}
                  placeholder="Enter first name"
                />
                {errors.firstName && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.firstName}</p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-900 mb-2">
                  Last name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset transition-all duration-300 ${
                    errors.lastName 
                      ? 'ring-red-400 focus:ring-red-500' 
                      : 'ring-gray-300 focus:ring-gray-900 hover:ring-gray-400'
                  } placeholder:text-gray-400 focus:ring-2 focus:ring-inset bg-white/90`}
                  placeholder="Enter last name"
                />
                {errors.lastName && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.lastName}</p>
                )}
              </div>

              {/* Email */}
              <div className="sm:col-span-2">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset transition-all duration-300 ${
                    errors.email 
                      ? 'ring-red-400 focus:ring-red-500' 
                      : 'ring-gray-300 focus:ring-gray-900 hover:ring-gray-400'
                  } placeholder:text-gray-400 focus:ring-2 focus:ring-inset bg-white/90`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className="sm:col-span-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone number (SA) *
                </label>
                <div className={`flex rounded-xl shadow-sm ring-1 ring-inset transition-all duration-300 bg-white/90 ${
                  errors.phone 
                    ? 'ring-red-400 focus-within:ring-red-500' 
                    : 'ring-gray-300 focus-within:ring-gray-900 hover:ring-gray-400'
                } focus-within:ring-2`}>
                  <span className="flex select-none items-center pl-4 text-gray-600 font-medium sm:text-sm">
                    +27
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="82 123 4567"
                    className="block flex-1 border-0 bg-transparent py-3 pl-2 pr-4 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6 rounded-r-xl"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.phone}</p>
                )}
                <p className="mt-2 text-xs text-gray-500">Format: 082 123 4567 or +27821234567</p>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Your message *
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset transition-all duration-300 resize-none ${
                    errors.message 
                      ? 'ring-red-400 focus:ring-red-500' 
                      : 'ring-gray-300 focus:ring-gray-900 hover:ring-gray-400'
                  } placeholder:text-gray-400 focus:ring-2 focus:ring-inset bg-white/90`}
                  placeholder="Tell us how we can help you..."
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{errors.message}</p>
                )}
              </div>

              {/* Privacy Policy Checkbox */}
              <div className="flex gap-x-3 sm:col-span-2">
                <div className="flex h-6 items-center">
                  <input
                    id="agreeToPolicy"
                    name="agreeToPolicy"
                    type="checkbox"
                    checked={formData.agreeToPolicy}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 transition-colors duration-200"
                  />
                </div>
                <label htmlFor="agreeToPolicy" className="text-sm leading-6 text-gray-700">
                  I agree to the{' '}
                  <a href="#" className="font-semibold text-gray-900 hover:text-gray-700 underline underline-offset-2 transition-colors duration-200">
                    privacy policy
                  </a>
                  . *
                </label>
              </div>
              {errors.agreeToPolicy && (
                <p className="sm:col-span-2 mt-1 text-sm text-red-600 font-medium">{errors.agreeToPolicy}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                className="block w-full rounded-xl bg-gray-900 px-4 py-3.5 text-center text-sm font-semibold text-white shadow-lg hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Location Info */}
      <div className="mx-auto mt-16 max-w-2xl text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-4">Our Location</h3>
          <p className="text-gray-200 text-lg mb-6">
            Currently serving Cape Town with free delivery to UCT
          </p>
          <div className="flex justify-center gap-x-6">
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            >
              Instagram
            </a>
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            >
              WhatsApp
            </a>
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
</>
  );
}