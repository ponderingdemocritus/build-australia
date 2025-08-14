import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "../components/ui/card";

export const Route = createFileRoute("/essays")({
  component: Essays,
});

function Essays() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <Card className="py-16">
          <CardContent>
            <h1 className="text-4xl font-bold tracking-tight mb-4">Essays</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Coming soon! We'll be publishing in-depth analysis and insights on
              Australia's key challenges and opportunities.
            </p>
            <div className="text-6xl mb-4">📝</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
