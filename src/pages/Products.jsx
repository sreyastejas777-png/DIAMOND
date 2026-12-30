import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Thermometer, Battery, MapPin, FileDown } from 'lucide-react';
import { client, urlFor } from '../sanityClient';
import { downloadProductPdf } from '../utils/generateProductPdf';
import { usePageWidgets, PageWidgetLayer } from '../components/PageWidgetsOverlay';
import { ProductsSkeleton } from '../components/Skeletons';

export default function Products() {
  const pageWidgets = usePageWidgets('products');
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get('search') || '').trim();
  const [products, setProducts] = useState([]);
  const [whatsappDigits, setWhatsappDigits] = useState('919999999999');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = `*[_type == "product" && (!defined(status) || status == 'current')] | order(order asc, _createdAt asc) {
          _id,
          name,
          slug,
          tagline,
          desc,
          capacity,
          sizing,
          energy,
          specs,
          detailedSpecs,
          features,
          useCases,
          warranty,
          price,
          img
        }`;
        const contactQuery = `*[_type == "contactInfo"] | order(_updatedAt desc)[0] { phone }`;
        const [data, contact] = await Promise.all([
          client.fetch(query),
          client.fetch(contactQuery),
        ]);
        setProducts(data);
        const digits = (contact?.phone || '').replace(/\D/g, '');
        if (digits) setWhatsappDigits(digits);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <ProductsSkeleton />;
  }

  const filteredProducts = searchQuery
    ? products.filter((p) => {
        const hay = `${p.name || ''} ${p.tagline || ''} ${p.desc || ''} ${p.capacity || ''} ${p.energy || ''} ${p.sizing || ''} ${(p.specs || []).join(' ')}`.toLowerCase();
        return hay.includes(searchQuery.toLowerCase());
      })
    : products;

  return (
    <div className="relative w-full py-16 px-6 md:px-12 bg-bg transition-colors duration-300">
      <PageWidgetLayer widgets={pageWidgets} />
      <div className="max-w-[1440px] min-[1600px]:max-w-[98vw] mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="relative text-center max-w-[800px] mx-auto flex flex-col gap-4">
          <h1 className="text-4xl md:text-6xl font-black font-outfit leading-tight tracking-tight pb-1">
            <span className="block text-primary-text">INNOVA TECH</span>
            <span className="block bg-gradient-to-r from-[#C48E28] via-accent to-secondary bg-clip-text text-transparent">
              Product Catalog
            </span>
          </h1>
          <p className="text-[18px] md:text-[20px] text-secondary-text leading-relaxed font-medium">
            Explore our line of high-capacity post-harvest dehydration hardware. Engineered for maximum reliability and ease of use.
          </p>
        </div>

        {/* Catalog List */}
        {searchQuery && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface border border-border px-5 py-3.5">
            <span className="text-sm font-semibold text-primary-text">
              Showing {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'} for &ldquo;{searchQuery}&rdquo;
            </span>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-xs font-bold uppercase tracking-wider text-accent hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

        <div className="relative flex flex-col gap-12">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-surface border border-border p-10 text-center flex flex-col items-center gap-4">
              <p className="text-lg font-bold text-primary-text">No machines matched &ldquo;{searchQuery}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="px-6 py-2.5 rounded-full bg-accent text-white text-sm font-bold cursor-pointer"
              >
                View All Products
              </button>
            </div>
          ) : filteredProducts.map((product, idx) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="p-5 md:p-6 rounded-3xl bg-surface border border-border shadow-skeuo-out hover:shadow-card-hover hover:scale-[1.005] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transform-gpu"
            >
              {/* Product Image Column */}
              <div className="lg:col-span-5 flex justify-center p-4 bg-bg rounded-2xl border border-border/50">
                {product.img && (
                  <img
                    src={urlFor(product.img).url()}
                    alt={`${product.name} Cabinet`}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="max-h-[350px] w-auto object-contain hover:scale-105 transition-transform duration-500 rounded-xl"
                  />
                )}
              </div>

              {/* Product Info Column */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div>
                  <span className="text-[16px] font-black uppercase tracking-wider text-accent">
                    {product.tagline}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold font-outfit text-primary-text mt-1">
                    {product.name}
                  </h2>
                </div>

                <p className="text-[18px] text-secondary-text leading-relaxed">
                  {product.desc}
                </p>

                {/* Key specs highlight */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-border/80 py-4 text-[16px]">
                  <div className="flex flex-col">
                    <span className="text-secondary-text font-bold">Capacity</span>
                    <span className="text-primary-text font-black text-[18px]">{product.capacity}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-secondary-text font-bold">Energy Rating</span>
                    <span className="text-primary-text font-black text-[18px]">{product.energy}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-secondary-text font-bold">Ideal Room Sizing</span>
                    <span className="text-primary-text font-black text-[18px]">{product.sizing}</span>
                  </div>
                </div>

                {/* Quick specs lists */}
                <div>
                  <h4 className="text-[18px] font-bold text-primary-text mb-2">Key Hardware Specifications:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.specs && product.specs.map((spec, i) => (
                      <li key={i} className="flex gap-2 items-start text-[18px] text-secondary-text">
                        <span className="text-accent mt-1.5">&#9670;</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions & Price */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-border/40">
                  <div className="flex flex-col">
                    <span className="text-secondary-text text-[18px]">Starting Price</span>
                    <span className="text-3xl font-extrabold text-primary-text">{product.price}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => downloadProductPdf(product)}
                      className="inline-flex items-center justify-center gap-2 px-6 h-14 bg-surface hover:bg-bg active:scale-95 text-primary-text border border-border text-[17px] font-bold rounded-lg transition-all cursor-pointer focus:outline-none focus:ring-4 focus:ring-accent/30"
                    >
                      <FileDown className="w-5 h-5 text-accent" />
                      Download PDF
                    </button>
                    <Link
                      to={`/products/${product.slug?.current}`}
                      className="inline-flex items-center justify-center px-8 h-14 bg-accent hover:bg-accent/90 active:scale-95 text-white text-[18px] font-bold rounded-lg transition-all shadow-btn focus:outline-none focus:ring-4 focus:ring-accent"
                    >
                      View Details
                    </Link>
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=Hello%20Innova%20Tech%2C%20I%20would%20like%20to%20place%20an%20enquiry%20regarding%20the%20${encodeURIComponent(product.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-8 h-14 bg-whatsapp hover:bg-whatsapp/90 active:scale-95 text-white text-[18px] font-bold rounded-lg transition-all focus:outline-none focus:ring-4 focus:ring-whatsapp"
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
