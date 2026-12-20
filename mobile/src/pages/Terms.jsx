import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import { client } from '../sanityClient';

const defaultParagraphs = [
  'By accessing this website, you agree to use it only for lawful purposes related to evaluating and purchasing INNOVA TECH industrial food drying equipment.',
  'Product specifications, images and pricing information are provided for reference and may be updated without prior notice. Final specifications are confirmed at the time of quotation.',
  'All content on this site, including text, images and branding, is the property of INNOVA TECH and may not be reproduced without written permission.',
  'INNOVA TECH is not liable for any indirect or consequential loss arising from the use of information on this website. For binding terms of sale, please refer to your signed purchase agreement.',
];

export default function Terms() {
  const [paragraphs, setParagraphs] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        const query = `*[_type == "legalPages"] | order(_updatedAt desc)[0] { termsParagraphs }`;
        const data = await client.fetch(query);
        if (Array.isArray(data?.termsParagraphs) && data.termsParagraphs.length > 0) {
          setParagraphs(data.termsParagraphs);
        } else {
          setParagraphs(defaultParagraphs);
        }
      } catch (error) {
        console.error('Error fetching terms of service from Sanity:', error);
        setParagraphs(defaultParagraphs);
      } finally {
        setLoading(false);
      }
    };
    fetchTerms();
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-5 py-10 md:px-8">
      <SectionHeading eyebrow="Legal" title="Terms of Service" center={false} />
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
