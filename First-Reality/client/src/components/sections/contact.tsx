import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Send, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { type MessageInput, messageInputSchema } from "@/lib/schemas";
import { useCreateMessage } from "@/hooks/use-messages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export function ContactSection() {
  const mutation = useCreateMessage();
  
  const form = useForm<MessageInput>({
    resolver: zodResolver(messageInputSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: MessageInput) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Looking for a reliable customer support professional? Let's talk about how I can elevate your team's retention."
        />

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col"
          >
            <div className="glass-panel p-8 md:p-10 rounded-[2rem] h-full flex flex-col justify-between border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-transparent shadow-lg shadow-primary/5">
              
              <div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight text-foreground/90">Contact Info</h3>
                <p className="text-muted-foreground mb-10 text-lg leading-relaxed font-medium">
                  I am actively seeking new opportunities. Fill out the form or reach out directly via email to discuss how we can work together.
                </p>
              </div>
              
              <div className="space-y-8">
                <a href="mailto:samreen.fatima@example.com" className="flex items-center gap-5 group p-2 hover:bg-muted/50 rounded-2xl transition-colors w-max pr-6">
                  <div className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground shadow-sm group-hover:shadow-primary/30 transition-all duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground/80 uppercase tracking-widest mb-1">Email</p>
                    <p className="font-semibold text-lg text-foreground/90 group-hover:text-primary transition-colors">samreen.fatima@example.com</p>
                  </div>
                </a>
                
                <a href="tel:+919999999999" className="flex items-center gap-5 group p-2 hover:bg-muted/50 rounded-2xl transition-colors w-max pr-6">
                  <div className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground shadow-sm group-hover:shadow-accent/30 transition-all duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground/80 uppercase tracking-widest mb-1">Phone</p>
                    <p className="font-semibold text-lg text-foreground/90 group-hover:text-accent transition-colors">+91 (XXX) XXX-XXXX</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 group p-2 hover:bg-muted/50 rounded-2xl transition-colors w-max pr-6">
                  <div className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground shadow-sm group-hover:shadow-primary/30 transition-all duration-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground/80 uppercase tracking-widest mb-1">Location</p>
                    <p className="font-semibold text-lg text-foreground/90">Lucknow, UP, India</p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3 glass-panel p-8 md:p-10 rounded-3xl"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground">Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Doe" 
                            className="bg-background border-border/50 focus:border-primary focus:ring-primary/20 h-12 rounded-xl transition-all" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground">Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="john@example.com" 
                            className="bg-background border-border/50 focus:border-primary focus:ring-primary/20 h-12 rounded-xl transition-all" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How can I help you?" 
                          className="min-h-[150px] resize-none bg-background border-border/50 focus:border-primary focus:ring-primary/20 rounded-xl transition-all p-4"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg"
                  disabled={mutation.isPending}
                  className="w-full h-14 rounded-2xl text-lg font-bold bg-primary text-primary-foreground hover:scale-[1.01] active:scale-[0.99] shadow-2xl shadow-primary/20 transition-all duration-300"
                >
                  {mutation.isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Initialize Partnership <Send className="w-5 h-5" />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
