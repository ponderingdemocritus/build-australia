import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

export const Route = createFileRoute("/newsletter")({
  component: Newsletter,
});

function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual newsletter signup
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="py-16">
            <CardContent>
              <div className="text-6xl mb-6">✅</div>
              <h1 className="text-4xl font-bold tracking-tight mb-4">
                Thanks for subscribing!
              </h1>
              <p className="text-lg text-muted-foreground">
                You'll receive updates on Australia's key metrics and insights
                on building a better future.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Newsletter</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated on Australia's progress with monthly insights, data
            updates, and analysis on the metrics that matter.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>What you'll get:</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Monthly metric updates with trend analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Deep dives into policy changes affecting key indicators
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Expert commentary on Australia's economic performance
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Early access to new data projects and tools</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>No spam, unsubscribe anytime</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subscribe</CardTitle>
              <CardDescription>
                Join our mailing list to get monthly updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={!email}>
                  Subscribe to Newsletter
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By subscribing, you agree to receive monthly emails about
                  Australia's progress metrics. We respect your privacy and
                  won't share your email.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
