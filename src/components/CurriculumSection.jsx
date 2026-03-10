import React, { useState } from 'react';

const curriculumModules = [
  {
    title: 'Module 1: AI Infrastructure & Deployment',
    description: 'Learn to set up robust infrastructure for AI applications, including serverless deployments, database management, and scalable API design.',
    lessons: [
      'Cloud Foundation with AWS/GCP',
      'Containerization with Docker & Kubernetes',
      'Serverless Functions & Edge Computing',
      'Database Management (SQL/NoSQL) and Vector Databases',
      'API Design and Gateway Management'
    ]
  },
  {
    title: 'Module 2: Generative UI & Frontend AI',
    description: 'Explore the exciting world of generative user interfaces, integrating AI models to create dynamic and personalized user experiences.',
    lessons: [
      'Introduction to Generative UI Principles',
      'Integrating LLMs with Frontend Frameworks (React/Vue)',
      'Real-time Data Visualization with AI',
      'Personalized Content Generation',
      'AI-powered UI/UX Testing'
    ]
  },
  {
    title: 'Module 3: Advanced Agent Workflows & Automation',
    description: 'Dive deep into building intelligent agents, orchestrating complex workflows, and automating tasks using advanced AI techniques.',
    lessons: [
      'Agent Design Principles & Architectures',
      'Multi-agent Systems and Collaboration',
      'Decision Making & Reinforcement Learning',
      'Task Automation & Workflow Orchestration',
      'Monitoring and Debugging AI Agents'
    ]
  }
];

const CurriculumSection = () => {
  const [openModuleIndex, setOpenModuleIndex] = useState(null);

  const toggleModule = (index) => {
    setOpenModuleIndex(openModuleIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">Course Curriculum</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {curriculumModules.map((module, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out border border-gray-200 dark:border-gray-700 overflow-hidden animate-slide-in-up"
            >
              <button
                className="flex justify-between items-center w-full p-6 text-left focus:outline-none"
                onClick={() => toggleModule(index)}
              >
                <h3 className="text-2xl font-semibold text-purple-700 dark:text-purple-300">
                  {module.title}
                </h3>
                <span className="text-purple-700 dark:text-purple-300 text-2xl">
                  {openModuleIndex === index ? '−' : '+'}
                </span>
              </button>
              {openModuleIndex === index && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-200 dark:border-gray-700 animate-fade-in-down">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">{module.description}</p>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <li key={lessonIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;
