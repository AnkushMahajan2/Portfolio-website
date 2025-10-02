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
    <section id="education" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Publications</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-[#0891B2]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#0891B2]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{edu.degree}</h3>
                  <p className="text-[#0891B2] font-medium mb-2">{edu.institution}</p>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span className="font-medium">{edu.year}</span>
                    <span>•</span>
                    <span>GPA: {edu.gpa}</span>
                  </div>
                </div>
              </div>

              {edu.details && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-5 h-5 text-[#0891B2] flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 text-sm">{edu.details}</p>
                  </div>
                  {edu.link && (
                    <a
                      href={edu.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#0891B2] font-medium hover:underline text-sm"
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