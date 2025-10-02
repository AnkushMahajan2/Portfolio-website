import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      icon: Github,
      link: "https://github.com/WePieOfficial",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      link: "https://linkedin.com/in/ankush-mahajan-43b49b169",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      link: "mailto:ankush.v.mahajan@gmail.com",
      label: "Email"
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              © 2025 Ankush Mahajan · Built with ❤️ and code
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0891B2] transition-all duration-200 hover:scale-110"
                  aria-label={social.label}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;