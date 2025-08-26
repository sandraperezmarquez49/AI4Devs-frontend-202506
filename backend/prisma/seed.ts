import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create Companies
  const company1 = await prisma.company.create({
    data: {
      name: 'LTI',
    },
  });

  // Create Interview Flows
  const interviewFlow1 = await prisma.interviewFlow.create({
    data: {
      description: 'Standard development interview process',
    },
  });

  const interviewFlow2 = await prisma.interviewFlow.create({
    data: {
      description: 'Data science interview process',
    },
  });

  // Create Positions
  const position1 = await prisma.position.create({
    data: {
      title: 'Senior Backend Engineer',
      description: 'Develop and maintain software applications.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'Full-stack development',
      companyId: company1.id,
      interviewFlowId: interviewFlow1.id,
      salaryMin: 50000,
      salaryMax: 80000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off',
      contactInfo: 'hr@lti.com',
      requirements: '3+ years of experience in software development, knowledge in React and Node.js',
      responsibilities: 'Develop, test, and maintain software solutions.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-12-31')
    },
  });

  const position2 = await prisma.position.create({
    data: {
      title: 'Junior Android Engineer',
      description: 'Develop Android applications and mobile solutions.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'Android development with Java and Kotlin',
      companyId: company1.id,
      interviewFlowId: interviewFlow2.id,
      salaryMin: 45000,
      salaryMax: 70000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off',
      contactInfo: 'hr@lti.com',
      requirements: '1+ years of Android development, proficiency in Java/Kotlin, Android SDK',
      responsibilities: 'Develop and maintain Android applications.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-12-31')
    },
  });

  // Crear flujo de entrevista para posiciones adicionales
  const interviewFlow3 = await prisma.interviewFlow.create({
    data: {
      description: 'Product management interview process',
    },
  });

  const interviewFlow4 = await prisma.interviewFlow.create({
    data: {
      description: 'Frontend development interview process',
    },
  });

  const interviewFlow5 = await prisma.interviewFlow.create({
    data: {
      description: 'DevOps interview process',
    },
  });

  const interviewFlow6 = await prisma.interviewFlow.create({
    data: {
      description: 'UX design interview process',
    },
  });

  // Crear posiciones adicionales del mock del frontend
  const position3 = await prisma.position.create({
    data: {
      title: 'Product Manager',
      description: 'Lead product development and strategy.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'Product management and strategy',
      companyId: company1.id,
      interviewFlowId: interviewFlow3.id,
      salaryMin: 70000,
      salaryMax: 100000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off, Stock options',
      contactInfo: 'hr@lti.com',
      requirements: '5+ years of product management experience, strong analytical skills',
      responsibilities: 'Define product vision, roadmap, and strategy.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-07-31')
    },
  });

  const position4 = await prisma.position.create({
    data: {
      title: 'Frontend Developer',
      description: 'Develop user interfaces and frontend applications.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'Frontend development with React and modern frameworks',
      companyId: company1.id,
      interviewFlowId: interviewFlow4.id,
      salaryMin: 50000,
      salaryMax: 80000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off',
      contactInfo: 'hr@lti.com',
      requirements: '3+ years of frontend development, proficiency in React, TypeScript',
      responsibilities: 'Build responsive and accessible user interfaces.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-10-15')
    },
  });

  const position5 = await prisma.position.create({
    data: {
      title: 'DevOps Engineer',
      description: 'Manage infrastructure and deployment processes.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'DevOps and infrastructure management',
      companyId: company1.id,
      interviewFlowId: interviewFlow5.id,
      salaryMin: 60000,
      salaryMax: 90000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off',
      contactInfo: 'hr@lti.com',
      requirements: '3+ years of DevOps experience, knowledge of AWS, Docker, Kubernetes',
      responsibilities: 'Automate deployment processes and manage cloud infrastructure.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-09-30')
    },
  });

  const position6 = await prisma.position.create({
    data: {
      title: 'UX Designer',
      description: 'Design user experiences and interfaces.',
      status: 'Open',
      isVisible: true,
      location: 'Remote',
      jobDescription: 'User experience and interface design',
      companyId: company1.id,
      interviewFlowId: interviewFlow6.id,
      salaryMin: 55000,
      salaryMax: 85000,
      employmentType: 'Full-time',
      benefits: 'Health insurance, 401k, Paid time off',
      contactInfo: 'hr@lti.com',
      requirements: '3+ years of UX design experience, proficiency in Figma, Sketch',
      responsibilities: 'Create user-centered design solutions and prototypes.',
      companyDescription: 'LTI is a leading HR solutions provider.',
      applicationDeadline: new Date('2024-11-20')
    },
  });

  // Create Candidates
  const candidate1 = await prisma.candidate.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@gmail.com',
      phone: '1234567890',
      address: '123 Main St',
      educations: {
        create: [
          {
            institution: 'University A',
            title: 'BSc Computer Science',
            startDate: new Date('2015-09-01'),
            endDate: new Date('2019-06-01'),
          },
        ],
      },
      workExperiences: {
        create: [
          {
            company: 'Eventbrite',
            position: 'Software Developer',
            description: 'Developed web applications',
            startDate: new Date('2019-07-01'),
            endDate: new Date('2021-08-01'),
          },
        ],
      },
      resumes: {
        create: [
          {
            filePath: '/resumes/john_doe.pdf',
            fileType: 'application/pdf',
            uploadDate: new Date(),
          },
        ],
      },
    },
  });

  const candidate2 = await prisma.candidate.create({
    data: {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@gmail.com',
      phone: '0987654321',
      address: '456 Elm St',
      educations: {
        create: [
          {
            institution: 'Maryland',
            title: 'MSc Data Science',
            startDate: new Date('2016-09-01'),
            endDate: new Date('2020-06-01'),
          },
        ],
      },
      workExperiences: {
        create: [
          {
            company: 'Gitlab',
            position: 'Data Scientist',
            description: 'Analyzed data sets',
            startDate: new Date('2020-07-01'),
            endDate: new Date('2022-08-01'),
          },
        ],
      },
      resumes: {
        create: [
          {
            filePath: '/resumes/jane_smith.pdf',
            fileType: 'application/pdf',
            uploadDate: new Date(),
          },
        ],
      },
    },
  });

  const candidate3 = await prisma.candidate.create({
    data: {
      firstName: 'Carlos',
      lastName: 'García',
      email: 'carlos.garcia@example.com',
      phone: '1122334455',
      address: '789 Pine St',
      educations: {
        create: [
          {
            institution: 'Instituto Tecnológico',
            title: 'Ingeniería en Sistemas Computacionales',
            startDate: new Date('2017-01-01'),
            endDate: new Date('2021-12-01'),
          },
        ],
      },
      workExperiences: {
        create: [
          {
            company: 'Innovaciones Tech',
            position: 'Ingeniero de Software',
            description: 'Desarrollo y mantenimiento de aplicaciones de software',
            startDate: new Date('2022-01-01'),
            endDate: new Date('2023-01-01'),
          },
        ],
      },
      resumes: {
        create: [
          {
            filePath: '/resumes/carlos_garcia.pdf',
            fileType: 'application/pdf',
            uploadDate: new Date(),
          },
        ],
      },
    },
  });

  // Create Interview Types
  const interviewType1 = await prisma.interviewType.create({
    data: {
      name: 'HR Interview',
      description: 'Assess overall fit, tech stack, salary range and availability',
    },
  });

  const interviewType2 = await prisma.interviewType.create({
    data: {
      name: 'Technical Interview',
      description: 'Assess technical skills',
    },
  });

  const interviewType3 = await prisma.interviewType.create({
    data: {
      name: 'Hiring manager interview',
      description: 'Assess cultural fit and professional goals',
    },
  });

  

  // Create Interview Steps
  const interviewStep1 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Screening',
      orderIndex: 1,
    },
  });

  const interviewStep2 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType2.id,
      name: 'Technical Interview',
      orderIndex: 2,
    },
  });

  const interviewStep3 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType3.id,
      name: 'Manager Interview',
      orderIndex: 3,
    },
  });

  // Crear pasos de entrevista para las nuevas posiciones
  const interviewStep4 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow2.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Screening',
      orderIndex: 1,
    },
  });

  const interviewStep5 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow2.id,
      interviewTypeId: interviewType2.id,
      name: 'Technical Interview',
      orderIndex: 2,
    },
  });

  const interviewStep6 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow3.id,
      interviewTypeId: interviewType1.id,
      name: 'HR Interview',
      orderIndex: 1,
    },
  });

  const interviewStep7 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow3.id,
      interviewTypeId: interviewType3.id,
      name: 'Product Review',
      orderIndex: 2,
    },
  });

  const interviewStep8 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow4.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Screening',
      orderIndex: 1,
    },
  });

  const interviewStep9 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow4.id,
      interviewTypeId: interviewType2.id,
      name: 'Frontend Technical Interview',
      orderIndex: 2,
    },
  });

  const interviewStep10 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow5.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Screening',
      orderIndex: 1,
    },
  });

  const interviewStep11 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow5.id,
      interviewTypeId: interviewType2.id,
      name: 'DevOps Technical Interview',
      orderIndex: 2,
    },
  });

  const interviewStep12 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow6.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Screening',
      orderIndex: 1,
    },
  });

  const interviewStep13 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow6.id,
      interviewTypeId: interviewType2.id,
      name: 'Portfolio Review',
      orderIndex: 2,
    },
  });

  // Create Employees
  const employee1 = await prisma.employee.create({
    data: {
      companyId: company1.id,
      name: 'Alice Johnson',
      email: 'alice.johnson@lti.com',
      role: 'Interviewer',
    },
  });

  const employee2 = await prisma.employee.create({
    data: {
      companyId: company1.id,
      name: 'Bob Miller',
      email: 'bob.miller@lti.com',
      role: 'Hiring Manager',
    },
  });

  // Create Applications
  const application1 = await prisma.application.create({
    data: {
      positionId: position1.id,
      candidateId: candidate1.id,
      applicationDate: new Date(),
      currentInterviewStep: interviewStep2.id,
    },
  });

  const application2 = await prisma.application.create({
    data: {
      positionId: position2.id,
      candidateId: candidate1.id,
      applicationDate: new Date(),
      currentInterviewStep: interviewStep2.id,
    },
  });

  const application3 = await prisma.application.create({
    data: {
      positionId: position1.id,
      candidateId: candidate2.id,
      applicationDate: new Date(),
      currentInterviewStep: interviewStep2.id,
    },
  });

  const application4 = await prisma.application.create({
    data: {
      positionId: position1.id,
      candidateId: candidate3.id,
      applicationDate: new Date(),
      currentInterviewStep: interviewStep1.id,
    },
  });


  // Create Interviews
  await prisma.interview.createMany({
    data: [
      {
        applicationId: application1.id,
        interviewStepId: interviewStep1.id,
        employeeId: employee1.id,
        interviewDate: new Date(),
        result: 'Passed',
        score: 5,
        notes: 'Good technical skills',
      },
      {
        applicationId: application2.id,
        interviewStepId: interviewStep1.id,
        employeeId: employee1.id,
        interviewDate: new Date(),
        result: 'Passed',
        score: 5,
        notes: 'Excellent data analysis skills',
      },
      {
        applicationId: application3.id,
        interviewStepId: interviewStep1.id,
        employeeId: employee1.id,
        interviewDate: new Date(),
        result: 'Passed',
        score: 4,
        notes: 'Good technical skills',
      }
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
