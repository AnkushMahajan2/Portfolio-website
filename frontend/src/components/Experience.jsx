import React from "react";
import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "SID Global Solutions",
      role: "Software Developer",
      period: "Nov 2022 – Present",
      location: "Hyderabad, IN / Exton, PA",
      achievements: [
        { text: "Amazon UTP/OrderPad: Reduced order errors by ", metric: "25%" },
        { text: "BDO Bank: Cut transaction times from ", metric: "24s → 5s" },
        { text: "Gov Chatbots: Second bot delivered ", metric: "30% faster" },
        { text: "Internal Products: Migrated API proxies with ", metric: "100% uptime" }
      ],
      side: "left"
    },
    {
      company: "WePie (Startup)",
      role: "Co-Founder",
      period: "May 2022 – Nov 2022",
      location: "Remote",
      achievements: [
        { text: "Launched NFT co-ownership platform for fractional buying." },
        { text: "Deployed Web3 infra (Alchemist nodes, blockchain integrations)." },
        { text: "Implemented smart contracts for secure, transparent asset sharing." }
      ],
      side: "right"
    },
    {
      company: "Glint Logic Pvt Ltd",
      role: "Java Developer",
      period: "May 2018 – Aug 2019",
      location: "Pune, IN",
      achievements: [
        { text: "Integrated Hibernate ORM to reduce query times by ", metric: "30%" },
        { text: "Modernized legacy systems with Spring Boot, boosting reliability." },
        { text: "Built a REST API configuration model for cleaner integrations." }
      ],
      side: "left"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#0D1117]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Experience
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-[#00D5FF] opacity-30 hidden lg:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  exp.side === "right" ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1"></div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#00D5FF] rounded-full border-4 border-[#0D1117] shadow-[0_0_15px_rgba(0,213,255,0.8)] hidden lg:block z-10"></div>

                <div className="flex-1">
                  <div className="bg-[#0F172A] border border-[#1F2937] rounded-2xl p-8 hover:border-[#00D5FF] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,213,255,0.2)]">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-[#E5E7EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {exp.company}
                      </h3>
                      <p className="text-lg text-[#00D5FF] font-semibold mb-3">{exp.role}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-[#9CA3AF]">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-3 text-[#9CA3AF]">
                          <span className="text-[#00D5FF] font-bold mt-1">•</span>
                          <span>
                            {achievement.text}
                            {achievement.metric && (
                              <span className="inline-block ml-1 px-2 py-0.5 bg-[rgba(0,213,255,0.12)] text-[#BDEFFF] rounded text-sm font-semibold">
                                {achievement.metric}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;