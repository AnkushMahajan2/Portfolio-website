import React from "react";
import { Music, Youtube, ExternalLink, Play } from "lucide-react";

const BeyondCode = () => {
  const projects = [
    {
      icon: Music,
      title: "Rockxel Recordings",
      description: "Founded an indie electronic music label during college, partnering with distributors to give upcoming artists visibility. Releases are now hosted on YouTube.",
      tags: ["Music", "Indie", "Label"],
      link: "https://www.youtube.com/@RockxelRecordings",
      buttonText: "Listen on YouTube"
    },
    {
      icon: Youtube,
      title: "Comedy Roast Channel",
      description: "Created a roast channel on YouTube — combining humor, quick timing, and playful storytelling to entertain audiences and experiment with content creation.",
      tags: ["Comedy", "Roast", "Content Creation"],
      link: "https://www.youtube.com/@Backchodboys542",
      buttonText: "Visit Channel"
    }
  ];

  return (
    <section id="beyond" className="py-24 bg-[#0D1117]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Beyond Code
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-[#0F172A] rounded-2xl p-8 border border-[#1F2937] hover:border-[#00D5FF] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,213,255,0.2)] group"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[rgba(0,213,255,0.12)] rounded-2xl flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_rgba(0,213,255,0.3)] transition-all duration-200">
                    <Icon className="w-8 h-8 text-[#00D5FF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#E5E7EB] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {project.title}
                  </h3>
                  <p className="text-[#9CA3AF] leading-relaxed mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-[rgba(0,213,255,0.12)] text-[#BDEFFF] rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#00D5FF] text-[#0D1117] rounded-lg font-semibold hover:bg-[#7EE8FF] transition-all duration-200 shadow-md hover:shadow-[0_0_20px_rgba(0,213,255,0.4)]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <Play size={18} />
                  {project.buttonText}
                  <ExternalLink size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BeyondCode;