import { useEffect, useMemo, useState } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import HomeSection from "./pages/HomeSection";
import AboutSection from "./pages/AboutSection";
import SkillsSection from "./pages/SkillsSection";
import ProjectsSection from "./pages/ProjectsSection";
import ContactSection from "./pages/ContactSection";
import Footer from "./pages/Footer";
import Loader from "./components/Loader";
import { createContactMessage, getProjects } from "./services/api";

const sectionIds = ["home", "about", "skills", "projects", "contact"];

const skills = {
  frontend: [
    { name: "React.js", level: 92 },
    { name: "JavaScript", level: 90 },
    { name: "HTML5", level: 96 },
    { name: "CSS3", level: 94 }
  ],
  backend: [
    { name: "Node.js", level: 88 },
    { name: "Express.js", level: 87 },
    { name: "REST API Design", level: 89 }
  ],
  database: [
    { name: "MongoDB", level: 85 },
    { name: "Mongoose", level: 84 }
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Postman", level: 83 },
    { name: "VS Code", level: 92 },
    { name: "Figma", level: 75 }
  ]
};

const aboutData = {
  bio: "I am a full-stack web developer who enjoys building thoughtful digital products that look polished on the frontend and stay dependable on the backend. I love turning ideas into responsive, scalable, and user-friendly web experiences.",
  education: [
    "B.Tech in Computer Science - Example University",
    "Full-Stack Web Development Certification"
  ],
  experience: [
    "Built MERN stack applications with authentication, dashboards, and API integrations.",
    "Collaborated on frontend systems focused on accessibility, performance, and responsive design."
  ],
  objective: "To contribute to a growth-focused team where I can create modern web applications, deepen my engineering skills, and deliver meaningful products that solve real user problems."
};

const socialLinks = [
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { label: "Twitter", href: "https://twitter.com/yourusername" }
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("portfolio-theme") || "dark");
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        threshold: 0.35,
        rootMargin: "-10% 0px -10% 0px"
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      setProjectsLoading(true);
      setProjectsError("");

      try {
        const response = await getProjects();
        setProjects(response.data.data);
      } catch (error) {
        setProjectsError(
          error.response?.data?.message || "Unable to load projects right now."
        );
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const stats = useMemo(
    () => [
      { value: "3+", label: "Years Building" },
      { value: "15+", label: "Projects Delivered" },
      { value: "100%", label: "Responsive Layouts" }
    ],
    []
  );

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const handleNavClick = (sectionId) => {
    const targetSection = document.getElementById(sectionId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const handleContactSubmit = async (formData) => {
    return createContactMessage(formData);
  };

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onNavClick={handleNavClick}
        onThemeToggle={handleThemeToggle}
        setMobileMenuOpen={setMobileMenuOpen}
        theme={theme}
      />
      <main>
        <HomeSection socialLinks={socialLinks} stats={stats} />
        <AboutSection aboutData={aboutData} />
        <SkillsSection skills={skills} />
        <ProjectsSection
          error={projectsError}
          loading={projectsLoading}
          projects={projects}
        />
        <ContactSection onSubmit={handleContactSubmit} />
      </main>
      <Footer socialLinks={socialLinks} />
      {projectsLoading && <Loader label="Loading projects..." />}
      <ToastContainer position="bottom-right" autoClose={3000} theme={theme} />
    </div>
  );
}

export default App;

