import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { client } from '../sanityClient';

const defaultContactInfo = {
  address: 'Industrial Estate, Kochi, Kerala, India',
  phone: '+91 99999 99999',
  email: 'info@innovatech.com',
};

const defaultSocials = {
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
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
              twitter: data.socialLinks.twitter || defaultSocials.twitter,
              linkedin: data.socialLinks.linkedin || defaultSocials.linkedin,
              instagram: data.socialLinks.instagram || defaultSocials.instagram,
              youtube: data.socialLinks.youtube || defaultSocials.youtube,
            });
          }
        }
      } catch (error) {
        console.error('Error fetching mobile footer contact info from Sanity:', error);
      }
    };
    fetchContactInfo();
  }, []);

  return (
    <footer className="w-full bg-primary text-paper pt-8 pb-8 px-6 mt-12 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] relative z-10">
      <div className="flex flex-col items-center text-center space-y-4">
        
        {/* Brand */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-cinzel font-extrabold tracking-widest text-accent">INNOVA TECH</h2>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-paper/80">
          <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
          <Link to="/products" className="hover:text-accent transition-colors">Machines</Link>
          <Link to="/gallery" className="hover:text-accent transition-colors">Gallery</Link>
          <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-paper/65">
          <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
          <span className="text-paper/30">•</span>
          <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
        </div>

        {/* Contact Info (Synced from Sanity) */}
        <div className="flex flex-col items-center gap-1.5 text-xs text-paper/70 pt-2">
          <p className="flex items-center gap-1.5">
            <FaMapMarkerAlt className="text-accent shrink-0" /> {contactInfo.address}
          </p>
          <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
            <FaPhoneAlt className="text-accent shrink-0" /> {contactInfo.phone}
          </a>
          <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
            <FaEnvelope className="text-accent shrink-0" /> {contactInfo.email}
          </a>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-4 pt-4">
          <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 bg-white/5 rounded-full text-paper hover:text-accent hover:bg-white/10 transition-colors">
            <FaFacebook size={18} />
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 bg-white/5 rounded-full text-paper hover:text-accent hover:bg-white/10 transition-colors">
            <FaInstagram size={18} />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 bg-white/5 rounded-full text-paper hover:text-accent hover:bg-white/10 transition-colors">
            <FaLinkedin size={18} />
          </a>
          <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="p-2 bg-white/5 rounded-full text-paper hover:text-accent hover:bg-white/10 transition-colors">
            <FaYoutube size={18} />
          </a>
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="p-2 bg-white/5 rounded-full text-paper hover:text-accent hover:bg-white/10 transition-colors">
            <FaTwitter size={18} />
          </a>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/10 pt-6 mt-2">
          <p className="text-xs text-paper/50">
            &copy; {currentYear} INNOVA TECH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
