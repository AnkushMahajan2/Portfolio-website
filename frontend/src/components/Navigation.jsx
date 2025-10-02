import React from "react";

const Navigation = ({ activeSection }) => {
  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "beyond", label: "Beyond Code" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0D1117]/95 backdrop-blur-sm border-b border-[#1F2937] shadow-lg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="text-xl font-bold text-[#00D5FF]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Ankush Mahajan
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg relative ${
                  activeSection === item.id
                    ? "text-[#00D5FF]"
                    : "text-[#9CA3AF] hover:text-[#00D5FF]"
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#00D5FF] rounded-full shadow-[0_0_10px_rgba(0,213,255,0.8)]"></div>
                )}
              </button>
            ))}
          </div>

          <button className="md:hidden p-2 text-[#9CA3AF] hover:text-[#00D5FF] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;