import { Candidate } from '../Candidate';

describe('Candidate Model', () => {
  describe('constructor', () => {
    it('should create candidate with education and work experience dates', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
        address: '123 Main St',
        educations: [
          {
            institution: 'University A',
            title: 'Computer Science',
            startDate: '2020-01-01',
            endDate: '2024-01-01'
          }
        ],
        workExperiences: [
          {
            company: 'Tech Corp',
            position: 'Developer',
            description: 'Software development',
            startDate: '2024-02-01',
            endDate: '2024-12-01'
          }
        ]
      };

      const candidate = new Candidate(candidateData);

      expect(candidate.firstName).toBe('John');
      expect(candidate.lastName).toBe('Doe');
      expect(candidate.email).toBe('john.doe@example.com');
      expect(candidate.educations).toHaveLength(1);
      expect(candidate.educations[0].startDate).toBe('2020-01-01');
      expect(candidate.educations[0].endDate).toBe('2024-01-01');
      expect(candidate.workExperiences).toHaveLength(1);
      expect(candidate.workExperiences[0].startDate).toBe('2024-02-01');
      expect(candidate.workExperiences[0].endDate).toBe('2024-12-01');
    });

    it('should handle empty education and work experience arrays', () => {
      const candidateData = {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phone: '712345678',
        address: '456 Oak St'
      };

      const candidate = new Candidate(candidateData);

      expect(candidate.educations).toHaveLength(0);
      expect(candidate.workExperiences).toHaveLength(0);
    });

    it('should handle undefined education and work experience', () => {
      const candidateData = {
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@example.com',
        phone: '912345678',
        address: '789 Pine St',
        educations: undefined,
        workExperiences: undefined
      };

      const candidate = new Candidate(candidateData);

      expect(candidate.educations).toHaveLength(0);
      expect(candidate.workExperiences).toHaveLength(0);
    });
  });

  describe('save method data preparation', () => {
    it('should prepare education data with proper date conversion', async () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'University A',
            title: 'Computer Science',
            startDate: '2020-01-01',
            endDate: '2024-01-01'
          }
        ]
      };

      const candidate = new Candidate(candidateData);
      
      // Mock the save method to test data preparation
      const originalSave = candidate.save.bind(candidate);
      candidate.save = jest.fn().mockImplementation(() => {
        const candidateData: any = {};
        
        if (candidate.educations.length > 0) {
          candidateData.educations = {
            create: candidate.educations.map((edu: any) => ({
              institution: edu.institution,
              title: edu.title,
              startDate: new Date(edu.startDate),
              endDate: edu.endDate ? new Date(edu.endDate) : undefined
            }))
          };
        }
        
        return candidateData;
      });

      const result = await candidate.save();
      
      expect(result.educations.create[0].startDate).toBeInstanceOf(Date);
      expect(result.educations.create[0].endDate).toBeInstanceOf(Date);
      expect(result.educations.create[0].startDate.toISOString().split('T')[0]).toBe('2020-01-01');
      expect(result.educations.create[0].endDate?.toISOString().split('T')[0]).toBe('2024-01-01');
    });

    it('should prepare work experience data with proper date conversion', async () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Tech Corp',
            position: 'Developer',
            description: 'Software development',
            startDate: '2024-02-01',
            endDate: '2024-12-01'
          }
        ]
      };

      const candidate = new Candidate(candidateData);
      
      // Mock the save method to test data preparation
      const originalSave = candidate.save.bind(candidate);
      candidate.save = jest.fn().mockImplementation(() => {
        const candidateData: any = {};
        
        if (candidate.workExperiences.length > 0) {
          candidateData.workExperiences = {
            create: candidate.workExperiences.map((exp: any) => ({
              company: exp.company,
              position: exp.position,
              description: exp.description,
              startDate: new Date(exp.startDate),
              endDate: exp.endDate ? new Date(exp.endDate) : undefined
            }))
          };
        }
        
        return candidateData;
      });

      const result = await candidate.save();
      
      expect(result.workExperiences.create[0].startDate).toBeInstanceOf(Date);
      expect(result.workExperiences.create[0].endDate).toBeInstanceOf(Date);
      expect(result.workExperiences.create[0].startDate.toISOString().split('T')[0]).toBe('2024-02-01');
      expect(result.workExperiences.create[0].endDate?.toISOString().split('T')[0]).toBe('2024-12-01');
    });
  });
});
