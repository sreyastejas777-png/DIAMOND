import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { client } from '../sanityClient';

const defaultContactInfo = {
  address: 'Industrial Estate, Kochi, Kerala, India',
  phone: '+91 99999 99999',
  email: 'info@innovatech.com',
};

const quickLinks = [
  { label: 'Products', path: '/products' },
  { label: 'Awards & Achievements', path: '/awards' },
  { label: 'Technology', path: '/technology' },
  { label: 'Applications', path: '/technology#applications' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

const defaultSocials = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  linkedin: 'https://linkedin.com',
  youtube: 'https://youtube.com',
};

export default function Footer() {
  const [contactInfo, setContactInfo] = useState(defaultContactInfo);
  const [socialLinks, setSocialLinks] = useState(defaultSocials);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const query = `*[_type == "contactInfo"] | order(_updatedAt desc)[0] {
          address,
          phone,
          email,
          socialLinks
        }`;
        const data = await client.fetch(query);
        if (data) {
          setContactInfo({
            address: data.address || defaultContactInfo.address,
            phone: data.phone || defaultContactInfo.phone,
            email: data.email || defaultContactInfo.email,
          });
          if (data.socialLinks) {
            setSocialLinks({
              facebook: data.socialLinks.facebook || defaultSocials.facebook,
              instagram: data.socialLinks.instagram || defaultSocials.instagram,
              linkedin: data.socialLinks.linkedin || defaultSocials.linkedin,
              youtube: data.socialLinks.youtube || defaultSocials.youtube,
            });
          }
        }
      } catch (error) {
        console.error('Error fetching footer contact info from Sanity:', error);
      }
    };
    fetchContactInfo();
  }, []);

  const socials = [
    { icon: FaFacebookF, href: socialLinks.facebook, label: 'Facebook' },
    { icon: FaInstagram, href: socialLinks.instagram, label: 'Instagram' },
    { icon: FaLinkedinIn, href: socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaYoutube, href: socialLinks.youtube, label: 'YouTube' },
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold">
            INNOVA <span className="text-accent">TECH</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Premium industrial food drying solutions that preserve freshness, increase profit and reduce food waste.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((s, i) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-primary"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 font-semibold text-accent">Quick Links</p>
          <ul className="space-y-3 text-sm text-white/70">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-accent">Company</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/quote" className="hover:text-white transition-colors">Get Quote</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-accent">Contact</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><FaMapMarkerAlt className="mt-1 shrink-0" /> {contactInfo.address}</li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="shrink-0" />
              <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="shrink-0" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                {contactInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} INNOVA TECH. All rights reserved.
      </div>
    </footer>
  );
}
