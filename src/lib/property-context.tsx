"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Property } from "@/types";

interface PropertyContextType {
  favorites: string[];
  toggleFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;
  comparedProperties: Property[];
  addToCompare: (property: Property) => boolean;
  removeFromCompare: (propertyId: string) => void;
  clearCompare: () => void;
  recentlyViewed: Property[];
  addRecentlyViewed: (property: Property) => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [comparedProperties, setComparedProperties] = useState<Property[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Property[]>([]);

  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem("namma_favorites");
      if (savedFavs) setFavorites(JSON.parse(savedFavs));

      const savedRecent = localStorage.getItem("namma_recent");
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch (e) {
      console.warn("Storage parse error:", e);
    }
  }, []);

  const toggleFavorite = (propertyId: string) => {
    setFavorites((prev) => {
      let updated: string[];
      if (prev.includes(propertyId)) {
        updated = prev.filter((id) => id !== propertyId);
      } else {
        updated = [...prev, propertyId];
      }
      localStorage.setItem("namma_favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (propertyId: string) => favorites.includes(propertyId);

  const addToCompare = (property: Property): boolean => {
    if (comparedProperties.some((p) => p.id === property.id)) {
      return false;
    }
    if (comparedProperties.length >= 4) {
      alert("You can compare up to 4 properties at a time.");
      return false;
    }
    setComparedProperties((prev) => [...prev, property]);
    return true;
  };

  const removeFromCompare = (propertyId: string) => {
    setComparedProperties((prev) => prev.filter((p) => p.id !== propertyId));
  };

  const clearCompare = () => setComparedProperties([]);

  const addRecentlyViewed = (property: Property) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== property.id);
      const updated = [property, ...filtered].slice(0, 8);
      localStorage.setItem("namma_recent", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <PropertyContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        comparedProperties,
        addToCompare,
        removeFromCompare,
        clearCompare,
        recentlyViewed,
        addRecentlyViewed,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function usePropertyState() {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error("usePropertyState must be used within a PropertyProvider");
  }
  return context;
}
