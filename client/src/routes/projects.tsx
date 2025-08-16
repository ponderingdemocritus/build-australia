import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/projects")({
  component: Projects,
});

const projects = [
  {
    id: "australian-inventions",
    title: "Australian Inventions Timeline",
    description: "Interactive timeline exploring Australia's greatest innovations from 1843 to present day",
    features: ["Innovation density tracking", "Interactive hover effects", "Category filtering", "Historical analysis"],
    status: "Live",
    path: "/projects/australian-inventions"
  }
];

function Projects() {
  const location = useLocation();
  const isProjectsIndex = location.pathname === "/projects";

  if (!isProjectsIndex) {
    return <Outlet />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Projects & Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Interactive data projects and analysis tools to explore Australia's progress, 
            innovation, and development across various sectors.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {project.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {project.description}
                </p>
                
                <div>
                  <h4 className="font-semibold text-sm mb-2">Features:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to={project.path}>
                  <Button className="w-full">
                    Explore Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}

          {/* Coming Soon Card */}
          <Card className="border-dashed border-2 border-muted">
            <CardContent className="flex flex-col items-center justify-center h-full py-12 text-center">
              <div className="text-4xl mb-4">🚧</div>
              <h3 className="font-semibold mb-2">More Projects Coming Soon</h3>
              <p className="text-sm text-muted-foreground">
                We're working on additional data analysis tools and interactive visualizations
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-muted/50">
            <CardContent className="py-8">
              <h3 className="text-2xl font-semibold mb-4">
                Have a Project Idea?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're always looking for new ways to visualize and analyze data that matters to Australia. 
                Got suggestions for our next project?
              </p>
              <Link to="/newsletter">
                <Button size="lg">
                  Get In Touch
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
