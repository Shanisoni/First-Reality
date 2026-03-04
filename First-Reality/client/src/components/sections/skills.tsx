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
            className="glass-panel rounded-3xl p-8 border-primary/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-black tracking-tight">Core Stack</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {coreSkills.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="px-4 py-1.5 rounded-xl border border-border bg-background/50 text-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all cursor-default shadow-sm font-bold text-xs tracking-tight"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-3 mb-6">
              <div className="p-3 bg-accent/10 rounded-xl">
                <Languages className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Languages</h3>
            </div>
            <div className="flex gap-4">
              <span className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold shadow-md">
                English
              </span>
              <span className="px-6 py-3 rounded-xl glass-panel font-semibold">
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
            className="glass-panel rounded-3xl p-8 md:p-10 border-accent/20"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 rounded-xl">
                <GraduationCap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-6 border-l-2 border-muted hover:border-accent transition-colors py-2"
                >
                  <div className="absolute w-3 h-3 bg-background border-2 border-accent rounded-full -left-[7px] top-4" />
                  <h4 className="text-xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{item.degree}</h4>
                  <div className="flex items-center justify-between mt-1 text-muted-foreground">
                    <span>{item.institution}</span>
                    <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{item.year}</span>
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
