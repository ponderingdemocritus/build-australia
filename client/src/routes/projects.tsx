import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { PROJECTS_BY_GROUP, PROJECT_GROUPS } from "../data/projects-registry";

export const Route = createFileRoute("/projects")({
  component: Projects,
});

// Registry-driven projects including examples and live

function Projects() {
  const location = useLocation();
  const isProjectsIndex = location.pathname === "/projects";

  if (!isProjectsIndex) {
    return <Outlet />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Projects & Tools</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Interactive data projects and analysis tools to explore Australia's progress,
            innovation, and development across various sectors.
          </p>
        </div>

        {/* Grouped Sections */}
        <div className="space-y-12">
          {PROJECT_GROUPS.map((group) => {
            const items = PROJECTS_BY_GROUP[group] || [];
            if (items.length === 0) return null;
            return (
              <section key={group}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">{group}</h2>
                  <span className="text-sm text-muted-foreground">{items.length} project{items.length > 1 ? 's' : ''}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((project) => (
                    <Card key={project.slug} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-xl">{project.title}</CardTitle>
                          <span
                            className={
                              project.status === 'Live'
                                ? 'bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full'
                                : project.status === 'Example'
                                ? 'bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full'
                                : 'bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full'
                            }
                          >
                            {project.status}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground">{project.description}</p>
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Features:</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {project.features.slice(0, 3).map((feature, index) => (
                              <li key={index} className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link to={project.path}>
                          <Button className="w-full">Explore Project</Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}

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
              <h3 className="text-2xl font-semibold mb-4">Have a Project Idea?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're always looking for new ways to visualize and analyze data that matters to Australia.
                Got suggestions for our next project?
              </p>
              <Link to="/newsletter">
                <Button size="lg">Get In Touch</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
