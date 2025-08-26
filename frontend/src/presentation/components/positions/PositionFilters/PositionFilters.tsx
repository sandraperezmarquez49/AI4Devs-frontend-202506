import React from 'react';
import { PositionFilters as IPositionFilters } from '../../../../application/hooks/usePositionFilters';
import { Button } from '../../common/Button/Button';
import './PositionFilters.css';

export interface PositionFiltersProps {
  filters: IPositionFilters;
  onFilterChange: (key: keyof IPositionFilters, value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  managers: string[];
  statuses: string[];
  className?: string;
}

export const PositionFilters: React.FC<PositionFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
  managers,
  statuses,
  className = ''
}) => {
  // Función para convertir fecha DD/MM/YYYY a YYYY-MM-DD para el input date
  const formatDateForInput = (dateString: string): string => {
    if (!dateString) return '';
    const parts = dateString.split('/');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateString;
  };

  // Función para convertir fecha YYYY-MM-DD a DD/MM/YYYY
  const formatDateForFilter = (dateString: string): string => {
    if (!dateString) return '';
    const parts = dateString.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateString;
  };

  return (
    <div className={`position-filters ${className}`}>
      <div className="position-filters__row">
        <div className="position-filters__field">
          <label htmlFor="search-text" className="position-filters__label">
            Buscar por título
          </label>
          <input
            id="search-text"
            type="text"
            className="position-filters__input"
            placeholder="Buscar por título"
            value={filters.searchText}
            onChange={(e) => onFilterChange('searchText', e.target.value)}
          />
        </div>

        <div className="position-filters__field">
          <label htmlFor="deadline" className="position-filters__label">
            Fecha límite
          </label>
          <input
            id="deadline"
            type="date"
            className="position-filters__input"
            value={formatDateForInput(filters.deadline)}
            onChange={(e) => onFilterChange('deadline', formatDateForFilter(e.target.value))}
          />
        </div>

        <div className="position-filters__field">
          <label htmlFor="status" className="position-filters__label">
            Estado
          </label>
          <select
            id="status"
            className="position-filters__select"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="">Todos los estados</option>
            {statuses.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="position-filters__field">
          <label htmlFor="manager" className="position-filters__label">
            Manager
          </label>
          <select
            id="manager"
            className="position-filters__select"
            value={filters.manager}
            onChange={(e) => onFilterChange('manager', e.target.value)}
          >
            <option value="">Todos los managers</option>
            {managers.map(manager => (
              <option key={manager} value={manager}>
                {manager}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="position-filters__actions">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={onClearFilters}
              className="position-filters__clear-button"
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
