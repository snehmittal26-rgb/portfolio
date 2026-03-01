import { motion } from "framer-motion";
import { GraduationCap, Users, Lightbulb, Star } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl gradient-bg p-[2px]">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <span className="text-6xl md:text-7xl gradient-text font-bold">SM</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/20 blur-2xl" />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-8">
              I am a dedicated and passionate software developer currently pursuing my MCA. With a
              strong foundation in programming and a keen eye for design, I love building meaningful
              digital experiences. I thrive in collaborative environments and bring creativity,
              leadership, and technical excellence to every project.
            </p>

            <div className="space-y-4 mb-8">
              <div className="glass-card p-4 flex items-start gap-4">
                <GraduationCap className="text-primary mt-1 shrink-0" size={22} />
                <div>
                  <h4 className="font-semibold text-foreground">MCA (2025–2027)</h4>
                  <p className="text-sm text-muted-foreground">Chandigarh University, Mohali</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-start gap-4">
                <GraduationCap className="text-accent mt-1 shrink-0" size={22} />
                <div>
                  <h4 className="font-semibold text-foreground">BCA (2022–2025)</h4>
                  <p className="text-sm text-muted-foreground">
                    S.S.D Women's Institute of Technology, Bathinda
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { icon: Star, label: "Leadership" },
                { icon: Users, label: "Teamwork" },
                { icon: Lightbulb, label: "Creativity" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                >
                  <Icon size={14} />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
