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
      featured: true,
      logo: "https://avatars.githubusercontent.com/u/108446600?s=200&v=4"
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
    <section id="projects" className="py-24 bg-[#0B1220]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Projects
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-[#0F172A] rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-2 group ${
                project.featured 
                  ? "md:col-span-2 border-[#00D5FF] shadow-[0_0_30px_rgba(0,213,255,0.2)] hover:shadow-[0_0_50px_rgba(0,213,255,0.3)]" 
                  : "border-[#1F2937] hover:border-[#00D5FF] hover:shadow-[0_0_30px_rgba(0,213,255,0.2)]"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  {project.logo && (
                    <img 
                      src={project.logo} 
                      alt={project.title}
                      className="w-12 h-12 rounded-lg logo-grayscale"
                    />
                  )}
                  <div>
                    <h3 className="text-2xl font-bold text-[#E5E7EB] mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm text-[#9CA3AF] font-medium">{project.subtitle}</p>
                    )}
                  </div>
                </div>
                {project.linkType === "github" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-[#9CA3AF] hover:text-[#00D5FF] transition-colors duration-200"
                  >
                    <Github size={24} />
                  </a>
                )}
              </div>

              <p className="text-[#9CA3AF] mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[rgba(0,213,255,0.12)] text-[#BDEFFF] rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.linkType === "case-study" && (
                <button className="text-[#00D5FF] font-medium hover:underline inline-flex items-center gap-2">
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