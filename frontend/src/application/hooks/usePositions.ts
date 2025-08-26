import { useState, useEffect } from 'react';
import { Position } from '../../domain/entities/Position';
import { PositionService } from '../services/PositionService';

export interface UsePositionsResult {
  positions: Position[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export const usePositions = (): UsePositionsResult => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPositions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const positionsData = await PositionService.getPositions();
      setPositions(positionsData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar las posiciones';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPositions();
  }, []);

  return {
    positions,
    loading,
    error,
    reload: loadPositions
  };
};
