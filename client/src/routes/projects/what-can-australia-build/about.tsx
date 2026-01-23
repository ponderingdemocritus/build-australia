import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Target, Database, Users, TrendingUp } from 'lucide-react'

export const Route = createFileRoute('/projects/what-can-australia-build/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <Link to="/projects/what-can-australia-build">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="text-4xl mb-4">🦘</div>
            <h1 className="text-4xl font-bold mb-4">What can Australia Build?</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A tool to help Australians discover what goods are manufactured locally, 
              supporting Australian-made products and industries.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-card rounded-lg border p-8 mb-8">
            <div className="flex items-start gap-4">
              <Target className="h-8 w-8 text-primary mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-foreground text-lg leading-relaxed mb-4">
                  For users, "What can Australia Build?" is a tool that lets people learn and realize 
                  what goods are built in Australia.
                </p>
                <p className="text-foreground text-lg leading-relaxed">
                  Over the long run, we hope this can educate and inspire more Australians to 
                  build, buy, and support manufacturing in Australia.
                </p>
              </div>
            </div>
          </div>

          {/* What We Provide */}
          <div className="bg-card rounded-lg border p-8 mb-8">
            <div className="flex items-start gap-4">
              <Database className="h-8 w-8 text-primary mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">What We Provide</h2>
                <ul className="space-y-3 text-foreground text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Searchable database</strong> to show whether products are built in Australia</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Context and manufacturer links</strong> for Australian-made goods</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Search logging</strong> for products not yet in our database</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Browsable database</strong> with filtering by category and build status</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-card rounded-lg border p-8 mb-8">
            <div className="flex items-start gap-4">
              <Users className="h-8 w-8 text-primary mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">How It Works</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary/20 pl-4">
                    <h3 className="font-semibold mb-1">1. Search for a Product</h3>
                    <p className="text-muted-foreground">
                      Enter any product you're curious about - chairs, cars, solar panels, or anything else.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary/20 pl-4">
                    <h3 className="font-semibold mb-1">2. Discover Australian Makers</h3>
                    <p className="text-muted-foreground">
                      If we have it in our database, you'll see whether it's made in Australia, plus links to manufacturers.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary/20 pl-4">
                    <h3 className="font-semibold mb-1">3. Help Us Grow</h3>
                    <p className="text-muted-foreground">
                      Don't see your product? We log your search and work to add it to our database.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Build Status Legend */}
          <div className="bg-card rounded-lg border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Build Status Guide</h2>
            <div className="grid gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                  YES
                </div>
                <span className="text-foreground">
                  Product is primarily manufactured in Australia with local materials and labor
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold">
                  MIXED
                </div>
                <span className="text-foreground">
                  Product involves Australian manufacturing but may use imported components or materials
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold">
                  NO
                </div>
                <span className="text-foreground">
                  Product is not currently manufactured in Australia in any significant way
                </span>
              </div>
            </div>
          </div>

          {/* Future Plans */}
          <div className="bg-card rounded-lg border p-8">
            <div className="flex items-start gap-4">
              <TrendingUp className="h-8 w-8 text-primary mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Future Features</h2>
                <p className="text-foreground text-lg mb-4">
                  We're working on expanding the platform with additional capabilities:
                </p>
                <ul className="space-y-2 text-foreground">
                  <li>• Raw materials and supply chain information</li>
                  <li>• Energy usage and environmental impact data</li>
                  <li>• Historical manufacturing trends</li>
                  <li>• Interactive graphs and analytics</li>
                  <li>• Mobile app for "Build Australia" product discovery</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Link to="/projects/what-can-australia-build">
              <Button size="lg">
                Start Exploring
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}