import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Positions from './components/Positions';
import { PositionProcessPage } from './presentation/pages/PositionProcessPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/positions" replace />} />
          <Route path="/positions/:positionId/process" element={<PositionProcessPage />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="*" element={<Navigate to="/positions" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
