import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FeaturedProjects from './FeaturedProjects';

describe('FeaturedProjects Component', () => {
  it('renders projects correctly', () => {
    render(<FeaturedProjects />);
    expect(screen.getByText('Featured Projects')).toBeInTheDocument();
    expect(screen.getByText('Lumière Nail Polish')).toBeInTheDocument();
    expect(screen.getByText('E-Commerce Website')).toBeInTheDocument();
    expect(screen.getByText('Aura Essentials')).toBeInTheDocument();
  });
});
