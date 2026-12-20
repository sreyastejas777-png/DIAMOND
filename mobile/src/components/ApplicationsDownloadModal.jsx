import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaFileDownload, FaCheck } from 'react-icons/fa';
import { downloadApplicationsPdf } from '../utils/generateApplicationsPdf';

export default function ApplicationsDownloadModal({ isOpen, onClose, applications = [] }) {
  const [selectedTitles, setSelectedTitles] = useState([]);
  const [activeCat, setActiveCat] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(applications.map((a) => a.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [applications]);

  const visibleApps = useMemo(() => {
    if (activeCat === 'All') return applications;
    return applications.filter((a) => a.category === activeCat);
  }, [applications, activeCat]);

  const toggleCrop = (title) => {
    setSelectedTitles((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const selectAllVisible = () => {
    const visibleTitles = visibleApps.map((a) => a.title);
    setSelectedTitles((prev) => Array.from(new Set([...prev, ...visibleTitles])));
  };

  const clearSelection = () => setSelectedTitles([]);

  const handleDownloadAll = () => {
    downloadApplicationsPdf(applications, 'INNOVA_TECH_All_Applications_Guide.pdf');
    onClose();
  };

  const handleDownloadSelected = () => {
    const chosen = applications.filter((a) => selectedTitles.includes(a.title));
    if (chosen.length === 0) return;
    downloadApplicationsPdf(chosen, 'INNOVA_TECH_Selected_Crops_Guide.pdf');
    onClose();
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-primary/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#1a1a1a] border border-border shadow-2xl overflow-hidden flex flex-col max-h-[85svh]"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-secondary px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                  Applications Guide
                </p>
                <h3 className="font-display text-lg font-bold mt-0.5">
                  Download Crop Drying PDF
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close download modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Option 1: Download All */}
            <div className="p-4 border-b border-border/60 bg-bg/50 flex flex-col gap-3">
              <div>
                <h4 className="font-bold text-primary-text text-sm">
                  Download All Crops ({applications.length})
                </h4>
                <p className="text-[11px] text-secondary-text">
                  Includes all live produce &amp; drying parameters from our catalog.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-white shadow-soft cursor-pointer"
              >
                <FaFileDownload /> Download All ({applications.length})
              </button>
            </div>

            {/* Option 2: Select Specific Crops */}
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-primary-text text-xs">
                  Or Select Crops ({selectedTitles.length})
                </h4>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={selectAllVisible}
                    className="px-2.5 py-1 rounded-full bg-accent/15 text-accent font-semibold cursor-pointer"
                  >
                    Select Visible
                  </button>
                  {selectedTitles.length > 0 && (
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="px-2.5 py-1 rounded-full border border-border text-secondary-text cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                      activeCat === cat
                        ? 'bg-accent text-primary'
                        : 'bg-surface border border-border text-secondary-text'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Crop Checkboxes */}
              <div className="grid grid-cols-2 gap-2">
                {visibleApps.map((app) => {
                  const isChecked = selectedTitles.includes(app.title);
                  return (
                    <button
                      key={app._id || app.title}
                      type="button"
                      onClick={() => toggleCrop(app.title)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'border-accent bg-accent/10 text-primary-text'
                          : 'border-border bg-surface text-secondary-text'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[9px] ${
                          isChecked
                            ? 'bg-accent border-accent text-white'
                            : 'border-secondary-text/40'
                        }`}
                      >
                        {isChecked && <FaCheck />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-primary-text truncate">{app.title}</p>
                        <p className="text-[10px] text-secondary-text truncate">{app.category}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-border/60 bg-bg/50 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-border text-xs font-semibold text-secondary-text cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={selectedTitles.length === 0}
                onClick={handleDownloadSelected}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-white dark:bg-accent dark:text-primary px-4 py-2 text-xs font-bold shadow-soft disabled:opacity-40 cursor-pointer"
              >
                <FaFileDownload /> Download Selected ({selectedTitles.length})
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
