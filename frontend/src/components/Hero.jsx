import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

const Hero = () => {
  const typedElement = useRef(null);

  useEffect(() => {
    const options = {
      strings: [
        'Hey, I\'m <span style="color: #00D5FF;">Ankush.</span>',
        'Hey, I\'m a <span style="color: #00D5FF;">Full-Stack Engineer</span>',
        'Hey, I\'m a <span style="color: #00D5FF;">Software Developer</span>',
        'Hey, I\'m building with <span style="color: #00D5FF;">Java & React</span>',
        'Hey, I\'m exploring <span style="color: #00D5FF;">AI & Cloud</span>'
      ],
      typeSpeed: 70,
      backSpeed: 45,
      startDelay: 400,
      backDelay: 1200,
      loop: true,
      showCursor: true,
      cursorChar: "▍",
      smartBackspace: true,
      contentType: 'html'
    };

    const typed = new Typed(typedElement.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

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
    <section id="hero" className="min-h-screen flex items-center justify-center bg-[#0D1117] pt-16 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00D5FF] opacity-5 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#00D5FF] opacity-5 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-left animate-fade-up">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <span className="text-[#E5E7EB]" ref={typedElement}></span>
            </h1>
            <p className="text-lg text-[#9CA3AF] mb-8 leading-relaxed">
              Building modern solutions using Software, Java, React, and Cloud.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-3 bg-[#00D5FF] text-[#0D1117] rounded-lg font-medium hover:bg-[#7EE8FF] transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-[0_0_30px_rgba(0,213,255,0.4)] hover:-translate-y-1"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}
              >
                View My Work
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 bg-transparent text-[#00D5FF] border-2 border-[#00D5FF] rounded-lg font-medium hover:bg-[#00D5FF] hover:text-[#0D1117] transition-all duration-200 shadow-lg hover:-translate-y-1"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}
              >
                Contact Me
              </button>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#00D5FF] opacity-20 rounded-full blur-3xl"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_coder-showcase-54/artifacts/hkqjquun_IMG_7182.PNG"
                alt="Ankush Mahajan"
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-[#1F2937] shadow-[0_0_50px_rgba(0,213,255,0.3)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;