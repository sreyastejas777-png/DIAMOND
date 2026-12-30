import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Lightbulb, CheckCircle2, User, Building2, Calendar, BookOpen, PenTool, Layout, FileText, PhoneCall } from 'lucide-react';
import { client, urlFor } from '../sanityClient';

const defaultTeam = [
  { name: 'Manoj KG', role: 'Faculty In-Charge', desc: 'Institutional oversight and academic mentorship', icon: BookOpen },
  { name: 'Ananthan PS', role: 'Team CEO', desc: 'Strategic leadership and operational execution', icon: User },
  { name: 'Midhun Mohan', role: 'Technical Designer', desc: 'Machinery design, prototyping, and technical specifications', icon: PenTool },
  { name: 'Swaroop S', role: 'Sales & Supply Coordinator', desc: 'Supply chain, client outreach, and vendor logistics', icon: Building2 },
  { name: 'Aparna SK', role: 'Documentation Head', desc: 'Compliance, technical reporting, and corporate documentation', icon: CheckCircle2 }
];

export default function About() {
  const location = useLocation();
  const [team, setTeam] = useState(defaultTeam);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const query = `*[_type == "teamMember"] | order(order asc, _createdAt asc) {
          _id,
          name,
          role,
          description,
          photo
        }`;
        const data = await client.fetch(query);
        if (Array.isArray(data) && data.length > 0) {
          setTeam(
            data.map((m, idx) => ({
              _id: m._id,
              name: m.name,
              role: m.role,
              desc: m.description || '',
              photo: m.photo,
              icon: defaultTeam[idx % defaultTeam.length].icon,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching leadership team from Sanity:', error);
      }
    };
    fetchTeam();
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [location]);

  const fadeUp = {
    initial: { opacity: 0, y: 32, scale: 0.97 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="w-full pt-6 md:pt-8 pb-24 px-6 md:px-12 bg-bg transition-colors duration-300 min-h-screen">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-24">
        
        {/* LANDING SCREEN CONTAINER (Hero + Vision/Mission) */}
        <div className="flex flex-col justify-start gap-12 lg:gap-16 w-full pt-4">
          
          {/* 1. HERO & COMPANY PROFILE */}
          <motion.div
            id="profile"
            className="scroll-mt-28 text-center max-w-[900px] mx-auto flex flex-col gap-4 lg:gap-6"
            {...fadeUp}
          >
            <span className="text-[16px] lg:text-[18px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 drop-shadow-sm">
              IHRD "Earn While Learn" Initiative
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-outfit text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-slate-500 to-blue-600 dark:from-slate-200 dark:via-slate-400 dark:to-blue-400 drop-shadow-md pb-2">
              INNOVA TECH
            </h1>
            <p className="text-[18px] md:text-[24px] text-transparent bg-clip-text bg-gradient-to-r from-primary-text to-secondary-text leading-relaxed font-bold">
              Industrial Machinery Manufacturing & Applied R&D
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 lg:mt-8 text-left">
              <div className="p-4 lg:p-6 bg-surface border border-border rounded-2xl shadow-soft flex items-start gap-4">
                <Calendar className="w-6 h-6 text-accent mt-1 shrink-0" />
                <div>
                  <strong className="block text-primary-text text-[16px] lg:text-[18px] mb-1">Established</strong>
                  <span className="text-secondary-text text-sm lg:text-base">March 12, 2026</span>
                </div>
              </div>
              <div className="p-4 lg:p-6 bg-surface border border-border rounded-2xl shadow-soft flex items-start gap-4">
                <Building2 className="w-6 h-6 text-accent mt-1 shrink-0" />
                <div>
                  <strong className="block text-primary-text text-[16px] lg:text-[18px] mb-1">Inaugurated By</strong>
                  <span className="text-secondary-text text-sm lg:text-base">Dr. Arunkumar (Former Director, IHRD)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. VISION & MISSION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 mt-6 lg:mt-0">
            <motion.div
              id="vision"
              className="scroll-mt-28 p-6 lg:p-8 rounded-3xl bg-brand-light border border-accent/20 shadow-skeuo-out hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-center"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
            >
              <Lightbulb className="w-10 h-10 lg:w-12 lg:h-12 text-accent mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-2xl lg:text-3xl font-extrabold font-outfit text-primary-text mb-3 lg:mb-4">Our Vision</h2>
              <p className="text-[15px] lg:text-[18px] text-secondary-text leading-relaxed">
                To emerge as a pioneer in student-led industrial engineering by developing cutting-edge machinery and advancing research-driven solutions that bridge academic innovation with global industrial standards.
              </p>
            </motion.div>

            <motion.div
              id="mission"
              className="scroll-mt-28 p-6 lg:p-8 rounded-3xl bg-brand-light border border-accent/20 shadow-skeuo-out hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-center"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
            >
              <Target className="w-10 h-10 lg:w-12 lg:h-12 text-accent mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-2xl lg:text-3xl font-extrabold font-outfit text-primary-text mb-3 lg:mb-4">Our Mission</h2>
              <p className="text-[15px] lg:text-[18px] text-secondary-text leading-relaxed">
                To design and build high-performance industrial machinery through practical innovation under the IHRD "Earn While Learn" framework, empowering engineering talent while delivering reliable, market-ready equipment and research solutions to industry partners.
              </p>
            </motion.div>
          </div>
        </div>
        {/* NEW SECTION: WEBSITE STRUCTURE (PROPOSED SITE ARCHITECTURE) */}
        <div id="structure" className="scroll-mt-28 flex flex-col gap-12 pt-8 border-t border-border/50">
          <div className="text-center max-w-[800px] mx-auto flex flex-col gap-4">
            <h2 className="text-4xl font-extrabold font-outfit text-primary-text">
              Website Structure & Requirements
            </h2>
            <p className="text-[20px] text-secondary-text">
              Proposed Site Architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex flex-col gap-3"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold text-primary-text border-l-4 border-accent pl-3">Home</h3>
              <p className="text-secondary-text">Hero section featuring the launch milestone (Inaugurated by Dr. Arunkumar under IHRD), primary core capabilities, and rapid contact access.</p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex flex-col gap-3"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-primary-text border-l-4 border-accent pl-3">About Us</h3>
              <p className="text-secondary-text">Background on the company's inception, the IHRD Earn While Learn initiative, vision, mission, and team structure.</p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex flex-col gap-3"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
            >
              <h3 className="text-xl font-bold text-primary-text border-l-4 border-accent pl-3">Machinery & R&D</h3>
              <p className="text-secondary-text">Portfolio of machinery products, custom fabrication capabilities, technical design specs, and ongoing research projects.</p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex flex-col gap-3"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-primary-text border-l-4 border-accent pl-3">Team & Mentorship</h3>
              <p className="text-secondary-text">Dedicated section showcasing the leadership team and institutional guidance.</p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex flex-col gap-3"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.5 }}
            >
              <h3 className="text-xl font-bold text-primary-text border-l-4 border-accent pl-3">Contact & Inquiries</h3>
              <p className="text-secondary-text">Inquiry form for sales, supply coordination, and technical collaborations.</p>
            </motion.div>
          </div>
        </div>

        {/* NEW SECTION: TECHNICAL & DESIGN REQUIREMENTS */}
        <div id="requirements" className="scroll-mt-28 flex flex-col gap-12 pt-8 border-t border-border/50">
          <div className="text-center max-w-[800px] mx-auto flex flex-col gap-4">
            <h2 className="text-4xl font-extrabold font-outfit text-primary-text">
              Technical & Design Capabilities
            </h2>
            <p className="text-[20px] text-secondary-text">
              The foundational pillars of our industrial engineering methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex gap-4 items-start"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
            >
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mt-1 shrink-0">
                <Layout className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-2">Industrial Aesthetics</h3>
                <p className="text-secondary-text">Clean, industrial layouts designed with dark slate, metallic silver, and energetic blue accents.</p>
              </div>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex gap-4 items-start"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
            >
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mt-1 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-2">Responsive Platforms</h3>
                <p className="text-secondary-text">Mobile-responsive ecosystems with fast-loading media galleries for CAD models and machinery showcase.</p>
              </div>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex gap-4 items-start"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
            >
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mt-1 shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-2">Technical Documentation</h3>
                <p className="text-secondary-text">Comprehensive, downloadable PDF spec sheets rigorously managed by our Documentation department.</p>
              </div>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex gap-4 items-start"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.4 }}
            >
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mt-1 shrink-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-2">Streamlined Inquiries</h3>
                <p className="text-secondary-text">Direct contact routing to the Sales & Supply team ensuring rapid turnarounds on technical inquiries.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3. TEAM HIERARCHY & LEADERSHIP */}
        <div id="leadership" className="scroll-mt-28 flex flex-col gap-12 pt-8 border-t border-border/50">
          <div className="text-center max-w-[800px] mx-auto flex flex-col gap-4">
            <h2 className="text-4xl font-extrabold font-outfit text-primary-text">
              Leadership & Mentorship
            </h2>
            <p className="text-[20px] text-secondary-text">
              The dedicated team driving innovation under the IHRD framework.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, idx) => {
              const Icon = member.icon || User;
              return (
                <motion.div
                  key={member._id || idx}
                  className="p-6 rounded-2xl bg-surface border border-border shadow-soft flex items-center gap-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={fadeUp.viewport}
                  transition={{ ...fadeUp.transition, delay: Math.min(idx % 3, 2) * 0.06 }}
                >
                  {member.photo ? (
                    <img
                      src={urlFor(member.photo).width(320).height(400).fit('crop').url()}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-28 h-36 rounded-2xl object-cover object-top border border-accent/25 shrink-0 shadow-sm"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                  )}
                  <div className="min-w-0 pl-1">
                    <h3 className="text-2xl font-bold font-outfit text-primary-text mb-1">{member.name}</h3>
                    <span className="text-[14px] font-black uppercase tracking-wider text-accent block mb-3">
                      {member.role}
                    </span>
                    <p className="text-secondary-text text-[16px] leading-relaxed">
                      {member.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
