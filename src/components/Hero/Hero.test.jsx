import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from './Hero';

describe('Hero Component', () => {
  it('renders hero content correctly', () => {
    render(<Hero />);
    expect(screen.getByText(/Hello, I'm Somashree/i)).toBeInTheDocument();
    expect(screen.getByText(/Crafting beautiful/i)).toBeInTheDocument();
    expect(screen.getByText(/View My Work/i)).toBeInTheDocument();
  });
});
