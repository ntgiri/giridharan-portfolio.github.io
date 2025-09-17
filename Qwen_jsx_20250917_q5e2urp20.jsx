import React, { useState } from 'react';

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ UPDATED SKILLS ARRAY
  const skills = [
    "Instructional Design", "Adult Learning Theory", "LMS Implementation", 
    "Storyboarding", "E-Learning Development", "Needs Analysis", 
    "2D Animation", "Graphic Design", "Training Evaluation",
    "Video Editing"
  ];

  // ✅ NEW: Tools array
  const tools = [
    "Articulate Storyline", "Adobe After Effects", "Adobe Photoshop", 
    "Adobe Illustrator", "Adobe Premiere Pro"
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Operating Room Etiquette and Safety",
      description: "R&D engineers at a medical device company are required to conduct live observations in operating rooms. These visits will help the engineers identify real-world problems that surgeons face in their daily work. However, surgical teams operate under strict protocol and many other regulations. How can the team learn some of these rules and gain access to the OR? This E-learning course provides a scenario-based simulation for researchers to identify and avoid unsafe practices in an OR.",
      image: "https://placehold.co/600x400/3b82f6/ffffff?text=Operating+Room+Etiquette",
      tools: ["Articulate Storyline", "Adobe Captivate", "LMS Integration"],
      year: "2023"
    },
    {
      id: 2,
      title: "Leadership Development Course",
      description: "Created an interactive leadership program featuring scenario-based learning and peer collaboration modules.",
      image: "https://placehold.co/600x400/10b981/ffffff?text=Leadership+Development",
      tools: ["Miro", "Camtasia", "Zoom"], 
      year: "2023"
    },
    {
      id: 3,
      title: "Compliance Training Suite",
      description: "Developed a series of engaging compliance modules that increased completion rates from 65% to 92%.",
      image: "https://placehold.co/600x400/8b5cf6/ffffff?text=Compliance+Training",
      tools: ["Canva", "QuizMaker", "SCORM"],
      year: "2022"
    },
    {
      id: 4,
      title: "Remote Learning Platform",
      description: "Redesigned an outdated LMS interface to improve user engagement and accessibility for remote learners.",
      image: "https://placehold.co/600x400/f59e0b/ffffff?text=Remote+Learning",
      tools: ["Figma", "HTML5", "Responsive Design"],
      year: "2022"
    },
    {
      id: 5,
      title: "Sales Enablement Toolkit",
      description: "Built a just-in-time learning resource center that improved sales team performance metrics by 35%.",
      image: "https://placehold.co/600x400/ef4444/ffffff?text=Sales+Enablement",
      tools: ["Google Sites", "Video Editing", "Knowledge Base"],
      year: "2021"
    },
    {
      id: 6,
      title: "Diversity & Inclusion Workshop",
      description: "Designed an immersive DEI training experience with storytelling elements and reflective activities.",
      image: "https://placehold.co/600x400/06b6d4/ffffff?text=Diversity+Inclusion",
      tools: ["Workshop Design", "Facilitation", "Surveys"],
      year: "2021"
    }
  ];

  // ✅ Featured Project — top pick from portfolio
  const featuredProject = portfolioItems[0]; // First project as featured

  const handleNavigation = (page) => {
    setActivePage(page);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-800">N T Giridharan</h1>
              <p className="text-sm text-gray-600">Instructional Designer + eLearning Developer</p>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => handleNavigation('home')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activePage === 'home' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavigation('portfolio')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activePage === 'portfolio' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                >
                  Portfolio
                </button>
                <a
                  href="#contact"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => handleNavigation('home')}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 w-full text-left"
              >
                Home
              </button>
              <button
                onClick={() => handleNavigation('portfolio')}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 w-full text-left"
              >
                Portfolio
              </button>
              <a
                href="#contact"
                className="block px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white hover:bg-blue-700 w-full text-center"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-12">
        {/* Home Page */}
        {activePage === 'home' && (
          <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 md:py-16">
              <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left Column: Text and Buttons */}
                  <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                      Crafting
                      <span className="block text-blue-600">Transformative Learning</span>
                      Experiences
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-lg">
                      I design scenario-driven and gamified learning solutions that turn ideas into action.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => handleNavigation('portfolio')}
                        className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-200 shadow-lg"
                      >
                        View My Work
                      </button>
                      <a
                        href="#contact"
                        className="px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transform hover:-translate-y-1 transition-all duration-200"
                      >
                        Get in Touch
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Placeholder Portrait Image */}
                  <div className="flex justify-center">
                    <img 
                      src="https://placehold.co/600x700/3b82f6/ffffff?text=N+T+Giridharan" 
                      alt="N T Giridharan - Instructional Designer" 
                      className="rounded-2xl shadow-xl max-w-full h-auto object-cover border-4 border-white"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ✅ NEW FEATURED PROJECT SECTION */}
            <section className="py-16 bg-white border-b border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Project</h2>
                  <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    A highlight of my portfolio — designed to engage learners and deliver measurable outcomes. {/* ✅ UPDATED TEXT */}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Project Image */}
                  <div className="relative">
                    <img 
                      src={featuredProject.image} 
                      alt={featuredProject.title} 
                      className="rounded-2xl shadow-xl w-full h-auto object-cover"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="space-y-6">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{featuredProject.title}</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">{featuredProject.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.tools.map((tool, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center mt-6">
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        {featuredProject.year}
                      </span>
                    </div>

                    <button
                      onClick={() => handleNavigation('portfolio')}
                      className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                      View Full Project
                      <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* About Section — FINAL CLEAN VERSION */}
            <section className="py-12 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
                  {/* ✅ ONE POWERFUL SENTENCE ONLY */}
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    I approach business objectives with creativity and user research to design impactful learning experiences. By integrating adult learning theory with modern multimedia techniques, I create content that is engaging, accessible, and results-driven.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    {/* ✅ SKILLS SUBHEADING + UPDATED BADGES */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Skills</h3>
                    <div className="flex flex-wrap gap-3">
                      {skills.slice(0, 8).map((skill, index) => (
                        <span
                          key={index}
                          className="px-5 py-3 bg-white text-blue-700 rounded-full text-sm font-medium shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    {/* ✅ TOOLS SUBHEADING + 5 BADGES */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Tools</h3>
                    <div className="flex flex-wrap gap-3">
                      {tools.map((tool, index) => (
                        <span
                          key={index}
                          className="px-5 py-3 bg-white text-blue-700 rounded-full text-sm font-medium shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
              <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Learning Programs?</h2>
                <p className="text-xl mb-8 opacity-90">
                  Let's collaborate to create scenario-driven and gamified eLearning solutions that empower learners with actionable takeaways.
                </p>
                <a
                  href="#contact"
                  className="inline-block px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-200 shadow-lg"
                >
                  Start a Conversation
                </a>
              </div>
            </section>
          </div>
        )}

        {/* Portfolio Page */}
        {activePage === 'portfolio' && (
          <div className="bg-white">
            {/* Header */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                  My Portfolio
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  A showcase of my most impactful instructional design projects across various industries and learning environments.
                </p>
                <button
                  onClick={() => handleNavigation('home')}
                  className="mt-8 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors duration-200"
                >
                  ← Back to Home
                </button>
              </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {portfolioItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                    >
               