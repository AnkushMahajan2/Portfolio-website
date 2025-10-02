import React from "react";
import { Briefcase, Users, Rocket } from "lucide-react";

const About = () => {
  const highlights = [
    { icon: Briefcase, label: "4+ Years Experience" },
    { icon: Users, label: "Clients: Amazon, BDO, City of Little Rock" },
    { icon: Rocket, label: "Startup Co-Founder: WePie" }
  ];

  const handleDownloadCV = () => {
    // Mock download - will be connected to backend later
    alert("CV download functionality will be available soon!");
  };

  return (
    <section id="about" className="py-24 bg-[#0D1117]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            About Me
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
        </div>

        <div className="space-y-6 text-lg text-[#9CA3AF] leading-relaxed mb-12" style={{ lineHeight: '1.8' }}>
          <p>
            I'm a Full-Stack Software Engineer with 4+ years of experience building enterprise-scale applications, API platforms, and AI chatbots.
          </p>
          <p>
            I've contributed to high-impact projects for Amazon, BDO Bank, and government clients — reducing transaction times from 24s to 5s, ensuring zero-downtime rollouts, and delivering faster citizen services.
          </p>
          <p>
            I thrive on solving tough engineering problems with clean architecture, while also exploring creativity through music and content creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 bg-[#0F172A] rounded-xl border border-[#1F2937] hover:border-[#00D5FF] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,213,255,0.2)]"
              >
                <Icon className="w-8 h-8 text-[#00D5FF] mb-3" />
                <p className="text-[#E5E7EB] font-medium">{item.label}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleDownloadCV}
            className="px-8 py-3 bg-[#00D5FF] text-[#0D1117] rounded-lg font-semibold hover:bg-[#7EE8FF] transition-all duration-200 shadow-lg hover:shadow-[0_0_30px_rgba(0,213,255,0.4)] hover:-translate-y-1"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Download CV
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;