import { motion } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Customer Success Dashboard",
    description: "Designed a mockup operational dashboard mapping out Key Performance Indicators (KPIs) like CSAT, Resolution time, and Ticket Volumes to showcase data-driven problem solving.",
    tags: ["Data Analysis", "KPI Tracking", "Operational Efficiency"],
    link: "#",
    color: "from-blue-500/10 to-transparent",
    borderColor: "border-blue-500/30"
  },
  {
    title: "Support Playbook",
    description: "Authored comprehensive documentation outlining standard operating procedures for handling difficult client interactions and de-escalation tactics.",
    tags: ["Documentation", "De-escalation", "Process Improvement"],
    link: "#",
    color: "from-purple-500/10 to-transparent",
    borderColor: "border-purple-500/30"
  },
  {
    title: "Onboarding Workflow Redesign",
    description: "Proposed a streamlined client onboarding sequence that reduces time-to-value for new software users by 30%, focusing on initial user experience.",
    tags: ["User Experience", "Onboarding", "Client Retention"],
    link: "#",
    color: "from-green-500/10 to-transparent",
    borderColor: "border-green-500/30"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A showcase of operational frameworks and support assets I've developed."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-panel rounded-3xl p-8 flex flex-col h-full border hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 bg-gradient-to-br ${project.color} ${project.borderColor}`}
            >
              <div className="p-3 bg-background/50 w-fit rounded-2xl mb-6 shadow-sm border border-border/50">
                <FolderGit2 className="w-8 h-8 text-foreground/80" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3 tracking-tight text-foreground/90">{project.title}</h3>
              
              <p className="text-muted-foreground mb-8 leading-relaxed font-medium flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, tagIndex) => (
                  <span 
                    key={tagIndex}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-background/80 border border-border/50 text-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button variant="outline" className="w-full rounded-xl border-border/50 bg-background/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group">
                View Project <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
