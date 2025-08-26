import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export const TestPage: React.FC = () => {
  const { positionId } = useParams<{ positionId: string }>();
  const navigate = useNavigate();

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      minHeight: '100vh' 
    }}>
      <h1>Página de Prueba - Posición {positionId}</h1>
      <p>Esta es una página de prueba para verificar que la navegación funciona.</p>
      <button 
        onClick={() => navigate('/positions')}
        style={{
          background: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        ← Volver a posiciones
      </button>
    </div>
  );
};
