import React, { useState } from 'react';

const HeroSection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your waitlist service
    console.log('Joining waitlist with:', email);
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="relative bg-gradient-to-r from-purple-800 to-indigo-800 text-white min-h-[70vh] flex items-center justify-center p-8 overflow-hidden">
      {/* Background Shapes for Visual Appeal */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up">
          Renevizion AI Course: Build the Future
        </h1>
        <p className="text-xl md:text-2xl mb-8 animate-fade-in-up animation-delay-300">
          Master cutting-edge AI development, from infrastructure to generative UIs and autonomous agents.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-600">
            <input
              type="email"
              placeholder="Enter your email to join waitlist"
              className="px-6 py-3 rounded-full text-gray-900 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300 w-full sm:w-auto"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-lg hover:from-green-500 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 transition duration-300 transform hover:scale-105"
            >
              Join Waitlist
            </button>
          </form>
        ) : (
          <p className="text-lg font-medium text-green-300 animate-fade-in-up animation-delay-600">
            Thanks for your interest! We'll notify you when the course launches.
          </p>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
