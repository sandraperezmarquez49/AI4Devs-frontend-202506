export class CandidateScore {
  private readonly _value: number;

  constructor(value: number) {
    if (value < 0 || value > 5) {
      throw new Error('Score must be between 0 and 5');
    }
    this._value = value;
  }

  public get value(): number {
    return this._value;
  }

  public toStarDisplay(): string[] {
    const stars: string[] = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= this._value ? '★' : '☆');
    }
    return stars;
  }

  public isExcellent(): boolean {
    return this._value >= 4.5;
  }

  public isGood(): boolean {
    return this._value >= 3.5;
  }

  public toString(): string {
    return this._value.toString();
  }
}
