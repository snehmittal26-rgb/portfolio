import { motion } from "framer-motion";
import { Award } from "lucide-react";

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-padding bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center shrink-0 animate-glow">
            <Award size={36} className="text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Web Development Certification
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Teachnook in collaboration with Wissenarie, IIT Bhubaneswar — March 2023
            </p>
            <p className="text-xs text-primary mt-2 font-medium">Verified Certificate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
