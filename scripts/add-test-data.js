const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:3010';

// Datos de candidatos basados en el formato del README
const testCandidates = [
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com", 
    "phone": "555-0101",
    "address": "123 Main St, Tech City",
    "educations": [
      {
        "institution": "Stanford University",
        "title": "Computer Science",
        "startDate": "2015-09-01",
        "endDate": "2019-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Google",
        "position": "Senior Software Engineer",
        "description": "Backend development with Node.js and Go",
        "startDate": "2019-07-01",
        "endDate": "2023-12-31"
      }
    ],
    "cv": {
      "filePath": "uploads/john-doe-cv.pdf",
      "fileType": "application/pdf"
    }
  },
  {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "phone": "555-0102", 
    "address": "456 Oak Ave, Developer Hills",
    "educations": [
      {
        "institution": "MIT",
        "title": "Software Engineering",
        "startDate": "2017-09-01",
        "endDate": "2021-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Microsoft",
        "position": "Junior Developer",
        "description": "Android development with Java and Kotlin",
        "startDate": "2021-08-01",
        "endDate": "2024-01-31"
      }
    ],
    "cv": {
      "filePath": "uploads/jane-smith-cv.pdf", 
      "fileType": "application/pdf"
    }
  },
  {
    "firstName": "Carlos",
    "lastName": "García",
    "email": "carlos.garcia@example.com",
    "phone": "555-0103",
    "address": "789 Pine St, Innovation District", 
    "educations": [
      {
        "institution": "UC Berkeley",
        "title": "Business Administration",
        "startDate": "2014-09-01",
        "endDate": "2018-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Apple",
        "position": "Product Manager",
        "description": "Product strategy and roadmap development",
        "startDate": "2018-09-01",
        "endDate": "2023-08-31"
      }
    ],
    "cv": {
      "filePath": "uploads/carlos-garcia-cv.pdf",
      "fileType": "application/pdf"
    }
  },
  {
    "firstName": "Maria",
    "lastName": "Rodriguez",
    "email": "maria.rodriguez@example.com",
    "phone": "555-0104",
    "address": "321 Elm St, Frontend Valley",
    "educations": [
      {
        "institution": "UCLA",
        "title": "Computer Science",
        "startDate": "2018-09-01",
        "endDate": "2022-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Facebook",
        "position": "Frontend Developer",
        "description": "React and TypeScript development",
        "startDate": "2022-07-01",
        "endDate": "2024-01-31"
      }
    ],
    "cv": {
      "filePath": "uploads/maria-rodriguez-cv.pdf",
      "fileType": "application/pdf"
    }
  },
  {
    "firstName": "Alex",
    "lastName": "Johnson",
    "email": "alex.johnson@example.com",
    "phone": "555-0105",
    "address": "654 Cedar Ave, DevOps City",
    "educations": [
      {
        "institution": "Georgia Tech",
        "title": "Systems Engineering",
        "startDate": "2016-09-01",
        "endDate": "2020-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Amazon",
        "position": "DevOps Engineer",
        "description": "AWS infrastructure and CI/CD pipelines",
        "startDate": "2020-08-01",
        "endDate": "2024-02-29"
      }
    ],
    "cv": {
      "filePath": "uploads/alex-johnson-cv.pdf",
      "fileType": "application/pdf"
    }
  },
  {
    "firstName": "Sarah",
    "lastName": "Wilson",
    "email": "sarah.wilson@example.com", 
    "phone": "555-0106",
    "address": "987 Maple Dr, Design District",
    "educations": [
      {
        "institution": "Art Center",
        "title": "Interaction Design",
        "startDate": "2017-09-01",
        "endDate": "2021-06-15"
      }
    ],
    "workExperiences": [
      {
        "company": "Adobe",
        "position": "UX Designer",
        "description": "User experience design for creative tools",
        "startDate": "2021-09-01",
        "endDate": "2024-03-31"
      }
    ],
    "cv": {
      "filePath": "uploads/sarah-wilson-cv.pdf",
      "fileType": "application/pdf"
    }
  }
];

async function addCandidates() {
  console.log('🚀 Agregando candidatos de prueba al backend...\n');
  
  for (let i = 0; i < testCandidates.length; i++) {
    const candidate = testCandidates[i];
    
    try {
      console.log(`📝 Agregando: ${candidate.firstName} ${candidate.lastName}`);
      
      const response = await fetch(`${API_BASE_URL}/candidates`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(candidate)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✅ Candidato agregado con ID: ${result.id || 'N/A'}`);
      } else {
        const error = await response.text();
        console.log(`❌ Error: ${response.status} - ${error}`);
      }
    } catch (error) {
      console.log(`❌ Error de conexión: ${error.message}`);
    }
    
    console.log(''); // Línea en blanco
  }
  
  console.log('🎉 ¡Proceso completado!');
  console.log('\n🔍 Puedes verificar los candidatos en:');
  console.log(`   GET ${API_BASE_URL}/candidates`);
}

// Ejecutar el script
addCandidates().catch(console.error);
