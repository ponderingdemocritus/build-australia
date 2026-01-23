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

          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <Link
              to="/manifesto"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            >
              Manifesto
            </Link>
            <Link
              to="/about"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            >
              About
            </Link>
            <Link
              to="/projects/what-can-australia-build"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block"
            >
              What Australia Builds
            </Link>
            <Link
              to="/newsletter"
              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden lg:block"
            >
              Get Involved
            </Link>
            <a
              href="https://store.buildaustralia.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="default"
                size="sm"
                className="rounded-full px-3 sm:px-5 py-2 text-xs sm:text-sm font-medium"
              >
                Store
              </Button>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
