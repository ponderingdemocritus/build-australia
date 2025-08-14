import { createFileRoute } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Separator } from "../components/ui/separator";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mb-12 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          About Build Australia
        </h1>
        <p className="text-xl text-muted-foreground">
          Building a better Australia through data-driven insights and
          evidence-based policy analysis.
        </p>
      </section>

      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Australia faces significant challenges in energy, housing,
              productivity, and innovation. Too often, policy debates lack clear
              metrics and data-driven analysis. Build Australia aims to change
              that by tracking the indicators that truly matter for long-term
              prosperity.
            </p>
            <p>
              We believe that better data leads to better decisions. By making
              key performance indicators accessible and understandable, we can
              foster more informed public discourse and evidence-based policy
              making.
            </p>
          </div>
        </section>

        <Separator />

        <section>
          <h2 className="text-2xl font-semibold mb-6">What We Track</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🔋</span>
                  Energy & Climate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Residential and commercial electricity prices</li>
                  <li>• Renewable energy penetration by state</li>
                  <li>• Grid reliability and emissions intensity</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  Housing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• House price to income ratios</li>
                  <li>• Housing supply and approvals</li>
                  <li>• Rental affordability and vacancy rates</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📈</span>
                  Economic Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Labour and multifactor productivity</li>
                  <li>• GDP per capita growth</li>
                  <li>• Industry competitiveness metrics</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🧬</span>
                  Innovation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• R&D expenditure by sector</li>
                  <li>• Patent applications and citations</li>
                  <li>• University-industry collaboration</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
