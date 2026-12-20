import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, ShieldCheck, Sparkles, Calendar, Building2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { client, urlFor } from '../sanityClient';

export default function AwardsAndAchievements() {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const query = `*[_type == "award"] | order(year desc, _createdAt desc) {
          _id,
          title,
          category,
          organization,
          year,
          description,
          image,
          featured
        }`;
        const data = await client.fetch(query);
        if (Array.isArray(data)) {
          setAwards(data);
        }
      } catch (error) {
        console.error('Error fetching awards from Sanity:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAwards();
  }, []);

  return (
    <div className="min-h-[75vh] py-10 px-4">
      <div className="mx-auto max-w-md">
        <SectionHeading
          eyebrow="Recognition & Excellence"
          title="Awards & Achievements"
          subtitle="Celebrating our technological breakthroughs, engineering distinctions, and global industry honors."
          className="mb-8 text-center"
        />

        {loading ? (
          <div className="w-full py-16 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-accent"></div>
          </div>
        ) : awards.length > 0 ? (
          <div className="flex flex-col gap-5">
            {awards.map((award, idx) => (
              <motion.div
                key={award._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl bg-surface border border-border shadow-soft overflow-hidden flex flex-col"
              >
                {award.image && (
                  <div className="w-full h-44 bg-bg border-b border-border/50 overflow-hidden flex items-center justify-center p-3">
                    <img
                      src={urlFor(award.image).width(600).url()}
                      alt={award.title}
                      className="max-h-full w-auto object-contain rounded-xl"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    {award.category && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                        <Trophy className="w-3 h-3" />
                        {award.category}
                      </span>
                    )}
                    {award.year && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary-text">
                        <Calendar className="w-3 h-3 text-accent" />
                        {award.year}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-primary-text">
                    {award.title}
                  </h3>

                  {award.organization && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-text/80">
                      <Building2 className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{award.organization}</span>
                    </p>
                  )}

                  {award.description && (
                    <p className="text-xs text-secondary-text leading-relaxed">
                      {award.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-dashed border-border bg-surface/50 p-8 text-center backdrop-blur-md shadow-sm"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Trophy className="h-8 w-8 stroke-[1.5]" />
            </div>

            <h3 className="font-display text-xl font-bold text-primary-text mb-2">
              Honors & Accolades
            </h3>

            <p className="text-xs text-secondary-text leading-relaxed mb-6">
              Official accreditations, international patents, and agricultural technology awards will be published here shortly.
            </p>

            <div className="flex flex-col gap-2 text-xs text-secondary-text font-medium text-left">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-bg border border-border">
                <Award className="w-4 h-4 text-accent shrink-0" />
                <span>Innovation Awards</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-bg border border-border">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>Quality Certifications</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-bg border border-border">
                <Sparkles className="w-4 h-4 text-accent shrink-0" />
                <span>Industry Milestones</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
