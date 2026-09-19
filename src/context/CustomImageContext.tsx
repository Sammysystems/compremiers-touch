import React, { createContext, useContext, useState, useEffect } from 'react';

interface CustomImageContextType {
  overrides: Record<string, string>;
  setOverride: (key: string, dataUrl: string) => void;
  removeOverride: (key: string) => void;
  getImageUrl: (key: string, defaultUrl: string) => string;
}

const STORAGE_KEY = 'compremeir_image_overrides_v1';

const CustomImageContext = createContext<CustomImageContextType>({
  overrides: {},
  setOverride: () => {},
  removeOverride: () => {},
  getImageUrl: (_key, defaultUrl) => defaultUrl,
});

export const CustomImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [overrides, setOverrides] = useState<Record<string, string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch (e) {
      console.warn('LocalStorage quota or storage issue:', e);
    }
  }, [overrides]);

  const setOverride = (key: string, dataUrl: string) => {
    setOverrides((prev) => ({ ...prev, [key]: dataUrl }));
  };

  const removeOverride = (key: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const getImageUrl = (key: string, defaultUrl: string) => {
    return overrides[key] || defaultUrl;
  };

  return (
    <CustomImageContext.Provider
      value={{ overrides, setOverride, removeOverride, getImageUrl }}
    >
      {children}
    </CustomImageContext.Provider>
  );
};

export const useCustomImages = () => useContext(CustomImageContext);
