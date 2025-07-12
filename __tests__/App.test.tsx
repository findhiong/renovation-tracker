import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

// Placeholder test until we have the actual App component
describe('App', () => {
  it('renders correctly', () => {
    render(<Text>Hello, World!</Text>);
    expect(screen.getByText('Hello, World!')).toBeTruthy();
  });
});