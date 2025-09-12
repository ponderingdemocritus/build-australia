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
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="text-center space-y-8">
          {/* Logo placeholder */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-black rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-3xl">🦘</span>
            </div>
          </div>
          
          {/* Main heading */}
          <div className="space-y-4">
            <div className="bg-yellow-400 inline-block px-8 py-2 transform -rotate-1">
              <h1 className="text-4xl md:text-6xl font-black text-black">
                BUILD
              </h1>
            </div>
            <div className="bg-yellow-400 inline-block px-8 py-2 transform rotate-1">
              <h1 className="text-4xl md:text-6xl font-black text-black">
                AUSTRALIA
              </h1>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-8">
            What can Australia Build?
          </h2>
        </div>
      </div>

      {/* Search Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-gray-200">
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
                    className="pl-12 pr-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                  />
                </div>
                <Button
                  onClick={() => handleSearch()}
                  disabled={!searchQuery.trim()}
                  className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg border-2 border-orange-600"
                >
                  Search
                </Button>
              </div>
            </div>

            {/* Popular Searches */}
            <div className="mb-8">
              <p className="text-gray-600 mb-3">
                <span className="text-orange-600 font-medium">Popular searches:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => handlePopularSearchClick(search)}
                    className="px-4 py-2 bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-800 rounded-full text-sm font-medium transition-colors"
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
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50"
              >
                <Link to="/projects/what-can-australia-build/database">
                  <Database className="h-5 w-5" />
                  Browse Database
                </Link>
              </Button>
              
              <Button
                asChild
                variant="outline"
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50"
              >
                <Link to="/projects/what-can-australia-build/about">
                  <HelpCircle className="h-5 w-5" />
                  About
                </Link>
              </Button>
              
              <Button
                asChild
                variant="outline"
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50"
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

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
            <span>© Build Australia</span>
            <button className="hover:text-orange-600 transition-colors">
              Contact
            </button>
            <button className="hover:text-orange-600 transition-colors">
              Privacy
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}