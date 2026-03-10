import React, { useState, useEffect, useRef } from 'react';

const techStack = [
  {
    name: 'PocketBase',
    logo: 'https://cdn.worldvectorlogo.com/logos/pocketbase.svg',
    description: 'Open Source backend for your next SaaS and Mobile app in 1 file.',
    link: 'https://pocketbase.io/'
  },
  {
    name: 'Railway',
    logo: 'https://railway.app/logo.svg',
    description: 'Deploy your code instantly. Infrastructure for your whole app.',
    link: 'https://railway.app/'
  },
  {
    name: 'Vercel',
    logo: 'https://assets.vercel.com/image/upload/v1672323828/front/favicon/apple-touch-icon.png',
    description: 'Develop. Preview. Ship. For the best frontend teams.',
    link: 'https://vercel.com/'
  },
  {
    name: 'Next.js',
    logo: 'https://assets.vercel.com/image/upload/v1662130559/nextjs/IconDark.png',
    description: 'The React Framework for Production.',
    link: 'https://nextjs.org/'
  },
  {
    name: 'Tailwind CSS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg',
    description: 'A utility-first CSS framework for rapidly building custom designs.',
    link: 'https://tailwindcss.com/'
  },
];

const TechStackCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? techStack.length - 1 : prevIndex - 1));
  };

  const scrollRight = () => {
    setCurrentIndex((prevIndex) => (prevIndex === techStack.length - 1 ? 0 : prevIndex + 1));
  };

  useEffect(() => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0].offsetWidth + 32; // Card width + gap
      carouselRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in">Our Tech Stack</h2>
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex overflow-x-hidden snap-x snap-mandatory gap-8 pb-4 scrollbar-hide"
          >
            {techStack.map((tech, index) => (
              <div
                key={tech.name}
                className={`flex-none w-80 p-6 bg-white dark:bg-gray-700 rounded-lg shadow-lg transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl snap-center
                ${index === currentIndex ? 'border-4 border-purple-500' : 'border-4 border-transparent'}`}
              >
                <a href={tech.link} target="_blank" rel="noopener noreferrer" className="block">
                  <img src={tech.logo} alt={tech.name} className="h-16 mx-auto mb-4 object-contain" />
                  <h3 className="text-xl font-semibold mb-2 text-purple-600 dark:text-purple-300">{tech.name}</h3>
                  <p className="text-gray-700 dark:text-gray-300">{tech.description}</p>
                </a>
              </div>
            ))}
          </div>
          <button
            onClick={scrollLeft}
            className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-purple-500 text-white p-3 rounded-full shadow-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-400 z-10"
            aria-label="Scroll left"
          >
            &larr;
          </button>
          <button
            onClick={scrollRight}
            className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-purple-500 text-white p-3 rounded-full shadow-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-400 z-10"
            aria-label="Scroll right"
          >
            &rarr;
          </button>
        </div>
        <div className="flex justify-center mt-8 space-x-2">
          {techStack.map((_, index) => (
            <button
              key={index}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-purple-600 w-5' : 'bg-gray-400'}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackCarousel;
