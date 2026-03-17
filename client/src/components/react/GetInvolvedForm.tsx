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
      <button
        type="submit"
        disabled={isDisabled}
        className="uppercase font-mono leading-none flex gap-2 px-4 py-3.5 items-center cursor-pointer transition-all duration-300 hover:opacity-80 bg-bark text-mist w-full justify-between mt-10 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>Join the movement</span>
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
