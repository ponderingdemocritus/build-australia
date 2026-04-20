import { useState } from 'react';

const inputClasses =
  'text-accents text-bark font-mono uppercase outline-none py-5 border-b border-dashed border-bark w-full bg-transparent placeholder:text-bark/60';

const selectClasses =
  'text-accents text-bark font-mono uppercase outline-none py-5 border-b border-dashed border-bark w-full bg-transparent appearance-none cursor-pointer';

export function GetInvolvedForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    location: '',
    vocation: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const params = new URLSearchParams({
      u: '1',
      f: '1',
      s: '',
      c: '0',
      m: '0',
      act: 'sub',
      v: '2',
      or: 'f5a429ca-bc80-4e6c-9ee0-8d068857a752',
      firstname: formData.firstName,
      lastname: formData.surname,
      email: formData.email,
      'field[2]': formData.location,
      'field[3]': formData.vocation,
      jsonp: 'true',
    });

    // AC's proc.php JSONP response calls _load_script, _show_thank_you, or _show_error
    const win = window as unknown as Record<string, unknown>;

    try {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.charset = 'utf-8';

        const timeout = setTimeout(() => {
          cleanup();
          reject(new Error('Request timed out'));
        }, 15000);

        const cleanup = () => {
          clearTimeout(timeout);
          delete win._show_thank_you;
          delete win._show_error;
          delete win._load_script;
          if (script.parentNode) script.remove();
        };

        // AC calls _load_script for site tracking before the success/error callback
        win._load_script = (url: string, callback?: () => void) => {
          if (url) {
            const trackScript = document.createElement('script');
            trackScript.src = url;
            document.head.appendChild(trackScript);
          }
          if (callback) callback();
        };

        win._show_thank_you = () => {
          cleanup();
          resolve();
        };

        win._show_error = (_id: string, message: string) => {
          cleanup();
          reject(new Error(message || 'Submission failed'));
        };

        script.src = `https://build-australia.activehosted.com/proc.php?${params.toString()}`;
        script.onerror = () => {
          cleanup();
          reject(new Error('Failed to connect to server'));
        };
        document.head.appendChild(script);
      });

      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-mist p-10 rounded-[6px] border border-bark text-center py-12 z-10 relative">
        <h3 className="text-h4 font-bold text-bark mb-4 font-heading">
          Thanks for joining the movement!
        </h3>
        <p className="text-paragraphs text-bark/70 font-mono">
          We'll be in touch with updates and opportunities to get involved.
        </p>
      </div>
    );
  }

  const isDisabled =
    !formData.firstName ||
    !formData.surname ||
    !formData.email ||
    !formData.location ||
    !formData.vocation;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-mist p-10 rounded-[6px] border border-bark relative z-10"
    >
      <div className="text-paragraphs text-bark">Get Involved</div>
      <div className="pt-5">
        <input
          type="text"
          className={inputClasses}
          placeholder="First name"
          value={formData.firstName}
          onChange={(e) => handleInputChange('firstName', e.target.value)}
          required
        />
        <input
          type="text"
          className={inputClasses}
          placeholder="Surname"
          value={formData.surname}
          onChange={(e) => handleInputChange('surname', e.target.value)}
          required
        />
        <input
          type="email"
          className={inputClasses}
          placeholder="Email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          required
        />
        <select
          className={selectClasses}
          value={formData.location}
          onChange={(e) => handleInputChange('location', e.target.value)}
          required
          aria-label="Location"
        >
          <option value="" disabled>Location</option>
          <option value="nsw">New South Wales</option>
          <option value="vic">Victoria</option>
          <option value="qld">Queensland</option>
          <option value="wa">Western Australia</option>
          <option value="sa">South Australia</option>
          <option value="tas">Tasmania</option>
          <option value="act">Australian Capital Territory</option>
          <option value="nt">Northern Territory</option>
          <option value="offshore">Offshore</option>
        </select>
        <input
          type="text"
          className={inputClasses}
          placeholder="Vocation"
          value={formData.vocation}
          onChange={(e) => handleInputChange('vocation', e.target.value)}
          required
        />
      </div>
      {error && (
        <p className="text-red-600 font-mono text-sm mt-4">{error}</p>
      )}
      <button
        type="submit"
        disabled={isDisabled || isSubmitting}
        className="uppercase font-mono leading-none flex gap-2 px-4 py-3.5 items-center cursor-pointer transition-all duration-300 hover:opacity-80 bg-bark text-mist w-full justify-between mt-10 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>{isSubmitting ? 'Submitting...' : 'Join the movement'}</span>
        <svg
          width="12"
          height="10"
          viewBox="0 0 12 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.295 0.705L10.085 4.5L-2.40413e-07 4.5L-1.96701e-07 5.5L10.085 5.5L6.295 9.295L7 10L12 5L7 -3.0598e-07L6.295 0.705Z"
            fill="#F8F6E8"
          />
        </svg>
      </button>
    </form>
  );
}
