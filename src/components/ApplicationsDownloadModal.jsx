import { useState, useMemo } from 'react';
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

  return (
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
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#1a1a1a] border border-border shadow-2xl overflow-hidden flex flex-col max-h-[88svh]"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-secondary px-6 py-5 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                  Produce Processing &amp; Applications Guide
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                  Download Crop Drying PDF
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close download modal"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Option 1: Download All */}
            <div className="p-5 border-b border-border/60 bg-bg/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-primary-text text-base">
                  Download Complete Guide ({applications.length} Crops)
                </h4>
                <p className="text-xs text-secondary-text">
                  Includes all live produce &amp; drying parameters from our catalog.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-soft hover:scale-105 transition-transform shrink-0 cursor-pointer"
              >
                <FaFileDownload /> Download All ({applications.length})
              </button>
            </div>

            {/* Option 2: Select Specific Crops */}
            <div className="p-5 flex-1 overflow-y-auto flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-primary-text text-sm">
                  Or Select Specific Crops ({selectedTitles.length} selected)
                </h4>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={selectAllVisible}
                    className="px-3 py-1 rounded-full bg-accent/15 text-accent font-semibold hover:bg-accent/25 cursor-pointer"
                  >
                    Select Visible
                  </button>
                  {selectedTitles.length > 0 && (
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="px-3 py-1 rounded-full border border-border text-secondary-text hover:text-primary-text cursor-pointer"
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
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeCat === cat
                        ? 'bg-accent text-primary'
                        : 'bg-surface border border-border text-secondary-text hover:text-accent'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Crop Checkboxes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {visibleApps.map((app) => {
                  const isChecked = selectedTitles.includes(app.title);
                  return (
                    <button
                      key={app._id || app.title}
                      type="button"
                      onClick={() => toggleCrop(app.title)}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'border-accent bg-accent/10 text-primary-text'
                          : 'border-border bg-surface text-secondary-text hover:border-accent/50'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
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
            <div className="px-5 py-4 border-t border-border/60 bg-bg/50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-border text-xs font-semibold text-secondary-text hover:text-primary-text cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={selectedTitles.length === 0}
                onClick={handleDownloadSelected}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-white dark:bg-accent dark:text-primary px-5 py-2.5 text-xs font-bold shadow-soft disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <FaFileDownload /> Download Selected ({selectedTitles.length})
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
