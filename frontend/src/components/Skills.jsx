import React, { useState, useEffect, useRef } from "react";
import { Github, Code2, Boxes, Database, Wrench } from "lucide-react";

const Skills = () => {
  const [activeTab, setActiveTab] = useState("frontend");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: "frontend", label: "Frontend", icon: Code2 },
    { id: "backend", label: "Backend", icon: Database },
    { id: "cloud", label: "Cloud & Infra", icon: Boxes },
    { id: "databases", label: "Databases & Messaging", icon: Database },
    { id: "tools", label: "Tools", icon: Wrench }
  ];

  const skills = {
    frontend: [
      { name: "React / Redux", level: 80 },
      { name: "JavaScript / TypeScript", level: 80 },
      { name: "HTML5 / CSS3", level: 70 }
    ],
    backend: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 85 },
      { name: "Hibernate", level: 70 },
      { name: "Coral (Amazon)", level: 65 }
    ],
    cloud: [
      { name: "GCP", level: 85 },
      { name: "AWS", level: 70 },
      { name: "Jenkins / CI/CD", level: 70 },
      { name: "Docker", level: 65 },
      { name: "Kubernetes", level: 65 },
      { name: "Apigee (API Gateway)", level: 75 }
    ],
    databases: [
      { name: "MySQL / PostgreSQL", level: 75 },
      { name: "Redis", level: 80 },
      { name: "Kafka / ActiveMQ", level: 65 },
      { name: "SQL", level: 70 },
      { name: "Python", level: 50 }
    ],
    tools: [
      { name: "Git / GitHub", icon: Github },
      { name: "IntelliJ IDEA", icon: Code2 },
      { name: "VS Code", icon: Code2 },
      { name: "Postman", icon: Boxes },
      { name: "Jira", icon: Boxes },
      { name: "Confluence", icon: Database }
    ]
  };

  return (
    <section id="skills" className="py-24 bg-[#0B1220]" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Technologies I Work With
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
          <p className="text-lg text-[#9CA3AF] max-w-3xl mx-auto">
            From frontend to backend, cloud to databases — here's a snapshot of the technologies I use to build scalable, reliable systems.
          </p>
        </div>

        <div className="bg-[#0F172A] rounded-2xl border border-[#1F2937] p-8 shadow-lg">
          <div className="flex flex-wrap gap-2 mb-8 border-b border-[#1F2937]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 font-medium transition-all duration-200 relative flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "text-[#00D5FF]"
                      : "text-[#9CA3AF] hover:text-[#00D5FF]"
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Icon size={18} />
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00D5FF] shadow-[0_0_10px_rgba(0,213,255,0.8)]"></div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="py-6">
            {activeTab !== "tools" ? (
              <div className="space-y-6">
                {skills[activeTab].map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#E5E7EB] font-medium">{skill.name}</span>
                      <span className="text-[#BDEFFF] font-semibold text-sm px-3 py-1 bg-[rgba(0,213,255,0.12)] rounded-full">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-3 bg-[#1E293B] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00D5FF] to-[#7EE8FF] rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          boxShadow: '0 0 10px rgba(0, 213, 255, 0.5)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {skills.tools.map((tool, index) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={index}
                      className="p-6 bg-[#0D1117] rounded-xl border border-[#1F2937] hover:border-[#00D5FF] transition-all duration-200 text-center font-medium text-[#9CA3AF] hover:text-[#00D5FF] flex flex-col items-center gap-3 group hover:shadow-[0_0_20px_rgba(0,213,255,0.2)] hover:-translate-y-1"
                    >
                      <Icon size={32} className="group-hover:scale-110 transition-transform duration-200" />
                      <span>{tool.name}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;