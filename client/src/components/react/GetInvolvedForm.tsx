import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

export function GetInvolvedForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    state: '',
    vocation: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual form submission
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-6">✅</div>
        <h3 className="text-2xl font-bold mb-4">
          Thanks for joining the movement!
        </h3>
        <p className="text-muted-foreground">
          We'll be in touch with updates and opportunities to get
          involved.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto space-y-4"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) =>
              handleInputChange('firstName', e.target.value)
            }
            placeholder="First name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="surname">Surname</Label>
          <Input
            id="surname"
            value={formData.surname}
            onChange={(e) =>
              handleInputChange('surname', e.target.value)
            }
            placeholder="Surname"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="your@email.com"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="state">State</Label>
        <Select
          value={formData.state}
          onValueChange={(value) => handleInputChange('state', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your state" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nsw">New South Wales</SelectItem>
            <SelectItem value="vic">Victoria</SelectItem>
            <SelectItem value="qld">Queensland</SelectItem>
            <SelectItem value="wa">Western Australia</SelectItem>
            <SelectItem value="sa">South Australia</SelectItem>
            <SelectItem value="tas">Tasmania</SelectItem>
            <SelectItem value="act">
              Australian Capital Territory
            </SelectItem>
            <SelectItem value="nt">Northern Territory</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="vocation">Vocation</Label>
        <Input
          id="vocation"
          value={formData.vocation}
          onChange={(e) =>
            handleInputChange('vocation', e.target.value)
          }
          placeholder="Your profession or role"
          required
        />
      </div>

      <Button
        type="submit"
        className="w-full rounded-full py-6 text-base font-medium"
        disabled={
          !formData.firstName ||
          !formData.surname ||
          !formData.email ||
          !formData.state ||
          !formData.vocation
        }
      >
        Join the movement
      </Button>
    </form>
  );
}
