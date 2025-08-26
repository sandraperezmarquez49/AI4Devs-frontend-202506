import { PrismaClient } from '@prisma/client';
import { Position } from '../../domain/models/Position';

const prisma = new PrismaClient();

const calculateAverageScore = (interviews: any[]) => {
    if (interviews.length === 0) return 0;
    const totalScore = interviews.reduce((acc, interview) => acc + (interview.score || 0), 0);
    return totalScore / interviews.length;
};

export const getCandidatesByPositionService = async (positionId: number) => {
    try {
        const applications = await prisma.application.findMany({
            where: { positionId },
            include: {
                candidate: true,
                interviews: true,
                interviewStep: true
            }
        });

        return applications.map(app => ({
            fullName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: app.interviewStep.name,
            averageScore: calculateAverageScore(app.interviews),
            id: app.candidate.id,
            applicationId: app.id
        }));
    } catch (error) {
        console.error('Error retrieving candidates by position:', error);
        throw new Error('Error retrieving candidates by position');
    }
};

export const getInterviewFlowByPositionService = async (positionId: number) => {
    try {
        const position = await prisma.position.findUnique({
            where: { id: positionId },
            include: {
                interviewFlow: {
                    include: {
                        interviewSteps: {
                            include: {
                                interviewType: true
                            }
                        }
                    }
                }
            }
        });

        if (!position) {
            throw new Error('Position not found');
        }

        return {
            interviewFlow: {
                positionName: position.title,
                interviewFlow: position.interviewFlow
            }
        };
    } catch (error) {
        console.error('Error retrieving interview flow by position:', error);
        throw new Error('Error retrieving interview flow by position');
    }
};

export const getAllPositionsService = async () => {
    try {
        const positions = await prisma.position.findMany({
            include: {
                company: true,
                interviewFlow: {
                    include: {
                        interviewSteps: true
                    }
                }
            }
        });

        return positions.map(position => ({
            id: position.id,
            title: position.title,
            description: position.description,
            status: position.status,
            location: position.location,
            company: position.company.name,
            applicationDeadline: position.applicationDeadline,
            interviewStepsCount: position.interviewFlow.interviewSteps.length
        }));
    } catch (error) {
        console.error('Error retrieving all positions:', error);
        throw new Error('Error retrieving all positions');
    }
};
