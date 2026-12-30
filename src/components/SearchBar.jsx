import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { client } from '../sanityClient';
import { applications as staticApplications } from '../data/applications';

const STATIC_PAGES = [
  { title: 'Home', subtitle: 'Overview, hero highlights, stats & FAQ', path: '/', badge: 'Page', keywords: 'home main landing' },
  { title: 'Product Catalog', subtitle: 'Browse all industrial dehydration machines', path: '/products', badge: 'Page', keywords: 'products catalog machines dryers' },
  { title: 'Technology & 3D Architecture', subtitle: 'Interactive 3D dryer engineering & datasheets', path: '/technology', badge: 'Page', keywords: 'technology 3d architecture engineering specs datasheet' },
  { title: 'Applications & Processing Guide', subtitle: 'Crops, moisture levels, shelf life & PDF guide', path: '/technology#applications', badge: 'Page', keywords: 'applications crops produce fruits spices herbs vegetables drying pdf' },
  { title: 'Awards & Achievements', subtitle: 'Certifications, patents & industry recognitions', path: '/awards-and-achievements', badge: 'Page', keywords: 'awards achievements recognition certificate patent' },
  { title: 'Gallery', subtitle: 'Machine photos, chambers, control panel & produce', path: '/gallery', badge: 'Page', keywords: 'gallery photos images pictures' },
  { title: 'About Us', subtitle: 'Company profile, vision, mission & IHRD initiative', path: '/about', badge: 'Page', keywords: 'about us company vision mission ihrd' },
  { title: 'Leadership & Mentorship', subtitle: 'Team CEO, faculty in-charge & engineering team', path: '/about#leadership', badge: 'Page', keywords: 'leadership mentorship team ceo faculty' },
  { title: 'Contact Us', subtitle: 'Address, phone, email, map & message form', path: '/contact', badge: 'Page', keywords: 'contact phone email address location map' },
  { title: 'Get a Quote', subtitle: 'Request custom pricing and capacity proposal', path: '/quote', badge: 'Page', keywords: 'quote price estimate enquiry inquiry' },
  { title: 'Privacy Policy', subtitle: 'Data handling and privacy terms', path: '/privacy-policy', badge: 'Legal', keywords: 'privacy policy' },
  { title: 'Terms of Service', subtitle: 'Website and sales terms', path: '/terms', badge: 'Legal', keywords: 'terms service conditions' },
];

export default function SearchBar({ className = '', onSelect }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [cmsItems, setCmsItems] = useState(null);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  // Fetch searchable CMS items once when user interacts with the search bar
  const loadSearchIndex = async () => {
    if (cmsItems !== null) return;
    try {
      const sanityQuery = `{
        "products": *[_type == "product" && (!defined(status) || status == 'current')] | order(order asc, _createdAt asc) {
          _id, name, tagline, capacity, desc, "slug": slug.current
        },
        "applications": *[_type == "application"] | order(_createdAt asc) {
          _id, title, category, description
        },
        "awards": *[_type == "award"] | order(year desc) {
          _id, title, category, organization, year
        },
        "gallery": *[_type == "gallery"] | order(_createdAt desc) {
          _id, title, category
        },
        "team": *[_type == "teamMember"] | order(order asc) {
          _id, name, role, description
        }
      }`;
      const data = await client.fetch(sanityQuery);
      const items = [];

      if (Array.isArray(data?.products)) {
        data.products.forEach((p) => {
          if (!p?.name) return;
          items.push({
            id: `prod-${p._id}`,
            title: p.name,
            subtitle: p.tagline || p.capacity || 'Product',
            path: p.slug ? `/products/${p.slug}` : '/products',
            badge: 'Product',
            keywords: `${p.name} ${p.tagline || ''} ${p.capacity || ''} ${p.desc || ''}`,
          });
        });
      }

      const appsSource =
        Array.isArray(data?.applications) && data.applications.length > 0
          ? data.applications
          : staticApplications;
      appsSource.forEach((a, i) => {
        if (!a?.title) return;
        items.push({
          id: `app-${a._id || i}`,
          title: a.title,
          subtitle: a.category ? `Crop • ${a.category}` : 'Application & Processing',
          path: '/technology#applications',
          badge: 'Applications',
          keywords: `${a.title} ${a.category || ''} ${a.description || ''}`,
        });
      });

      if (Array.isArray(data?.awards)) {
        data.awards.forEach((aw) => {
          if (!aw?.title) return;
          items.push({
            id: `award-${aw._id}`,
            title: aw.title,
            subtitle: [aw.organization, aw.year].filter(Boolean).join(' • ') || 'Award',
            path: '/awards-and-achievements',
            badge: 'Awards',
            keywords: `${aw.title} ${aw.category || ''} ${aw.organization || ''} ${aw.year || ''}`,
          });
        });
      }

      if (Array.isArray(data?.gallery)) {
        data.gallery.forEach((g) => {
          if (!g?.title) return;
          items.push({
            id: `gal-${g._id}`,
            title: g.title,
            subtitle: g.category || 'Gallery Photo',
            path: '/gallery',
            badge: 'Gallery',
            keywords: `${g.title} ${g.category || ''}`,
          });
        });
      }

      if (Array.isArray(data?.team)) {
        data.team.forEach((m) => {
          if (!m?.name) return;
          items.push({
            id: `team-${m._id}`,
            title: m.name,
            subtitle: m.role || 'Leadership & Mentorship',
            path: '/about#leadership',
            badge: 'About Us',
            keywords: `${m.name} ${m.role || ''} ${m.description || ''}`,
          });
        });
      }

      setCmsItems(items);
    } catch {
      setCmsItems(
        staticApplications.map((a, i) => ({
          id: `app-static-${i}`,
          title: a.title,
          subtitle: a.category ? `Crop • ${a.category}` : 'Application & Processing',
          path: '/technology#applications',
          badge: 'Applications',
          keywords: `${a.title} ${a.category || ''} ${a.description || ''}`,
        }))
      );
    }
  };

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const pool = [...STATIC_PAGES, ...(cmsItems || [])];
    return pool
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle || ''} ${item.keywords || ''}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, cmsItems]);

  const goToResult = (path) => {
    setQuery('');
    setIsFocused(false);
    setActiveIndex(-1);
    navigate(path);
    onSelect?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (activeIndex >= 0 && results[activeIndex]) {
      goToResult(results[activeIndex].path);
      return;
    }
    if (results.length > 0 && results[0].badge !== 'Product') {
      goToResult(results[0].path);
      return;
    }
    setQuery('');
    setIsFocused(false);
    setActiveIndex(-1);
    navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    onSelect?.();
  };

  const handleKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setIsFocused(false);
    }
  };

  const showDropdown = isFocused && query.trim().length > 0;

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary/40 dark:text-paper/40" />
        <input
          type="search"
          value={query}
          onFocus={() => {
            setIsFocused(true);
            loadSearchIndex();
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(-1);
            if (!isFocused) setIsFocused(true);
            loadSearchIndex();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search machines, crops, pages..."
          aria-label="Search"
          className="w-full rounded-full border border-primary/10 dark:border-white/10 bg-white dark:bg-white/5 py-2.5 pl-11 pr-9 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
            }}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary dark:text-paper/40 dark:hover:text-paper cursor-pointer"
          >
            <FaTimes className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-white dark:bg-[#1C1C1C] border border-primary/10 dark:border-white/10 shadow-2xl overflow-hidden max-h-[340px] overflow-y-auto">
          {results.length > 0 ? (
            <ul className="divide-y divide-primary/5 dark:divide-white/5">
              {results.map((item, idx) => (
                <li key={item.id || `${item.path}-${item.title}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => goToResult(item.path)}
                    className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-accent/15'
                        : 'hover:bg-primary/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-primary dark:text-paper truncate">
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="text-xs text-primary/60 dark:text-paper/60 truncate">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/20">
                      {item.badge}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-4 text-xs text-primary/60 dark:text-paper/60 text-center">
              No matching pages or items found. Press Enter to search all products.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
