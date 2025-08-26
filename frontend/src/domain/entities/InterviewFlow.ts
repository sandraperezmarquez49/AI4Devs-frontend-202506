import { InterviewStep } from './InterviewStep';

export class InterviewFlow {
  constructor(
    public readonly id: number,
    public readonly description: string,
    public readonly interviewSteps: InterviewStep[]
  ) {}

  public getStepCount(): number {
    return this.interviewSteps.length;
  }

  public getStepByOrder(orderIndex: number): InterviewStep | undefined {
    return this.interviewSteps.find(step => step.orderIndex === orderIndex);
  }

  public getStepById(stepId: number): InterviewStep | undefined {
    return this.interviewSteps.find(step => step.id === stepId);
  }

  public getSortedSteps(): InterviewStep[] {
    return [...this.interviewSteps].sort((a, b) => a.orderIndex - b.orderIndex);
  }

  public static fromApi(data: any): InterviewFlow {
    const steps = data.interviewSteps?.map((step: any) => InterviewStep.fromApi(step)) || [];
    
    return new InterviewFlow(
      data.id,
      data.description,
      steps
    );
  }
}
