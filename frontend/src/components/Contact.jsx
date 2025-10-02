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
      value: "WePieOfficial",
      link: "https://github.com/WePieOfficial"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Let's Build Something Together</h2>
          <div className="w-20 h-1 bg-[#0891B2] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600">
            I'm always open to discussing new projects, opportunities, and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-[#0891B2] hover:shadow-lg transition-all duration-200">
                <div className="w-12 h-12 bg-[#0891B2]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#0891B2]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-medium mb-1">{item.label}</p>
                  <p className="text-gray-900 font-semibold break-all">{item.value}</p>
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