import { useEffect } from "react";
import "../styles/Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Linggo",

      deploy: "",

      description:
        "Plataforma de aprendizado de idiomas com foco em experiência intuitiva, interface moderna e usabilidade.",

      video: "/linggo.mp4",

      tags: ["React", "UI/UX", "Frontend"],
    },

    {
      title: "Marêu",

      deploy: "https://mareu.vercel.app/",

      description:
        "Landing page para marca de velas aromáticas, com foco em experiência sensorial, design sofisticado e navegação fluida.",

      video: "/mareu.mp4",

      tags: ["React", "UI/UX", "Frontend"],
    },

    {
      title: "Lúmina Studio",

      deploy: "https://lumina-studio-landing.vercel.app/",

      description:
        "Landing page premium desenvolvida para uma clínica estética fictícia, com foco em design minimalista, experiência sofisticada e responsividade.",

      video: "/luminaStudio.mp4",

      tags: ["React", "Responsive", "UI Design"],
    },
    {
      title: "NOCTURNA",

      deploy: "https://nocturna-beta.vercel.app/",

      description:
        "Landing page para um estúdio de tatuagem fictício, com identidade visual dark luxury, estética editorial e layout responsivo.",

      video: "/nocturna.mp4",

      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
    {
      title: "FIKA.",

      deploy: "https://fika-liart.vercel.app/",

      description:
        "Landing page para uma cafeteria fictícia, com identidade visual jovem e descontraída, cores vibrantes, apresentação de cardápio e eventos, além de layout responsivo.",

      video: "/fika.mp4",

      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
  ];

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up, .fade-side");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },

      { threshold: 0.2 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2 className="fade-side">PROJETOS</h2>

        <p className="projects-subtitle fade-up">
          Projetos focados em experiência, usabilidade e impacto real no usuário
        </p>

        <img src="/leaves.png" className="leavesProjects" alt="leaves" />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <a
              className="featured-project fade-up"
              key={index}
              href={project.deploy}
              target="_blank"
              rel="noopener noreferrer"
            >
              <video
                src={project.video}
                className="project-video"
                autoPlay
                loop
                muted
                playsInline
              />

              <div className="project-info">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index}>{tag}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="coming-soon">Novos projetos em desenvolvimento</p>

        <img
          src="/mascoteProjetos.png"
          className="img-mascoteProjetos"
          alt="Mascote Projetos"
        />
      </div>
    </section>
  );
}
