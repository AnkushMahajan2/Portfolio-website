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
        "Amazon UTP/OrderPad: Reduced order errors by 25% and ensured zero downtime during fulfillment launches.",
        "BDO Bank: Cut transaction times from 24s → 5s with Redis caching.",
        "Gov Chatbots: Built Dialogflow CX bots enabling 24/7 digital access; second bot delivered 30% faster.",
        "Internal Products: Migrated API proxies with 100% uptime and redesigned analytics for maintainability."
      ],
      side: "left"
    },
    {
      company: "WePie (Startup)",
      role: "Co-Founder",
      period: "May 2022 – Nov 2022",
      location: "Remote",
      achievements: [
        "Launched NFT co-ownership platform for fractional buying.",
        "Deployed Web3 infra (Alchemist nodes, blockchain integrations).",
        "Implemented smart contracts for secure, transparent asset sharing."
      ],
      side: "right"
    },
    {
      company: "Glint Logic Pvt Ltd",
      role: "Java Developer",
      period: "May 2018 – Aug 2019",
      location: "Pune, IN",
      achievements: [
        "Integrated Hibernate ORM to reduce query times by 30%.",
        "Modernized legacy systems with Spring Boot, boosting reliability.",
        "Built a REST API configuration model for cleaner integrations."
      ],
      side: "left"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-[#0891B2]/30 hidden lg:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  exp.side === "right" ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1"></div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0891B2] rounded-full border-4 border-white shadow-lg hidden lg:block z-10"></div>

                <div className="flex-1">
                  <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.company}</h3>
                      <p className="text-lg text-[#0891B2] font-semibold mb-3">{exp.role}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
                        <li key={i} className="flex gap-3 text-gray-700">
                          <span className="text-[#0891B2] font-bold mt-1">•</span>
                          <span>{achievement}</span>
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