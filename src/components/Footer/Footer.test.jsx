import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders footer content', () => {
    render(<Footer />);
    expect(screen.getByText('Somashree.')).toBeInTheDocument();
    expect(screen.getByText('hello@somashree.design')).toBeInTheDocument();
    expect(screen.getByText('+1 (555) 123-4567')).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
    ['LinkedIn', 'Dribbble', 'Behance', 'Twitter'].forEach(link => {
      expect(screen.getByText(link)).toBeInTheDocument();
    });
  });
});
