import React, { useRef, useState } from 'react';
import { Camera, Check, RotateCcw } from 'lucide-react';
import { useCustomImages } from '../context/CustomImageContext';

interface ReplaceableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  imageKey: string;
  defaultSrc: string;
  badgeLabel?: string;
  containerClassName?: string;
}

export const ReplaceableImage: React.FC<ReplaceableImageProps> = ({
  imageKey,
  defaultSrc,
  badgeLabel,
  containerClassName = '',
  className = '',
  alt = '',
  ...props
}) => {
  const { overrides, setOverride, removeOverride } = useCustomImages();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [justUpdated, setJustUpdated] = useState(false);

  const currentSrc = overrides[imageKey] || defaultSrc;
  const isCustom = Boolean(overrides[imageKey]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setOverride(imageKey, dataUrl);
        setJustUpdated(true);
        setTimeout(() => setJustUpdated(false), 2000);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`relative group/replaceable ${containerClassName}`}>
      <img
        src={currentSrc}
        alt={alt}
        className={`${className} transition-opacity duration-300`}
        {...props}
      />

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Interactive Replacement Overlay Trigger Button */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover/replaceable:opacity-100 transition-opacity duration-200">
        {isCustom && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              removeOverride(imageKey);
            }}
            title="Reset to default photo"
            className="p-1.5 rounded-full bg-black/85 hover:bg-black text-white shadow-lg text-xs cursor-pointer backdrop-blur-md flex items-center gap-1 border border-white/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
          title={badgeLabel ? `Upload & test image for ${badgeLabel}` : 'Click to replace with your photo'}
          className="px-3 py-1.5 rounded-full bg-[#1A0B1E]/90 hover:bg-[#1A0B1E] text-white shadow-xl text-[11px] font-semibold tracking-wide cursor-pointer backdrop-blur-md flex items-center gap-1.5 border border-[#E5B54F]/50 text-[#E5B54F]"
        >
          {justUpdated ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              <span className="text-white">Updated!</span>
            </>
          ) : (
            <>
              <Camera className="w-3.5 h-3.5 text-[#E5B54F]" />
              <span>Replace Photo</span>
            </>
          )}
        </button>
      </div>

      {/* Optional subtle badge when custom image is active */}
      {isCustom && (
        <div className="absolute bottom-2 left-2 z-10 pointer-events-none opacity-90">
          <span className="bg-emerald-700/85 text-white text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full backdrop-blur-xs shadow-xs">
            Your Photo
          </span>
        </div>
      )}
    </div>
  );
};
