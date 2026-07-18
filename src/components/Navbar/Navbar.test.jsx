import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Navbar from './Navbar';

describe('Navbar Component', () => {
  it('renders logo and links', () => {
    render(<Navbar />);
    expect(screen.getByText('Somashree.')).toBeInTheDocument();
    
    ['About', 'Services', 'Work', 'Contact'].forEach(link => {
      expect(screen.getByText(link)).toBeInTheDocument();
    });
  });
});
