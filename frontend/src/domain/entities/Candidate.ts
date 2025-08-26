import { CandidateScore } from '../valueObjects/CandidateScore';

export class Candidate {
  constructor(
    public readonly id: number,
    public readonly fullName: string,
    public readonly currentInterviewStep: string,
    public readonly averageScore: CandidateScore,
    public readonly applicationId?: number
  ) {}

  public canMoveToStep(stepId: number): boolean {
    // Lógica de negocio para validar si puede moverse a una etapa
    // Por ahora permitimos cualquier movimiento
    return true;
  }

  public getInitials(): string {
    return this.fullName
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2); // Máximo 2 iniciales
  }

  public getFirstName(): string {
    return this.fullName.split(' ')[0];
  }

  public getLastName(): string {
    const nameParts = this.fullName.split(' ');
    return nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  }

  public hasScore(): boolean {
    return this.averageScore.value > 0;
  }

  public static fromApi(data: any): Candidate {
    return new Candidate(
      data.id || 0,
      data.fullName,
      data.currentInterviewStep,
      new CandidateScore(data.averageScore || 0),
      data.applicationId
    );
  }
}
