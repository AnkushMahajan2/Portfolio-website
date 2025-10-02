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
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full"></div>
        </div>

        <div className="space-y-6 text-lg text-gray-700 leading-relaxed mb-12">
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
                className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <Icon className="w-8 h-8 text-[#0891B2] mb-3" />
                <p className="text-gray-800 font-medium">{item.label}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleDownloadCV}
            className="px-8 py-3 bg-[#0891B2] text-white rounded-lg font-medium hover:bg-[#06B6D4] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
          >
            <span>Download CV</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;