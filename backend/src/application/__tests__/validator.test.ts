import { validateCandidateData } from '../validator';

describe('Candidate Validator', () => {
  describe('validateCandidateData', () => {
    it('should validate a valid candidate', () => {
      const validCandidate = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
        address: '123 Main St'
      };

      expect(() => validateCandidateData(validCandidate)).not.toThrow();
    });

    it('should throw error for address longer than 100 characters', () => {
      const candidateWithLongAddress = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
        address: 'A'.repeat(101) // 101 characters
      };

      expect(() => validateCandidateData(candidateWithLongAddress)).toThrow('Invalid address');
    });

    it('should accept address with exactly 100 characters', () => {
      const candidateWithMaxAddress = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
        address: 'A'.repeat(100) // Exactly 100 characters
      };

      expect(() => validateCandidateData(candidateWithMaxAddress)).not.toThrow();
    });

    it('should throw error for invalid email', () => {
      const candidateWithInvalidEmail = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
        phone: '612345678',
        address: '123 Main St'
      };

      expect(() => validateCandidateData(candidateWithInvalidEmail)).toThrow('Invalid email');
    });

    it('should throw error for invalid phone format', () => {
      const candidateWithInvalidPhone = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '12345', // Invalid format
        address: '123 Main St'
      };

      expect(() => validateCandidateData(candidateWithInvalidPhone)).toThrow('Invalid phone');
    });

    it('should accept valid phone formats', () => {
      const validPhones = ['612345678', '712345678', '912345678'];
      
      validPhones.forEach(phone => {
        const candidate = {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: phone,
          address: '123 Main St'
        };

        expect(() => validateCandidateData(candidate)).not.toThrow();
      });
    });

    it('should accept empty phone', () => {
      const candidateWithoutPhone = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        address: '123 Main St'
      };

      expect(() => validateCandidateData(candidateWithoutPhone)).not.toThrow();
    });

    it('should accept empty address', () => {
      const candidateWithoutAddress = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678'
      };

      expect(() => validateCandidateData(candidateWithoutAddress)).not.toThrow();
    });
  });
});
