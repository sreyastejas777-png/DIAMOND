import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { client } from '../sanityClient';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaArrowRight, FaPlayCircle, FaChevronDown, FaCheckCircle, FaThermometerHalf, FaAward, FaShieldAlt } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import StatCard from '../components/StatCard';
import FeatureCard from '../components/FeatureCard';
import MobileFeatureCarousel from '../components/MobileFeatureCarousel';
import ApplicationCard from '../components/ApplicationCard';
import ApplicationModal from '../components/ApplicationModal';
import TestimonialCard from '../components/TestimonialCard';
import MobileTestimonialSlider from '../components/MobileTestimonialSlider';
import Newsletter from '../components/Newsletter';
import MachineOverview from '../components/MachineOverview';
import ParticlesBackground from '../components/ParticlesBackground';
import GradientBlobs from '../components/GradientBlobs';
import TrustMarquee from '../components/TrustMarquee';
import FloatingBadge from '../components/FloatingBadge';
import FAQAccordion from '../components/FAQAccordion';
import slideMachine from '../assets/images/slide-machine.svg';
import slideTrays from '../assets/images/slide-trays.svg';
import slideControl from '../assets/images/slide-control.svg';
import mfImg from '../assets/mf.png';
import { stats } from '../data/stats';
import { whyChooseUs } from '../data/whyChooseUs';
import { applications } from '../data/applications';
import { testimonials } from '../data/testimonials';
import { faqs } from '../data/faqs';

const homeCategories = ['All Featured', 'Fruits', 'Spices and Herbs', 'Plantations', 'Grains and Pulses', 'Nuts and Tubers'];

const HERO_TRANSITION_STYLES = ['crossfade', 'kenBurns', 'slide', 'curtain', 'blurFade'];

function getHeroVariants(style) {
  switch (style) {
    case 'kenBurns':
      return {
        initial: { opacity: 0, scale: 1.06 },
        animate: { opacity: 1, scale: 1, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } },
        exit: { opacity: 0, scale: 0.99, transition: { duration: 0.9, ease: 'easeOut' } },
      };
    case 'slide':
      return {
        initial: { opacity: 0, x: '6%' },
        animate: { opacity: 1, x: '0%', transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
        exit: { opacity: 0, x: '-4%', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
      };
    case 'curtain':
      return {
        initial: { opacity: 0.4, clipPath: 'inset(0 0 0 100%)' },
        animate: { opacity: 1, clipPath: 'inset(0 0 0 0%)', transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] } },
        exit: { opacity: 0, clipPath: 'inset(0 100% 0 0)', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
      };
    case 'blurFade':
      return {
        initial: { opacity: 0, filter: 'blur(8px)' },
        animate: { opacity: 1, filter: 'blur(0px)', transition: { duration: 1.0, ease: 'easeOut' } },
        exit: { opacity: 0, filter: 'blur(6px)', transition: { duration: 0.8, ease: 'easeIn' } },
      };
    case 'crossfade':
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 1.0, ease: 'easeInOut' } },
        exit: { opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } },
      };
  }
}

export default function Home() {
  const [selectedApp, setSelectedApp] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All Featured');
  const [heroImages, setHeroImages] = useState([mfImg]);
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [heroIntervalMs, setHeroIntervalMs] = useState(5000);
  const [heroTransitionStyle, setHeroTransitionStyle] = useState('auto');
  const springConfig = { damping: 28, stiffness: 85, mass: 0.18, restDelta: 0.001 };

  useEffect(() => {
    let isMounted = true;
    const fetchHomeHero = async () => {
      try {
        const query = `*[_type == "homeHero"] | order(_updatedAt desc)[0] {
          transitionSeconds,
          transitionStyle,
          "images": images[]{ "url": asset->url }
        }`;
        const data = await client.fetch(query);
        if (!isMounted || !data) return;

        const urls = (data.images || []).map((img) => img?.url).filter(Boolean);
        if (urls.length > 0) {
          // Preload all Sanity images before switching to avoid flicker
          urls.forEach((url) => {
            const preload = new Image();
            preload.src = url;
          });
          setHeroImages(urls);
          setActiveHeroIdx(0);
        }
        if (typeof data.transitionSeconds === 'number' && data.transitionSeconds >= 2) {
          setHeroIntervalMs(data.transitionSeconds * 1000);
        }
        if (data.transitionStyle) {
          setHeroTransitionStyle(data.transitionStyle);
        }
      } catch (error) {
        console.error('Error fetching home hero images from Sanity:', error);
      }
    };
    fetchHomeHero();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (heroImages.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroImages.length);
    }, heroIntervalMs);
    return () => clearInterval(timer);
  }, [heroImages, heroIntervalMs]);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const smoothHeroProgress = useSpring(scrollYProgress, springConfig);
  const heroImageY = useTransform(smoothHeroProgress, [0, 1], [0, 90]);
  const heroTextY = useTransform(smoothHeroProgress, [0, 1], [0, 40]);

  const statsRef = useRef(null);
  const { scrollYProgress: statsScrollProgress } = useScroll({
    target: statsRef,
    offset: ['start end', 'center center'],
  });
  const smoothStatsProgress = useSpring(statsScrollProgress, springConfig);
  const statsScale = useTransform(smoothStatsProgress, [0, 1], [0.96, 1]);
  const statsOpacity = useTransform(smoothStatsProgress, [0, 0.4, 1], [0.4, 0.85, 1]);

  const whyChooseRef = useRef(null);
  const { scrollYProgress: whyScrollProgress } = useScroll({
    target: whyChooseRef,
    offset: ['start end', 'center center'],
  });
  const smoothWhyProgress = useSpring(whyScrollProgress, springConfig);
  const whyY = useTransform(whyScrollProgress, [0, 1], [40, 0]);
  const whyScale = useTransform(whyScrollProgress, [0, 1], [0.97, 1]);
  const whyOpacity = useTransform(whyScrollProgress, [0, 0.3, 1], [0.5, 0.9, 1]);
  const whyRotateBg = useTransform(whyScrollProgress, [0, 1], [-15, 15]);

  const testiFaqSectionRef = useRef(null);
  const { scrollYProgress: testiFaqScroll } = useScroll({
    target: testiFaqSectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothTestiFaqScroll = useSpring(testiFaqScroll, { damping: 20, stiffness: 150, mass: 0.1, restDelta: 0.001 });

  // Multi-layer Parallax transforms with spring-smoothed motion
  const parallaxBlobY1 = useTransform(smoothTestiFaqScroll, [0, 1], [-120, 160]);
  const parallaxBlobY2 = useTransform(smoothTestiFaqScroll, [0, 1], [140, -140]);
  const parallaxRotate = useTransform(smoothTestiFaqScroll, [0, 1], [-25, 25]);

  const testiHeadingY = useTransform(smoothTestiFaqScroll, [0, 0.4, 0.7], [30, 0, -40]);
  const testiHeadingOpacity = useTransform(smoothTestiFaqScroll, [0, 0.2, 0.5, 0.75], [0.3, 1, 1, 0.4]);
  const cardsOddY = useTransform(smoothTestiFaqScroll, [0.05, 0.45, 0.8], [40, 0, -70]);
  const cardsEvenY = useTransform(smoothTestiFaqScroll, [0.05, 0.45, 0.8], [80, 0, -35]);



  const displayedCrops = activeCategory === 'All Featured'
    ? applications.slice(0, 12)
    : applications.filter(a => a.category === activeCategory);

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-14"
      >
        {/* Warm white base */}
        <div className="absolute inset-0 bg-[#faf8f5] dark:bg-[#111113] -z-40" />

        {/* Full Scene Background (Wall + Floor + Machine) */}
        <div className="hidden lg:flex absolute inset-0 z-0 overflow-hidden items-end justify-end pointer-events-none">
          {(() => {
            const currentStyle =
              heroTransitionStyle === 'auto'
                ? HERO_TRANSITION_STYLES[activeHeroIdx % HERO_TRANSITION_STYLES.length]
                : heroTransitionStyle;
            const variants = getHeroVariants(currentStyle);
            return (
              <AnimatePresence initial={false} mode="sync">
                <motion.img
                  key={`${heroImages[activeHeroIdx] || mfImg}-${activeHeroIdx}`}
                  src={heroImages[activeHeroIdx] || mfImg}
                  alt=""
                  variants={variants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="absolute bottom-0 right-0 w-full min-w-[1200px] h-auto object-cover object-bottom translate-y-[5%] will-change-transform"
                />
              </AnimatePresence>
            );
          })()}
        </div>

        {/* Subtle warm ambient glow behind machine area */}
        <div className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E09F3E]/8 rounded-full blur-[120px] -z-10 pointer-events-none" />


        {/* --- MOBILE HERO (Hidden on Desktop) --- */}
        <div className="lg:hidden mx-auto grid w-full max-w-[1760px] items-center gap-6 px-4 sm:px-6 md:px-8">
          <motion.div
            style={{ y: heroTextY }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center items-center text-center"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-[1.5px] w-8 bg-accent/70" />
              <p className="text-[10px] sm:text-[11px] tracking-[0.22em] font-semibold text-primary/50 dark:text-paper/50 uppercase font-condensed">
                Industrial Food Dehydration
              </p>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-primary dark:text-paper">
              Preserve{' '}
              <span className="bg-gradient-to-r from-[#C48E28] to-[#E09F3E] bg-clip-text text-transparent">More.</span>
              <br />
              Waste Less.
            </h1>
            <p className="mt-5 sm:mt-6 max-w-md text-[15px] sm:text-base text-primary/65 dark:text-paper/65 leading-relaxed">
              Industrial food dehydration engineered for longer shelf life and greater value from every harvest.
            </p>
            <div className="mt-7 sm:mt-8 flex flex-wrap justify-center gap-3.5">
              <Button as={Link} to="/quote" variant="accent" icon={FaArrowRight}>
                Get a Quote
              </Button>
              <Button as={Link} to="/products" variant="outline">
                Explore Innova Tech
              </Button>
            </div>
          </motion.div>

          <motion.div
            style={{ y: heroImageY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative flex justify-center min-w-0"
          >
            <img
              src={mfImg}
              alt="INNOVA TECH industrial food dehydrator with trays loaded"
              className="w-full max-w-[500px] sm:max-w-[600px] h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>

        {/* --- DESKTOP HERO (Reference-matched composited layout) --- */}
        <div className="hidden lg:flex mx-auto w-full max-w-[1800px] min-[1600px]:max-w-[98vw] min-h-[78vh] items-center relative">
          
          {/* Left Column — Text content */}
          <motion.div
            style={{ y: heroTextY }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center items-start text-left w-[45%] xl:w-[42%] pl-6 xl:pl-14 2xl:pl-20 py-8 z-10"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-7">
              <div className="h-[2px] w-10 bg-accent/80" />
              <p className="text-[11px] xl:text-xs tracking-[0.22em] font-semibold text-primary/50 dark:text-paper/50 uppercase whitespace-nowrap font-condensed">
                Industrial Food Dehydration
              </p>
            </div>
            
            {/* Heading */}
            <h1 className="font-display text-[3.4rem] xl:text-[4.2rem] 2xl:text-[5rem] font-bold leading-[1.06] tracking-[-0.01em] text-primary dark:text-paper mb-6 uppercase">
              PRESERVE{' '}
              <span className="bg-gradient-to-r from-[#C48E28] to-[#E09F3E] bg-clip-text text-transparent">MORE.</span>
              <br/>
              WASTE LESS.
            </h1>
            
            {/* Description */}
            <p className="max-w-[450px] xl:max-w-[500px] text-[16px] xl:text-[18px] text-primary/75 dark:text-paper/75 leading-[1.65] mb-10 font-normal">
              Industrial food dehydration engineered for longer
              shelf life and greater value from every harvest.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button as={Link} to="/quote" variant="accent" icon={FaArrowRight}>
                Get a Quote
              </Button>
              <Button as={Link} to="/products" variant="outline">
                Explore Innova Tech
              </Button>
            </div>
          </motion.div>

          {/* Right Column has been removed since the machine is in the background image */}

        </div>

        {/* Scroll indicator (Bottom Left) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-8 lg:bottom-12 left-4 sm:left-6 md:left-8 lg:left-10 xl:left-20 2xl:left-28 z-20 hidden md:flex items-center gap-3 text-primary/50 dark:text-paper/50 cursor-pointer hover:text-accent transition-colors"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <div className="w-[22px] h-[36px] border-2 border-current rounded-full flex justify-center pt-1.5 opacity-70">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-1.5 bg-current rounded-full"
            />
          </div>
          <span className="text-[10px] xl:text-[11px] uppercase tracking-[0.2em] font-semibold font-condensed">
            Scroll down to discover
          </span>
        </motion.div>
      </section>

      {/* TRUST MARQUEE */}
      <TrustMarquee />

      {/* STATS */}
      <section
        ref={statsRef}
        className="relative z-10 w-full max-w-[1600px] min-[1600px]:max-w-[98vw] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 pt-8 sm:pt-12 pb-4 sm:pb-6 overflow-hidden"
      >
        {/* Subtle Ambient Golden Bloom */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-secondary/10 dark:bg-accent/10 blur-[130px] rounded-full pointer-events-none" />

        {/* 4 Clean Stat Cards Grid */}
        <motion.div
          style={{ scale: statsScale, opacity: statsOpacity }}
          className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
        >
          {stats.map((s, idx) => (
            <StatCard key={s.label} {...s} index={idx} />
          ))}
        </motion.div>

        {/* Visual Connector Pulse to Why Choose Section */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center justify-center pointer-events-none">
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-8 sm:h-12 w-[1.5px] bg-gradient-to-b from-secondary/50 via-accent/40 to-transparent"
          />
          <div className="h-1.5 w-1.5 rounded-full bg-accent/70 shadow-[0_0_8px_rgba(224,159,62,0.8)] animate-pulse" />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        ref={whyChooseRef}
        className="relative flex w-full flex-col justify-center items-center overflow-hidden bg-white/40 dark:bg-white/[0.01] backdrop-blur-[2px] px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 pt-6 sm:pt-8 pb-14 sm:pb-18 md:pb-20"
      >
        <GradientBlobs variant="section" />

        {/* Interactive Rotating Tech Diagram */}
        <motion.svg
          style={{ rotate: whyRotateBg }}
          className="pointer-events-none absolute right-8 sm:right-16 top-6 h-64 sm:h-80 w-64 sm:w-80 text-secondary/10 dark:text-white/5 opacity-35"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="100" cy="100" r="90" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="60" strokeWidth="0.75" />
          <circle cx="100" cy="100" r="30" strokeWidth="0.5" strokeDasharray="6 2" />
          <path d="M 10 100 L 190 100 M 100 10 L 100 190" strokeWidth="0.5" strokeDasharray="4 4" />
          <path d="M 36.4 36.4 L 163.6 163.6 M 36.4 163.6 L 163.6 36.4" strokeWidth="0.5" strokeDasharray="8 8" />
        </motion.svg>

        <motion.div
          style={{ y: whyY, scale: whyScale, opacity: whyOpacity }}
          className="relative z-10 w-full max-w-[1500px] min-[1600px]:max-w-[98vw] mx-auto"
        >
          <SectionHeading
            eyebrow="The INNOVA TECH Difference"
            title="Why Choose INNOVA TECH"
            subtitle="Precision moisture control, peak energy efficiency, and certified food safety."
            className="mb-6 sm:mb-8 max-w-2xl mx-auto text-center"
          />
          {/* Mobile Auto-Rotating Feature Carousel (8-Second Span) */}
          <MobileFeatureCarousel />

          {/* Desktop Feature Grid */}
          <div className="hidden lg:grid gap-5 grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <FeatureCard key={item.title} {...item} index={i} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* APPLICATIONS */}
      <section className="relative mx-auto flex min-h-[100svh] min-[1600px]:min-h-0 w-full max-w-[1600px] min-[1600px]:max-w-[98vw] flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 py-8 sm:py-10">
        <SectionHeading
          eyebrow="Built to Dry Anything"
          title="Featured Crops and Applications"
          subtitle="From crops and spices to tropical fruits and medicinal herbs, INNOVA TECH adapts to your produce."
          className="mb-5 sm:mb-6 max-w-3xl mx-auto text-center"
        />

        {/* Category Pills Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-6 sm:mb-8">
          {homeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${activeCategory === cat
                ? 'bg-accent text-primary shadow-md shadow-accent/25 scale-105'
                : 'bg-white/70 dark:bg-white/5 border border-primary/10 dark:border-white/10 text-primary/70 dark:text-paper/70 hover:bg-accent/10 hover:text-accent'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3.5 sm:gap-4.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <AnimatePresence>
            {displayedCrops.map((app, i) => (
              <ApplicationCard key={app.title} application={app} index={i} onSelect={setSelectedApp} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Button
            as={Link}
            to="/technology#applications"
            variant="accent"
            icon={FaArrowRight}
            className="shadow-lg shadow-accent/25 hover:shadow-accent/40 text-sm sm:text-base px-8 py-3.5"
          >
            Explore All Applications
          </Button>
        </div>
      </section>

      {/* MACHINE OVERVIEW */}
      <div className="bg-white/40 dark:bg-white/[0.01] backdrop-blur-[2px]">
        <MachineOverview />
      </div>
      {/* TESTIMONIALS & FAQ PARALLAX CONTAINER */}
      <div ref={testiFaqSectionRef} className="relative overflow-hidden transform-gpu">
        {/* Ambient Parallax Background Layer */}
        <motion.div
          style={{ y: parallaxBlobY1, rotate: parallaxRotate }}
          className="pointer-events-none absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-accent/10 dark:bg-accent/15 blur-3xl transform-gpu"
        />
        <motion.div
          style={{ y: parallaxBlobY2 }}
          className="pointer-events-none absolute -right-20 top-1/2 h-[28rem] w-[28rem] rounded-full bg-secondary/15 dark:bg-secondary/20 blur-3xl transform-gpu"
        />

        {/* TESTIMONIALS */}
        <section 
          className="relative z-10 flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 pt-14 sm:pt-20 pb-10 sm:pb-14 transform-gpu"
        >
          <div className="w-full max-w-[1600px] min-[1600px]:max-w-[98vw] mx-auto">
            <motion.div style={{ y: testiHeadingY, opacity: testiHeadingOpacity }} className="transform-gpu">
              <SectionHeading
                eyebrow="Why Farmers Trust Us"
                title="What Our Customers Say"
                subtitle="Real results from farmers, processors and exporters using INNOVA TECH."
                className="mb-8 sm:mb-10 max-w-2xl mx-auto text-center"
              />
            </motion.div>

            {/* Mobile Auto-Scrolling Testimonials */}
            <MobileTestimonialSlider />

            {/* Desktop Testimonials Grid */}
            <div className="hidden lg:grid gap-5.5 xl:gap-6 grid-cols-5">
              {testimonials.map((t, idx) => (
                <motion.div
                  key={t.name}
                  style={{ y: idx % 2 === 0 ? cardsOddY : cardsEvenY }}
                  className="h-full transform-gpu"
                >
                  <TestimonialCard {...t} index={idx} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION (FAST ARRIVAL) */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative z-20 flex w-full flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 xl:min-h-[80svh] pt-8 sm:pt-14 pb-16 sm:pb-20 bg-white/60 dark:bg-white/[0.02] backdrop-blur-md border-t border-primary/5 dark:border-white/10 shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.06)] dark:shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.5)] transform-gpu"
        >
          <div className="w-full xl:max-w-[98vw] mx-auto flex flex-col justify-center items-center h-full">
            <SectionHeading
              eyebrow="Questions and Answers"
              title="Frequently Asked Questions"
              className="mb-6 sm:mb-8 max-w-3xl mx-auto text-center"
            />
            <div className="w-full transform-gpu flex-1 flex flex-col justify-center">
              <FAQAccordion items={faqs} />
            </div>
          </div>
        </motion.section>
      </div>

      {/* NEWSLETTER */}
      <section className="relative flex w-full flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-10 2xl:px-12 py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="relative z-10 w-full max-w-[1600px] min-[1600px]:max-w-[98vw] mx-auto">
          <Newsletter />
        </div>
      </section>

      <ApplicationModal
        application={selectedApp}
        onClose={() => setSelectedApp(null)}
        onSelectRelated={setSelectedApp}
      />
    </>
  );
}
