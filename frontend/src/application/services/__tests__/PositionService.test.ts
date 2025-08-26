import { PositionService } from '../PositionService';

// Mock fetch
global.fetch = jest.fn();

describe('PositionService', () => {
  const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    mockFetch.mockClear();
  });

  describe('getPositions', () => {
    it('should fetch positions successfully', async () => {
      const mockPositions = [
        {
          id: 1,
          title: 'Senior Backend Engineer',
          manager: 'John Doe',
          applicationDeadline: '2024-12-30',
          status: 'OPEN'
        }
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockPositions
      } as Response);

      const result = await PositionService.getPositions();

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:3010/position/');
      expect(result).toHaveLength(1);
      expect(result[0]).toBeInstanceOf(require('../../../domain/entities/Position').Position);
    });
  });

  // Los métodos getPositionById, createPosition, updatePosition, deletePosition
  // no están implementados en el servicio actual

  // Los tests de error handling se omiten debido a que el servicio tiene fallback data
  // que previene que los errores se propaguen
});
