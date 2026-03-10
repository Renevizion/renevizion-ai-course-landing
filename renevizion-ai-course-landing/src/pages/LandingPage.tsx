import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import CurriculumSection from '../components/CurriculumSection';
import TechStackCarousel from '../components/TechStackCarousel';

const LandingPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [waitlistMessage, setWaitlistMessage] = useState('');

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setWaitlistMessage('Thank you for joining the waitlist! We\'ll notify you soon.');
      setEmail('');
    } else {
      setWaitlistMessage('Please enter a valid email address.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection
        title="Master AI Development with Renevizion"
        subtitle="Your path to becoming a cutting-edge AI engineer starts here."
        ctaText="Join the Waitlist"
        ctaLink="#waitlist"
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Why Renevizion AI Course?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-purple-50 p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-purple-700 mb-4">Hands-on Projects</h3>
              <p className="text-gray-600">Learn by doing with real-world AI applications and challenges.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">Expert Instructors</h3>
              <p className="text-gray-600">Gain insights from industry leaders and experienced AI professionals.</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-green-700 mb-4">Career-focused Modules</h3>
              <p className="text-gray-600">Acquire skills directly applicable to top AI roles in the job market.</p>
            </div>
          </div>
        </div>
      </section>

      <CurriculumSection />

      <TechStackCarousel />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Renevizion vs. Traditional Courses</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
              <thead className="bg-gray-200">
                <tr>
                  <th className="py-3 px-6 text-left text-lg font-semibold text-gray-700">Feature</th>
                  <th className="py-3 px-6 text-left text-lg font-semibold text-gray-700">Renevizion AI Course</th>
                  <th className="py-3 px-6 text-left text-lg font-semibold text-gray-700">Traditional Courses</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-4 px-6 text-gray-800">Curriculum Focus</td>
                  <td className="py-4 px-6 text-green-600 font-medium">Cutting-edge, project-based AI</td>
                  <td className="py-4 px-6 text-red-600">Theoretical, often outdated</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 text-gray-800">Hands-on Experience</td>
                  <td className="py-4 px-6 text-green-600 font-medium">Extensive practical labs & projects</td>
                  <td className="py-4 px-6 text-red-600">Limited practical application</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 text-gray-800">Industry Relevance</td>
                  <td className="py-4 px-6 text-green-600 font-medium">Directly applicable to current job market</td>
                  <td className="py-4 px-6 text-red-600">General, less focused on job skills</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 text-gray-800">Instructor Expertise</td>
                  <td className="py-4 px-6 text-green-600 font-medium">Experienced AI engineers & researchers</td>
                  <td className="py-4 px-6 text-red-600">Academics, sometimes lacking industry experience</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-gray-800">Career Support</td>
                  <td className="py-4 px-6 text-green-600 font-medium">Resume reviews, interview prep, job placement advice</td>
                  <td className="py-4 px-6 text-red-600">Minimal to none</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="waitlist" className="py-16 bg-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Don't Miss Out! Join Our Waitlist</h2>
          <p className="text-lg mb-8">Be the first to know when enrollment opens and get exclusive early bird offers.</p>
          <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow p-4 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-800"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-yellow-400 text-purple-900 font-bold py-4 px-8 rounded-lg hover:bg-yellow-300 transition duration-300"
              >
                Join Waitlist
              </button>
            </div>
            {waitlistMessage && (
              <p className="mt-4 text-lg font-semibold animate-pulse">{waitlistMessage}</p>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Renevizion. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
