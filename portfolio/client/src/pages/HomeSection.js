import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import profileAvatar from "../assets/profile-avatar.svg";

const titles = ["Full-Stack Developer", "React Enthusiast", "Node.js Builder", "Problem Solver"];

const iconMap = {
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Twitter: <FaTwitter />
};

function HomeSection({ socialLinks, stats }) {
  const [typedText, setTypedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const nextValue = currentTitle.slice(0, typedText.length + 1);
        setTypedText(nextValue);

        if (nextValue === currentTitle) {
          setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        const nextValue = currentTitle.slice(0, typedText.length - 1);
        setTypedText(nextValue);

        if (nextValue.length === 0) {
          setIsDeleting(false);
          setTitleIndex((currentIndex) => (currentIndex + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, titleIndex, isDeleting]);

  return (
    <section id="home" className="hero-section section">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker">Hello, I am</span>
          <h1>Your Name Here</h1>
          <div className="typing-row">
            <span>{typedText}</span>
            <span className="typing-cursor">|</span>
          </div>
          <p>
            I design and build modern web applications with clean user experiences,
            scalable backend systems, and production-ready code.
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href={process.env.REACT_APP_RESUME_URL || "https://example.com/your-resume.pdf"}
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>
            <a className="secondary-button" href="#projects">
              View Projects
            </a>
          </div>
          <div className="social-row">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {iconMap[link.label]}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual glass-card">
          <img src={profileAvatar} alt="Profile avatar" className="profile-image" />
          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSection;

