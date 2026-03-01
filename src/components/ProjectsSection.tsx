import { motion } from "framer-motion";
import { ExternalLink, Gem, Monitor, Users2 } from "lucide-react";

const projects = [
  {
    title: "Jewellery Website",
    icon: Gem,
    description:
      "A responsive frontend jewellery website with interactive UI, cart functionality, and mobile-friendly design.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive Design", "Cart Functionality", "Interactive UI", "Mobile Friendly"],
  },
  {
    title: "E-DIGITAL HUB",
    icon: Monitor,
    description:
      "A full-stack web application with Firebase integration, real-time database, and cloud deployment.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    features: ["Full-Stack App", "Firebase Integration", "Real-time Database", "Cloud Deployment"],
  },
  {
    title: "Employee Management System",
    icon: Users2,
    description:
      "Desktop application built with Java AWT & Swing featuring JDBC connectivity, SQL database integration, and CRUD operations.",
    tech: ["Java", "AWT/Swing", "JDBC", "SQL"],
    features: ["Java AWT & Swing", "JDBC Connectivity", "SQL Database", "CRUD Operations"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card group hover:border-primary/30 transition-all duration-500 overflow-hidden"
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <project.icon size={22} className="text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1.5 mb-6">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  View on GitHub <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
