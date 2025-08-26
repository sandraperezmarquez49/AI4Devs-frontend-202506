export class InterviewStep {
  constructor(
    public readonly id: number,
    public readonly interviewFlowId: number,
    public readonly interviewTypeId: number,
    public readonly name: string,
    public readonly orderIndex: number
  ) {}

  public isFirstStep(): boolean {
    return this.orderIndex === 1;
  }

  public isLastStep(totalSteps: number): boolean {
    return this.orderIndex === totalSteps;
  }

  public static fromApi(data: any): InterviewStep {
    return new InterviewStep(
      data.id,
      data.interviewFlowId,
      data.interviewTypeId,
      data.name,
      data.orderIndex
    );
  }
}
