'use client';

import { useState, useCallback, useEffect } from 'react';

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

interface CreateQuadData {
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
  features?: string[];
  minRental?: number;
  maxRental?: number;
  ownerId: string;
}

interface UseQuadsReturn {
  quads: Quad[];
  isLoading: boolean;
  error: string | null;
  fetchQuads: (filters?: QuadFilters) => Promise<void>;
  fetchAllQuads: () => Promise<void>;
  createQuad: (data: CreateQuadData) => Promise<Quad>;
  getQuadById: (id: string) => Quad | undefined;
  refetch: () => Promise<void>;
}

export function useQuads(): UseQuadsReturn {
  const [quads, setQuads] = useState<Quad[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFilters, setLastFilters] = useState<QuadFilters | undefined>();

  const fetchQuads = useCallback(async (filters?: QuadFilters) => {
    setIsLoading(true);
    setError(null);
    setLastFilters(filters);

    try {
      const params = new URLSearchParams();
      if (filters?.location) params.append('location', filters.location);
      if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
      if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
      if (filters?.brand) params.append('brand', filters.brand);
      if (filters?.power) params.append('power', filters.power.toString());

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
  }, []);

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

  const createQuad = useCallback(async (data: CreateQuadData): Promise<Quad> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/quads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Erreur lors de la création du quad');
      }

      setQuads((prev) => [...prev, result.data]);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getQuadById = useCallback((id: string): Quad | undefined => {
    return quads.find((quad) => quad.id === id);
  }, [quads]);

  const refetch = useCallback(async () => {
    await fetchQuads(lastFilters);
  }, [fetchQuads, lastFilters]);

  return {
    quads,
    isLoading,
    error,
    fetchQuads,
    fetchAllQuads,
    createQuad,
    getQuadById,
    refetch,
  };
}