import { Candidate } from '../../entities/Candidate';
import { CandidateScore } from '../../valueObjects/CandidateScore';

describe('Candidate Entity', () => {
  let candidate: Candidate;

  beforeEach(() => {
    candidate = new Candidate(
      1,
      'John Doe',
      'Technical Interview',
      new CandidateScore(4),
      1
    );
  });

  describe('constructor', () => {
    it('should create a candidate with valid data', () => {
      expect(candidate.id).toBe(1);
      expect(candidate.fullName).toBe('John Doe');
      expect(candidate.currentInterviewStep).toBe('Technical Interview');
      expect(candidate.averageScore.value).toBe(4);
      expect(candidate.applicationId).toBe(1);
    });
  });

  describe('canMoveToStep', () => {
    it('should return true for valid step transition', () => {
      expect(candidate.canMoveToStep(2)).toBe(true);
    });
  });

  describe('getInitials', () => {
    it('should return correct initials for full name', () => {
      expect(candidate.getInitials()).toBe('JD');
    });

    it('should handle single name', () => {
      const singleNameCandidate = new Candidate(
        2,
        'John',
        'Initial Screening',
        new CandidateScore(3),
        2
      );
      expect(singleNameCandidate.getInitials()).toBe('J');
    });

    it('should handle multiple names (limited to 2 initials)', () => {
      const multipleNameCandidate = new Candidate(
        3,
        'John Michael Doe Smith',
        'Manager Interview',
        new CandidateScore(5),
        3
      );
      expect(multipleNameCandidate.getInitials()).toBe('JM');
    });

    it('should handle empty name', () => {
      const emptyNameCandidate = new Candidate(
        4,
        '',
        'Initial Screening',
        new CandidateScore(0),
        4
      );
      expect(emptyNameCandidate.getInitials()).toBe('');
    });
  });

  describe('static fromApi', () => {
    it('should create candidate from API data', () => {
      const apiData = {
        id: 1,
        fullName: 'Jane Smith',
        currentInterviewStep: 'Manager Interview',
        averageScore: 5,
        applicationId: 2
      };

      const candidateFromApi = Candidate.fromApi(apiData);

      expect(candidateFromApi.id).toBe(1);
      expect(candidateFromApi.fullName).toBe('Jane Smith');
      expect(candidateFromApi.currentInterviewStep).toBe('Manager Interview');
      expect(candidateFromApi.averageScore.value).toBe(5);
      expect(candidateFromApi.applicationId).toBe(2);
    });

    it('should handle missing optional fields', () => {
      const apiData = {
        fullName: 'Bob Johnson',
        currentInterviewStep: 'Initial Screening',
        averageScore: 3
      };

      const candidateFromApi = Candidate.fromApi(apiData);

      expect(candidateFromApi.fullName).toBe('Bob Johnson');
      expect(candidateFromApi.currentInterviewStep).toBe('Initial Screening');
      expect(candidateFromApi.averageScore.value).toBe(3);
      expect(candidateFromApi.applicationId).toBeUndefined();
    });
  });
});
