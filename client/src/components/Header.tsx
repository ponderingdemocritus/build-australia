import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between h-20">
          <Link
            to="/home"
            className="text-xl font-semibold tracking-tight hover:opacity-70 transition-opacity"
          >
            Build Australia
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/projects"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
            </Link>
            <Link
              to="/essays"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Essays
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link to="/newsletter">
              <Button 
                variant="default" 
                size="sm" 
                className="rounded-full px-5 py-2 font-medium"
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
