import { motion as Motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      name: "audit-app",
      description:
        "A Kotlin-based audit application. (No detailed description available on GitHub; add your own details!)",
      image: "https://via.placeholder.com/400x200?text=Audit+App+Screenshot", // Ganti dengan screenshot real
      link: "https://github.com/marzanoo/audit-app",
    },
    {
      name: "api-audit",
      description:
        "API for audit-related functionalities. (No detailed description available on GitHub; add your own details!)",
      image: "https://via.placeholder.com/400x200?text=API+Audit+Screenshot", // Ganti dengan screenshot real
      link: "https://github.com/marzanoo/api-audit",
    },
    {
      name: "keuanganku",
      description:
        "Aplikasi berbasis web untuk mengatur keuangan seperti penerimaan, penarikan, dan pengeluaran, serta cetak laporan dalam Excel.",
      image: "https://via.placeholder.com/400x200?text=Keuanganku+Screenshot", // Ganti dengan screenshot real
      link: "https://github.com/marzanoo/keuanganku",
    },
  ];

  return (
    <Motion.section
      id="projects"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="py-12"
    >
      <h2 className="text-3xl font-bold text-accent mb-6">Projects</h2>
      <p className="text-lg max-w-2xl mx-auto mb-6">
        Here are a few projects I've worked on recently. Want to see more?{" "}
        <a
          href="https://github.com/marzanoo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-accent transition-colors"
        >
          View all on GitHub
        </a>
        .
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              className="w-full h-40 object-cover mb-4 rounded"
            />
            <h3 className="text-xl font-semibold text-accent mb-2">
              {project.name}
            </h3>
            <p className="text-sm mb-4">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              View Project
            </a>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}

export default Projects;
