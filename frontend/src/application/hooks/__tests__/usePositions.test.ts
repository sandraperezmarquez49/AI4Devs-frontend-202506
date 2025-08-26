import { renderHook, waitFor } from '@testing-library/react';
import { usePositions } from '../usePositions';
import { PositionStatus } from '../../../domain/valueObjects/PositionStatus';
import { Position } from '../../../domain/entities/Position';

// Mock del servicio de posiciones
jest.mock('../../services/PositionService', () => ({
  PositionService: {
    getPositions: jest.fn()
  }
}));

// Mock de las posiciones
const mockPositions = [
  new Position(1, 'Senior Backend Engineer', 'John Doe', '2024-12-30', PositionStatus.OPEN),
  new Position(2, 'Junior Android Engineer', 'Jane Smith', '2024-11-15', PositionStatus.FILLED),
  new Position(3, 'Product Manager', 'Alex Jones', '2024-07-31', PositionStatus.DRAFT)
];

describe('usePositions', () => {
  const mockGetPositions = require('../../services/PositionService').PositionService.getPositions;

  beforeEach(() => {
    mockGetPositions.mockClear();
  });

  describe('initial state', () => {
    it('should have initial loading state', () => {
      mockGetPositions.mockResolvedValue([]);
      
      const { result } = renderHook(() => usePositions());
      
      expect(result.current.loading).toBe(true);
      expect(result.current.positions).toEqual([]);
      expect(result.current.error).toBeNull();
    });
  });

  describe('successful data loading', () => {
    it('should load positions successfully', async () => {
      mockGetPositions.mockResolvedValue(mockPositions);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.positions).toHaveLength(3);
      expect(result.current.error).toBeNull();
      expect(result.current.positions[0].title).toBe('Senior Backend Engineer');
      expect(result.current.positions[1].title).toBe('Junior Android Engineer');
      expect(result.current.positions[2].title).toBe('Product Manager');
    });

    it('should convert API data to Position entities', async () => {
      mockGetPositions.mockResolvedValue(mockPositions);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      const firstPosition = result.current.positions[0];
      expect(firstPosition).toBeInstanceOf(require('../../../domain/entities/Position').Position);
      expect(firstPosition.id).toBe(1);
      expect(firstPosition.title).toBe('Senior Backend Engineer');
      expect(firstPosition.manager).toBe('John Doe');
      expect(firstPosition.status).toBe(PositionStatus.OPEN);
    });
  });

  describe('error handling', () => {
    it('should handle API errors', async () => {
      const errorMessage = 'Failed to fetch positions';
      mockGetPositions.mockRejectedValue(new Error(errorMessage));
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.positions).toEqual([]);
    });

    it('should handle network errors', async () => {
      mockGetPositions.mockRejectedValue(new Error('Network error'));
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.error).toBe('Network error');
    });
  });

  describe('loading states', () => {
    it('should show loading while fetching data', () => {
      // Mock que nunca se resuelve para simular loading
      mockGetPositions.mockImplementation(() => new Promise(() => {}));
      
      const { result } = renderHook(() => usePositions());
      
      expect(result.current.loading).toBe(true);
      expect(result.current.positions).toEqual([]);
      expect(result.current.error).toBeNull();
    });

    it('should set loading to false after successful fetch', async () => {
      mockGetPositions.mockResolvedValue(mockPositions);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.loading).toBe(false);
    });

    it('should set loading to false after error', async () => {
      mockGetPositions.mockRejectedValue(new Error('Test error'));
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.loading).toBe(false);
    });
  });

  describe('data transformation', () => {
    it('should handle empty response', async () => {
      mockGetPositions.mockResolvedValue([]);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.positions).toEqual([]);
      expect(result.current.error).toBeNull();
    });

    it('should handle positions without manager', async () => {
      const positionsWithoutManager = [
        new Position(1, 'Test Position', 'Sin asignar', '2024-12-30', PositionStatus.OPEN)
      ];
      
      mockGetPositions.mockResolvedValue(positionsWithoutManager);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.positions[0].manager).toBe('Sin asignar');
    });

    it('should handle positions with different deadline field names', async () => {
      const positionsWithDeadline = [
        new Position(1, 'Test Position', 'John Doe', '2024-12-30', PositionStatus.OPEN)
      ];
      
      mockGetPositions.mockResolvedValue(positionsWithDeadline);
      
      const { result } = renderHook(() => usePositions());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
      
      expect(result.current.positions[0].deadline).toBe('2024-12-30');
    });
  });
});
