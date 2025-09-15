import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/home")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/rocket-landscape.jpg" 
            alt="Rocket landscape representing Australia's ambitious future" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight text-white">
              It's time to Build Australia
            </h1>
            
            {/* Manifesto Content */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">
                A movement to shake us out of stagnation
              </h2>
              <p className="text-white/90 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-4xl mx-auto px-4">
                Build Australia exists to reignite Australian industry, excellence, and ambition. 
                We exist to ensure our luck persists for generations to come.
              </p>
              <p className="text-white text-sm sm:text-base md:text-lg font-medium max-w-3xl mx-auto px-4">
                We believe Australia is the best country in the world, and with enough courage, we can be better still.
              </p>
            </div>
            
          </div>
        </div>
      </section>


      {/* Call to Action - Forward-Looking Optimism */}
      <section className="bg-gradient-to-b from-accent/5 to-background">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h3 className="text-4xl font-semibold">
              We will tell a story of forward-looking optimism
            </h3>
            <p className="text-muted-foreground text-xl leading-relaxed">
              A future that inspires Australians to build, dream bigger and unlock our full potential. 
              The best way to raise living standards for all Australians is to create value at scale, 
              unlocking builders today so future generations can thrive.
            </p>
            <p className="text-lg font-medium">
              Now is the time to reset the narrative, reject inertia, and restore national pride and prosperity 
              for ourselves, and every Australian to come.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/projects">
                <Button 
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium w-full sm:w-auto"
                >
                  Explore Our Projects
                </Button>
              </Link>
              <Link to="/manifesto">
                <Button 
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium w-full sm:w-auto"
                >
                  Read the Full Manifesto
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}