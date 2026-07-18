import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Skills from './Skills';

describe('Skills Component', () => {
  it('renders skills correctly', () => {
    render(<Skills />);
    expect(screen.getByText('My Expertise')).toBeInTheDocument();
    expect(screen.getByText('UI/UX Design')).toBeInTheDocument();
    expect(screen.getByText('Web Development')).toBeInTheDocument();
    expect(screen.getByText('Prototyping')).toBeInTheDocument();
  });
});
