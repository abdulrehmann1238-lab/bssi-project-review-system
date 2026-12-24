import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.location.trim()) {
      nextErrors.location = 'Please enter your project city or ZIP code.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please tell us a bit about your project.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  return (
    <section id="contact-section" className="py-20 sm:py-28 bg-[#F6F4EF] border-t border-[#E9E6DE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Let's Talk About Your Next Project."
              subtitle="Have a project in mind? We'd love to hear what you're planning."
            />

            <div className="mt-10 space-y-6 border-t border-[#E9E6DE] pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[4px] bg-[#E9EEE8] flex items-center justify-center text-[#26352F] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B75]">
                    Email (Demo Placeholder)
                  </p>
                  <p className="text-sm font-medium text-[#343A37] mt-1">
                    projects@bssi-demo.example
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[4px] bg-[#E9EEE8] flex items-center justify-center text-[#26352F] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B75]">
                    Phone (Demo Placeholder)
                  </p>
                  <p className="text-sm font-medium text-[#343A37] mt-1">
                    (702) 555-0194
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[4px] bg-[#E9EEE8] flex items-center justify-center text-[#26352F] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B75]">
                    Service Area (Demo)
                  </p>
                  <p className="text-sm font-medium text-[#343A37] mt-1">
                    Henderson, Las Vegas &amp; Southern Nevada
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-6 sm:p-10 shadow-[0_8px_30px_rgba(38,53,47,0.03)]">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-full bg-[#E9EEE8] text-[#26352F] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-display text-2xl text-[#343A37] mb-2">
                    Inquiry Received (Demo)
                  </h3>
                  <p className="text-sm text-[#777B75] leading-relaxed mb-6">
                    Thank you, {formData.fullName}. In the live WordPress implementation,
                    this form routes directly to BSSI’s project intake team.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        location: '',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="(702) 555-0142"
                        className="w-full px-4 py-3 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-2"
                      >
                        Project Location *
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        placeholder="Henderson, NV 89052"
                        className="w-full px-4 py-3 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us about your renovation or project goals..."
                      className="w-full px-4 py-3 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] active:scale-[0.99] transition-all disabled:opacity-70 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
