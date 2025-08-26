import React from 'react';
import { usePositions } from '../application/hooks/usePositions';
import { usePositionFilters } from '../application/hooks/usePositionFilters';
import { PositionFilters } from '../presentation/components/positions/PositionFilters/PositionFilters';
import { PositionCard } from '../presentation/components/positions/PositionCard/PositionCard';
import '../presentation/styles/globals.css';

const Positions: React.FC = () => {
    // Usar el hook real para obtener posiciones del backend
    const {
        positions,
        loading,
        error,
        reload
    } = usePositions();

    const {
        filters,
        filteredPositions,
        updateFilter,
        clearFilters,
        hasActiveFilters,
        availableManagers,
        availableStatuses
    } = usePositionFilters(positions);

    if (loading) {
        return (
            <div className="container">
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                    <div>Cargando posiciones...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--status-closed)', marginBottom: 'var(--spacing-4)' }}>
                            {error}
                        </div>
                        <button 
                            style={{
                                background: 'var(--primary-blue)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 'var(--border-radius-md)',
                                padding: 'var(--spacing-3) var(--spacing-5)',
                                fontSize: 'var(--font-size-sm)',
                                cursor: 'pointer'
                            }}
                            onClick={reload}
                        >
                            Reintentar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)', padding: 'var(--spacing-6) 0' }}>
            <div className="container" style={{ maxWidth: '100%', boxSizing: 'border-box' }}>
                <header style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}>
                    <h1 style={{ 
                        fontSize: 'var(--font-size-3xl)', 
                        fontWeight: 700, 
                        color: 'var(--gray-800)', 
                        margin: '0 0 var(--spacing-2) 0' 
                    }}>
                        Posiciones
                    </h1>
                    <p style={{ 
                        fontSize: 'var(--font-size-lg)', 
                        color: 'var(--gray-600)', 
                        margin: 0 
                    }}>
                        Gestiona las posiciones abiertas y sus procesos de selección
                    </p>
                </header>

                <PositionFilters
                    filters={filters}
                    onFilterChange={updateFilter}
                    onClearFilters={clearFilters}
                    hasActiveFilters={hasActiveFilters}
                    managers={availableManagers}
                    statuses={availableStatuses}
                />

                <div style={{ marginTop: 'var(--spacing-6)' }}>
                    <div style={{ 
                        marginBottom: 'var(--spacing-5)', 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center' 
                    }}>
                        <p style={{ 
                            fontSize: 'var(--font-size-sm)', 
                            color: 'var(--gray-600)', 
                            margin: 0 
                        }}>
                            {filteredPositions.length} de {positions.length} posiciones
                            {hasActiveFilters && ' (filtradas)'}
                        </p>
                    </div>

                    {filteredPositions.length > 0 ? (
                        <div className="positions-grid">
                            {filteredPositions.map((position) => (
                                <PositionCard
                                    key={position.id}
                                    position={position}
                                />
                            ))}
                        </div>
                    ) : (
                        <div style={{ 
                            textAlign: 'center', 
                            padding: 'var(--spacing-10) var(--spacing-4)', 
                            background: 'white', 
                            borderRadius: 'var(--border-radius-lg)', 
                            border: '1px solid var(--gray-200)' 
                        }}>
                            <p style={{ 
                                fontSize: 'var(--font-size-base)', 
                                color: 'var(--gray-600)', 
                                margin: '0 0 var(--spacing-4) 0' 
                            }}>
                                {hasActiveFilters
                                    ? 'No se encontraron posiciones con los filtros aplicados'
                                    : 'No hay posiciones disponibles'
                                }
                            </p>
                            {hasActiveFilters && (
                                <button 
                                    style={{
                                        background: 'var(--primary-blue)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: 'var(--border-radius-md)',
                                        padding: 'var(--spacing-3) var(--spacing-5)',
                                        fontSize: 'var(--font-size-sm)',
                                        cursor: 'pointer'
                                    }}
                                    onClick={clearFilters}
                                >
                                    Limpiar filtros
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Positions;