import React from "react";
import { ArrowRight, Download } from "lucide-react";

const Hero = () => {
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
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-left animate-fade-in">
            <div className="inline-block px-4 py-2 bg-[#0891B2]/10 text-[#0891B2] rounded-full text-sm font-medium mb-6">
              Full-Stack Engineer
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-[#0891B2]">Ankush Mahajan.</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
              Full-Stack Engineer building scalable systems with Java, React & Cloud.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-3 bg-[#0891B2] text-white rounded-lg font-medium hover:bg-[#06B6D4] transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                View My Work
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 bg-white text-[#0891B2] border-2 border-[#0891B2] rounded-lg font-medium hover:bg-[#0891B2] hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Contact Me
              </button>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#0891B2]/20 rounded-full blur-3xl"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_coder-showcase-54/artifacts/hkqjquun_IMG_7182.PNG"
                alt="Ankush Mahajan"
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;