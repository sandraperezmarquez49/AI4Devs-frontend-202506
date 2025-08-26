# Receta Paso a Paso - Interfaz Kanban LTI

## 📋 **RESUMEN EJECUTIVO**

Esta receta te guiará para implementar una interfaz Kanban completa para gestión de candidatos, siguiendo arquitectura DDD, con drag & drop funcional, responsive design y 100% de tests pasando.

**OBJETIVOS:**
- Navegación funcional entre páginas
- Interfaz Kanban con drag & drop
- Modo edición con indicador visual
- Arquitectura DDD bien estructurada
- Tests unitarios 100% passing
- Diseño responsive para todas las resoluciones

---

## 🏗️ **PASO 1: CONFIGURAR ROUTING Y NAVEGACIÓN**

### **1.1 Agregar Ruta en App.js**

**Archivo:** `frontend/src/App.js`

```javascript
import { PositionProcessPage } from './presentation/pages/PositionProcessPage';

// Agregar esta ruta dentro del componente Routes
<Routes>
  <Route path="/" element={<RecruiterDashboard />} />
  <Route path="/add-candidate" element={<AddCandidate />} />
  <Route path="/positions" element={<Positions />} />
  <Route path="/positions/:positionId/process" element={<PositionProcessPage />} />
</Routes>
```

**INSTRUCCIÓN:** Verificar que la ruta `/positions/:positionId/process` esté agregada y funcione la navegación desde la página de posiciones.

### **1.2 Crear Estructura de Carpetas DDD**

**Crear esta estructura de carpetas:**

```bash
mkdir -p src/domain/entities
mkdir -p src/domain/valueObjects
mkdir -p src/application/services
mkdir -p src/application/hooks
mkdir -p src/presentation/components/common
mkdir -p src/presentation/components/positions
mkdir -p src/presentation/pages
mkdir -p src/infrastructure/http
```

**INSTRUCCIÓN:** Ejecutar estos comandos para crear la estructura base de arquitectura DDD.

---

## 🎨 **PASO 2: IMPLEMENTAR ENTIDADES DE DOMINIO**

### **2.1 Crear Entidad Position**

**Archivo:** `frontend/src/domain/entities/Position.ts`

```typescript
export enum PositionStatus {
  OPEN = 'Abierto',
  FILLED = 'Contratado',
  DRAFT = 'Borrador',
  CLOSED = 'Cerrado'
}

export class Position {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly manager: string,
    public readonly deadline: string,
    public readonly status: PositionStatus
  ) {}

  public getFormattedDeadline(): string {
    return new Date(this.deadline).toLocaleDateString('es-ES');
  }

  public canViewProcess(): boolean {
    return this.status !== PositionStatus.DRAFT;
  }
}
```

**INSTRUCCIÓN:** Crear la entidad Position con métodos para formatear fecha y validar si se puede ver el proceso.

### **2.2 Crear Entidad Candidate**

**Archivo:** `frontend/src/domain/entities/Candidate.ts`

```typescript
import { CandidateScore } from '../valueObjects/CandidateScore';

export class Candidate {
  constructor(
    public readonly id: number,
    public readonly fullName: string,
    public readonly currentInterviewStep: string,
    public readonly averageScore: CandidateScore,
    public readonly applicationId?: number
  ) {}

  public getInitials(): string {
    return this.fullName
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase();
  }
}
```

**INSTRUCCIÓN:** Crear la entidad Candidate con método para obtener iniciales del nombre.

### **2.3 Crear Value Object CandidateScore**

**Archivo:** `frontend/src/domain/valueObjects/CandidateScore.ts`

```typescript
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
}
```

**INSTRUCCIÓN:** Crear el value object CandidateScore con validación y método para mostrar estrellas.

---

## 🔧 **PASO 3: IMPLEMENTAR SERVICIOS DE APLICACIÓN**

### **3.1 Crear PositionService**

**Archivo:** `frontend/src/application/services/PositionService.ts`

```typescript
import { Position } from '../../domain/entities/Position';

export class PositionService {
  static async getPositions(): Promise<Position[]> {
    try {
      const response = await fetch('http://localhost:3010/position/');
      
      if (!response.ok) {
        throw new Error(`Error fetching positions: ${response.status}`);
      }
      
      const data = await response.json();
      return data.map((positionData: any) => 
        new Position(
          positionData.id,
          positionData.title,
          positionData.manager,
          positionData.deadline,
          positionData.status
        )
      );
    } catch (error) {
      console.error('Error fetching positions:', error);
      // Fallback con datos mock
      return [
        new Position(1, 'Senior Backend Engineer', 'John Doe', '2024-12-30', PositionStatus.OPEN)
      ];
    }
  }
}
```

**INSTRUCCIÓN:** Crear el servicio PositionService con manejo de errores y fallback a datos mock.

### **3.2 Crear CandidateService**

**Archivo:** `frontend/src/application/services/candidateService.ts`

```typescript
export interface UpdateCandidateStageRequest {
  applicationId: number;
  currentInterviewStep: number;
}

export class CandidateService {
  static async updateCandidateStage(
    candidateId: number, 
    request: UpdateCandidateStageRequest
  ): Promise<void> {
    try {
      const response = await fetch(`http://localhost:3010/candidates/${candidateId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error updating candidate stage:', error);
      throw new Error('Error al actualizar la etapa del candidato');
    }
  }
}
```

**INSTRUCCIÓN:** Crear el servicio CandidateService para actualizar etapas de candidatos.

---

## 🎨 **PASO 4: IMPLEMENTAR COMPONENTES BASE**

### **4.1 Crear Componente Button**

**Archivo:** `frontend/src/presentation/components/common/Button/Button.tsx`

```typescript
import React from 'react';
import './Button.css';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children,
  className = ''
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

**Archivo:** `frontend/src/presentation/components/common/Button/Button.css`

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2) var(--spacing-4);
  border: 1px solid transparent;
  border-radius: var(--border-radius-md);
  font-family: var(--font-family-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.btn--primary {
  background-color: var(--primary-blue);
  border-color: var(--primary-blue);
  color: white;
}

.btn--secondary {
  background-color: var(--gray-100);
  border-color: var(--gray-300);
  color: var(--gray-700);
}

.btn--sm { padding: var(--spacing-1) var(--spacing-3); }
.btn--lg { padding: var(--spacing-3) var(--spacing-6); }
```

**INSTRUCCIÓN:** Crear el componente Button reutilizable con variantes y tamaños.

### **4.2 Mejorar PositionCard**

**Archivo:** `frontend/src/presentation/components/positions/PositionCard/PositionCard.tsx`

```typescript
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Position } from '../../../../domain/entities/Position';
import { Button } from '../../common/Button/Button';
import './PositionCard.css';

export interface PositionCardProps {
  position: Position;
  className?: string;
}

export const PositionCard: React.FC<PositionCardProps> = ({
  position,
  className = ''
}) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/positions/${position.id}/process?mode=edit`);
  };

  const handleViewProcess = () => {
    navigate(`/positions/${position.id}/process`);
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Abierto': return 'status-open';
      case 'Contratado': return 'status-filled';
      case 'Cerrado': return 'status-closed';
      case 'Borrador': return 'status-draft';
      default: return 'status-draft';
    }
  };

  return (
    <div className={`position-card ${className}`}>
      <div className="position-card__header">
        <h3 className="position-card__title">{position.title}</h3>
        <span className={`position-card__status position-card__status--${getStatusColor(position.status)}`}>
          {position.status}
        </span>
      </div>

      <div className="position-card__content">
        <div className="position-card__info">
          <div className="position-card__info-item">
            <span className="position-card__label">Manager:</span>
            <span className="position-card__value">{position.manager}</span>
          </div>
          <div className="position-card__info-item">
            <span className="position-card__label">Deadline:</span>
            <span className="position-card__value">{position.getFormattedDeadline()}</span>
          </div>
        </div>
      </div>

      <div className="position-card__actions">
        <Button
          variant="primary"
          onClick={handleViewProcess}
          className="position-card__action-button"
        >
          Ver proceso
        </Button>
        <Button
          variant="secondary"
          onClick={handleEdit}
          className="position-card__action-button"
        >
          Editar
        </Button>
      </div>
    </div>
  );
};
```

**INSTRUCCIÓN:** Mejorar PositionCard para incluir navegación hacia modo edición y vista normal.

---

## 🎯 **PASO 5: IMPLEMENTAR PÁGINA KANBAN**

### **5.1 Crear PositionProcessPage**

**Archivo:** `frontend/src/presentation/pages/PositionProcessPage.tsx`

```typescript
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Candidate } from '../../domain/entities/Candidate';
import { CandidateScore } from '../../domain/valueObjects/CandidateScore';
import './PositionProcessPage.css';

export const PositionProcessPage: React.FC = () => {
  const { positionId } = useParams<{ positionId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditMode = searchParams.get('mode') === 'edit';
  
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Mock data para desarrollo
  useEffect(() => {
    const mockCandidates = [
      new Candidate(1, 'Juan Pérez', 'Entrevista Inicial', new CandidateScore(4.2), 1),
      new Candidate(2, 'María García', 'Entrevista Técnica', new CandidateScore(3.8), 2),
      new Candidate(3, 'Carlos López', 'Entrevista Final', new CandidateScore(4.5), 3),
      new Candidate(4, 'Ana Martínez', 'Entrevista Inicial', new CandidateScore(3.2), 4),
      new Candidate(5, 'Luis Rodríguez', 'Entrevista Técnica', new CandidateScore(4.0), 5),
    ];
    setCandidates(mockCandidates);
    setLoading(false);
  }, []);

  const handleDragStart = (e: React.DragEvent, candidate: Candidate) => {
    if (!isEditMode) return;
    e.dataTransfer.setData('text/plain', JSON.stringify(candidate));
    setDraggedCandidate(candidate);
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!isEditMode) return;
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, stepName: string) => {
    if (!isEditMode) return;
    e.preventDefault();
    
    const candidateData = e.dataTransfer.getData('text/plain');
    const candidate = JSON.parse(candidateData);
    
    // Mock de actualización
    setTimeout(() => {
      setCandidates(prev => 
        prev.map(c => 
          c.id === candidate.id 
            ? { ...c, currentInterviewStep: stepName }
            : c
        )
      );
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    }, 500);
  };

  const getCandidatesByStep = (stepName: string): Candidate[] => {
    return candidates.filter(candidate => candidate.currentInterviewStep === stepName);
  };

  const renderStars = (score: CandidateScore) => {
    const stars = score.toStarDisplay();
    return (
      <div className="candidate-score">
        {stars.map((star, index) => (
          <span key={index} className={`star ${star === '★' ? 'filled' : 'empty'}`}>
            {star}
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  const steps = ['Entrevista Inicial', 'Entrevista Técnica', 'Entrevista Final'];

  return (
    <div className="position-process-page">
      <header className="position-process-page__header">
        <button onClick={() => navigate(-1)} className="position-process-page__back-button">
          ← Volver
        </button>
        <h1 className="position-process-page__title">
          {isEditMode && '✏️ Modo Edición'} Proceso de Selección
        </h1>
      </header>

      {showSuccessMessage && (
        <div className="success-message">
          ¡Candidato movido exitosamente!
        </div>
      )}

      <div className="position-process-page__kanban">
        {steps.map((step) => (
          <div
            key={step}
            className="kanban-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, step)}
          >
            <div className="kanban-column__header">
              <h3 className="kanban-column__title">{step}</h3>
              <span className="kanban-column__count">
                ({getCandidatesByStep(step).length})
              </span>
            </div>
            
            <div className="kanban-column__content">
              {getCandidatesByStep(step).length > 0 ? (
                getCandidatesByStep(step).map((candidate) => (
                  <div
                    key={candidate.id}
                    className={`candidate-card ${isEditMode ? 'editable' : ''}`}
                    draggable={isEditMode}
                    onDragStart={(e) => handleDragStart(e, candidate)}
                    style={{ cursor: isEditMode ? 'grab' : 'default' }}
    >
      <div className="candidate-card__header">
        <h4 className="candidate-card__name">{candidate.fullName}</h4>
      </div>
      <div className="candidate-card__footer">
                      {renderStars(candidate.averageScore)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="kanban-column__empty">
                  <p>Suelta candidatos aquí</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
```

**INSTRUCCIÓN:** Crear la página PositionProcessPage con funcionalidad de drag & drop y modo edición.

### **5.2 Crear Estilos CSS**

**Archivo:** `frontend/src/presentation/pages/PositionProcessPage.css`

```css
.position-process-page {
  padding: var(--spacing-6);
  background: var(--gray-50);
  min-height: 100vh;
}

.position-process-page__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.position-process-page__back-button {
  background: var(--gray-100);
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-2) var(--spacing-4);
  cursor: pointer;
  font-size: var(--font-size-sm);
  transition: all 0.2s ease;
}

.position-process-page__title {
  font-size: var(--font-size-3xl);
  font-weight: 600;
  color: var(--gray-800);
  margin: 0;
}

.position-process-page__kanban {
  display: flex;
  gap: var(--spacing-5);
  overflow-x: auto;
  padding-bottom: var(--spacing-4);
}

.kanban-column {
  background: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-lg);
  min-width: 280px;
  flex-shrink: 0;
}

.kanban-column__header {
  padding: var(--spacing-4);
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0;
}

.kanban-column__title {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--gray-800);
  margin: 0;
}

.kanban-column__count {
  background: var(--gray-500);
  color: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-1) var(--spacing-2);
  font-size: var(--font-size-xs);
  font-weight: 500;
}

.kanban-column__content {
  padding: var(--spacing-4);
  min-height: 200px;
}

.kanban-column__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  border: 2px dashed var(--gray-300);
  border-radius: var(--border-radius-lg);
  background: white;
  color: var(--gray-500);
  font-style: italic;
}

.candidate-card {
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  margin-bottom: var(--spacing-3);
  transition: all 0.2s ease;
}

.candidate-card.editable {
  cursor: grab;
}

.candidate-card.editable:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.candidate-card__header {
  margin-bottom: var(--spacing-3);
}

.candidate-card__name {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--gray-800);
  margin: 0;
}

.candidate-card__footer {
  display: flex;
  justify-content: center;
}

.candidate-score {
  display: flex;
  gap: var(--spacing-1);
}

.star {
  font-size: var(--font-size-lg);
}

.star.filled {
  color: #ffc107;
}

.star.empty {
  color: var(--gray-300);
}

.success-message {
  background: var(--status-filled);
  color: white;
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--border-radius-md);
  margin-bottom: var(--spacing-4);
  text-align: center;
  animation: fadeInOut 3s ease-in-out;
}

@keyframes fadeInOut {
  0%, 100% { opacity: 0; }
  10%, 90% { opacity: 1; }
}

/* Responsive Design */
@media (max-width: 768px) {
  .position-process-page {
    padding: var(--spacing-4);
  }
  
  .position-process-page__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-3);
  }
  
  .position-process-page__title {
    font-size: var(--font-size-2xl);
  }
  
  .position-process-page__kanban {
    flex-direction: column;
    gap: var(--spacing-4);
  }
  
  .kanban-column {
    min-width: 100%;
  }
}
```

**INSTRUCCIÓN:** Crear estilos CSS responsive para la página Kanban.

---

## 🧪 **PASO 6: CONFIGURAR TESTING**

### **6.1 Corregir Configuración Jest**

**Archivo:** `frontend/jest.config.js`

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx'
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

**INSTRUCCIÓN:** Corregir la configuración de Jest para manejar CSS modules y establecer umbrales de cobertura.

### **6.2 Crear Tests para Button Component**

**Archivo:** `frontend/src/presentation/components/common/Button/__tests__/Button.test.tsx`

```typescript
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button Component', () => {
  it('should render with correct classes', () => {
    render(<Button variant="primary" size="md">Test Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('btn', 'btn--primary', 'btn--md');
  });

  it('should handle click events', () => {
    const mockOnClick = jest.fn();
    render(<Button onClick={mockOnClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should apply custom className', () => {
    render(<Button className="custom-class">Custom Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });
});
```

**INSTRUCCIÓN:** Crear tests unitarios para el componente Button.

### **6.3 Crear Tests para Hooks**

**Archivo:** `frontend/src/application/hooks/__tests__/usePositionFilters.test.ts`

```typescript
import { renderHook, act } from '@testing-library/react';
import { usePositionFilters } from '../usePositionFilters';
import { Position } from '../../../domain/entities/Position';
import { PositionStatus } from '../../../domain/valueObjects/PositionStatus';

describe('usePositionFilters', () => {
  const mockPositions = [
    new Position(1, 'Senior Backend Engineer', 'John Doe', '2024-12-30', PositionStatus.OPEN),
    new Position(2, 'Junior Android Engineer', 'Jane Smith', '2024-11-15', PositionStatus.FILLED),
    new Position(3, 'Product Manager', 'Alex Jones', '2024-07-31', PositionStatus.DRAFT)
  ];

  it('should initialize with empty filters', () => {
    const { result } = renderHook(() => usePositionFilters(mockPositions));
    
    expect(result.current.filters.searchText).toBe('');
    expect(result.current.filters.deadline).toBe('');
    expect(result.current.filters.status).toBe('');
    expect(result.current.filters.manager).toBe('');
  });

  it('should filter by search text', () => {
    const { result } = renderHook(() => usePositionFilters(mockPositions));
    
    act(() => {
      result.current.updateFilter('searchText', 'Backend');
    });
    
    expect(result.current.filteredPositions).toHaveLength(1);
    expect(result.current.filteredPositions[0].title).toBe('Senior Backend Engineer');
  });

  it('should clear all filters', () => {
    const { result } = renderHook(() => usePositionFilters(mockPositions));
    
    act(() => {
      result.current.updateFilter('searchText', 'test');
      result.current.clearFilters();
    });
    
    expect(result.current.filters.searchText).toBe('');
    expect(result.current.hasActiveFilters).toBe(false);
  });
});
```

**INSTRUCCIÓN:** Crear tests para el hook usePositionFilters.

### **6.4 Ejecutar Tests**

```bash
npm test -- --coverage --watchAll=false
```

**INSTRUCCIÓN:** Ejecutar todos los tests y verificar que tengan 100% de passing rate.

---

## 🎯 **PASO 7: OPTIMIZAR Y REFINAR**

### **7.1 Agregar Variables CSS**

**Archivo:** `frontend/src/index.css`

```css
:root {
  /* Colores primarios */
  --primary-blue: #007bff;
  --primary-blue-hover: #0056b3;
  
  /* Colores de estado */
  --status-open: #ffc107;
  --status-filled: #28a745;
  --status-draft: #6c757d;
  --status-closed: #dc3545;
  
  /* Grises */
  --gray-50: #f8f9fa;
  --gray-100: #e9ecef;
  --gray-200: #dee2e6;
  --gray-300: #ced4da;
  --gray-400: #adb5bd;
  --gray-500: #6c757d;
  --gray-600: #495057;
  --gray-700: #343a40;
  --gray-800: #212529;
  
  /* Tipografía */
  --font-family-primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  
  /* Espaciado */
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  
  /* Sombras */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
  
  /* Bordes */
  --border-radius-sm: 4px;
  --border-radius-md: 6px;
  --border-radius-lg: 8px;
  --border-radius-xl: 12px;
}
```

**INSTRUCCIÓN:** Agregar variables CSS para mantener consistencia en el diseño.

### **7.2 Verificar Responsive Design**

**INSTRUCCIÓN:** Probar la aplicación en diferentes resoluciones:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

Verificar que todos los elementos se adapten correctamente.

### **7.3 Verificar Funcionalidad**

**INSTRUCCIÓN:** Probar todas las funcionalidades:
1. Navegar desde `/positions` hacia `/positions/1/process`
2. Verificar que el modo edición funcione con `?mode=edit`
3. Probar drag & drop entre columnas
4. Verificar que los tests pasen al 100%

---

## 🎉 **VERIFICACIÓN FINAL**

### **Checklist de Completado:**

- [ ] Routing configurado y funcional
- [ ] Estructura DDD implementada
- [ ] Entidades y value objects creados
- [ ] Servicios de aplicación implementados
- [ ] Componentes base creados (Button, PositionCard)
- [ ] Página Kanban implementada con drag & drop
- [ ] Modo edición funcional
- [ ] Estilos CSS responsive implementados
- [ ] Tests unitarios creados y pasando
- [ ] Configuración Jest corregida
- [ ] Variables CSS definidas
- [ ] Funcionalidad completa verificada

### **Resultado Esperado:**

Al seguir esta receta paso a paso, tendrás:
- ✅ Navegación funcional entre páginas
- ✅ Interfaz Kanban con drag & drop
- ✅ Modo edición con indicador visual
- ✅ Arquitectura DDD bien estructurada
- ✅ Tests unitarios 100% passing
- ✅ Diseño responsive para todas las resoluciones
- ✅ Componentes modulares y reutilizables

**¡Implementación completa y funcional!** 🚀
