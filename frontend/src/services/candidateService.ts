const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export interface UpdateCandidateStageRequest {
  applicationId: string;
  currentInterviewStep: string;
}

export interface UpdateCandidateStageResponse {
  message: string;
  data: {
    id: number;
    positionId: number;
    candidateId: number;
    applicationDate: string;
    currentInterviewStep: number;
    notes: string | null;
    interviews: any[];
  };
}

export class CandidateService {
  static async updateCandidateStage(
    candidateId: string, 
    request: UpdateCandidateStageRequest
  ): Promise<UpdateCandidateStageResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/candidates/${candidateId}/stage`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorData.message || 'Unknown error'}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error updating candidate stage:', error);
      throw error;
    }
  }

  static async getCandidatesByPosition(positionId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/position/${positionId}/candidates`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching candidates:', error);
      throw error;
    }
  }

  static async getInterviewFlow(positionId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/position/${positionId}/interviewflow`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching interview flow:', error);
      throw error;
    }
  }
}
