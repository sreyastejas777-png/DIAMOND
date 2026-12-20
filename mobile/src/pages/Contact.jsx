import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { client } from '../sanityClient';

const initialForm = { name: '', email: '', phone: '', business: '', message: '' };
const defaultContactInfo = {
  address: 'Industrial Estate, Kochi, Kerala',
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
    <section className="w-full px-4 py-8 bg-bg min-h-screen">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Have a question? Our team is ready to help."
        className="text-center mb-6"
      />

      <div className="flex flex-col gap-6 max-w-sm mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="space-y-4 rounded-3xl bg-surface border border-border p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <FaMapMarkerAlt />
              </span>
              <div>
                <p className="font-semibold text-primary-text text-sm">Address</p>
                <p className="text-xs text-secondary-text">{contactInfo.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="font-semibold text-primary-text text-sm">Phone</p>
                <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="text-xs text-secondary-text hover:text-accent">
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <FaEnvelope />
              </span>
              <div>
                <p className="font-semibold text-primary-text text-sm">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="text-xs text-secondary-text hover:text-accent">
                  {contactInfo.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <FaClock />
              </span>
              <div>
                <p className="font-semibold text-primary-text text-sm">Working Hours</p>
                <p className="text-xs text-secondary-text">{contactInfo.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl shadow-sm border border-border">
            <iframe
              title="INNOVA TECH location"
              src={mapSrc}
              width="100%"
              height="200"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="rounded-3xl bg-surface border border-border p-5 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <FaCheckCircle className="mb-4 text-4xl text-success" />
                <p className="text-lg font-bold text-primary-text">Message Sent!</p>
                <p className="mt-2 text-xs text-secondary-text">
                  Thank you. Our team will contact you shortly.
                </p>
                <Button variant="outline" className="mt-6 w-full justify-center" onClick={handleReset}>
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-primary-text outline-none focus:ring-1 focus:ring-accent"
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-primary-text outline-none focus:ring-1 focus:ring-accent"
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-primary-text outline-none focus:ring-1 focus:ring-accent"
                />
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-primary-text outline-none focus:ring-1 focus:ring-accent"
                />
                {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
                <Button type="submit" variant="primary" disabled={isLoading} className="w-full justify-center mt-2">
                  {isLoading ? 'Sending...' : 'Submit'}
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}