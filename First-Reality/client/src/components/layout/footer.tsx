import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-bold tracking-tighter flex items-center gap-1" style={{ fontFamily: 'var(--font-display)' }}>
          <span className="text-primary">S</span>
          <span>Fatima</span>
        </div>
        
        <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
          Built with <Heart className="w-4 h-4 text-destructive animate-pulse" /> for Customer Support Excellence
        </p>
        
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Samreen Fatima. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
