import React, { useState, useEffect, useRef } from "react";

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
    { id: "frontend", label: "Frontend Development" },
    { id: "backend", label: "Backend Development" },
    { id: "cloud", label: "Cloud & Infra" },
    { id: "databases", label: "Databases & Messaging" },
    { id: "tools", label: "Tools" }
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
      "Git / GitHub",
      "IntelliJ IDEA",
      "VS Code",
      "Postman",
      "Jira",
      "Confluence"
    ]
  };

  return (
    <section id="skills" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technologies I Work With</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From frontend to backend, cloud to databases — here's a snapshot of the technologies I use to build scalable, reliable systems.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all duration-200 relative ${
                  activeTab === tab.id
                    ? "text-[#0891B2]"
                    : "text-gray-600 hover:text-[#0891B2]"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0891B2]"></div>
                )}
              </button>
            ))}
          </div>

          <div className="py-6">
            {activeTab !== "tools" ? (
              <div className="space-y-6">
                {skills[activeTab].map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-800 font-medium">{skill.name}</span>
                      <span className="text-[#0891B2] font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#0891B2] to-[#06B6D4] rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%"
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {skills.tools.map((tool, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#0891B2] hover:shadow-md transition-all duration-200 text-center font-medium text-gray-700 hover:text-[#0891B2]"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;