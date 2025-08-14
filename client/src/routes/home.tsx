import { createFileRoute, Link } from "@tanstack/react-router";
import MetricCard from "../components/MetricCard";
import { keyMetrics } from "../data/metrics";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/home")({
  component: Home,
});

function Home() {
  const featuredMetrics = keyMetrics;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-32 text-center">
          <div className="max-w-5xl mx-auto space-y-8">
            <h1 className="text-7xl font-light tracking-tight leading-none">
              Building a
              <span className="block text-6xl font-semibold mt-2">
                Better Australia
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
              Tracking the metrics that matter. Data-driven insights on energy, 
              housing, productivity, and innovation.
            </p>
            
            <div className="flex justify-center gap-4 pt-8">
              <Link to="/about">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 py-6 text-base font-medium"
                >
                  Learn More
                </Button>
              </Link>
              <Link to="/projects">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full px-8 py-6 text-base font-medium"
                >
                  View Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Subtle gradient background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/5 to-transparent" />
      </section>

      {/* Metrics Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4">
              Key Performance Indicators
            </h2>
            <p className="text-muted-foreground text-lg font-light">
              Real-time metrics tracking Australia's progress
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMetrics.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="border-t">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="text-3xl font-light">
              Stay informed about Australia's future
            </h3>
            <p className="text-muted-foreground text-lg font-light">
              Get weekly updates on key metrics and policy developments
            </p>
            <Link to="/newsletter">
              <Button 
                size="lg"
                className="rounded-full px-8 py-6 text-base font-medium"
              >
                Subscribe to Newsletter
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
