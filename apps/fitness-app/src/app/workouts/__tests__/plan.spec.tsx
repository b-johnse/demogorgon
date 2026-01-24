import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import PlanWorkoutScreen from '../PlanWorkoutScreen';

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
  }),
}));

describe('PlanWorkoutScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders form elements correctly', () => {
    const { getByText, getByPlaceholderText } = render(<PlanWorkoutScreen />);
    
    expect(getByText('Plan Workout')).toBeTruthy();
    expect(getByPlaceholderText('Workout Type')).toBeTruthy();
    expect(getByPlaceholderText('Sets')).toBeTruthy();
    expect(getByPlaceholderText('Reps')).toBeTruthy();
    expect(getByText('Save Workout')).toBeTruthy();
  });

  it('shows error for invalid inputs', () => {
    const { getByText, getByPlaceholderText } = render(<PlanWorkoutScreen />);
    
    const saveButton = getByText('Save Workout');
    fireEvent.press(saveButton);
    
    // Expect some validation error (simple check)
    // We'll require fields to be filled
    expect(getByText('Please fill all fields')).toBeTruthy();
  });

  it('calls navigation on successful save', () => {
    const { getByText, getByPlaceholderText } = render(<PlanWorkoutScreen />);
    
    fireEvent.changeText(getByPlaceholderText('Workout Type'), 'Bench Press');
    fireEvent.changeText(getByPlaceholderText('Sets'), '3');
    fireEvent.changeText(getByPlaceholderText('Reps'), '10');
    
    fireEvent.press(getByText('Save Workout'));
    
    expect(mockGoBack).toHaveBeenCalled();
  });
});
