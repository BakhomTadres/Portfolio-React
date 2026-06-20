import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa6";
import { personal } from "../data/portfolioData.js";

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
};

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {personal.socials.map((social) => {
        const Icon = ICONS[social.icon];
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-110"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
          >
            <Icon size={17} />
          </a>
        );
      })}
    </div>
  );
}
