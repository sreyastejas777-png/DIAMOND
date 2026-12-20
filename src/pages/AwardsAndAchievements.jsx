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
    <div className="min-h-[75vh] py-12 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Recognition & Excellence"
          title="Awards and Achievements"
          subtitle="Celebrating our technological breakthroughs, engineering distinctions, patent recognitions, and global industry honors."
          className="mb-12 max-w-3xl mx-auto text-center"
        />

        {loading ? (
          <div className="w-full py-20 flex justify-center items-center">
            <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-b-4 border-accent"></div>
          </div>
        ) : awards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award, idx) => (
              <motion.div
                key={award._id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-surface border border-border shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {award.image && (
                  <div className="w-full h-52 bg-bg border-b border-border/50 overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={urlFor(award.image).width(800).url()}
                      alt={award.title}
                      className="max-h-full w-auto object-contain rounded-xl"
                    />
                  </div>
                )}

                <div className="p-6 md:p-7 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    {award.category && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                        <Trophy className="w-3.5 h-3.5" />
                        {award.category}
                      </span>
                    )}
                    {award.year && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondary-text">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        {award.year}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold text-primary-text">
                    {award.title}
                  </h3>

                  {award.organization && (
                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary/80 dark:text-paper/80">
                      <Building2 className="w-4 h-4 text-accent shrink-0" />
                      <span>{award.organization}</span>
                    </p>
                  )}

                  {award.description && (
                    <p className="text-sm text-secondary-text leading-relaxed mt-1">
                      {award.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative mx-auto max-w-4xl rounded-3xl border border-dashed border-primary/20 dark:border-white/20 bg-white/40 dark:bg-white/[0.02] p-12 md:p-16 text-center backdrop-blur-md shadow-sm"
          >
            {/* Subtle decorative badges */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-inner">
              <Trophy className="h-10 w-10 stroke-[1.5]" />
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary dark:text-paper mb-3">
              Honors & Accolades
            </h3>

            <p className="mx-auto max-w-lg text-sm sm:text-base text-secondary-text leading-relaxed mb-8">
              This section will feature our official accreditations, international patents, and agricultural technology awards. Content will be added here shortly.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-primary/60 dark:text-paper/60 font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border">
                <Award className="w-4 h-4 text-accent" /> Innovation Awards
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border">
                <ShieldCheck className="w-4 h-4 text-accent" /> Quality Certifications
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border">
                <Sparkles className="w-4 h-4 text-accent" /> Industry Milestones
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
