import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import WebSocket from './WebSocket';

describe('<WebSocket />', () => {
  test('it should mount', () => {
    render(<WebSocket />);
    
    const webSocket = screen.getByTestId('WebSocket');

    expect(webSocket).toBeInTheDocument();
  });
});