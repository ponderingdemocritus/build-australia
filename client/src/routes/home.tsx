import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export const Route = createFileRoute("/home")({
  component: Home,
});

function Home() {
  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    email: "",
    state: "",
    vocation: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual form submission
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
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
              Build Australia
            </h1>

            {/* Tagline */}
            <p className="text-white/90 text-lg sm:text-xl md:text-2xl font-light leading-relaxed max-w-4xl mx-auto px-4">
              This is a call to all who seek a brighter future.
            </p>

            {/* Description */}
            <div className="space-y-4 sm:space-y-6">
              <p className="text-white/80 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-4xl mx-auto px-4">
                It's time to shake Australia out of stagnation, and reignite her
                industry, excellence and ambition. We believe Australia is the
                best country in the world, and with enough courage, we can be
                better still.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/manifesto">
                <Button
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium w-full sm:w-auto bg-white text-black hover:bg-white/90"
                >
                  Read the manifesto
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium w-full sm:w-auto border-white text-white bg-transparent hover:bg-white/10"
                >
                  About us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="bg-gradient-to-b from-accent/5 to-background">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-4xl font-semibold">Get Involved</h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                Our community is open and ambitious. We are entrepreneurs,
                creators, builders. People who believe, who try. High agency,
                with high expectations that we can build a better Australia.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-6">✅</div>
                <h3 className="text-2xl font-bold mb-4">
                  Thanks for joining the movement!
                </h3>
                <p className="text-muted-foreground">
                  We'll be in touch with updates and opportunities to get
                  involved.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="max-w-md mx-auto space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      placeholder="First name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="surname">Surname</Label>
                    <Input
                      id="surname"
                      value={formData.surname}
                      onChange={(e) =>
                        handleInputChange("surname", e.target.value)
                      }
                      placeholder="Surname"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select
                    value={formData.state}
                    onValueChange={(value) => handleInputChange("state", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nsw">New South Wales</SelectItem>
                      <SelectItem value="vic">Victoria</SelectItem>
                      <SelectItem value="qld">Queensland</SelectItem>
                      <SelectItem value="wa">Western Australia</SelectItem>
                      <SelectItem value="sa">South Australia</SelectItem>
                      <SelectItem value="tas">Tasmania</SelectItem>
                      <SelectItem value="act">
                        Australian Capital Territory
                      </SelectItem>
                      <SelectItem value="nt">Northern Territory</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vocation">Vocation</Label>
                  <Input
                    id="vocation"
                    value={formData.vocation}
                    onChange={(e) =>
                      handleInputChange("vocation", e.target.value)
                    }
                    placeholder="Your profession or role"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full py-6 text-base font-medium"
                  disabled={
                    !formData.firstName ||
                    !formData.surname ||
                    !formData.email ||
                    !formData.state ||
                    !formData.vocation
                  }
                >
                  Join the movement
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* What Australia Builds Section */}
      <section className="bg-muted/30">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-semibold">What Australia Builds</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              While many believe Australia's days of manufacturing prowess are
              behind us, we believe we can write a new chapter. This Codex is an
              interactive guide to What Australia can Build: an exploration in
              the abundant resources, connections and capability of our supply
              chain, innovation and contributions to the global economy.
            </p>
            <div className="pt-6">
              <Link to="/projects/what-can-australia-build">
                <Button
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium"
                >
                  Explore the Codex
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
