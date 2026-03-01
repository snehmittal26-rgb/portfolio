import { motion } from "framer-motion";
import { Music, ChefHat, Scissors, Pencil } from "lucide-react";

const hobbies = [
  { icon: Music, label: "Dancing" },
  { icon: ChefHat, label: "Cooking" },
  { icon: Scissors, label: "Handmade Art" },
  { icon: Pencil, label: "Drawing" },
];

const HobbiesSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Hobbies</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {hobbies.map((hobby, idx) => (
            <motion.div
              key={hobby.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-6 text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <hobby.icon size={24} className="text-primary-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">{hobby.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HobbiesSection;
