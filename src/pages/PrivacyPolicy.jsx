import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import { client } from '../sanityClient';

const defaultParagraphs = [
  'INNOVA TECH respects your privacy. Information submitted through our contact, quote and newsletter forms — including your name, email, phone number and business details — is used solely to respond to your inquiry and provide relevant product information.',
  'We do not sell or share your personal information with third parties for marketing purposes. Data is retained only as long as necessary to fulfill your request and comply with applicable regulations.',
  'You may request access to, correction of, or deletion of your personal data at any time by contacting us through our Contact Us page.',
  'This site may use cookies to improve browsing experience and remember preferences such as your theme setting. No sensitive personal data is stored in cookies.',
];

export default function PrivacyPolicy() {
  const [paragraphs, setParagraphs] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrivacy = async () => {
      try {
        const query = `*[_type == "legalPages"] | order(_updatedAt desc)[0] { privacyParagraphs }`;
        const data = await client.fetch(query);
        if (Array.isArray(data?.privacyParagraphs) && data.privacyParagraphs.length > 0) {
          setParagraphs(data.privacyParagraphs);
        } else {
          setParagraphs(defaultParagraphs);
        }
      } catch (error) {
        console.error('Error fetching privacy policy from Sanity:', error);
        setParagraphs(defaultParagraphs);
      } finally {
        setLoading(false);
      }
    };
    fetchPrivacy();
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-5 py-10 md:px-8">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" center={false} />
      {loading ? (
        <div className="py-12 flex justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-accent"></div>
        </div>
      ) : (
        <div className="space-y-6 text-primary/75 dark:text-paper/75 leading-relaxed">
          {(paragraphs || defaultParagraphs).map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      )}
    </section>
  );
}
