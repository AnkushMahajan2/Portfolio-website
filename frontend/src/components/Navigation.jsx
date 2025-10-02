import React from "react";
import { Menu } from "lucide-react";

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
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="text-xl font-bold text-gray-900">
            Ankush Mahajan
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg relative ${
                  activeSection === item.id
                    ? "text-[#0891B2]"
                    : "text-gray-600 hover:text-[#0891B2]"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0891B2]"></div>
                )}
              </button>
            ))}
          </div>

          <button className="md:hidden p-2 text-gray-600 hover:text-[#0891B2]">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;