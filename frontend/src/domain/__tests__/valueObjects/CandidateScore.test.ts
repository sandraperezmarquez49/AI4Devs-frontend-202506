import { CandidateScore } from '../../valueObjects/CandidateScore';

describe('CandidateScore Value Object', () => {
  describe('constructor', () => {
    it('should create a score with valid value', () => {
      const score = new CandidateScore(4);
      expect(score.value).toBe(4);
    });

    it('should throw error for negative score', () => {
      expect(() => new CandidateScore(-1)).toThrow('Score must be between 0 and 5');
    });

    it('should throw error for score greater than 5', () => {
      expect(() => new CandidateScore(6)).toThrow('Score must be between 0 and 5');
    });

    it('should accept boundary values', () => {
      expect(() => new CandidateScore(0)).not.toThrow();
      expect(() => new CandidateScore(5)).not.toThrow();
    });
  });

  describe('toStarDisplay', () => {
    it('should return correct star display for score 0', () => {
      const score = new CandidateScore(0);
      expect(score.toStarDisplay()).toEqual(['☆', '☆', '☆', '☆', '☆']);
    });

    it('should return correct star display for score 3', () => {
      const score = new CandidateScore(3);
      expect(score.toStarDisplay()).toEqual(['★', '★', '★', '☆', '☆']);
    });

    it('should return correct star display for score 5', () => {
      const score = new CandidateScore(5);
      expect(score.toStarDisplay()).toEqual(['★', '★', '★', '★', '★']);
    });
  });

  describe('isExcellent', () => {
    it('should return true for excellent scores', () => {
      expect(new CandidateScore(5).isExcellent()).toBe(true);
      expect(new CandidateScore(4.5).isExcellent()).toBe(true);
    });

    it('should return false for non-excellent scores', () => {
      expect(new CandidateScore(4).isExcellent()).toBe(false);
      expect(new CandidateScore(3).isExcellent()).toBe(false);
    });
  });

  describe('isGood', () => {
    it('should return true for good scores', () => {
      expect(new CandidateScore(4).isGood()).toBe(true);
      expect(new CandidateScore(3.5).isGood()).toBe(true);
    });

    it('should return false for poor scores', () => {
      expect(new CandidateScore(3).isGood()).toBe(false);
      expect(new CandidateScore(2).isGood()).toBe(false);
    });
  });
});
