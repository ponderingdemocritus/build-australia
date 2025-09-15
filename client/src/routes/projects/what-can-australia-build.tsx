import { createFileRoute, Link, useNavigate, Outlet, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Database, HelpCircle, Send } from 'lucide-react'
import { getPopularSearches } from '@/data/australia-build-database'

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
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                What can Australia Build?
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A searchable database tool that lets people discover what goods are manufactured in Australia, with manufacturer links and context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg border p-8">
            {/* Search Input */}
            <div className="relative mb-6">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Type a product..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="pl-12 pr-4 py-3 text-lg"
                  />
                </div>
                <Button
                  onClick={() => handleSearch()}
                  disabled={!searchQuery.trim()}
                  className="px-6 py-3 font-semibold"
                >
                  Search
                </Button>
              </div>
            </div>

            {/* Popular Searches */}
            <div className="mb-8">
              <p className="text-muted-foreground mb-3">
                <span className="text-foreground font-medium">Popular searches:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => handlePopularSearchClick(search)}
                    className="px-4 py-2 bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground rounded-full text-sm font-medium transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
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
      </div>

    </div>
  )
}