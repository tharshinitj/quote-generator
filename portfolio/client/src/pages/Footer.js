import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const iconMap = {
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Twitter: <FaTwitter />
};

function Footer({ socialLinks }) {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Your Name Here. All rights reserved.</p>
      <div className="footer-links">
        {socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
            {iconMap[link.label]}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;

