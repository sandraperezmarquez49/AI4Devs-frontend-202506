import { Position } from '../../domain/entities/Position';
import { PositionStatus } from '../../domain/valueObjects/PositionStatus';

const API_BASE_URL = 'http://localhost:3010';

export class PositionService {
  
  /**
   * Obtener todas las posiciones disponibles
   */
  static async getPositions(): Promise<Position[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/position/`);
      if (!response.ok) {
        throw new Error(`Error fetching positions: ${response.status}`);
      }
      const data = await response.json();
      return data.map((pos: any) => Position.fromApi(pos));
    } catch (error) {
      console.error('Error fetching positions:', error);
      // Fallback a mock data si el backend no está disponible
      return [
        new Position(1, 'Senior Backend Engineer', 'John Doe', '2024-12-30', PositionStatus.OPEN),
        new Position(2, 'Junior Android Engineer', 'Jane Smith', '2024-11-15', PositionStatus.FILLED),
        new Position(3, 'Product Manager', 'Alex Jones', '2024-07-31', PositionStatus.DRAFT),
        new Position(4, 'Frontend Developer', 'Maria Garcia', '2024-10-15', PositionStatus.OPEN),
        new Position(5, 'DevOps Engineer', 'Carlos Rodriguez', '2024-09-30', PositionStatus.CLOSED),
        new Position(6, 'UX Designer', 'Ana Martinez', '2024-11-20', PositionStatus.OPEN)
      ];
    }
  }

  /**
   * Verificar si una posición existe y tiene datos
   */
  static async checkPositionExists(positionId: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/position/${positionId}/interviewflow`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}
