import React from 'react';
import { render, screen, act } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders Road React header', () => {
    render(<App />);
    expect(screen.getByText(/Road React/i)).toBeInTheDocument();
  });

  it('renders loading state initially', async () => {
    render(<App />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('fetches and renders stories', async () => {
    const stories = [
      { objectID: '1', title: 'React', url: 'https://reactjs.org/', author: 'Jordan Walke', num_comments: 3, points: 4 },
      { objectID: '2', title: 'Redux', url: 'https://redux.js.org/', author: 'Dan Abramov', num_comments: 2, points: 5 },
    ];

    const promise = Promise.resolve({
      json: () => Promise.resolve({ hits: stories }),
    });

    jest.spyOn(global, 'fetch').mockImplementation(() => promise);

    render(<App />);

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();

    await act(async () => {
      await promise;
    });

    expect(screen.queryByText(/Loading/i)).toBeNull();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Redux')).toBeInTheDocument();

    global.fetch.mockRestore();
  });

  it('fails to fetch stories', async () => {
    const promise = Promise.reject();

    jest.spyOn(global, 'fetch').mockImplementation(() => promise);

    render(<App />);

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();

    try {
      await act(async () => {
        await promise;
      });
    } catch (error) {
      // Expected error
    }

    expect(screen.queryByText(/Loading/i)).toBeNull();
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();

    global.fetch.mockRestore();
  });
});
