import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Languages } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const coreSkills = [
  "Customer Support",
  "Call Handling",
  "Client Communication",
  "Problem Solving",
  "English Communication",
  "Basic Computer Skills",
  "Leadership",
  "Time Management"
];

const education = [
  { degree: "B.Sc.", institution: "Lucknow University", year: "2023" },
  { degree: "Intermediate", institution: "UP Board", year: "2020" },
  { degree: "High School", institution: "UP Board", year: "2018" }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Skills & Qualifications" 
          subtitle="The toolkit I use to deliver exceptional service."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Skills Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-3xl p-8 lg:p-12 border-primary/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <CheckCircle2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground/90">Core Stack</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {coreSkills.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="px-5 py-2.5 rounded-full border border-border bg-background/50 text-foreground/80 hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all cursor-default shadow-sm font-medium text-sm tracking-wide"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="mt-14 flex items-center gap-4 mb-8">
              <div className="p-3 bg-accent/10 rounded-2xl">
                <Languages className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground/90">Languages</h3>
            </div>
            <div className="flex gap-4">
              <span className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-medium shadow-md tracking-wide">
                English
              </span>
              <span className="px-8 py-3 rounded-full glass-panel font-medium text-foreground/80 tracking-wide">
                Hindi
              </span>
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-8 lg:p-12 border-accent/20"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-accent/10 rounded-2xl">
                <GraduationCap className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground/90">Education</h3>
            </div>

            <div className="space-y-8">
              {education.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-8 border-l-[3px] border-muted hover:border-accent transition-colors py-2"
                >
                  <div className="absolute w-4 h-4 bg-background border-[3px] border-accent rounded-full -left-[9px] top-4 shadow-xl" />
                  <h4 className="text-xl md:text-2xl font-semibold text-foreground/90 tracking-tight">{item.degree}</h4>
                  <div className="flex items-center justify-between mt-2 text-muted-foreground/80">
                    <span className="text-base font-medium">{item.institution}</span>
                    <span className="font-mono text-sm bg-muted/60 px-3 py-1 rounded-full">{item.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
