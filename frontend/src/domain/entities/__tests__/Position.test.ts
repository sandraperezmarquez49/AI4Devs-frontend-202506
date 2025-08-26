import { Position } from '../Position';
import { PositionStatus } from '../../valueObjects/PositionStatus';

describe('Position', () => {
  const mockPositionData = {
    id: 1,
    title: 'Senior Backend Engineer',
    manager: 'John Doe',
    deadline: '2024-12-30',
    status: PositionStatus.OPEN
  };

  describe('constructor', () => {
    it('should create a position with all properties', () => {
      const position = new Position(
        mockPositionData.id,
        mockPositionData.title,
        mockPositionData.manager,
        mockPositionData.deadline,
        mockPositionData.status
      );

      expect(position.id).toBe(mockPositionData.id);
      expect(position.title).toBe(mockPositionData.title);
      expect(position.manager).toBe(mockPositionData.manager);
      expect(position.deadline).toBe(mockPositionData.deadline);
      expect(position.status).toBe(mockPositionData.status);
    });
  });

  describe('isOpen', () => {
    it('should return true when status is OPEN', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-12-30', PositionStatus.OPEN);
      expect(position.isOpen()).toBe(true);
    });

    it('should return false when status is not OPEN', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-12-30', PositionStatus.FILLED);
      expect(position.isOpen()).toBe(false);
    });
  });

  describe('canViewProcess', () => {
    it('should return true when status is not DRAFT', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-12-30', PositionStatus.OPEN);
      expect(position.canViewProcess()).toBe(true);
    });

    it('should return false when status is DRAFT', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-12-30', PositionStatus.DRAFT);
      expect(position.canViewProcess()).toBe(false);
    });
  });

  describe('getFormattedDeadline', () => {
    it('should format date correctly with DD/MM/YYYY format', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-12-30', PositionStatus.OPEN);
      expect(position.getFormattedDeadline()).toBe('30/12/2024');
    });

    it('should handle single digit day and month', () => {
      const position = new Position(1, 'Test', 'Manager', '2024-01-05', PositionStatus.OPEN);
      expect(position.getFormattedDeadline()).toBe('05/01/2024');
    });

    it('should return original deadline if date parsing fails', () => {
      const position = new Position(1, 'Test', 'Manager', 'invalid-date', PositionStatus.OPEN);
      expect(position.getFormattedDeadline()).toBe('invalid-date');
    });

    it('should handle ISO date format', () => {
      // Usar una fecha que no dependa de zona horaria
      const position = new Position(1, 'Test', 'Manager', '2024-12-30T12:00:00.000Z', PositionStatus.OPEN);
      const result = position.getFormattedDeadline();
      // Verificar que el formato es correcto sin importar la zona horaria
      expect(result).toMatch(/^\d{2}\/\d{2}\/2024$/);
    });
  });

  describe('isOverdue', () => {
    it('should return true when deadline is in the past', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const position = new Position(1, 'Test', 'Manager', pastDate.toISOString().split('T')[0], PositionStatus.OPEN);
      expect(position.isOverdue()).toBe(true);
    });

    it('should return false when deadline is in the future', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      const position = new Position(1, 'Test', 'Manager', futureDate.toISOString().split('T')[0], PositionStatus.OPEN);
      expect(position.isOverdue()).toBe(false);
    });

    it('should return false when date parsing fails', () => {
      const position = new Position(1, 'Test', 'Manager', 'invalid-date', PositionStatus.OPEN);
      expect(position.isOverdue()).toBe(false);
    });
  });

  describe('fromApi', () => {
    it('should create position from API data', () => {
      const apiData = {
        id: 1,
        title: 'Senior Backend Engineer',
        manager: 'John Doe',
        applicationDeadline: '2024-12-30',
        status: PositionStatus.OPEN
      };

      const position = Position.fromApi(apiData);

      expect(position.id).toBe(apiData.id);
      expect(position.title).toBe(apiData.title);
      expect(position.manager).toBe(apiData.manager);
      expect(position.deadline).toBe(apiData.applicationDeadline);
      expect(position.status).toBe(apiData.status);
    });

    it('should use fallback manager when manager is not provided', () => {
      const apiData = {
        id: 1,
        title: 'Senior Backend Engineer',
        applicationDeadline: '2024-12-30',
        status: PositionStatus.OPEN
      };

      const position = Position.fromApi(apiData);

      expect(position.manager).toBe('Sin asignar');
    });

    it('should use deadline when applicationDeadline is not provided', () => {
      const apiData = {
        id: 1,
        title: 'Senior Backend Engineer',
        manager: 'John Doe',
        deadline: '2024-12-30',
        status: PositionStatus.OPEN
      };

      const position = Position.fromApi(apiData);

      expect(position.deadline).toBe(apiData.deadline);
    });

    it('should use empty string when no deadline is provided', () => {
      const apiData = {
        id: 1,
        title: 'Senior Backend Engineer',
        manager: 'John Doe',
        status: PositionStatus.OPEN
      };

      const position = Position.fromApi(apiData);

      expect(position.deadline).toBe('');
    });
  });
});
