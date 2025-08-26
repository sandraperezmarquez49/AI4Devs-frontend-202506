import { useState, useMemo, useCallback } from 'react';
import { Position } from '../../domain/entities/Position';

export interface PositionFilters {
  searchText: string;
  deadline: string;
  status: string;
  manager: string;
}

export const usePositionFilters = (positions: Position[]) => {
  const [filters, setFilters] = useState<PositionFilters>({
    searchText: '',
    deadline: '',
    status: '',
    manager: ''
  });

  const filteredPositions = useMemo(() => {
    return positions.filter(position => {
      // Filtro por texto (título)
      if (filters.searchText && !position.title.toLowerCase().includes(filters.searchText.toLowerCase())) {
        return false;
      }

      // Filtro por deadline - comparar con fecha formateada
      if (filters.deadline && position.getFormattedDeadline() !== filters.deadline) {
        return false;
      }

      // Filtro por estado
      if (filters.status && position.status !== filters.status) {
        return false;
      }

      // Filtro por manager
      if (filters.manager && position.manager !== filters.manager) {
        return false;
      }

      return true;
    });
  }, [positions, filters]);

  const updateFilter = useCallback((key: keyof PositionFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      searchText: '',
      deadline: '',
      status: '',
      manager: ''
    });
  }, []);

  const hasActiveFilters = useMemo(() => {
    return Object.values(filters).some(value => value !== '');
  }, [filters]);

  // Obtener lista única de managers
  const availableManagers = useMemo(() => {
    return Array.from(new Set(positions.map(p => p.manager))).sort();
  }, [positions]);

  // Obtener lista única de estados
  const availableStatuses = useMemo(() => {
    return Array.from(new Set(positions.map(p => p.status))).sort();
  }, [positions]);

  return {
    filters,
    filteredPositions,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    availableManagers,
    availableStatuses
  };
};
