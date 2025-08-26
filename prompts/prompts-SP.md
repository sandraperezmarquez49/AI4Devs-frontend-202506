IDE: Cursor
Agente: auto

### prompt-1: Configuración Completa del Entorno LTI
**Role**: Eres un DevOps Senior con experiencia en Node.js, React, PostgreSQL y Docker. Tu objetivo es establecer un entorno de desarrollo robusto y verificado.

**Context & Situation**
Proyecto full-stack LTI (Learning Technology Interoperability) para gestión de candidatos usando:
- **Backend**: Node.js + Express + TypeScript + Prisma
- **Frontend**: React + TypeScript + Vite
- **Database**: PostgreSQL containerizado con Docker
- **Testing**: Jest + Supertest

**Primary Task**
Configurar completamente el entorno de desarrollo con verificación paso a paso, implementando:

1. **Environment Setup** (Prerequisitos y validación)
2. **Database Infrastructure** (PostgreSQL + Docker)
3. **Backend Configuration** (Node.js + Prisma)
4. **Frontend Setup** (React + Vite)
5. **Integration Testing** (End-to-end verification)

**Critical Success Criteria**
- ✅ Backend operativo en http://localhost:3010
- ✅ Frontend operativo en http://localhost:3000  
- ✅ PostgreSQL conectado y esquema aplicado
- ✅ Endpoints API respondiendo correctamente
- ✅ Tests unitarios pasando
- ✅ Logging y debugging configurado

**Step-by-Step Execution Framework**

```bash
# PHASE 1: Prerequisites Validation
# Verificar herramientas requeridas antes de comenzar
node --version    # >= 18.0.0
npm --version     # >= 8.0.0
docker --version  # >= 20.0.0
git --version     # >= 2.0.0

# PHASE 2: Database Infrastructure
docker-compose up -d
docker ps | grep postgres  # Verificar container activo
docker-compose logs db     # Revisar logs por errores

# PHASE 3: Backend Setup with Validation
cd backend
npm install
npm run build
npx prisma generate
npx prisma db push         # Aplicar schema sin migraciones
npm test                   # Ejecutar tests como validación
npm start &                # Iniciar en background

# PHASE 4: Frontend Setup with Validation  
cd ../frontend
npm install
npm run build
npm run dev &              # Iniciar en background

# PHASE 5: Integration Verification
curl -X GET http://localhost:3010/ 
curl -X GET http://localhost:3010/candidates
```

**Database Connection Details**
```env
DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb"
HOST=localhost
PORT=5432
DB_USER=LTIdbUser
DB_PASSWORD=D1ymf8wyQEGthFR1E9xhCq
DB_NAME=LTIdb
```

**Troubleshooting Protocols**
- **Puerto ocupado**: `pkill -f "node.*3010"` antes de reiniciar
- **Container issues**: `docker-compose down -v && docker-compose up -d`
- **Prisma connection**: Verificar con `npx prisma db pull`
- **Dependency conflicts**: `rm -rf node_modules package-lock.json && npm install`

**Final Verification Checklist**
Ejecuta estos comandos para validar configuración completa:
```bash
# System Health Check
netstat -tulpn | grep -E "(3000|3010|5432)"
curl -s http://localhost:3010/health || echo "Backend health check failed"
curl -s http://localhost:3000 | grep -q "LTI" || echo "Frontend not responding"

# Database Connectivity
npx prisma db pull > /dev/null && echo "DB connected ✅" || echo "DB connection failed ❌"

# API Endpoints Test
curl -X POST http://localhost:3010/candidates \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"test@example.com"}'
```

---

### prompt-2: Frontend Kanban Interface Development - Senior Level
**Role**: You are a Senior Frontend Developer with 8+ years of experience in React, TypeScript, and modern web development. You specialize in building scalable, maintainable applications using Domain-Driven Design (DDD) principles, advanced state management, and comprehensive testing strategies.

**Context & Situation**
You need to implement a sophisticated Kanban interface for candidate management in an LTI (Learning Technology Interoperability) system. The project requires:

- **Architecture**: Domain-Driven Design (DDD) with clean separation of concerns
- **Technology Stack**: React 18+ + TypeScript + CSS Modules + Jest + React Testing Library
- **Features**: Drag & Drop Kanban board, responsive design, real-time updates
- **Quality Standards**: 100% test coverage, accessibility compliance, performance optimization
- **Integration**: RESTful API integration with existing backend endpoints

**Primary Task**
Create a comprehensive execution plan and implement a production-ready Kanban interface with the following deliverables:

1. **Architecture Design** (DDD structure and component hierarchy)
2. **Core Components** (Reusable, testable, accessible components)
3. **State Management** (Custom hooks, context providers, data flow)
4. **Drag & Drop Implementation** (HTML5 Drag API with visual feedback)
5. **Responsive Design** (Mobile-first approach with breakpoint strategy)
6. **Testing Strategy** (Unit, integration, and E2E test coverage)
7. **Performance Optimization** (Memoization, lazy loading, bundle optimization)

**Critical Success Criteria**
- ✅ **Navigation**: Seamless routing between positions list and Kanban board
- ✅ **Kanban Board**: Functional drag & drop with visual feedback
- ✅ **Edit Mode**: Toggle between view and edit modes with clear indicators
- ✅ **Responsive Design**: Perfect functionality across all device sizes
- ✅ **Test Coverage**: 100% passing rate with comprehensive test suite
- ✅ **Performance**: < 2s initial load time, smooth 60fps interactions
- ✅ **Accessibility**: WCAG 2.1 AA compliance with keyboard navigation
- ✅ **Code Quality**: Clean, maintainable code following SOLID principles

**Step-by-Step Execution Framework**

```bash
# PHASE 1: Project Analysis and Planning
# Analyze existing codebase and create execution plan
cd frontend
npm run build                    # Verify current build status
npm test -- --coverage          # Assess current test coverage
ls -la src/                     # Review current structure
cat package.json | grep -A 10 "dependencies"  # Review dependencies

# PHASE 2: Architecture Setup
# Implement DDD structure and core infrastructure
mkdir -p src/{domain,application,presentation,infrastructure}
mkdir -p src/domain/{entities,valueObjects,interfaces}
mkdir -p src/application/{services,hooks,utils}
mkdir -p src/presentation/{components,pages,styles}
mkdir -p src/infrastructure/{http,repositories}

# PHASE 3: Core Implementation
# Build foundational components and services
npm run dev &                   # Start development server
# Implement in parallel:
# - Domain entities (Position, Candidate, InterviewStep)
# - Application services (PositionService, CandidateService)
# - Custom hooks (usePositionKanban, useDragAndDrop)
# - Core components (Button, PositionCard, KanbanColumn)

# PHASE 4: Feature Implementation
# Implement Kanban board with drag & drop
# - PositionProcessPage component
# - Drag & drop handlers
# - Edit mode functionality
# - Responsive design implementation

# PHASE 5: Testing and Quality Assurance
npm test -- --coverage --watchAll=false  # Run full test suite
npm run build                    # Production build verification
npm run lint                     # Code quality check
```

**Technical Implementation Details**

**Domain Layer Structure:**
```typescript
// src/domain/entities/Position.ts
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

// src/domain/valueObjects/CandidateScore.ts
export class CandidateScore {
  private readonly _value: number;

  constructor(value: number) {
    if (value < 0 || value > 5) {
      throw new Error('Score must be between 0 and 5');
    }
    this._value = value;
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

**Application Layer Services:**
```typescript
// src/application/services/PositionService.ts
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
      // Fallback with mock data for development
      return [
        new Position(1, 'Senior Backend Engineer', 'John Doe', '2024-12-30', PositionStatus.OPEN)
      ];
    }
  }
}
```

**Custom Hooks for State Management:**
```typescript
// src/application/hooks/usePositionKanban.ts
export const usePositionKanban = (positionId: number) => {
  const [position, setPosition] = useState<Position | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Load position and candidates data
        const [positionData, candidatesData] = await Promise.all([
          PositionService.getPositionById(positionId),
          CandidateService.getCandidatesByPosition(positionId)
        ]);
        
        setPosition(positionData);
        setCandidates(candidatesData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [positionId]);

  return { position, candidates, loading, error };
};
```

**Drag & Drop Implementation:**
```typescript
// src/application/hooks/useDragAndDrop.ts
export const useDragAndDrop = (
  onCandidateDrop: (candidate: Candidate, newStepId: number) => Promise<void>
) => {
  const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = useCallback((candidate: Candidate) => {
    setDraggedCandidate(candidate);
    setIsDragging(true);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedCandidate(null);
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (event: React.DragEvent, stepId: number) => {
    event.preventDefault();
    
    if (draggedCandidate) {
      try {
        await onCandidateDrop(draggedCandidate, stepId);
      } catch (error) {
        console.error('Error dropping candidate:', error);
      } finally {
        handleDragEnd();
      }
    }
  }, [draggedCandidate, onCandidateDrop, handleDragEnd]);

  return {
    draggedCandidate,
    isDragging,
    handleDragStart,
    handleDragEnd,
    handleDrop
  };
};
```

**Component Architecture:**
```typescript
// src/presentation/pages/PositionProcessPage.tsx
export const PositionProcessPage: React.FC = () => {
  const { positionId } = useParams<{ positionId: string }>();
  const [searchParams] = useSearchParams();
  const isEditMode = searchParams.get('mode') === 'edit';
  
  const { position, candidates, loading, error } = usePositionKanban(Number(positionId));
  const { handleDragStart, handleDragEnd, handleDrop } = useDragAndDrop(updateCandidateStage);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="position-process-page">
      <PositionHeader 
        title={position?.title || ''} 
        isEditMode={isEditMode} 
      />
      
      <KanbanBoard
        steps={position?.interviewFlow?.steps || []}
        candidates={candidates}
        isEditMode={isEditMode}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDrop={handleDrop}
      />
    </div>
  );
};
```

**Testing Strategy:**
```typescript
// src/presentation/components/kanban/__tests__/KanbanBoard.test.tsx
describe('KanbanBoard Component', () => {
  it('should render all columns with correct candidates', () => {
    const mockSteps = [
      { id: 1, name: 'Initial Screening', orderIndex: 1 },
      { id: 2, name: 'Technical Interview', orderIndex: 2 }
    ];
    
    const mockCandidates = [
      new Candidate(1, 'John Doe', 'Initial Screening', new CandidateScore(4), 1)
    ];

    render(
      <KanbanBoard
        steps={mockSteps}
        candidates={mockCandidates}
        isEditMode={false}
        onDragStart={jest.fn()}
        onDragEnd={jest.fn()}
        onDrop={jest.fn()}
      />
    );

    expect(screen.getByText('Initial Screening')).toBeInTheDocument();
    expect(screen.getByText('Technical Interview')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should handle drag and drop in edit mode', async () => {
    const mockOnDrop = jest.fn();
    
    render(
      <KanbanBoard
        steps={mockSteps}
        candidates={mockCandidates}
        isEditMode={true}
        onDragStart={jest.fn()}
        onDragEnd={jest.fn()}
        onDrop={mockOnDrop}
      />
    );

    const candidateCard = screen.getByText('John Doe').closest('.candidate-card');
    const targetColumn = screen.getByText('Technical Interview').closest('.kanban-column');

    fireEvent.dragStart(candidateCard!);
    fireEvent.drop(targetColumn!);

    expect(mockOnDrop).toHaveBeenCalled();
  });
});
```

**Performance Optimization:**
```typescript
// Memoization for expensive operations
const filteredCandidates = useMemo(() => 
  candidates.filter(c => c.currentInterviewStep === stepName),
  [candidates, stepName]
);

// Lazy loading for large lists
const LazyCandidateCard = lazy(() => import('./CandidateCard'));

// Bundle optimization
const KanbanBoard = memo(({ steps, candidates, ...props }) => {
  // Component implementation
});
```

**Responsive Design Strategy:**
```css
/* Mobile-first approach */
.kanban-board {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.kanban-column {
  width: 100%;
  min-height: 200px;
}

/* Tablet breakpoint */
@media (min-width: 768px) {
  .kanban-board {
    flex-direction: row;
    overflow-x: auto;
  }
  
  .kanban-column {
    min-width: 280px;
    width: auto;
  }
}

/* Desktop optimization */
@media (min-width: 1024px) {
  .kanban-board {
    gap: 1.5rem;
  }
  
  .kanban-column {
    min-width: 320px;
  }
}
```

**Quality Assurance Protocols**
- **Code Review**: Implement peer review process for all components
- **Performance Monitoring**: Use React DevTools Profiler for optimization
- **Accessibility Testing**: Use axe-core for automated accessibility checks
- **Cross-browser Testing**: Test in Chrome, Firefox, Safari, Edge
- **Mobile Testing**: Test on iOS Safari and Chrome Mobile

**Final Verification Checklist**
Execute these commands to validate complete implementation:
```bash
# Code Quality Verification
npm run lint -- --fix
npm run type-check
npm run build

# Test Coverage Verification
npm test -- --coverage --watchAll=false
npm run test:integration

# Performance Verification
npm run build
npm run analyze  # Bundle analysis
npm run lighthouse  # Performance audit

# Accessibility Verification
npm run test:a11y

# End-to-End Testing
npm run test:e2e

# Manual Testing Checklist
# ✅ Navigate from /positions to /positions/1/process
# ✅ Toggle edit mode with ?mode=edit parameter
# ✅ Drag and drop candidates between columns
# ✅ Verify responsive design on mobile/tablet/desktop
# ✅ Test keyboard navigation and screen readers
# ✅ Verify loading states and error handling
```

**Expected Deliverables**
1. **Complete Kanban Interface**: Fully functional with drag & drop
2. **Responsive Design**: Perfect functionality across all devices
3. **Test Suite**: 100% coverage with unit, integration, and E2E tests
4. **Documentation**: Comprehensive README and component documentation
5. **Performance Metrics**: < 2s load time, 60fps interactions
6. **Accessibility Compliance**: WCAG 2.1 AA standards met
7. **Code Quality**: Clean, maintainable, SOLID principles applied

**Success Metrics**
- **Functionality**: All features working as specified
- **Performance**: Lighthouse score > 90
- **Testing**: 100% test coverage with all tests passing
- **Accessibility**: axe-core score 100%
- **Code Quality**: ESLint score 100%, TypeScript strict mode
- **User Experience**: Smooth interactions, intuitive interface

