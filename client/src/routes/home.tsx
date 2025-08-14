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
    <div className="container mx-auto px-4">
      <section className="py-16 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Building a Better Australia 🏗️
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Tracking the metrics that matter for Australia's progress. Data-driven
          insights on energy, housing, productivity, and innovation.
        </p>
        <div className="flex justify-center">
          <Link to="/about">
            <Button size="lg">Learn More</Button>
          </Link>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">
          Key Performance Indicators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMetrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>
      </section>
    </div>
  );
}
