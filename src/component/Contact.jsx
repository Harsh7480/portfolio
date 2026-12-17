"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, Instagram, CheckCircle, Send } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import Header from './Header';
import Footer from './Footer';
import { DotPattern, Spotlight } from './backgrounds/ShadcnBackgrounds';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    email: '',
    worktype: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    if (errors[id]) {
      setErrors({ ...errors, [id]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'dabedbbf-de7c-4dc9-8973-978a18ff7d49',
          ...formData,
        }),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', number: '', email: '', worktype: '', message: '' });
      } else {
        toast.error('Failed to send message. Please try again.', {
          duration: 4000,
          position: 'top-center',
          style: {
            background: '#EF4444',
            color: '#fff',
            fontWeight: '500',
            borderRadius: '10px',
            padding: '12px',
          },
        });
      }
    } catch {
      toast.error('An error occurred. Please try again later.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#EF4444',
          color: '#fff',
          fontWeight: '500',
          borderRadius: '10px',
          padding: '12px',
        },
      });
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <Header />
      <section
        className="relative overflow-hidden w-full py-16 min-h-screen pt-32 bg-white dark:bg-zinc-950"
        id="contact"
      >
        <Spotlight />
        <DotPattern />
        <Toaster />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="mb-12 animate-slide-up">
            <span className="inline-block px-3 py-1 text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full">
              Contact
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Get in touch
            </h1>
            <p className="mt-2 text-zinc-600 max-w-xl dark:text-zinc-400">
              Reach out via email, phone, or send a message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Info Column */}
            <div className="lg:col-span-5 flex flex-col gap-4 animate-slide-left">
              <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 flex items-center gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-zinc-800 dark:text-zinc-200" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Email</h4>
                  <p className="text-sm font-medium text-zinc-950 dark:text-white">jaiswalharsh351@gmail.com</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 flex items-center gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-zinc-800 dark:text-zinc-200" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Phone</h4>
                  <p className="text-sm font-medium text-zinc-950 dark:text-white">+91 7480870953</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">+91 9625916360</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 flex items-center gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-zinc-800 dark:text-zinc-200" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Location</h4>
                  <p className="text-sm font-medium text-zinc-950 dark:text-white">Noida, Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 flex items-center justify-between mt-auto">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">Socials</h4>
                <div className="flex gap-2">
                  <a
                    href="https://github.com/Harsh7480"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/harsh-jaiswal-294940202/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:jaiswalharsh351@gmail.com"
                    aria-label="Email"
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/jaiswal_harsh2004"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-6 sm:p-8 shadow-sm animate-slide-right flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white mb-6">
                  Send a Message
                </h3>
                {!isSubmitted ? (
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <input
                      type="hidden"
                      name="access_key"
                      value="dabedbbf-de7c-4dc9-8973-978a18ff7d49"
                    />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`peer border ${errors.name ? 'border-rose-400 dark:border-rose-500' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl px-4 pt-5 pb-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 placeholder-transparent bg-zinc-50/70 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 text-sm`}
                          placeholder="Your Name"
                          aria-invalid={errors.name ? 'true' : 'false'}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        <label
                          htmlFor="name"
                          className={`absolute left-4 top-1.5 text-zinc-500 text-[11px] transition-all
                          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400
                          peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-zinc-900 dark:peer-focus:text-zinc-200
                          ${errors.name ? 'text-rose-500' : ''}`}
                        >
                          Your Name
                        </label>
                        {errors.name && (
                          <p id="name-error" className="text-rose-500 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          id="number"
                          name="number"
                          value={formData.number}
                          onChange={handleInputChange}
                          className="peer border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 pt-5 pb-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 placeholder-transparent bg-zinc-50/70 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 text-sm"
                          placeholder="Your Number"
                        />
                        <label
                          htmlFor="number"
                          className="absolute left-4 top-1.5 text-zinc-500 text-[11px] transition-all
                          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400
                          peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-zinc-900 dark:peer-focus:text-zinc-200"
                        >
                          Phone Number
                        </label>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`peer border ${errors.email ? 'border-rose-400 dark:border-rose-500' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl px-4 pt-5 pb-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 placeholder-transparent bg-zinc-50/70 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 text-sm`}
                          placeholder="Enter Your Email"
                          aria-invalid={errors.email ? 'true' : 'false'}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        <label
                          htmlFor="email"
                          className={`absolute left-4 top-1.5 text-zinc-500 text-[11px] transition-all
                          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400
                          peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-zinc-900 dark:peer-focus:text-zinc-200
                          ${errors.email ? 'text-rose-500' : ''}`}
                        >
                          Email Address
                        </label>
                        {errors.email && (
                          <p id="email-error" className="text-rose-500 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          id="worktype"
                          name="worktype"
                          value={formData.worktype}
                          onChange={handleInputChange}
                          className="peer border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 pt-5 pb-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 placeholder-transparent bg-zinc-50/70 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 text-sm"
                          placeholder="Enter Work Type"
                        />
                        <label
                          htmlFor="worktype"
                          className="absolute left-4 top-1.5 text-zinc-500 text-[11px] transition-all
                          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400
                          peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-zinc-900 dark:peer-focus:text-zinc-200"
                        >
                          Role / Project Type
                        </label>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`peer border ${errors.message ? 'border-rose-400 dark:border-rose-500' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl px-4 pt-6 pb-2 w-full focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 placeholder-transparent bg-zinc-50/70 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 text-sm resize-none`}
                        placeholder="Write a message here"
                        aria-invalid={errors.message ? 'true' : 'false'}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      ></textarea>
                      <label
                        htmlFor="message"
                        className={`absolute left-4 top-1.5 text-zinc-500 text-[11px] transition-all
                        peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400
                        peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-zinc-900 dark:peer-focus:text-zinc-200
                        ${errors.message ? 'text-rose-500' : ''}`}
                      >
                        Write a message here
                      </label>
                      {errors.message && (
                        <p id="message-error" className="text-rose-500 text-xs mt-1">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 font-medium py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 text-sm
                      ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col justify-center items-center text-center py-12">
                    <CheckCircle className="w-14 h-14 text-emerald-500 mb-4" />
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2">Thank You!</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
                      Your message has been sent successfully. I&apos;ll get back to you as soon as possible.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;
