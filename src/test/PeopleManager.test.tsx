import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import peopleReducer from '../slices/peopleSlice';
import PeopleManager from '../components/PeopleManager';
import { describe, it, expect } from 'vitest';

// Helper to render with Redux
const renderWithRedux = (component: React.ReactElement) => {
  const store = configureStore({
    reducer: {
      people: peopleReducer,
    },
  });
  return {
    ...render(<Provider store={store}>{component}</Provider>),
    store,
  };
};

describe('PeopleManager', () => {
  it('renders initial people', () => {
    renderWithRedux(<PeopleManager />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('adds a new person', () => {
    renderWithRedux(<PeopleManager />);
    
    const input = screen.getByPlaceholderText("Enter person's name");
    const addButton = screen.getByText('Add Person');

    fireEvent.change(input, { target: { value: 'Eve' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Eve')).toBeInTheDocument();
    expect(screen.getByText('Added Eve successfully')).toBeInTheDocument();
  });

  it('prevents adding empty name', () => {
    renderWithRedux(<PeopleManager />);
    
    const addButton = screen.getByText('Add Person');
    fireEvent.click(addButton);

    expect(screen.getByText('Name cannot be empty')).toBeInTheDocument();
  });

  it('prevents adding duplicate name', () => {
    renderWithRedux(<PeopleManager />);
    
    const input = screen.getByPlaceholderText("Enter person's name");
    const addButton = screen.getByText('Add Person');

    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Person already exists')).toBeInTheDocument();
  });

  it('removes a person', () => {
    renderWithRedux(<PeopleManager />);
    
    const removeButtons = screen.getAllByText('❌');
    fireEvent.click(removeButtons[0]); // Remove Alice

    expect(screen.queryByText('Alice')).not.toBeInTheDocument();
    expect(screen.getByText('Removed Alice')).toBeInTheDocument();
  });
});
