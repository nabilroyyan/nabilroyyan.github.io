import { useEffect, useMemo, useState } from "react";
import { useCollection } from "../hooks/useContent";
import { resolveAsset } from "../lib/asset";

const ProjectImage = ({ project, className }) => {
  if (project.image) {
    return (
      <img
        src={resolveAsset(project.image)}
        alt={project.title}
        className={className}
      />
    );
  }
  return (
    <div
      className={`${className} flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600`}
    >
      <span className="text-white text-3xl font-bold">
        {project.title?.charAt(0) || "P"}
      </span>
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const tech = project.tech || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative bg-gradient-to-br from-gray-900 to-purple-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-purple-400 transition-colors z-10"
          aria-label="Tutup"
        >
          <i className="ri-close-line text-3xl"></i>
        </button>

        <div className="p-6 md:p-8">
          <ProjectImage
            project={project}
            className="w-full h-64 object-cover rounded-xl mb-6"
          />
          <h3 className="text-3xl font-bold text-white mb-2">
            {project.title}
          </h3>
          {project.category && (
            <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm mb-4">
              {project.category}
            </span>
          )}
          <p className="text-gray-300 mb-6 leading-relaxed">
            {project.long_description || project.description}
          </p>

          {tech.length > 0 && (
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-2">
                Teknologi yang digunakan:
              </h4>
              <div className="flex flex-wrap gap-2">
                {tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 bg-white/10 rounded-full text-sm text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            {project.demo_link && (
              <a
                href={project.demo_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
              >
                Live Demo <i className="ri-external-link-line"></i>
              </a>
            )}
            {project.github_link && (
              <a
                href={project.github_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border border-purple-500 rounded-lg text-white font-semibold hover:bg-purple-500/20 transition-all"
              >
                GitHub <i className="ri-github-fill"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const EMPTY = [];

const Projects = () => {
  const projects = useCollection("/projects") || EMPTY;
  const categories = useCollection("/project-categories") || EMPTY;
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedProject, setSelectedProject] = useState(null);

  const tabs = useMemo(
    () => ["Semua", ...categories.map((category) => category.name)],
    [categories],
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === "Semua"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [projects, activeCategory],
  );

  return (
    <section
      id="proyek"
      className="py-20 px-4 md:px-8 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Proyek Saya
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Berikut adalah beberapa proyek yang telah saya kerjakan selama
            perjalanan karir saya
          </p>
        </div>

        {/* Category Filter */}
        {tabs.length > 1 && (
          <div
            className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            {tabs.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
                    : "bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-105"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-56">
                <ProjectImage
                  project={project}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Category Badge */}
                {project.category && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-purple-500/90 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                    {project.category}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project.tech || []).slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                  {(project.tech || []).length > 3 && (
                    <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                {/* Year */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{project.year}</span>
                  <span className="group-hover:translate-x-1 transition-transform inline-block">
                    Detail →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              Tidak ada proyek dalam kategori ini
            </p>
          </div>
        )}

        {/* Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
