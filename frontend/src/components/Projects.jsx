import React from "react";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "WePie",
      subtitle: "Co-Founder",
      description: "Co-ownership platform enabling fractional NFT buying through secure tokenization and smart contracts. Deployed blockchain infrastructure to handle custody and transparent ownership.",
      tags: ["React", "Node.js", "Web3", "Smart Contracts", "AWS"],
      link: "https://github.com/WePieOfficial",
      linkType: "github",
      featured: true
    },
    {
      title: "Amazon Case Study",
      subtitle: "via SIDGS",
      description: "Improved QA and order management for Amazon fulfillment centers. Reduced processing errors by 25% and delivered zero-downtime rollouts with AWS microservices and React UIs.",
      tags: ["Java", "AWS", "React", "CDK"],
      linkType: "case-study"
    },
    {
      title: "BDO Bank Case Study",
      subtitle: "",
      description: "Optimized customer transaction performance by introducing Redis caching, reducing response times from 24s → 5s. Coordinated peak-time rollouts with zero downtime.",
      tags: ["Java", "Spring Boot", "Redis", "AWS"],
      linkType: "case-study"
    },
    {
      title: "City of Little Rock Chatbot",
      subtitle: "",
      description: "Designed and deployed Dialogflow CX chatbot to provide 24/7 citizen support. Delivered a second city bot 30% faster by reusing backend code.",
      tags: ["Java", "Spring Boot", "GCP", "Dialogflow CX"],
      linkType: "case-study"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 ${
                project.featured ? "md:col-span-2 bg-gradient-to-br from-[#0891B2]/5 to-white" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{project.title}</h3>
                  {project.subtitle && (
                    <p className="text-sm text-gray-600 font-medium">{project.subtitle}</p>
                  )}
                </div>
                {project.linkType === "github" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-600 hover:text-[#0891B2] transition-colors duration-200"
                  >
                    <Github size={24} />
                  </a>
                )}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#0891B2]/10 text-[#0891B2] rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.linkType === "case-study" && (
                <button className="text-[#0891B2] font-medium hover:underline inline-flex items-center gap-2">
                  Request Details
                  <ExternalLink size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;