import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container flex items-center justify-between h-16 px-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold">
            Yamila <span className="text-primary">Technologies</span>
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-tech-gray hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/services" className="text-sm font-medium text-tech-gray hover:text-primary transition-colors">
            Services
          </Link>
          <Link to="/about" className="text-sm font-medium text-tech-gray hover:text-primary transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-sm font-medium text-tech-gray hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>

        <Button variant="hero" size="sm">
          Get Started
        </Button>
      </div>
    </header>
  );
};