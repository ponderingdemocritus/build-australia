import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Send, Building2 } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/projects/what-can-australia-build/submit')({
  component: SubmitPage,
})

function SubmitPage() {
  const [formData, setFormData] = useState({
    productName: '',
    manufacturerName: '',
    website: '',
    location: '',
    notes: '',
    contact: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would submit to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Thank you!</h2>
            <p className="text-gray-600 mb-6">
              Your submission has been received. We'll review it and add it to our database if appropriate.
            </p>
            <div className="space-y-3">
              <Link to="/projects/what-can-australia-build">
                <Button className="w-full">
                  Return Home
                </Button>
              </Link>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSubmitted(false)
                  setFormData({
                    productName: '',
                    manufacturerName: '',
                    website: '',
                    location: '',
                    notes: '',
                    contact: ''
                  })
                }}
                className="w-full"
              >
                Submit Another
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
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
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Building2 className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Submit a Manufacturer</h1>
            <p className="text-lg text-gray-600">
              Help us grow our database by suggesting Australian manufacturers
            </p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="productName" className="text-sm font-medium text-gray-700">
                  Product Name *
                </Label>
                <Input
                  id="productName"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="e.g., Solar panels, Office chairs, Buses"
                  required
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  What product does this manufacturer make?
                </p>
              </div>

              <div>
                <Label htmlFor="manufacturerName" className="text-sm font-medium text-gray-700">
                  Manufacturer Name *
                </Label>
                <Input
                  id="manufacturerName"
                  name="manufacturerName"
                  value={formData.manufacturerName}
                  onChange={handleChange}
                  placeholder="e.g., Aussie Solar Co."
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="website" className="text-sm font-medium text-gray-700">
                  Website
                </Label>
                <Input
                  id="website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.com.au"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="location" className="text-sm font-medium text-gray-700">
                  Location
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Melbourne, VIC"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  City and state where they manufacture
                </p>
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium text-gray-700">
                  Notes
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any additional information about their products, specialties, or certifications"
                  rows={4}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="contact" className="text-sm font-medium text-gray-700">
                  Your Contact (Optional)
                </Label>
                <Input
                  id="contact"
                  name="contact"
                  type="email"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  In case we need to follow up with questions
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Before you submit:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Ensure the manufacturer actually produces goods in Australia</li>
                  <li>• Double-check the website URL if provided</li>
                  <li>• Include any relevant certifications or specialties in the notes</li>
                </ul>
              </div>

              <Button
                type="submit"
                disabled={!formData.productName || !formData.manufacturerName}
                className="w-full bg-orange-600 hover:bg-orange-700 flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                Submit Manufacturer
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}