import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          <Link
            to="/home"
            className="text-lg sm:text-xl font-semibold tracking-tight hover:opacity-70 transition-opacity"
          >
            Build Australia
          </Link>

          <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
            <Link
              to="/projects"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            >
              Projects
            </Link>
            <Link
              to="/about"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link
              to="/manifesto"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block"
            >
              Manifesto
            </Link>
            <Link to="/newsletter">
              <Button 
                variant="default" 
                size="sm" 
                className="rounded-full px-3 sm:px-5 py-2 text-xs sm:text-sm font-medium"
              >
                Newsletter
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
