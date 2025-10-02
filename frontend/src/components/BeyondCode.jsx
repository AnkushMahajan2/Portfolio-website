import React from "react";
import { Music, Youtube, ExternalLink } from "lucide-react";

const BeyondCode = () => {
  const projects = [
    {
      icon: Music,
      title: "Rockxel Recordings",
      description: "Founded an indie electronic music label during college, partnering with distributors to give upcoming artists visibility. Releases are now hosted on YouTube.",
      tags: ["Music", "Indie", "Label"],
      link: "https://www.youtube.com/@RockxelRecordings",
      buttonText: "🎵 Listen on YouTube"
    },
    {
      icon: Youtube,
      title: "Comedy Roast Channel",
      description: "Created a roast channel on YouTube — combining humor, quick timing, and playful storytelling to entertain audiences and experiment with content creation.",
      tags: ["Comedy", "Roast", "Content Creation"],
      link: "https://www.youtube.com/@Backchodboys542",
      buttonText: "▶ Visit Channel"
    }
  ];

  return (
    <section id="beyond" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Beyond Code</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#0891B2]/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-[#0891B2]" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-[#0891B2]/10 text-[#0891B2] rounded-full text-sm font-medium"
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
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0891B2] text-white rounded-lg font-medium hover:bg-[#06B6D4] transition-all duration-200 shadow-md hover:shadow-lg"
                >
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