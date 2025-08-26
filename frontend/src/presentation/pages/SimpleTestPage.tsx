import React from 'react';
import { useParams } from 'react-router-dom';

export const SimpleTestPage: React.FC = () => {
  const { positionId } = useParams();

  return (
    <div style={{ padding: '20px', backgroundColor: 'lightblue' }}>
      <h1>¡Funciona! Posición {positionId}</h1>
      <p>La ruta está funcionando correctamente.</p>
    </div>
  );
};
