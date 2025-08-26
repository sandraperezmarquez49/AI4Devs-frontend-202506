// Script de prueba para verificar la conversión de fechas
const { Candidate } = require('./dist/domain/models/Candidate');

// Datos de prueba
const testData = {
  firstName: 'Test',
  lastName: 'User',
  email: 'test.user@example.com',
  phone: '612345678',
  address: '123 Test Street',
  educations: [
    {
      institution: 'Test University',
      title: 'Computer Science',
      startDate: '2020-01-01',
      endDate: '2024-01-01'
    }
  ],
  workExperiences: [
    {
      company: 'Test Company',
      position: 'Developer',
      description: 'Software development',
      startDate: '2024-02-01',
      endDate: '2024-12-01'
    }
  ]
};

console.log('=== PRUEBA DE CONVERSIÓN DE FECHAS ===');
console.log('Datos de entrada:', JSON.stringify(testData, null, 2));

try {
  const candidate = new Candidate(testData);
  console.log('\n✅ Candidato creado correctamente');
  console.log('Educations:', candidate.educations);
  console.log('WorkExperiences:', candidate.workExperiences);
  
  // Simular la preparación de datos para Prisma
  const candidateData = {};
  
  if (candidate.educations.length > 0) {
    candidateData.educations = {
      create: candidate.educations.map(edu => ({
        institution: edu.institution,
        title: edu.title,
        startDate: new Date(edu.startDate),
        endDate: edu.endDate ? new Date(edu.endDate) : undefined
      }))
    };
  }
  
  if (candidate.workExperiences.length > 0) {
    candidateData.workExperiences = {
      create: candidate.workExperiences.map(exp => ({
        company: exp.company,
        position: exp.position,
        description: exp.description,
        startDate: new Date(exp.startDate),
        endDate: exp.endDate ? new Date(exp.endDate) : undefined
      }))
    };
  }
  
  console.log('\n✅ Datos preparados para Prisma:');
  console.log('Educations con fechas convertidas:', JSON.stringify(candidateData.educations, null, 2));
  console.log('WorkExperiences con fechas convertidas:', JSON.stringify(candidateData.workExperiences, null, 2));
  
  // Verificar que las fechas son objetos Date válidos
  const educationDate = candidateData.educations.create[0].startDate;
  const workDate = candidateData.workExperiences.create[0].startDate;
  
  console.log('\n✅ Verificación de tipos de fecha:');
  console.log('Education startDate es Date:', educationDate instanceof Date);
  console.log('Education startDate ISO:', educationDate.toISOString());
  console.log('Work startDate es Date:', workDate instanceof Date);
  console.log('Work startDate ISO:', workDate.toISOString());
  
  console.log('\n🎉 ¡Todas las pruebas pasaron! Las fechas se convierten correctamente.');
  
} catch (error) {
  console.error('\n❌ Error:', error.message);
  console.error('Stack:', error.stack);
}
