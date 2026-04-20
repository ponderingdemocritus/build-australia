import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { ArrowLeft, Send, Building2 } from 'lucide-react';
import { submitManufacturer } from '../../api/whatAustraliaBuilds';

export function SubmitForm() {
  const [formData, setFormData] = useState({
    productName: '',
    manufacturerName: '',
    website: '',
    location: '',
    notes: '',
    contact: '',
    company: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await submitManufacturer(formData);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-card rounded-lg border p-8">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-xl font-bold mb-2">Thank you!</h2>
            <p className="text-muted-foreground mb-6">
              Your submission has been received. We'll review it and add it to our database if appropriate.
            </p>
            <div className="space-y-3">
              <a href="/projects/what-can-australia-build" className="block">
                <Button className="w-full">
                  Return Home
                </Button>
              </a>
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    productName: '',
                    manufacturerName: '',
                    website: '',
                    location: '',
                    notes: '',
                    contact: '',
                    company: '',
                  });
                }}
                className="w-full"
              >
                Submit Another
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <a href="/projects/what-can-australia-build">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
          </a>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Submit a Manufacturer</h1>
            <p className="text-lg text-muted-foreground">
              Help us grow our database by suggesting Australian manufacturers
            </p>
          </div>

          {/* Form */}
          <div className="bg-card rounded-lg border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="productName" className="text-sm font-medium">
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
                <p className="text-xs text-muted-foreground mt-1">
                  What product does this manufacturer make?
                </p>
              </div>

              <div>
                <Label htmlFor="manufacturerName" className="text-sm font-medium">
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
                <Label htmlFor="website" className="text-sm font-medium">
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
                <Label htmlFor="location" className="text-sm font-medium">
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
                <p className="text-xs text-muted-foreground mt-1">
                  City and state where they manufacture
                </p>
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium">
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
                <Label htmlFor="contact" className="text-sm font-medium">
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
                <p className="text-xs text-muted-foreground mt-1">
                  In case we need to follow up with questions
                </p>
              </div>

              {/* Honeypot field — hidden from real users, filled by bots */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company ?? ''}
                  onChange={handleChange}
                />
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Before you submit:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Ensure the manufacturer actually produces goods in Australia</li>
                  <li>• Double-check the website URL if provided</li>
                  <li>• Include any relevant certifications or specialties in the notes</li>
                </ul>
              </div>

              <Button
                type="submit"
                disabled={!formData.productName || !formData.manufacturerName || isSubmitting}
                className="w-full flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? 'Submitting...' : 'Submit Manufacturer'}
              </Button>
              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
