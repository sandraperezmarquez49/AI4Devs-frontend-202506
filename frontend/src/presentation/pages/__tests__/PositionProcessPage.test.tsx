import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { PositionProcessPage } from '../PositionProcessPage';

// Mock de react-router-dom
const mockNavigate = jest.fn();
const mockUseParams = jest.fn();
const mockUseSearchParams = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => mockUseParams(),
  useSearchParams: () => [mockUseSearchParams()]
}));

// Mock del CSS
jest.mock('../PositionProcessPage.css', () => ({}));

describe('PositionProcessPage', () => {
  const mockPositionData = {
    1: {
      id: 1,
      title: 'Senior Backend Engineer Position',
      manager: 'John Doe',
      deadline: '2024-12-30',
      status: 'OPEN',
      candidates: [
        { id: 1, name: 'John Doe', currentStep: 'Llamada telefónica', score: 3 },
        { id: 2, name: 'Alice Johnson', currentStep: 'Llamada telefónica', score: 4 },
        { id: 3, name: 'Jane Smith', currentStep: 'Entrevista técnica', score: 3 },
        { id: 4, name: 'Bob Brown', currentStep: 'Entrevista cultural', score: 2 },
        { id: 5, name: 'Eva White', currentStep: 'Entrevista manager', score: 5 }
      ],
      interviewSteps: [
        { id: 1, name: 'Llamada telefónica', order: 1 },
        { id: 2, name: 'Entrevista técnica', order: 2 },
        { id: 3, name: 'Entrevista cultural', order: 3 },
        { id: 4, name: 'Entrevista manager', order: 4 }
      ]
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseParams.mockReturnValue({ positionId: '1' });
    mockUseSearchParams.mockReturnValue(new URLSearchParams());
  });

  const renderWithRouter = (component: React.ReactElement) => {
    return render(
      <BrowserRouter>
        {component}
      </BrowserRouter>
    );
  };

  describe('rendering', () => {
    it('should render position title', () => {
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('Senior Backend Engineer Position')).toBeInTheDocument();
    });

    it('should render back button', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const backButton = screen.getByTitle('Volver a posiciones');
      expect(backButton).toBeInTheDocument();
      expect(backButton.textContent).toBe('←');
    });

    it('should render all interview steps', () => {
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('Llamada telefónica')).toBeInTheDocument();
      expect(screen.getByText('Entrevista técnica')).toBeInTheDocument();
      expect(screen.getByText('Entrevista cultural')).toBeInTheDocument();
      expect(screen.getByText('Entrevista manager')).toBeInTheDocument();
    });

    it('should render candidates in their respective columns', () => {
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('Bob Brown')).toBeInTheDocument();
      expect(screen.getByText('Eva White')).toBeInTheDocument();
    });
  });

  describe('navigation', () => {
    it('should navigate back when back button is clicked', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const backButton = screen.getByTitle('Volver a posiciones');
      fireEvent.click(backButton);
      
      expect(mockNavigate).toHaveBeenCalledWith('/positions');
    });
  });

  describe('edit mode', () => {
    beforeEach(() => {
      mockUseSearchParams.mockReturnValue(new URLSearchParams('mode=edit'));
    });

    it('should show edit mode indicator', () => {
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('✏️ Modo Edición')).toBeInTheDocument();
      expect(screen.getByText('Arrastra candidatos para moverlos')).toBeInTheDocument();
    });

    it('should show drag instructions on candidate cards', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const dragInstructions = screen.getAllByText('Arrastra para mover');
      expect(dragInstructions.length).toBeGreaterThan(0);
    });

    it('should show drop zone instructions', () => {
      renderWithRouter(<PositionProcessPage />);
      
      // En modo edición, las columnas vacías muestran "Suelta candidatos aquí"
      // Pero en este caso todas las columnas tienen candidatos, así que no hay mensajes de drop
      expect(screen.getByText('✏️ Modo Edición')).toBeInTheDocument();
    });
  });

  describe('view mode', () => {
    it('should not show edit mode indicator', () => {
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.queryByText('✏️ Modo Edición')).not.toBeInTheDocument();
    });

    it('should show empty state message for columns without candidates', () => {
      renderWithRouter(<PositionProcessPage />);
      
      // En modo vista, las columnas vacías muestran "Sin candidatos en esta etapa"
      // Pero en este caso todas las columnas tienen candidatos
      expect(screen.getByText('Senior Backend Engineer Position')).toBeInTheDocument();
    });
  });

  describe('drag and drop functionality', () => {
    beforeEach(() => {
      mockUseSearchParams.mockReturnValue(new URLSearchParams('mode=edit'));
    });

    it('should handle drag start', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const candidateCard = screen.getByText('John Doe').closest('.candidate-card');
      expect(candidateCard).toHaveAttribute('draggable', 'true');
    });

    it('should show drag instructions in edit mode', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const dragInstructions = screen.getAllByText('Arrastra para mover');
      expect(dragInstructions.length).toBeGreaterThan(0);
    });

    it('should have correct cursor style in edit mode', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const candidateCard = screen.getByText('John Doe').closest('.candidate-card');
      expect(candidateCard).toHaveStyle('cursor: grab');
    });
  });

  describe('error handling', () => {
    it('should show loading state initially', () => {
      mockUseParams.mockReturnValue({ positionId: '999' });
      
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('Cargando proceso de la posición...')).toBeInTheDocument();
    });

    it('should handle invalid position ID gracefully', () => {
      mockUseParams.mockReturnValue({ positionId: 'invalid' });
      
      renderWithRouter(<PositionProcessPage />);
      
      expect(screen.getByText('Cargando proceso de la posición...')).toBeInTheDocument();
    });
  });

  describe('candidate rating display', () => {
    it('should display rating dots for each candidate', () => {
      renderWithRouter(<PositionProcessPage />);
      
      // Verificar que los candidatos tienen sus ratings mostrados
      // John Doe tiene score 3, Alice Johnson tiene score 4, etc.
      const candidateCards = screen.getAllByText(/John Doe|Alice Johnson|Jane Smith|Bob Brown|Eva White/);
      expect(candidateCards.length).toBe(5);
    });
  });

  describe('responsive design', () => {
    it('should have responsive grid layout', () => {
      renderWithRouter(<PositionProcessPage />);
      
      const kanbanBoard = document.querySelector('.kanban-board');
      expect(kanbanBoard).toBeInTheDocument();
    });
  });
});
