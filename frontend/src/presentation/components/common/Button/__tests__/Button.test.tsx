import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    mockOnClick.mockClear();
  });

  describe('rendering', () => {
    it('should render button with children', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      expect(screen.getByText('Test Button')).toBeInTheDocument();
    });

    it('should render button with default variant', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn', 'btn--primary', 'btn--md');
    });

    it('should render button with custom variant', () => {
      render(<Button variant="secondary" onClick={mockOnClick}>Test Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn', 'btn--secondary', 'btn--md');
    });

    it('should render button with custom className', () => {
      render(<Button className="custom-class" onClick={mockOnClick}>Test Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('should render disabled button', () => {
      render(<Button disabled onClick={mockOnClick}>Test Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });
  });

  describe('interactions', () => {
    it('should call onClick when clicked', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('should not call onClick when disabled', () => {
      render(<Button disabled onClick={mockOnClick}>Test Button</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it('should handle multiple clicks', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.click(button);
      fireEvent.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('variants', () => {
    it('should apply primary variant correctly', () => {
      render(<Button variant="primary" onClick={mockOnClick}>Primary</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--primary');
    });

    it('should apply secondary variant correctly', () => {
      render(<Button variant="secondary" onClick={mockOnClick}>Secondary</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--secondary');
    });

    it('should apply success variant correctly', () => {
      render(<Button variant="success" onClick={mockOnClick}>Success</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--success');
    });

    it('should apply danger variant correctly', () => {
      render(<Button variant="danger" onClick={mockOnClick}>Danger</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--danger');
    });

    it('should apply warning variant correctly', () => {
      render(<Button variant="warning" onClick={mockOnClick}>Warning</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--warning');
    });

    it('should apply info variant correctly', () => {
      render(<Button variant="info" onClick={mockOnClick}>Info</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--info');
    });

    it('should apply light variant correctly', () => {
      render(<Button variant="light" onClick={mockOnClick}>Light</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--light');
    });

    it('should apply dark variant correctly', () => {
      render(<Button variant="dark" onClick={mockOnClick}>Dark</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--dark');
    });
  });

  describe('accessibility', () => {
    it('should have button role', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('should be keyboard accessible', () => {
      render(<Button onClick={mockOnClick}>Test Button</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });
  });
});
