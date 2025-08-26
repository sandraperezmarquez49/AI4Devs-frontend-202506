import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Position } from '../../../../domain/entities/Position';
import { getStatusColor } from '../../../../domain/valueObjects/PositionStatus';
import { Button } from '../../common/Button/Button';
import './PositionCard.css';

export interface PositionCardProps {
  position: Position;
  className?: string;
}

export const PositionCard: React.FC<PositionCardProps> = ({
  position,
  className = ''
}) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    // Navegar a la página de proceso en modo edición
    navigate(`/positions/${position.id}/process?mode=edit`);
  };

  const handleViewProcess = () => {
    // Navegar a la página de proceso de la posición
    navigate(`/positions/${position.id}/process`);
  };

  const statusColorClass = getStatusColor(position.status);

  return (
    <div className={`position-card ${className}`}>
      <div className="position-card__header">
        <h3 className="position-card__title">{position.title}</h3>
        <span className={`position-card__status ${statusColorClass}`}>
          {position.status}
        </span>
      </div>

      <div className="position-card__content">
        <div className="position-card__info">
          <div className="position-card__info-item">
            <span className="position-card__label">Manager:</span>
            <span className="position-card__value">{position.manager}</span>
          </div>
          <div className="position-card__info-item">
            <span className="position-card__label">Deadline:</span>
            <span className={`position-card__value ${position.isOverdue() ? 'position-card__value--overdue' : ''}`}>
              {position.getFormattedDeadline()}
            </span>
          </div>
        </div>
      </div>

      <div className="position-card__actions">
        <Button
          variant="primary"
          onClick={handleViewProcess}
          className="position-card__action-button position-card__action-button--primary"
        >
          Ver proceso
        </Button>
        <Button
          variant="secondary"
          onClick={handleEdit}
          className="position-card__action-button"
        >
          Editar
        </Button>
      </div>
    </div>
  );
};
