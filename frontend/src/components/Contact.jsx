import React from "react";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ankush.v.mahajan@gmail.com",
      link: "mailto:ankush.v.mahajan@gmail.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "/in/ankush-mahajan-43b49b169",
      link: "https://linkedin.com/in/ankush-mahajan-43b49b169"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "AnkushMahajan2",
      link: "https://github.com/AnkushMahajan2"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0D1117]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#E5E7EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Let's Build Something Together
          </h2>
          <div className="w-20 h-1 bg-[#00D5FF] mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(0,213,255,0.6)]"></div>
          <p className="text-lg text-[#9CA3AF]">
            I'm always open to discussing new projects, opportunities, and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-center gap-4 p-6 bg-[#0F172A] rounded-xl border border-[#1F2937] hover:border-[#00D5FF] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,213,255,0.2)]">
                <div className="w-12 h-12 bg-[rgba(0,213,255,0.12)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#00D5FF]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#9CA3AF] font-medium mb-1">{item.label}</p>
                  <p className="text-[#E5E7EB] font-semibold break-all">{item.value}</p>
                </div>
              </div>
            );

            return item.link ? (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:-translate-y-1 transition-transform duration-200"
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;