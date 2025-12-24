'use client';

import React, { createContext, useContext, useCallback, useState, useEffect, ReactNode } from 'react';

interface Quad {
  id: string;
  title: string;
  description: string;
  brand: string;
  model: string;
  year: number;
  engine: string;
  power: number;
  pricePerDay: number;
  pricePerHour?: number;
  location: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  images: string[];
  features: string[];
  minRental: number;
  maxRental?: number;
  isAvailable: boolean;
  ownerId: string;
  owner?: {
    id: string;
    name: string;
    email: string;
  };
}

interface QuadFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  power?: number;
}

interface QuadsContextType {
  quads: Quad[];
  isLoading: boolean;
  error: string | null;
  filters: QuadFilters;
  setFilters: (filters: QuadFilters) => void;
  fetchQuads: () => Promise<void>;
  fetchAllQuads: () => Promise<void>;
  getQuadById: (id: string) => Quad | undefined;
  refetch: () => Promise<void>;
}

const QuadsContext = createContext<QuadsContextType | undefined>(undefined);

export function QuadsProvider({ children }: { children: ReactNode }) {
  const [quads, setQuads] = useState<Quad[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<QuadFilters>({});

  const fetchQuads = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.location) params.append('location', filters.location);
      if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
      if (filters.brand) params.append('brand', filters.brand);
      if (filters.power) params.append('power', filters.power.toString());

      const response = await fetch(`/api/quads?${params.toString()}`);
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Erreur lors de la récupération des quads');
      }

      setQuads(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  const fetchAllQuads = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/quads?all=true');
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Erreur lors de la récupération des quads');
      }

      setQuads(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getQuadById = useCallback((id: string): Quad | undefined => {
    return quads.find((quad) => quad.id === id);
  }, [quads]);

  const refetch = useCallback(async () => {
    await fetchQuads();
  }, [fetchQuads]);

  useEffect(() => {
    fetchQuads();
  }, []);

  return (
    <QuadsContext.Provider
      value={{
        quads,
        isLoading,
        error,
        filters,
        setFilters,
        fetchQuads,
        fetchAllQuads,
        getQuadById,
        refetch,
      }}
    >
      {children}
    </QuadsContext.Provider>
  );
}

export function useQuadsContext() {
  const context = useContext(QuadsContext);
  if (context === undefined) {
    throw new Error('useQuadsContext must be used within a QuadsProvider');
  }
  return context;
}