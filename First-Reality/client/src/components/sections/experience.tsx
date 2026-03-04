import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const experiences = [
  {
    role: "Customer Care Executive",
    duration: "1 Year",
    description: "Handled inbound client queries, resolved complex customer issues, and maintained high satisfaction ratings through empathetic communication and swift problem solving.",
    color: "from-primary/20 to-transparent",
    borderColor: "border-primary/30"
  },
  {
    role: "Sales Associate",
    duration: "6 Months",
    description: "Assisted clients in product selection, managed customer relationships, and contributed to team sales targets by understanding and addressing specific client needs.",
    color: "from-accent/20 to-transparent",
    borderColor: "border-accent/30"
  },
  {
    role: "Teacher",
    duration: "1 Year",
    description: "Developed strong communication and presentation skills. Managed groups effectively and adapted information delivery to suit different learning styles and comprehension levels.",
    color: "from-primary/20 to-transparent",
    borderColor: "border-primary/30"
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Professional Journey" 
          subtitle="Diverse roles that shaped my client-handling expertise."
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-10 h-10 rounded-full glass-panel flex items-center justify-center -translate-x-1/2 shadow-xl z-10 border-primary/20 bg-background">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>

                {/* Content Card */}
                <div className="ml-24 md:ml-0 md:w-1/2 group">
                  <div className={`
                    glass-panel rounded-[2rem] p-10 transition-all duration-500
                    hover:shadow-3xl hover:shadow-primary/5 hover:-translate-y-2 border ${exp.borderColor}
                    bg-gradient-to-br ${exp.color}
                  `}>
                    <div className="flex items-center gap-2 text-[10px] text-primary mb-2 font-bold tracking-widest uppercase">
                      <Calendar className="w-3 h-3" />
                      {exp.duration}
                    </div>
                    <h3 className="text-xl font-black text-foreground mb-2 tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
