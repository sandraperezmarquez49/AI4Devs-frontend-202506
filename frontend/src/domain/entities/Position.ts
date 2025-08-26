import { PositionStatus } from '../valueObjects/PositionStatus';
import { InterviewFlow } from './InterviewFlow';

export class Position {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly manager: string,
    public readonly deadline: string,
    public readonly status: PositionStatus,
    public readonly interviewFlow?: InterviewFlow
  ) {}

  public isOpen(): boolean {
    return this.status === PositionStatus.OPEN;
  }

  public canViewProcess(): boolean {
    return this.status !== PositionStatus.DRAFT;
  }

  public getFormattedDeadline(): string {
    try {
      // Si la fecha ya está en formato YYYY-MM-DD, usarla directamente
      if (/^\d{4}-\d{2}-\d{2}$/.test(this.deadline)) {
        const [year, month, day] = this.deadline.split('-');
        return `${day}/${month}/${year}`;
      }
      
      // Si es una fecha ISO, convertirla
      const date = new Date(this.deadline);
      
      // Verificar si la fecha es válida
      if (isNaN(date.getTime())) {
        return this.deadline;
      }
      
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return this.deadline;
    }
  }

  public isOverdue(): boolean {
    try {
      const deadlineDate = new Date(this.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return deadlineDate < today;
    } catch {
      return false;
    }
  }

  public static fromApi(data: any): Position {
    return new Position(
      data.id,
      data.title,
      data.manager || 'Sin asignar', // Fallback si no hay manager
      data.applicationDeadline || data.deadline || '', // Usar applicationDeadline del backend
      data.status as PositionStatus,
      data.interviewFlow ? InterviewFlow.fromApi(data.interviewFlow) : undefined
    );
  }
}
