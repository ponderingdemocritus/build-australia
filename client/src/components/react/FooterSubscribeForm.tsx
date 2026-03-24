import { useState } from 'react';

export function FooterSubscribeForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const params = new URLSearchParams({
      u: '4',
      f: '4',
      s: '',
      c: '0',
      m: '0',
      act: 'sub',
      v: '2',
      or: '40bd9ae3-ba85-4eb5-86ec-73b6d14d794d',
      email,
      jsonp: 'true',
    });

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

  if (isSubmitted) {
    return (
      <div className="font-mono text-accents uppercase">
        Thanks for subscribing!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2.5">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full font-mono text-accents uppercase outline-none py-2.5 border-b border-dashed border-[#463C2E] bg-transparent"
        />
        <button
          type="submit"
          disabled={!email || isSubmitting}
          className="uppercase font-mono leading-none flex gap-2 px-4 py-3.5 items-center cursor-pointer transition-all duration-300 hover:opacity-80 bg-bark text-mist text-accents disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? '...' : 'SUBSCRIBE'}</span>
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
      </div>
      {error && (
        <p className="text-red-600 font-mono text-sm mt-2">{error}</p>
      )}
    </form>
  );
}
