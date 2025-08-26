import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { PositionStatus } from '../../domain/valueObjects/PositionStatus';
// import { CandidateService, UpdateCandidateStageRequest } from '../../services/candidateService';
import './PositionProcessPage.css';

// Mock data para el proceso de la posición
const mockPositionData: Record<number, any> = {
  1: {
    id: 1,
    title: 'Senior Backend Engineer Position',
    manager: 'John Doe',
    deadline: '2024-12-30',
    status: PositionStatus.OPEN,
    candidates: [
      { id: 1, name: 'John Doe', currentStep: 'Llamada telefónica', score: 3 },
      { id: 2, name: 'Alice Johnson', currentStep: 'Llamada telefónica', score: 4 },
      { id: 3, name: 'Jane Smith', currentStep: 'Entrevista técnica', score: 3 },
      { id: 4, name: 'Bob Brown', currentStep: 'Entrevista cultural', score: 2 },
      { id: 5, name: 'Eva White', currentStep: 'Entrevista manager', score: 5 }
    ],
    interviewSteps: [
      { id: 1, name: 'Llamada telefónica', order: 1 },
      { id: 2, name: 'Entrevista técnica', order: 2 },
      { id: 3, name: 'Entrevista cultural', order: 3 },
      { id: 4, name: 'Entrevista manager', order: 4 }
    ]
  },
  2: {
    id: 2,
    title: 'Junior Android Engineer',
    manager: 'Jane Smith',
    deadline: '2024-11-15',
    status: PositionStatus.FILLED,
    candidates: [
      { id: 4, name: 'Laura Fernández', currentStep: 'Final Decision', score: 5 },
      { id: 5, name: 'Roberto Silva', currentStep: 'Technical Interview', score: 4 }
    ],
    interviewSteps: [
      { id: 1, name: 'Initial Screening', order: 1 },
      { id: 2, name: 'Technical Interview', order: 2 },
      { id: 3, name: 'Final Decision', order: 3 }
    ]
  }
};

export const PositionProcessPage: React.FC = () => {
  const { positionId } = useParams<{ positionId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditMode = searchParams.get('mode') === 'edit';
  
  const [candidates, setCandidates] = useState<any[]>([]);
  const [interviewSteps, setInterviewSteps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [draggedCandidate, setDraggedCandidate] = useState<any>(null);
  const [updating, setUpdating] = useState(false);

  // Obtener datos de la posición
  const positionData = mockPositionData[Number(positionId)];

  // Inicializar datos
  useEffect(() => {
    if (positionData) {
      setCandidates(positionData.candidates);
      setInterviewSteps(positionData.interviewSteps);
      setLoading(false);
    }
  }, [positionData]);

  // Funciones para drag and drop
  const handleDragStart = (e: React.DragEvent, candidate: any) => {
    if (!isEditMode) return;
    setDraggedCandidate(candidate);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!isEditMode) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetStep: any) => {
    if (!isEditMode || !draggedCandidate) return;
    e.preventDefault();

    // No permitir soltar en la misma columna
    if (draggedCandidate.currentStep === targetStep.name) return;

    try {
      setUpdating(true);
      
      // Simular delay para mostrar el estado de actualización
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Para el mock data, actualizamos directamente el estado local
      // En un entorno real, aquí harías la llamada al API
      setCandidates(prevCandidates => 
        prevCandidates.map(candidate => 
          candidate.id === draggedCandidate.id 
            ? { ...candidate, currentStep: targetStep.name }
            : candidate
        )
      );

      setDraggedCandidate(null);
      
      // Mostrar mensaje de éxito
      setSuccess(`${draggedCandidate.name} movido a ${targetStep.name}`);
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
      
    } catch (error) {
      console.error('Error updating candidate stage:', error);
      setError(`Error al actualizar la etapa del candidato: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    } finally {
      setUpdating(false);
    }
  };

  const handleDragEnd = () => {
    setDraggedCandidate(null);
  };
  
  if (loading) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          maxWidth: '400px'
        }}>
          <div style={{ fontSize: '18px', color: '#666', marginBottom: '16px' }}>
            Cargando proceso de la posición...
          </div>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #3498db',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
        </div>
      </div>
    );
  }

  if (!positionData) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#dc3545', marginBottom: '20px' }}>
            Posición no encontrada
          </h2>
          <p style={{ marginBottom: '30px', color: '#6c757d' }}>
            La posición con ID {positionId} no existe o no está disponible.
          </p>
          <button
            onClick={() => navigate('/positions')}
            style={{
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '10px 20px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            ← Volver a posiciones
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f5f5', 
      padding: '20px'
    }}>
      <div style={{ maxWidth: '100%', boxSizing: 'border-box' }}>
        {/* Header con flecha de regreso */}
        <header style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '24px',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => navigate('/positions')}
              className="back-button"
              title="Volver a posiciones"
            >
              ←
            </button>
            <h1 className="position-title">
              {positionData.title}
            </h1>
          </div>
          
          {isEditMode && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '8px 16px',
              background: '#e3f2fd',
              borderRadius: '20px',
              border: '2px solid #2196f3'
            }}>
              <span style={{ 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#1976d2' 
              }}>
                ✏️ Modo Edición
              </span>
              <span style={{ 
                fontSize: '12px', 
                color: '#1976d2' 
              }}>
                Arrastra candidatos para moverlos
              </span>
            </div>
          )}
        </header>

        {error && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '16px',
            border: '1px solid #ffcdd2'
          }}>
            {error}
          </div>
        )}

        {updating && (
          <div style={{
            background: '#e8f5e8',
            color: '#2e7d32',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '16px',
            border: '1px solid #c8e6c9'
          }}>
            Actualizando candidato...
          </div>
        )}

        {success && (
          <div style={{
            background: '#e8f5e8',
            color: '#2e7d32',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '16px',
            border: '1px solid #c8e6c9'
          }}>
            ✅ {success}
          </div>
        )}

        {/* Kanban Board */}
        <div className="kanban-board">
          {interviewSteps.map((step: any) => (
            <div
              key={step.id}
              style={{
                background: '#f8f8f8',
                borderRadius: '8px',
                padding: '16px',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column'
              }}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, step)}
            >
              {/* Header de la columna */}
              <h3 className="column-header">
                {step.name}
              </h3>
              
              {/* Contenido de candidatos */}
              <div style={{ 
                flex: 1,
                display: 'flex', 
                flexDirection: 'column', 
                gap: '12px',
                background: 'white',
                borderRadius: '6px',
                padding: '12px'
              }}>
                {candidates
                  .filter((candidate: any) => candidate.currentStep === step.name)
                  .map((candidate: any) => (
                    <div
                      key={candidate.id}
                      className={`candidate-card ${isEditMode ? 'editable' : ''}`}
                      draggable={isEditMode}
                      onDragStart={(e) => handleDragStart(e, candidate)}
                      onDragEnd={handleDragEnd}
                      style={{
                        cursor: isEditMode ? 'grab' : 'pointer',
                        opacity: draggedCandidate?.id === candidate.id ? 0.5 : 1,
                        transform: draggedCandidate?.id === candidate.id ? 'scale(0.95)' : 'none'
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '12px'
                      }}>
                        <h4 className="candidate-name">
                          {candidate.name}
                        </h4>
                        {isEditMode && (
                          <span style={{
                            fontSize: '12px',
                            color: '#666',
                            fontStyle: 'italic'
                          }}>
                            Arrastra para mover
                          </span>
                        )}
                      </div>
                      
                      {/* Indicadores de progreso/rating */}
                      <div className="rating-dots">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`rating-dot ${i < candidate.score ? 'active' : ''}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                
                {candidates.filter((candidate: any) => candidate.currentStep === step.name).length === 0 && (
                  <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    color: '#999',
                    fontSize: '14px',
                    fontStyle: 'italic'
                  }}>
                    {isEditMode ? 'Suelta candidatos aquí' : 'Sin candidatos en esta etapa'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
};
