import React from "react";
import { GraduationCap, FileText, ExternalLink } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "M.S. Computer Science",
      institution: "California State University, East Bay",
      year: "2021",
      gpa: "3.5",
      details: "Published research: \"Focusing Attention through Input Fusion of Feature and Raw Image Data.\"",
      link: "https://doi.org/10.1117/12.2663206",
      linkText: "Read Paper"
    },
    {
      degree: "B.E. Computer Engineering",
      institution: "University of Pune",
      year: "2019",
      gpa: "7.18"
    }
  ];

  return (
    <section id="education" className="py-24 bg-[#0B1220]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Education & Publications
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-[#0F172A] rounded-2xl p-8 border border-[#1F2937] hover:border-[#00D5FF] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,213,255,0.2)]"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-[rgba(0,213,255,0.12)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#00D5FF]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#E5E7EB] mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {edu.degree}
                  </h3>
                  <p className="text-[#00D5FF] font-medium mb-2">{edu.institution}</p>
                  <div className="flex gap-4 text-sm text-[#9CA3AF]">
                    <span className="font-medium">{edu.year}</span>
                    <span>•</span>
                    <span>GPA: {edu.gpa}</span>
                  </div>
                </div>
              </div>

              {edu.details && (
                <div className="mt-4 p-4 bg-[#0D1117] rounded-lg border border-[#1F2937]">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-5 h-5 text-[#00D5FF] flex-shrink-0 mt-0.5" />
                    <p className="text-[#9CA3AF] text-sm">{edu.details}</p>
                  </div>
                  {edu.link && (
                    <a
                      href={edu.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#00D5FF] font-medium hover:underline text-sm"
                    >
                      {edu.linkText}
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;