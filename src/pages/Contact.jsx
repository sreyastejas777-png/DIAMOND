import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { client } from '../sanityClient';

const initialForm = { name: '', email: '', phone: '', business: '', message: '' };
const defaultContactInfo = {
  address: 'Industrial Estate, Kochi, Kerala, India',
  phone: '+91 99999 99999',
  email: 'info@calormega.com',
  workingHours: 'Mon - Sat: 9:00 AM - 6:00 PM',
  mapEmbedUrl: 'https://www.google.com/maps?q=Kochi,Kerala,India&output=embed',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [contactInfo, setContactInfo] = useState(defaultContactInfo);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const query = `*[_type == "contactInfo"] | order(_updatedAt desc)[0] {
          address,
          phone,
          email,
          workingHours,
          mapEmbedUrl
        }`;
        const data = await client.fetch(query);
        if (data) {
          setContactInfo({
            address: data.address || defaultContactInfo.address,
            phone: data.phone || defaultContactInfo.phone,
            email: data.email || defaultContactInfo.email,
            workingHours: data.workingHours || defaultContactInfo.workingHours,
            mapEmbedUrl: data.mapEmbedUrl || defaultContactInfo.mapEmbedUrl,
          });
        }
      } catch (err) {
        console.error('Error fetching contact info from Sanity:', err);
      }
    };
    fetchContactInfo();
  }, []);

  const mapSrc = contactInfo.mapEmbedUrl.startsWith('http')
    ? contactInfo.mapEmbedUrl
    : `https://www.google.com/maps?q=${encodeURIComponent(contactInfo.mapEmbedUrl)}&output=embed`;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const timestamp = new Date().toLocaleString();
      const scriptURL = import.meta.env.VITE_CONTACT_SHEET_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbxYauh0oUUort8A1aYRgsnXrhUaQNK8hbBzlyk8WacWsqtqkqlzS6UvYr7ErKZ4FY_m/exec';

      if (scriptURL === 'YOUR_CONTACT_GOOGLE_SCRIPT_URL_HERE') {
        console.warn('Contact Google Sheets Webhook URL is not set. Simulating success.');
        setTimeout(() => {
          setSubmitted(true);
          setIsLoading(false);
        }, 1000);
        return;
      }

      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('phone', form.phone);
      formData.append('business', form.business);
      formData.append('message', form.message);
      formData.append('timestamp', timestamp);

      const response = await fetch(scriptURL, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSubmitted(true);
        setForm(initialForm);
      } else {
        throw new Error('Network response was not ok');
      }
    } catch (err) {
      console.error('Error submitting contact form:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setSubmitted(false);
    setError(null);
  };

  return (
    <section className="mx-auto w-full max-w-[1400px] min-[1600px]:max-w-[90vw] px-5 py-10 md:px-8">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Have a question about a machine or your specific produce? Our team is ready to help."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="space-y-5 rounded-3xl bg-white dark:bg-white/5 p-8 shadow-soft">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary dark:text-accent">
                <FaMapMarkerAlt />
              </span>
              <div>
                <p className="font-semibold text-primary dark:text-paper">Address</p>
                <p className="text-sm text-primary/65 dark:text-paper/65">{contactInfo.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary dark:text-accent">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="font-semibold text-primary dark:text-paper">Phone</p>
                <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="text-sm text-primary/65 dark:text-paper/65 hover:text-accent">
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary dark:text-accent">
                <FaEnvelope />
              </span>
              <div>
                <p className="font-semibold text-primary dark:text-paper">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="text-sm text-primary/65 dark:text-paper/65 hover:text-accent">
                  {contactInfo.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary dark:text-accent">
                <FaClock />
              </span>
              <div>
                <p className="font-semibold text-primary dark:text-paper">Working Hours</p>
                <p className="text-sm text-primary/65 dark:text-paper/65">{contactInfo.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl shadow-soft">
            <iframe
              title="INNOVA TECH location"
              src={mapSrc}
              width="100%"
              height="280"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="rounded-3xl bg-white dark:bg-white/5 p-8 shadow-soft">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FaCheckCircle className="mb-4 text-5xl text-success" />
                <p className="text-lg font-bold text-primary dark:text-paper">Message Sent!</p>
                <p className="mt-2 text-sm text-primary/65 dark:text-paper/65">
                  Thank you for reaching out. Our team will contact you shortly.
                </p>
                <Button variant="outline" className="mt-6" onClick={handleReset}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="rounded-xl border border-primary/10 dark:border-white/10 bg-primary/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="rounded-xl border border-primary/10 dark:border-white/10 bg-primary/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="rounded-xl border border-primary/10 dark:border-white/10 bg-primary/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    name="business"
                    value={form.business}
                    onChange={handleChange}
                    placeholder="Business Name"
                    className="rounded-xl border border-primary/10 dark:border-white/10 bg-primary/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-primary/10 dark:border-white/10 bg-primary/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                />
                {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                <div className="flex flex-wrap gap-4">
                  <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Submit'}
                  </Button>
                  <Button type="button" variant="outline" disabled={isLoading} onClick={() => setForm(initialForm)}>
                    Reset
                  </Button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}