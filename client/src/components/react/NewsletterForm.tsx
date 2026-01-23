import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual newsletter signup
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm py-16">
          <div className="p-6">
            <div className="text-6xl mb-6">✅</div>
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Thanks for subscribing!
            </h1>
            <p className="text-lg text-muted-foreground">
              You'll receive updates on Australia's key metrics and insights
              on building a better future.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="font-semibold leading-none tracking-tight">Subscribe</h3>
          <p className="text-sm text-muted-foreground">
            Join our mailing list to get monthly updates
          </p>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={!email}>
              Subscribe to Newsletter
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By subscribing, you agree to receive monthly emails about
              Australia's progress metrics. We respect your privacy and
              won't share your email.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
