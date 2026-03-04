import { motion } from "framer-motion";
import { UserCircle, Target, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  const highlights = [
    {
      icon: <UserCircle className="w-8 h-8 text-primary" />,
      title: "Client-Centric",
      description: "Dedicated to providing empathetic and effective solutions to every customer."
    },
    {
      icon: <Target className="w-8 h-8 text-accent" />,
      title: "Problem Solver",
      description: "Adept at navigating complex issues and finding win-win resolutions quickly."
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      title: "Clear Communicator",
      description: "Fluent in English and Hindi, ensuring no detail is lost in translation."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="About Me" 
          subtitle="A passionate professional dedicated to elevating the customer experience."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 text-lg text-muted-foreground leading-relaxed"
          >
            <p className="text-lg">
              Hello! I am <strong className="text-foreground font-bold underline decoration-primary/30 decoration-4 underline-offset-4">Samreen Fatima</strong>.
            </p>
            <p className="text-base">
              I specialize in building high-performance customer support operations for modern tech companies. My approach combines emotional intelligence with data-driven workflows to reduce churn and increase customer lifetime value.
            </p>
            <div className="pt-4 flex gap-4">
               <div className="glass-panel p-4 rounded-2xl flex-1 border-primary/10">
                 <h4 className="text-2xl font-black text-foreground mb-1 tracking-tighter">2+</h4>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Years in Tech</p>
               </div>
               <div className="glass-panel p-4 rounded-2xl flex-1 border-accent/10">
                 <h4 className="text-2xl font-black text-foreground mb-1 tracking-tighter">99.9%</h4>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Satisfaction</p>
               </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-6 rounded-2xl flex items-start gap-5 hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
