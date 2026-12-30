import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Info, Cpu, Layers, Phone, Home, ShoppingBag, Image as ImageIcon, Trophy, ChevronDown, Compass, Target, Users, Building2, Sparkles } from 'lucide-react';
import { client } from '../sanityClient';

export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [productsOpen, setProductsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [currentSystems, setCurrentSystems] = useState([]);
  const [upcomingReleases, setUpcomingReleases] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      try {
        const query = `*[_type == "product"] | order(order asc, _createdAt asc) {
          _id,
          name,
          slug,
          status,
          badge
        }`;
        const data = await client.fetch(query);
        if (!isMounted || !Array.isArray(data)) return;
        setCurrentSystems(data.filter((item) => !item.status || item.status === 'current'));
        setUpcomingReleases(data.filter((item) => item.status === 'upcoming'));
      } catch (error) {
        console.error('Error fetching mobile menu products from Sanity:', error);
      }
    };
    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleNavigate = (path) => {
    if (location.pathname + location.hash === path) {
      onClose();
      return;
    }
    onClose();
    setTimeout(() => {
      navigate(path);
    }, 350);
  };

  const aboutAreas = [
    { name: 'Company Profile', path: '/about#profile', icon: Building2 },
    { name: 'Our Vision', path: '/about#vision', icon: Compass },
    { name: 'Our Mission', path: '/about#mission', icon: Target },
    { name: 'Site Architecture', path: '/about#structure', icon: Layers },
    { name: 'Technical Specs', path: '/about#requirements', icon: Cpu },
    { name: 'Leadership', path: '/about#leadership', icon: Users },
  ];

  const menuItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Products', path: '/products', icon: ShoppingBag },
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'About Us', path: '/about', icon: Info },
    { name: 'Technology', path: '/technology', icon: Cpu },
    { name: 'Awards & Achievements', path: '/awards', icon: Trophy },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-900/40 backdrop-blur-md z-[65]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.32, 0.72, 0, 1], duration: 0.35 }}
            className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-slate-100 dark:bg-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.3)] z-[70] border-l border-white/20 dark:border-white/10 flex flex-col"
          >
            <div className="p-6 border-b border-border/30 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  INNOVA TECH
                </h2>
                <p className="text-[10px] text-secondary-text mt-1 uppercase tracking-wider">Navigation</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-4 space-y-2">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + 0.1 }}
                  >
                    {item.path === '/products' ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => handleNavigate(item.path)}
                            className={`flex items-center flex-1 text-left space-x-4 p-3.5 rounded-xl transition-all ${
                              isActive
                                ? 'bg-accent/10 text-accent font-semibold border border-accent/20'
                                : 'text-primary-text hover:bg-black/5'
                            }`}
                          >
                            <Icon size={20} className={isActive ? 'text-accent' : 'text-secondary-text'} />
                            <span className="text-sm">{item.name}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setProductsOpen(!productsOpen)}
                            aria-label="Toggle Products Submenu"
                            className="p-2.5 text-secondary-text hover:text-accent transition-colors"
                          >
                            <ChevronDown size={18} className={`transition-transform duration-300 ${productsOpen ? 'rotate-180 text-accent' : ''}`} />
                          </button>
                        </div>
                        {productsOpen && (
                          <div className="flex flex-col gap-1.5 pl-8 pr-2 pt-1 pb-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-accent pt-1">Current Systems</span>
                            {currentSystems.length > 0 ? (
                              currentSystems.map((prod, pIdx) => {
                                const Icons = [Cpu, Layers, Sparkles];
                                const ProdIcon = Icons[pIdx % Icons.length];
                                return (
                                  <button
                                    key={prod._id}
                                    onClick={() => handleNavigate(`/products/${prod.slug?.current || ''}`)}
                                    className="flex items-center gap-2.5 py-2 px-2.5 rounded-lg text-left text-xs text-secondary-text hover:text-accent hover:bg-black/5 transition-colors"
                                  >
                                    <ProdIcon size={14} className="text-accent shrink-0" />
                                    <span>{prod.name}</span>
                                  </button>
                                );
                              })
                            ) : (
                              <div className="py-1 px-2.5 text-[11px] text-secondary-text/70">No current systems available.</div>
                            )}

                            <span className="text-[10px] font-bold uppercase tracking-wider text-accent pt-2">Upcoming Releases</span>
                            {upcomingReleases.length > 0 ? (
                              upcomingReleases.map((prod) => (
                                <div key={prod._id} className="py-1.5 px-2.5 text-xs text-secondary-text/80 flex items-center justify-between gap-2">
                                  <span>{prod.name}</span>
                                  {prod.badge && (
                                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/20 shrink-0">
                                      {prod.badge}
                                    </span>
                                  )}
                                </div>
                              ))
                            ) : (
                              <div className="py-1 px-2.5 text-[11px] text-secondary-text/70">No upcoming releases.</div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : item.path === '/about' ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => handleNavigate(item.path)}
                            className={`flex items-center flex-1 text-left space-x-4 p-3.5 rounded-xl transition-all ${
                              isActive
                                ? 'bg-accent/10 text-accent font-semibold border border-accent/20'
                                : 'text-primary-text hover:bg-black/5'
                            }`}
                          >
                            <Icon size={20} className={isActive ? 'text-accent' : 'text-secondary-text'} />
                            <span className="text-sm">{item.name}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setAboutOpen(!aboutOpen)}
                            aria-label="Toggle About Us Explore Areas"
                            className="p-2.5 text-secondary-text hover:text-accent transition-colors"
                          >
                            <ChevronDown size={18} className={`transition-transform duration-300 ${aboutOpen ? 'rotate-180 text-accent' : ''}`} />
                          </button>
                        </div>
                        {aboutOpen && (
                          <div className="flex flex-col gap-1 pl-8 pr-2 pt-1 pb-2">
                            {aboutAreas.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <button
                                  key={sub.path}
                                  onClick={() => handleNavigate(sub.path)}
                                  className="flex items-center gap-2.5 py-2 px-2.5 rounded-lg text-left text-xs text-secondary-text hover:text-accent hover:bg-black/5 transition-colors"
                                >
                                  <SubIcon size={14} className="text-accent shrink-0" />
                                  <span>{sub.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleNavigate(item.path)}
                        className={`flex items-center w-full text-left space-x-4 p-3.5 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-accent/10 text-accent font-semibold border border-accent/20' 
                            : 'text-primary-text hover:bg-black/5'
                        }`}
                      >
                        <Icon size={20} className={isActive ? 'text-accent' : 'text-secondary-text'} />
                        <span className="text-sm">{item.name}</span>
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="p-4 border-t border-border/30">
               <button 
                  onClick={() => handleNavigate('/quote')}
                  className="flex items-center justify-center w-full py-3.5 rounded-xl bg-gradient-to-r from-accent to-secondary text-paper font-semibold shadow-btn"
               >
                 Get Free Quote
               </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
