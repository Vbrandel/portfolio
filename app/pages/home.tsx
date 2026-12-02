import { useState } from "react";
import { Link } from "react-router-dom";

import Cards from "../components/Cards";
import CardsProject from "~/components/CardsProject";
import SkillsCard from "~/components/SkillsCard";
import { ContactUs } from "~/components/ContactUs";
import Modal from "~/components/Modal";

import projects from "../data/projects.json";
import skills from "../data/skills.json";

import { FaBriefcase, FaCode } from "react-icons/fa";
import { HiUser } from "react-icons/hi2";
import { HiOutlinePlusSm } from "react-icons/hi";

export function Welcome() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  // Nombre de projets affichés sur la page d’accueil
  const projectsToShow = projects.slice(0, 3);

  return (
    <main className="grid grid-cols-1 gap-4 md:grid-cols-2 md:p-1">
      {/* À propos de moi */}
      <Cards
        title="À propos de moi"
        badge="Disponible"
        iconClassName={HiUser}
        content="Passionné par le développement web, j'aime concevoir des interfaces modernes, intuitives et soignées. Avec un intérêt particulier pour React, je suis disponible pour de nouvelles opportunités et prêt à mettre ma créativité et mes compétences au service de projets ambitieux."
      />

      {/* Compétences */}
      <Cards title="Compétences" iconClassName={FaCode}>
        <SkillsCard skills={skills} />
      </Cards>

      {/* Mes projets */}
      <Cards
        className="w-full md:col-span-2"
        title="Mes projets"
        iconClassName={FaBriefcase}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 2xl:grid-cols-4">
          {projectsToShow.map((project) => (
            <CardsProject
              key={project.title}
              img={project.img}
              title={project.title}
              content={project.content}
              onClick={() => handleProjectClick(project)}
            />
          ))}

          <Link to="/projets">
            <p className="inline-flex items-center justify-center gap-1 rounded-md bg-sidebarcolor p-3 pr-5 text-stone-200 hover:bg-sidebarcolor/90">
              <HiOutlinePlusSm className="shrink-0" aria-hidden="true" />
              Mes autres projets
            </p>
          </Link>

          <CardsProject className="justify-center text-center md:hidden 2xl:flex">
            <i className="fa-solid fa-laptop-code text-8xl text-title" />
            <h3 className="text-title">Retrouvez tous mes projets</h3>
            <Link
              to="/projets"
              className="rounded-xl bg-stone-200 p-3 text-center font-bold text-title hover:bg-stone-100"
            >
              Mes projets
            </Link>
          </CardsProject>
        </div>
      </Cards>

      {/* Contact */}
      <Cards className="contact-card w-full md:col-span-2">
        <ContactUs />
      </Cards>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        {selectedProject && (
          <div>
            {selectedProject.img && (
              <div className="mb-5 overflow-hidden rounded-xl border border-stone-200/80 bg-stone-100">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="h-56 w-full object-cover md:h-64"
                />
              </div>
            )}

            <h3 className="mb-2 text-2xl font-bold text-title">
              {selectedProject.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-stone-700 md:text-base">
              {selectedProject.description}
            </p>

            {selectedProject.stack && selectedProject.stack.length > 0 && (
              <div className="mb-6">
                <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Technologies utilisées
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech: string, index: number) => (
                    <span
                      key={`${tech}-${index}`}
                      className="rounded-lg border border-black/5 bg-stone-200/70 px-2.5 py-1 text-xs font-medium text-stone-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.warning && (
              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
                ⚠️ {selectedProject.warning}
              </div>
            )}

            {(selectedProject.demo || selectedProject.link) && (
              <div className="flex flex-wrap gap-3 border-t border-stone-200/80 pt-4">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sidebarcolor px-4 py-2.5 text-sm font-semibold text-stone-100 transition hover:bg-sidebarcolor/90"
                  >
                    <i className="fa-solid fa-globe" />
                    Lancer la démo
                  </a>
                )}

                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
                  >
                    <i className="fa-brands fa-github text-base" />
                    Voir sur GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </main>
  );
}