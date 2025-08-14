import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          <Link
            to="/home"
            className="text-xl font-bold hover:text-primary transition-colors"
          >
            Build Australia 🏗️🇦🇺
          </Link>

          <div className="flex items-center gap-6">
            <Link
              to="/projects"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Projects
            </Link>
            <Link
              to="/essays"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Essays
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link to="/newsletter">
              <Button variant="default" size="sm">
                Newsletter
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
