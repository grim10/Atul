import React, { useState, useEffect, useRef } from 'react';
import UserIcon from '../components/icons/UserIcon';
import MailIcon from '../components/icons/MailIcon';
import BuildingIcon from '../components/icons/BuildingIcon';
import SendIcon from '../components/icons/SendIcon';
import CheckCircleIcon from '../components/icons/CheckCircleIcon';
import LinkedinIcon from '../components/icons/LinkedinIcon';
import { ABOUT_ME_DATA, GOOGLE_SCRIPT_URL } from '../constants';
import { logEvent } from '../services/analyticsService';

interface HireMePageProps {
  currentTheme: string;
}

// Moved FormInput outside to prevent re-definition on every render, which was causing the focus loss bug.
const FormInput: React.FC<{icon: React.ReactNode, name: string, type: string, placeholder: string, value: string, onChange: any, required?: boolean}> = ({ icon, ...props }) => (
    <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-muted)]">{icon}</div>
        <input 
          {...props}
          className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-md py-3 pl-11 pr-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-shadow"
        />
    </div>
);


const HireMePage: React.FC<HireMePageProps> = ({ currentTheme }) => {
  const vantaRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let vantaEffect: any = null;
    if (window.VANTA && vantaRef.current) {
        const vantaThemes: Record<string, any> = {
            dark: { color: 0xe50914, backgroundColor: 0x0 },
            light: { color: 0x0891b2, backgroundColor: 0xf5f5f5 },
            cyberpunk: { color: 0xff00c1, backgroundColor: 0x0d0221 }
        };
        const themeConfig = vantaThemes[currentTheme] || vantaThemes.dark;
        
        vantaEffect = window.VANTA.NET({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            points: 12.00,
            maxDistance: 20.00,
            spacing: 15.00,
            ...themeConfig
        });
    }
    return () => {
        if (vantaEffect) vantaEffect.destroy();
    };
  }, [currentTheme]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill out all required fields.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address.');
        return;
    }
    setError('');
    setIsSubmitting(true);
    
    try {
        // Aligned with the user-provided 'Known-good client call' specification.
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: 'submitContactForm',
                ...formData,
                timestamp: new Date().toISOString()
            })
        });
        
        // As we use no-cors, we can't read the response. We optimistically assume success.
        setIsSubmitted(true);
        logEvent('SUBMIT_CONTACT_FORM', { name: formData.name, email: formData.email });

    } catch (error) {
        console.error('Form submission error:', error);
        setError('There was an error sending your message. Please try again later.');
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div ref={vantaRef} className="relative min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-main)]/80 via-[var(--bg-main)]/50 to-[var(--bg-main)]/80" />
      <div className="relative container mx-auto px-4 md:px-12 py-16 pt-32 animate-fade-in-subtle">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-[var(--text-primary)] text-shadow-lg">Let's Build the Future.</h1>
            <p className="text-lg text-[var(--text-secondary)] mt-4 max-w-lg mx-auto md:mx-0">
              Have a project in mind, a challenging role to fill, or an innovative idea to discuss? I'm always ready for the next conversation. Let's connect.
            </p>
            <div className="mt-8 space-y-4 inline-block text-left">
              <a href={ABOUT_ME_DATA.links.email} className="flex items-center space-x-3 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors group">
                <MailIcon /> 
                <span className="group-hover:underline">{ABOUT_ME_DATA.links.email.replace('mailto:', '')}</span>
              </a>
              <a href={ABOUT_ME_DATA.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors group">
                <LinkedinIcon /> 
                <span className="group-hover:underline">/in/atul-harsha-863a6238</span>
              </a>
            </div>
          </div>

          <div className="bg-[var(--bg-tertiary)]/50 backdrop-blur-lg p-8 rounded-2xl border border-[var(--border-primary)] shadow-2xl">
            {isSubmitted ? (
              <div className="text-center animate-fade-in-subtle h-[396px] flex flex-col justify-center">
                <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
                <h2 className="text-3xl font-bold text-[var(--text-primary)] mt-6">Thank You!</h2>
                <p className="text-[var(--text-secondary)] mt-2">Your message has been sent. I'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormInput icon={<UserIcon />} name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <FormInput icon={<MailIcon />} name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                <FormInput icon={<BuildingIcon />} name="company" type="text" placeholder="Company (Optional)" value={formData.company} onChange={handleChange} />
                <div className="relative">
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-md py-3 px-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-shadow"
                  ></textarea>
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-6 py-3 bg-[var(--accent-primary)] text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105 disabled:bg-slate-500 disabled:scale-100 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <SendIcon />
                      <span className="ml-2">Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HireMePage;