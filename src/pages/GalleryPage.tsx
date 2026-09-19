import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, GalleryItem } from '../types';
import { GALLERY_ITEMS as DEFAULT_GALLERY_ITEMS } from '../data/brandData';
import {
  X,
  ZoomIn,
  Trash2,
  Upload,
  FolderOpen,
  Plus,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Camera
} from 'lucide-react';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceName?: string) => void;
}

type FilterCategory = 'all' | 'bridal' | 'braids' | 'wigs' | 'locs';

// Framer Motion Staggered Variants for Gallery
const galleryContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const galleryItemVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const STORAGE_KEY = 'compremeir_custom_gallery_v2';
const DELETED_IDS_KEY = 'compremeir_deleted_gallery_ids_v2';

// Admin-only gallery management tools (photo upload / replace / delete).
// Visible only when the URL carries an `admin=1` param, e.g. `/?admin=1#gallery`.
const IS_ADMIN_MODE =
  typeof window !== 'undefined' &&
  (window.location.search.includes('admin=1') || window.location.hash.includes('admin=1'));

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<GalleryItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const singleReplaceInputRef = useRef<HTMLInputElement | null>(null);
  const [targetReplaceItem, setTargetReplaceItem] = useState<GalleryItem | null>(null);

  // Load and merge default items + any custom uploaded items, excluding deleted IDs
  useEffect(() => {
    try {
      const deletedIdsRaw = localStorage.getItem(DELETED_IDS_KEY);
      const deletedIds: string[] = deletedIdsRaw ? JSON.parse(deletedIdsRaw) : [];

      const customItemsRaw = localStorage.getItem(STORAGE_KEY);
      const customItems: GalleryItem[] = customItemsRaw ? JSON.parse(customItemsRaw) : [];

      const combined = [...customItems, ...DEFAULT_GALLERY_ITEMS].filter(
        (item) => !deletedIds.includes(item.id)
      );

      setGalleryItems(combined);
    } catch (e) {
      setGalleryItems(DEFAULT_GALLERY_ITEMS);
    }
  }, []);

  const categories: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: 'Complete Gallery' },
    { id: 'bridal', label: 'Bridal Occasions' },
    { id: 'braids', label: 'Braids & Twists' },
    { id: 'wigs', label: 'Wigs & Transformations' },
    { id: 'locs', label: 'Locs & Natural Hair' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  // Helper to categorize based on file name or label
  const detectCategory = (name: string): { category: GalleryItem['category']; label: string } => {
    const lower = name.toLowerCase();
    if (lower.includes('bride') || lower.includes('bridal') || lower.includes('wedding')) {
      return { category: 'bridal', label: 'Bridal' };
    }
    if (lower.includes('wig') || lower.includes('frontal') || lower.includes('closure') || lower.includes('revamp')) {
      return { category: 'wigs', label: 'Wigs' };
    }
    if (lower.includes('loc') || lower.includes('dread') || lower.includes('natural')) {
      return { category: 'locs', label: 'Locs' };
    }
    return { category: 'braids', label: 'Braids' };
  };

  // Handle direct client-side file upload / dropped folder files
  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newItems: GalleryItem[] = [];
    const count = files.length;
    const fileList: File[] = Array.from(files);

    fileList.forEach((file: File, index: number) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (!dataUrl) return;

        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        const formattedTitle = cleanName
          .split(' ')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');

        const catInfo = detectCategory(file.name);

        const newItem: GalleryItem = {
          id: `custom-img-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 5)}`,
          title: formattedTitle || 'Compremier Artistry',
          category: catInfo.category,
          categoryLabel: catInfo.label,
          imageUrl: dataUrl,
          description: `Bespoke styling crafted at Compremier's Touch, Uyo (${catInfo.label}).`,
          aspectRatio: 'tall',
        };

        newItems.push(newItem);

        if (newItems.length === count) {
          setGalleryItems((prev) => {
            const updated = [...newItems, ...prev];
            try {
              // Persist custom items to local storage
              const customOnly = updated.filter((item) => item.id.startsWith('custom-img-'));
              localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
            } catch (err) {
              console.warn('Storage limit for base64 gallery items:', err);
            }
            return updated;
          });

          setStatusMessage(`Successfully imported ${count} image${count > 1 ? 's' : ''} to your gallery!`);
          setTimeout(() => setStatusMessage(null), 5000);
        }
      };
      reader.readAsDataURL(file);
    });

    // reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle single card image replacement
  const triggerSingleReplace = (item: GalleryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setTargetReplaceItem(item);
    singleReplaceInputRef.current?.click();
  };

  const handleSingleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetReplaceItem) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      const targetId = targetReplaceItem.id;

      // Update in state
      setGalleryItems((prev) =>
        prev.map((item) => (item.id === targetId ? { ...item, imageUrl: dataUrl } : item))
      );

      // Save custom item into custom storage
      try {
        const customItemsRaw = localStorage.getItem(STORAGE_KEY);
        const customItems: GalleryItem[] = customItemsRaw ? JSON.parse(customItemsRaw) : [];
        const existingIdx = customItems.findIndex((c) => c.id === targetId);
        if (existingIdx >= 0) {
          customItems[existingIdx].imageUrl = dataUrl;
        } else {
          customItems.push({
            ...targetReplaceItem,
            imageUrl: dataUrl,
          });
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customItems));

        // Ensure target is not in deleted IDs
        const deletedIdsRaw = localStorage.getItem(DELETED_IDS_KEY);
        if (deletedIdsRaw) {
          const deletedIds: string[] = JSON.parse(deletedIdsRaw);
          const filtered = deletedIds.filter((id) => id !== targetId);
          localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(filtered));
        }
      } catch (err) {
        console.warn('Error saving replaced gallery image:', err);
      }

      setStatusMessage(`Replaced image for "${targetReplaceItem.title}"!`);
      setTimeout(() => setStatusMessage(null), 3500);
      setTargetReplaceItem(null);
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Handle image deletion
  const confirmDelete = (item: GalleryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setItemToDelete(item);
  };

  const executeDelete = () => {
    if (!itemToDelete) return;
    const targetId = itemToDelete.id;

    // 1. Update state
    setGalleryItems((prev) => prev.filter((item) => item.id !== targetId));

    // 2. Persist deleted ID in storage
    try {
      const deletedIdsRaw = localStorage.getItem(DELETED_IDS_KEY);
      const deletedIds: string[] = deletedIdsRaw ? JSON.parse(deletedIdsRaw) : [];
      if (!deletedIds.includes(targetId)) {
        deletedIds.push(targetId);
        localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(deletedIds));
      }

      // Also remove from custom storage if applicable
      const customItemsRaw = localStorage.getItem(STORAGE_KEY);
      if (customItemsRaw) {
        const customItems: GalleryItem[] = JSON.parse(customItemsRaw);
        const updatedCustom = customItems.filter((item) => item.id !== targetId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCustom));
      }
    } catch (err) {
      console.warn('Error updating deleted gallery item:', err);
    }

    if (selectedItem?.id === targetId) {
      setSelectedItem(null);
    }

    setStatusMessage(`Removed "${itemToDelete.title}" from the gallery.`);
    setTimeout(() => setStatusMessage(null), 4000);
    setItemToDelete(null);
  };

  const handleResetDefaults = () => {
    if (window.confirm('Reset gallery to original showcase images? (Your uploaded images will also be cleared)')) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(DELETED_IDS_KEY);
      setGalleryItems(DEFAULT_GALLERY_ITEMS);
      setStatusMessage('Gallery reset to default showcase.');
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  return (
    <div className="w-full">
      {/* Hidden file input for fast batch upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFilesSelected}
        multiple
        accept="image/png,image/jpeg,image/webp,image/jpg"
        className="hidden"
      />

      {/* Hidden file input for single card replacement */}
      <input
        type="file"
        ref={singleReplaceInputRef}
        onChange={handleSingleFileSelected}
        accept="image/png,image/jpeg,image/webp,image/jpg"
        className="hidden"
      />

      {/* ============================================================ */}
      {/* 1. HERO & CATEGORY FILTER BAR: WARM CASHMERE LINEN (#F4EFEA)   */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F4EFEA] pt-32 sm:pt-36 pb-16 sm:pb-20 border-b border-[#E4DCD3] relative">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
                THE STUDIO GALLERY · CRAFT ARCHIVE
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] text-[#211B22] font-bold leading-tight">
                Don't Take Our Word For It.
              </h1>
              <p className="text-base sm:text-lg text-[#615963] leading-relaxed font-medium">
                Real work from real appointments, bridal looks, braids, wigs and locs finished in our Uyo studio and destination bridal suites. Judge the line in the photos, then book yours.
              </p>
            </div>

            {/* Quick Upload & Manage Tools (Admin Only) */}
            {IS_ADMIN_MODE && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  id="upload-brand-images-btn"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-[#241228] hover:bg-[#1A0B1E] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-full transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Photos From Folder</span>
                </button>

                <button
                  onClick={handleResetDefaults}
                  title="Restore default gallery pictures"
                  className="p-3 rounded-full bg-white/80 hover:bg-white text-[#564E57] hover:text-[#211B22] border border-[#DDD3C9] transition-colors cursor-pointer"
                  aria-label="Reset gallery"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Toast / Status Notification */}
          {statusMessage && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#241228]/20 shadow-xs text-xs font-medium text-[#211B22] animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Minimalist Warm Filter Navigation - Swipeable on mobile, wrapping cleanly on tablet & desktop */}
          <div className="pt-8 sm:pt-10">
            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap md:flex-wrap no-scrollbar">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count =
                  cat.id === 'all'
                    ? galleryItems.length
                    : galleryItems.filter((item) => item.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    id={`filter-btn-${cat.id}`}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`text-xs uppercase tracking-wider font-semibold px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2 shrink-0 relative ${
                      isActive
                        ? 'bg-[#3D1E43] text-white shadow-sm -translate-y-0.5'
                        : 'bg-white/80 hover:bg-white text-[#564E57] hover:text-[#211B22] border border-[#DDD3C9] hover:border-[#3D1E43]/40'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full transition-colors ${
                        isActive ? 'bg-white/20 text-white' : 'bg-[#EFE7DF] text-[#716A72]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. THE GALLERY MOSAIC GRID: SOFT ALABASTER / PORCELAIN       */}
      {/* ============================================================ */}
      <section className="w-full bg-[#FBF9F6] py-14 sm:py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-[#E7DFC5]/50 p-8 max-w-xl mx-auto space-y-4">
              <FolderOpen className="w-10 h-10 text-[#716A72] mx-auto opacity-50" />
              <h3 className="font-serif text-2xl text-[#211B22]">No images in this category yet</h3>
              <p className="text-xs sm:text-sm text-[#716A72]">
                Check back soon — new looks are added after each appointment.
              </p>
              {IS_ADMIN_MODE && (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold px-6 py-3 rounded-full cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Image</span>
                </button>
              )}
            </div>
          ) : (
            <motion.div
              key={activeCategory}
              variants={galleryContainerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={galleryItemVariants}
                  id={`gallery-card-${item.id}`}
                  onClick={() => setSelectedItem(item)}
                  className="relative overflow-hidden rounded-2xl border border-[#E7DFC5]/50 bg-white group cursor-pointer shadow-[0_4px_20px_-4px_rgba(61,30,67,0.06)] hover:shadow-[0_20px_35px_-10px_rgba(61,30,67,0.18)] hover:-translate-y-1.5 hover:border-[#3D1E43]/40 transition-all duration-500 ease-out flex flex-col"
                >
                  <div className="overflow-hidden relative bg-[#FAF7F3] aspect-square flex items-center justify-center">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="gallery-photo w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />

                    {/* Action Buttons (Top-Right): Replace + Delete (Admin Only) */}
                    {IS_ADMIN_MODE && (
                      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={(e) => triggerSingleReplace(item, e)}
                        title="Replace this image with your own photo"
                        className="px-2.5 py-1.5 rounded-full bg-[#3D1E43]/90 hover:bg-[#3D1E43] text-white backdrop-blur-xs transition-all shadow-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer border border-white/20 hover:scale-105 min-h-[36px]"
                        aria-label={`Replace image for ${item.title}`}
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Replace</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => confirmDelete(item, e)}
                        title="Delete this image"
                        className="p-2 rounded-full bg-black/60 hover:bg-red-600 text-white backdrop-blur-xs transition-all cursor-pointer hover:scale-105 min-h-[36px] min-w-[36px] flex items-center justify-center"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    )}
                  </div>

                  {/* Subtle Editorial Overlay On Hover (Desktop) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 hidden sm:flex flex-col justify-between text-left text-white pointer-events-none">
                    <div className="flex justify-start">
                      <span className="p-2.5 rounded-full bg-white/20 backdrop-blur-xs text-white">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 pointer-events-auto">
                      <span className="text-[10px] uppercase tracking-widest text-[#E5D7E8] font-bold block">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-medium leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-white/85 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Caption - High Clarity & Clean Padding */}
                  <div className="p-4 bg-white border-t border-[#ECE5DD] text-left sm:hidden flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7E7480] font-semibold block">
                        {item.categoryLabel}
                      </span>
                      <p className="font-serif text-sm font-semibold text-[#211B22]">
                        {item.title}
                      </p>
                    </div>
                    {IS_ADMIN_MODE && (
                      <button
                        onClick={(e) => confirmDelete(item, e)}
                        className="p-2 text-red-500 hover:text-red-700 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                        aria-label="Delete image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. CLIENT TRANSFORMATIONS & BOOKING BANNER: DEEP PLUM (#241228) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#241228] text-white py-20 lg:py-24 border-t border-[#3A1D3F]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8C5DC] font-semibold block">
              CUSTOM INSPIRATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
              Have A Specific Style In Mind?
            </h2>
            <p className="text-sm sm:text-base text-[#C4B5C8] font-normal leading-relaxed max-w-xl mx-auto">
              You are welcome to bring personal Pinterest references or Instagram photos. During your private consultation, Comfort tailors the technique to your hair density and face profile.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onOpenBooking()}
                className="bg-white hover:bg-[#FAF7F3] text-[#241228] text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-colors cursor-pointer shadow-sm"
              >
                Book Your Appointment
              </button>
              <a
                href="https://wa.me/2347083039399?text=Hello%20Compremier's%20Touch,%20I%20have%20an%20inspiration%20photo%20I'd%20like%20to%20send%20for%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-semibold tracking-wider uppercase px-6 py-4 rounded-full transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Reference on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <AnimatePresence>
        {itemToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setItemToDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 text-left shadow-2xl border border-[#E6E0E6] space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-3">
                <div className="p-3 rounded-full bg-red-100 text-red-600 shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-semibold text-[#211B22]">
                    Delete Photo From Gallery?
                  </h4>
                  <p className="text-xs text-[#716A72] leading-relaxed">
                    Are you sure you want to remove <strong>"{itemToDelete.title}"</strong>? This will hide it from the gallery showcase.
                  </p>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E6E0E6]">
                <button
                  onClick={() => setItemToDelete(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#716A72] hover:text-[#211B22] rounded-full hover:bg-[#FAF7F3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={executeDelete}
                  className="px-5 py-2 text-xs font-semibold bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors cursor-pointer shadow-xs"
                >
                  Delete Photo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            id="gallery-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative max-w-4xl w-full bg-[#FAF7F3] rounded-2xl overflow-hidden border border-[#E6E0E6] shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                {IS_ADMIN_MODE && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        const item = selectedItem;
                        triggerSingleReplace(item, e);
                      }}
                      className="px-3 py-2 rounded-full bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md border border-white/20 transition-transform hover:scale-105"
                      title="Replace with your photo"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Replace</span>
                    </button>

                    <button
                      onClick={(e) => {
                        const item = selectedItem;
                        setSelectedItem(null);
                        confirmDelete(item, e);
                      }}
                      className="p-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white transition-all cursor-pointer shadow-xs hover:scale-105"
                      title="Delete this image"
                      aria-label="Delete image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2.5 rounded-full bg-white/85 hover:bg-white text-[#211B22] transition-colors cursor-pointer hover:scale-105"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="md:w-3/5 bg-[#140a17] flex items-center justify-center max-h-[70vh] md:max-h-[80vh] overflow-hidden p-4">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="gallery-photo max-w-full max-h-[65vh] object-contain rounded-lg shadow-md"
                />
              </div>

              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-widest text-[#3D1E43] font-bold block">
                    {selectedItem.categoryLabel} ARTISTRY
                  </span>
                  <h3 className="font-serif text-2xl text-[#211B22] font-semibold leading-snug">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-[#716A72] leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <div className="pt-2 text-xs text-[#716A72] space-y-1">
                    <p>Studio: Compremier's Touch · Uyo</p>
                    <p>Styled by Comfort · Compremier's Touch</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6E0E6] space-y-2">
                  <button
                    onClick={() => {
                      const svc = selectedItem.categoryLabel;
                      setSelectedItem(null);
                      onOpenBooking(svc);
                    }}
                    className="w-full bg-[#3D1E43] text-white py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold text-center hover:bg-[#2d1431] transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5"
                  >
                    Book This Look
                  </button>
                  <p className="text-[11px] text-center text-[#716A72]">
                    Mention this reference during appointment booking
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
