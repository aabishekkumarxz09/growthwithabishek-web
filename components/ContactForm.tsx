
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { FormOption } from '../types';

interface ContactFormProps {
  selectedOption: FormOption;
  onOptionChange: (option: FormOption) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ selectedOption, onOptionChange }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Add extra context to the email
    formData.append('_subject', `New Growth Lead: ${selectedOption}`);
    formData.append('Service Selection', selectedOption);

    try {
      // Using Formspree endpoint correctly for AJAX
      const response = await fetch('https://formspree.io/f/abishekkumarrp@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSuccess(true);
        form.reset();
      } else {
        const data = await response.json();
        if (data && typeof data === 'object' && 'errors' in data && Array.isArray((data as any).errors)) {
          setError((data as any).errors.map((error: any) => error.message).join(', '));
        } else {
          setError('Oops! There was a problem submitting your form. Please try again.');
        }
      }
    } catch (err) {
      setError('Technical error occurred. Please check your internet connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const options = Object.values(FormOption);

  if (isSuccess) {
    return (
      <section id="contact" className="py-24 px-4 bg-white scroll-mt-20">
        <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-100 p-12 rounded-3xl text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Inquiry Received!</h2>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            Thank you for reaching out. Your request has been sent to <span className="font-bold text-slate-900">abishekkumarrp@gmail.com</span>.<br/>Abishek will review your details and get back to you within 24 hours.
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Send Another Inquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 px-4 bg-white scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Request a Free Audit
          </h2>
          <p className="text-slate-600 text-lg">
            Ready to grow? Fill out the form below and I'll get back to you with a roadmap.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-100 p-8 md:p-12 rounded-3xl shadow-sm">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Abishek Kumar"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                Work Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="hello@agency.com"
              />
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="website" className="block text-sm font-semibold text-slate-700 mb-2">
              Website URL (Optional)
            </label>
            <input
              id="website"
              name="website"
              type="url"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="https://yourwebsite.com"
            />
          </div>

          <div className="mb-10">
            <label htmlFor="need" className="block text-sm font-semibold text-slate-700 mb-2">
              What do you need?
            </label>
            <div className="relative">
              <select
                id="need"
                name="service_requested"
                value={selectedOption}
                onChange={(e) => onOptionChange(e.target.value as FormOption)}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 disabled:bg-blue-400 transition-all shadow-lg hover:shadow-blue-200 active:scale-[0.98]"
          >
            {isSubmitting ? 'Sending Request...' : (
              <>
                <Send size={20} />
                Submit Request
              </>
            )}
          </button>
          
          <p className="mt-6 text-center text-xs text-slate-400">
            By submitting, your request will be securely sent to abishekkumarrp@gmail.com.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;