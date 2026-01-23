import { createFileRoute, Link, useNavigate, Outlet, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Database, HelpCircle, Send } from 'lucide-react'
import { getPopularSearches } from '@/data/australia-build-database'
import { ProductExplorerCanvas } from '@/components/ProductExplorerCanvas'

export const Route = createFileRoute('/projects/what-can-australia-build')({
  component: WhatCanAustraliaBuildPage,
})

function WhatCanAustraliaBuildPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const popularSearches = getPopularSearches()
  
  // If we're not on the main landing page, render the child route
  if (location.pathname !== '/projects/what-can-australia-build') {
    return <Outlet />
  }

  const handleSearch = (query: string = searchQuery) => {
    if (!query.trim()) return
    
    navigate({ 
      to: '/projects/what-can-australia-build/search',
      search: { q: query.trim() }
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handlePopularSearchClick = (search: string) => {
    navigate({ 
      to: '/projects/what-can-australia-build/search',
      search: { q: search }
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                What can Australia build?
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                While many believe the days of our manufacturing prowess are in the rear view, this interactive guide helps you explore the connections between our abundant resources, inventiveness, and production capability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Canvas */}
      <div className="container mx-auto px-6 py-8">
        <ProductExplorerCanvas />
      </div>

      {/* Quick Actions */}
      <div className="container mx-auto px-6 pb-8">
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 px-6 py-3"
          >
            <Link to="/projects/what-can-australia-build/database">
              <Database className="h-5 w-5" />
              Browse Database
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 px-6 py-3"
          >
            <Link to="/projects/what-can-australia-build/search">
              <Search className="h-5 w-5" />
              Search
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 px-6 py-3"
          >
            <Link to="/projects/what-can-australia-build/about">
              <HelpCircle className="h-5 w-5" />
              About
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 px-6 py-3"
          >
            <Link to="/projects/what-can-australia-build/submit">
              <Send className="h-5 w-5" />
              Submit a manufacturer
            </Link>
          </Button>
        </div>
      </div>

    </div>
  )
}